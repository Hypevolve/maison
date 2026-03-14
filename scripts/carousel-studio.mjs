#!/usr/bin/env node
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { buildSlide, buildSlideHtml } from './generate-carousel.mjs';

const PORT = Number(process.env.CAROUSEL_STUDIO_PORT || 4312);
const HOST = process.env.CAROUSEL_STUDIO_HOST || '127.0.0.1';
const ROOT = process.cwd();

const DEFAULT_TEXT_PATH = path.join(ROOT, 'scripts', 'carousel-input-text.json');
const DEFAULT_OUT_DIR = path.join(ROOT, 'carousel-output-studio');
const UPLOAD_BASE_DIR = path.join(ROOT, 'public', 'images', 'carousel-studio');

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function sendHtml(res, html) {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}

function isInsideRoot(absPath) {
  const rel = path.relative(ROOT, absPath);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function toAssetUrl(absPath) {
  return `/asset?path=${encodeURIComponent(absPath)}`;
}

function sanitizeFilename(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

function mimeFromExt(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  if (ext === '.woff2') return 'font/woff2';
  if (ext === '.woff') return 'font/woff';
  if (ext === '.zip') return 'application/zip';
  return 'application/octet-stream';
}

async function readBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 80 * 1024 * 1024) throw new Error('Payload too large (max 80MB).');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function parseSlidesFromText(text) {
  return String(text || '')
    .trim()
    .split(/\n\s*\n+/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function parseDataUrl(dataUrl) {
  const match = String(dataUrl).match(/^data:([^;]+);base64,(.+)$/);
  if (!match) throw new Error('Invalid image data URL.');
  return { mime: match[1], base64: match[2] };
}

function extFromMime(mime) {
  if (mime === 'image/png') return '.png';
  if (mime === 'image/jpeg') return '.jpg';
  if (mime === 'image/webp') return '.webp';
  if (mime === 'image/gif') return '.gif';
  return '';
}

function runGenerator(inputPath, outDir) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      process.execPath,
      ['scripts/generate-carousel.mjs', '--input', inputPath, '--out', outDir],
      { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] }
    );

    let stdout = '';
    let stderr = '';
    proc.stdout.on('data', (d) => { stdout += d.toString(); });
    proc.stderr.on('data', (d) => { stderr += d.toString(); });
    proc.on('error', reject);
    proc.on('close', (code) => {
      if (code === 0) return resolve({ stdout, stderr });
      return reject(new Error(`Generator failed (exit ${code})\n${stderr || stdout}`));
    });
  });
}

async function listSlides(outDir) {
  const names = await fs.readdir(outDir);
  return names
    .filter((n) => /^slide-\d+\.png$/i.test(n))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((n) => path.join(outDir, n));
}

function zipFiles(zipPath, files) {
  return new Promise((resolve, reject) => {
    const proc = spawn('zip', ['-j', '-q', zipPath, ...files], { stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    proc.stderr.on('data', (d) => { stderr += d.toString(); });
    proc.on('error', reject);
    proc.on('close', (code) => {
      if (code === 0) return resolve();
      return reject(new Error(stderr || `zip failed with code ${code}`));
    });
  });
}

function buildPreviewDocument(body) {
  const brand = String(body.brand || 'Maison de MS').trim();
  const website = String(body.website || 'www.maisondems.com').trim();
  const images = Array.isArray(body.images) ? body.images : [];
  const slideIndex = Number.isFinite(Number(body.slideIndex)) ? Number(body.slideIndex) : 0;
  const rawSlide = body.slide && typeof body.slide === 'object' ? body.slide : {};
  const imageIndex = Number.isFinite(Number(rawSlide.imageIndex)) ? Number(rawSlide.imageIndex) : 0;
  const image = images.length ? images[((imageIndex % images.length) + images.length) % images.length] : null;

  const slide = buildSlide({
    title: String(rawSlide.title || '').trim(),
    body: String(rawSlide.body || '').trim(),
    highlight: String(rawSlide.highlight || '').trim(),
    cta: String(rawSlide.cta || '').trim(),
    layout: Number(rawSlide.layout || 1),
    image: image?.dataUrl || '',
    imagePosition: String(rawSlide.imagePosition || '50% 50%').trim(),
  }, slideIndex, {
    brand,
    website,
    eyebrow: 'Banja Luka • 2026',
    imagePool: [],
  });

  const html = buildSlideHtml(slide, slideIndex, 10, {
    fontResolver: (fontPath) => `/asset?path=${encodeURIComponent(fontPath)}`,
  });

  const previewFit = `
    <style>
      html, body {
        width: 100% !important;
        height: 100% !important;
        overflow: hidden !important;
        background: #0f0a08 !important;
      }

      body {
        margin: 0 !important;
      }

      .preview-stage {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #0f0a08;
      }

      .preview-scale {
        position: absolute;
        top: 0;
        left: 0;
        width: 1080px;
        height: 1350px;
        transform-origin: top left;
        will-change: transform;
      }
    </style>
    <script>
      function applyPreviewScale() {
        const stage = document.querySelector('.preview-stage');
        const frame = document.querySelector('.preview-scale');
        if (!stage || !frame) return;

        const stageWidth = window.innerWidth || stage.clientWidth || 1;
        const stageHeight = window.innerHeight || stage.clientHeight || 1;
        const scale = Math.min(stageWidth / 1080, stageHeight / 1350);
        const scaledWidth = 1080 * scale;
        const scaledHeight = 1350 * scale;
        const offsetX = Math.max(0, (stageWidth - scaledWidth) / 2);
        const offsetY = Math.max(0, (stageHeight - scaledHeight) / 2);

        frame.style.transform = 'translate(' + offsetX + 'px,' + offsetY + 'px) scale(' + scale + ')';
      }

      window.addEventListener('load', applyPreviewScale);
      window.addEventListener('resize', applyPreviewScale);
    </script>
  `;

  return html
    .replace('</head>', `${previewFit}</head>`)
    .replace('<body>', '<body><div class="preview-stage"><div class="preview-scale">')
    .replace('</body>', '</div></div></body>');
}

function htmlPage() {
  return `<!doctype html>
<html lang="hr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Maison Carousel Studio</title>
    <style>
      :root {
        --bg: #0f0a08;
        --panel: rgba(18, 12, 10, 0.92);
        --panel-soft: rgba(255,255,255,0.02);
        --stroke: rgba(230,198,139,0.16);
        --stroke-strong: rgba(230,198,139,0.3);
        --gold: #e6c68b;
        --text: #f7f2ea;
        --muted: #a89f91;
        --success: #c9efc2;
        --error: #f2b4b4;
      }

      * { box-sizing: border-box; }
      html, body { margin: 0; min-height: 100%; }
      body {
        font-family: "Montserrat", system-ui, sans-serif;
        color: var(--text);
        background:
          radial-gradient(1000px 720px at 85% -10%, rgba(230,198,139,0.08), transparent 70%),
          radial-gradient(900px 700px at -10% 110%, rgba(212,140,69,0.1), transparent 70%),
          linear-gradient(180deg, #120d0b 0%, #0f0a08 100%);
      }

      .page {
        max-width: 1540px;
        margin: 0 auto;
        padding: 24px;
      }

      .hero {
        display: flex;
        justify-content: space-between;
        align-items: end;
        gap: 24px;
        margin-bottom: 18px;
      }

      .hero h1 {
        margin: 0;
        font-family: "Cormorant Garamond", serif;
        font-size: 52px;
        font-weight: 500;
        letter-spacing: -0.03em;
        color: var(--gold);
      }

      .hero p {
        margin: 8px 0 0;
        max-width: 620px;
        color: var(--muted);
        line-height: 1.5;
      }

      .hero-meta {
        color: rgba(230,198,139,0.84);
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.22em;
        white-space: nowrap;
      }

      .layout {
        display: grid;
        grid-template-columns: 330px minmax(0, 1fr);
        gap: 18px;
      }

      .panel {
        background: linear-gradient(180deg, var(--panel), rgba(13,9,8,0.96));
        border: 1px solid var(--stroke);
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 30px 90px rgba(0,0,0,0.28);
      }

      .panel-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 18px 12px;
        border-bottom: 1px solid rgba(230,198,139,0.08);
      }

      .panel-head h2 {
        margin: 0;
        color: var(--gold);
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.16em;
        font-weight: 500;
      }

      .panel-sub {
        color: var(--muted);
        font-size: 12px;
      }

      .panel-body {
        padding: 16px 18px 18px;
      }

      .field {
        margin-bottom: 14px;
      }

      .field label {
        display: block;
        margin-bottom: 8px;
        color: var(--gold);
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.18em;
      }

      .field input,
      .field textarea,
      .field select {
        width: 100%;
        background: rgba(255,255,255,0.02);
        border: 1px solid var(--stroke);
        color: var(--text);
        border-radius: 12px;
        padding: 12px 13px;
        font: inherit;
      }

      .field textarea {
        min-height: 112px;
        resize: vertical;
        line-height: 1.45;
      }

      .split {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .hint {
        color: var(--muted);
        font-size: 12px;
        line-height: 1.45;
      }

      .hint.warn {
        color: #f0cc98;
      }

      .button-row {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 16px;
      }

      button,
      .button-link {
        appearance: none;
        border: 1px solid var(--stroke-strong);
        background: linear-gradient(180deg, rgba(230,198,139,0.1), rgba(230,198,139,0.04));
        color: var(--gold);
        border-radius: 12px;
        padding: 12px 15px;
        font: inherit;
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.16em;
        cursor: pointer;
        text-decoration: none;
      }

      .button-link[hidden] { display: none; }

      .status {
        margin-top: 14px;
        min-height: 22px;
        font-size: 14px;
      }

      .status.info { color: var(--muted); }
      .status.ok { color: var(--success); }
      .status.err { color: var(--error); }

      .summary {
        margin-top: 14px;
        padding: 14px;
        border: 1px solid var(--stroke);
        border-radius: 14px;
        background: var(--panel-soft);
      }

      .summary[hidden] { display: none; }

      .summary-row {
        display: grid;
        grid-template-columns: 78px 1fr;
        gap: 10px;
        margin: 8px 0;
      }

      .summary-label {
        color: var(--muted);
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.12em;
      }

      .summary-value {
        color: #dae6d6;
        font-size: 12px;
        line-height: 1.4;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        word-break: break-all;
      }

      .slides-nav {
        display: grid;
        gap: 10px;
        margin-top: 18px;
        max-height: min(54vh, 560px);
        overflow-y: auto;
        padding-right: 4px;
      }

      .slides-nav::-webkit-scrollbar {
        width: 6px;
      }

      .slides-nav::-webkit-scrollbar-track {
        background: rgba(255,255,255,0.03);
      }

      .slides-nav::-webkit-scrollbar-thumb {
        background: rgba(230,198,139,0.25);
        border-radius: 999px;
      }

      .slide-tab {
        padding: 11px 13px;
        border: 1px solid var(--stroke);
        border-radius: 14px;
        background: rgba(255,255,255,0.02);
        cursor: pointer;
        text-align: left;
      }

      .slide-tab.active {
        border-color: var(--stroke-strong);
        background: rgba(230,198,139,0.06);
      }

      .slide-tab-index {
        color: var(--gold);
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.16em;
        margin-bottom: 6px;
      }

      .slide-tab-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .slide-tab-warn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        border-radius: 999px;
        border: 1px solid rgba(230,198,139,0.32);
        color: rgba(255,240,212,0.94);
        font-size: 10px;
        line-height: 1;
        letter-spacing: 0.02em;
        background: rgba(230,198,139,0.12);
      }

      .slide-tab-title {
        font-family: "Cormorant Garamond", serif;
        font-size: 17px;
        line-height: 1.08;
        letter-spacing: 0.01em;
        color: var(--text);
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-wrap: pretty;
      }

      .workspace {
        display: grid;
        gap: 18px;
      }

      .preview-shell {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 340px;
        gap: 18px;
        align-items: start;
      }

      .preview-panel-body {
        padding: 20px;
      }

      .preview-toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        margin-bottom: 12px;
        color: var(--muted);
        font-size: 12px;
      }

      .preview-toolbar strong {
        color: var(--gold);
        font-weight: 500;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }

      .preview-frame-wrap {
        position: relative;
        width: 100%;
        max-width: 700px;
        margin: 0 auto;
        aspect-ratio: 4 / 5;
        border-radius: 8px;
        overflow: hidden;
        border: 1px solid rgba(230,198,139,0.16);
        background: #0f0a08;
        box-shadow: 0 38px 100px rgba(0,0,0,0.35);
      }

      .preview-frame {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
        background: #0f0a08;
      }

      .preview-note {
        margin-top: 12px;
        color: var(--muted);
        font-size: 12px;
        line-height: 1.5;
      }

      .inspector-card {
        display: grid;
        gap: 14px;
      }

      .generated-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
        gap: 12px;
      }

      .generated-card {
        border: 1px solid var(--stroke);
        border-radius: 14px;
        overflow: hidden;
        background: rgba(255,255,255,0.02);
        cursor: pointer;
      }

      .generated-card img {
        width: 100%;
        display: block;
      }

      .generated-card small {
        display: block;
        padding: 8px 10px;
        color: var(--muted);
      }

      .modal {
        position: fixed;
        inset: 0;
        background: rgba(8,5,4,0.88);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
        z-index: 1000;
      }

      .modal.show { display: flex; }

      .modal-inner {
        width: min(480px, 96vw);
      }

      .modal-inner img {
        width: 100%;
        display: block;
        border: 1px solid rgba(230,198,139,0.24);
      }

      .modal-controls {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        margin-top: 10px;
      }

      .modal-index {
        color: var(--muted);
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.16em;
        align-self: center;
      }

      @media (max-width: 1180px) {
        .preview-shell {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 980px) {
        .layout {
          grid-template-columns: 1fr;
        }
      }
    </style>
  </head>
  <body>
    <main class="page">
      <section class="hero">
        <div>
          <h1>Carousel Studio</h1>
          <p>Uredi copy, odaberi sliku i generiraj carousel. Live preview sada koristi isti render kao finalni generator, tako da više ne prikazuje približan layout.</p>
        </div>
        <div class="hero-meta">Local Editor • Maison Design System</div>
      </section>

      <section class="layout">
        <aside class="panel">
          <div class="panel-head">
            <h2>Setup</h2>
            <div class="panel-sub">Project + source content</div>
          </div>
          <div class="panel-body">
            <div class="split">
              <div class="field">
                <label>Brand</label>
                <input id="brand" value="Maison de MS" />
              </div>
              <div class="field">
                <label>Website</label>
                <input id="website" value="www.maisondems.com" />
              </div>
            </div>

            <div class="field">
              <label>Output Folder</label>
              <input id="outDir" value="${DEFAULT_OUT_DIR}" />
            </div>

            <div class="field">
              <label>Input JSON Path</label>
              <input id="inputPath" value="${DEFAULT_TEXT_PATH}" />
            </div>

            <div class="field">
              <label>Slides Text</label>
              <textarea id="slidesText" placeholder="One paragraph = one slide"></textarea>
              <div class="hint">Paste 10 paragraphs, then click Sync Slides.</div>
            </div>

            <div class="field">
              <label>Upload Images</label>
              <input id="images" type="file" accept=".jpg,.jpeg,.png,.webp,.gif" multiple />
            </div>

            <div class="button-row">
              <button id="syncSlidesBtn">Sync Slides</button>
              <button id="generateBtn">Generate</button>
              <button id="previewBtn" hidden>Preview Output</button>
              <a id="downloadBtn" class="button-link" hidden href="#" download>Download ZIP</a>
            </div>

            <div id="status" class="status info"></div>

            <section id="summary" class="summary" hidden>
              <div class="summary-row">
                <div class="summary-label">Output</div>
                <div id="summaryOut" class="summary-value"></div>
              </div>
              <div class="summary-row">
                <div class="summary-label">Input</div>
                <div id="summaryInput" class="summary-value"></div>
              </div>
              <div class="summary-row">
                <div class="summary-label">Images</div>
                <div id="summaryImages" class="summary-value"></div>
              </div>
            </section>

            <div class="slides-nav" id="slidesNav"></div>
          </div>
        </aside>

        <section class="workspace">
          <section class="panel">
            <div class="panel-head">
              <h2>Selected Slide</h2>
              <div class="panel-sub" id="selectedSlideMeta">Slide 01</div>
            </div>
            <div class="preview-panel-body">
              <div class="preview-shell">
                <div>
                  <div class="preview-toolbar">
                    <strong>Live Preview</strong>
                    <span>Final render source</span>
                  </div>
                  <div class="preview-frame-wrap">
                    <iframe id="previewFrame" class="preview-frame" title="Live preview"></iframe>
                  </div>
                  <div class="preview-note">Ako promijeniš naslov, layout, sliku ili crop fokus, preview se automatski rerendera istim HTML-om koji koristi generator za finalne PNG slideove.</div>
                </div>

                <div class="panel" style="background:transparent;box-shadow:none;">
                  <div class="panel-head">
                    <h2>Inspector</h2>
                    <div class="panel-sub">Content + framing</div>
                  </div>
                  <div class="panel-body inspector-card">
                    <div class="field">
                      <label>Title</label>
                      <textarea id="slideTitle"></textarea>
                    </div>
                    <div class="field">
                      <label>Body</label>
                      <textarea id="slideBody"></textarea>
                    </div>
                    <div class="split">
                      <div class="field">
                        <label>Highlight</label>
                        <input id="slideHighlight" />
                      </div>
                      <div class="field">
                        <label>CTA</label>
                        <input id="slideCta" />
                      </div>
                    </div>
                    <div class="split">
                      <div class="field">
                        <label>Layout</label>
                        <select id="slideLayout">
                          <option value="1">Layout 1</option>
                          <option value="2">Layout 2</option>
                          <option value="3">Layout 3</option>
                          <option value="4">Layout 4</option>
                          <option value="5">Layout 5</option>
                        </select>
                      </div>
                      <div class="field">
                        <label>Image</label>
                        <select id="slideImage"></select>
                      </div>
                    </div>
                    <div class="field">
                      <label>X Focus</label>
                      <input id="focusX" type="range" min="0" max="100" step="1" value="50" />
                    </div>
                    <div class="field">
                      <label>Y Focus</label>
                      <input id="focusY" type="range" min="0" max="100" step="1" value="50" />
                    </div>
                    <div class="hint" id="focusHint">50% / 50%</div>
                    <div class="hint" id="slideQuality">Quality checks: clean.</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <h2>Generated Output</h2>
              <div class="panel-sub">Current render set</div>
            </div>
            <div class="panel-body">
              <div id="generatedGrid" class="generated-grid"></div>
            </div>
          </section>
        </section>
      </section>
    </main>

    <div id="previewModal" class="modal">
      <div class="modal-inner">
        <img id="previewModalImg" alt="Generated slide" />
        <div class="modal-controls">
          <button id="prevOutputBtn">Prev</button>
          <div id="previewModalIndex" class="modal-index">Slide 01 / 10</div>
          <div style="display:flex;gap:8px;">
            <button id="nextOutputBtn">Next</button>
            <button id="closeOutputBtn">Close</button>
          </div>
        </div>
      </div>
    </div>

    <script>
      const state = {
        images: [],
        slides: Array.from({ length: 10 }, (_, i) => ({
          title: '',
          body: '',
          highlight: '',
          cta: '',
          layout: (i % 5) + 1,
          imageIndex: 0,
          focusX: 50,
          focusY: 50,
        })),
        selectedSlide: 0,
        generatedSlides: [],
        generatedIndex: 0,
      };

      const els = {
        brand: document.getElementById('brand'),
        website: document.getElementById('website'),
        outDir: document.getElementById('outDir'),
        inputPath: document.getElementById('inputPath'),
        slidesText: document.getElementById('slidesText'),
        images: document.getElementById('images'),
        syncSlidesBtn: document.getElementById('syncSlidesBtn'),
        generateBtn: document.getElementById('generateBtn'),
        previewBtn: document.getElementById('previewBtn'),
        downloadBtn: document.getElementById('downloadBtn'),
        status: document.getElementById('status'),
        summary: document.getElementById('summary'),
        summaryOut: document.getElementById('summaryOut'),
        summaryInput: document.getElementById('summaryInput'),
        summaryImages: document.getElementById('summaryImages'),
        slidesNav: document.getElementById('slidesNav'),
        selectedSlideMeta: document.getElementById('selectedSlideMeta'),
        previewFrame: document.getElementById('previewFrame'),
        slideTitle: document.getElementById('slideTitle'),
        slideBody: document.getElementById('slideBody'),
        slideHighlight: document.getElementById('slideHighlight'),
        slideCta: document.getElementById('slideCta'),
        slideLayout: document.getElementById('slideLayout'),
        slideImage: document.getElementById('slideImage'),
        focusX: document.getElementById('focusX'),
        focusY: document.getElementById('focusY'),
        focusHint: document.getElementById('focusHint'),
        slideQuality: document.getElementById('slideQuality'),
        generatedGrid: document.getElementById('generatedGrid'),
        previewModal: document.getElementById('previewModal'),
        previewModalImg: document.getElementById('previewModalImg'),
        previewModalIndex: document.getElementById('previewModalIndex'),
        prevOutputBtn: document.getElementById('prevOutputBtn'),
        nextOutputBtn: document.getElementById('nextOutputBtn'),
        closeOutputBtn: document.getElementById('closeOutputBtn'),
      };

      const toDataUrl = (file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      function escapeHtml(value = '') {
        return String(value)
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;')
          .replaceAll('>', '&gt;')
          .replaceAll('"', '&quot;')
          .replaceAll("'", '&#39;');
      }

      function setStatus(message, kind) {
        els.status.className = 'status ' + kind;
        els.status.textContent = message;
      }

      function compactTitleForNav(title) {
        const clean = String(title || '').replace(/\\s+/g, ' ').trim();
        if (!clean) return 'Untitled slide';
        const words = clean.split(' ');
        if (words.length <= 8) return clean;
        return words.slice(0, 8).join(' ') + '…';
      }

      function normalizeSpaces(value) {
        return String(value || '').replace(/\\s+/g, ' ').trim();
      }

      function applyCopyGuardrails(title, body) {
        const MAX_TITLE_WORDS = 10;
        let nextTitle = normalizeSpaces(title);
        let nextBody = normalizeSpaces(body);
        const words = nextTitle.split(' ').filter(Boolean);
        if (words.length > MAX_TITLE_WORDS) {
          const head = words.slice(0, MAX_TITLE_WORDS).join(' ');
          const overflow = words.slice(MAX_TITLE_WORDS).join(' ');
          nextTitle = head;
          nextBody = normalizeSpaces(overflow + ' ' + nextBody);
        }
        return { title: nextTitle, body: nextBody };
      }

      function evaluateSlideQuality(slide) {
        const warnings = [];
        const title = normalizeSpaces(slide.title);
        const body = normalizeSpaces(slide.body);
        const titleWords = title.split(' ').filter(Boolean).length;
        if (titleWords > 10) warnings.push('Title too long');
        if (title.length > 72) warnings.push('Title characters high');
        if (body.length > 220) warnings.push('Body too long');
        return warnings;
      }

      function imageAt(index) {
        if (!state.images.length) return null;
        return state.images[((index % state.images.length) + state.images.length) % state.images.length];
      }

      function syncSlidesFromTextarea() {
        const blocks = String(els.slidesText.value || '')
          .trim()
          .split(/\\n\\s*\\n+/)
          .map((part) => part.trim())
          .filter(Boolean);

        for (let i = 0; i < 10; i += 1) {
          const block = blocks[i] || '';
          let title = block;
          let body = '';
          const breakMatch = block.match(/[.!?]\\s+/);
          if (breakMatch) {
            const idx = (breakMatch.index || 0) + breakMatch[0].length;
            title = block.slice(0, idx).trim();
            body = block.slice(idx).trim();
          }
          const guarded = applyCopyGuardrails(title, body);
          title = guarded.title;
          body = guarded.body;
          const words = title.split(/\\s+/).filter(Boolean);
          const lastWord = (words[words.length - 1] || '').replace(/[.,!?;:()"']/g, '');
          state.slides[i] = {
            ...state.slides[i],
            title,
            body,
            highlight: lastWord.length >= 5 ? lastWord : state.slides[i].highlight,
          };
        }
        renderAll();
      }

      function renderSlidesNav() {
        els.slidesNav.innerHTML = '';
        state.slides.forEach((slide, index) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'slide-tab' + (state.selectedSlide === index ? ' active' : '');
          const warningCount = evaluateSlideQuality(slide).length;
          const warningBadge = warningCount > 0
            ? '<span class="slide-tab-warn" title="Slide quality warnings">' + warningCount + '</span>'
            : '';
          button.innerHTML =
            '<div class="slide-tab-top"><div class="slide-tab-index">Slide ' + String(index + 1).padStart(2, '0') + '</div>' + warningBadge + '</div>' +
            '<div class="slide-tab-title">' + escapeHtml(compactTitleForNav(slide.title)) + '</div>';
          button.addEventListener('click', () => {
            state.selectedSlide = index;
            renderAll();
          });
          els.slidesNav.appendChild(button);
        });
      }

      function renderImageSelect() {
        els.slideImage.innerHTML = '';
        if (!state.images.length) {
          const option = document.createElement('option');
          option.value = '0';
          option.textContent = 'No uploaded images';
          els.slideImage.appendChild(option);
          return;
        }
        state.images.forEach((image, index) => {
          const option = document.createElement('option');
          option.value = String(index);
          option.textContent = 'Image ' + String(index + 1).padStart(2, '0');
          els.slideImage.appendChild(option);
        });
      }

      function renderInspector() {
        const slide = state.slides[state.selectedSlide];
        els.selectedSlideMeta.textContent = 'Slide ' + String(state.selectedSlide + 1).padStart(2, '0');
        els.slideTitle.value = slide.title;
        els.slideBody.value = slide.body;
        els.slideHighlight.value = slide.highlight;
        els.slideCta.value = slide.cta;
        els.slideLayout.value = String(slide.layout);
        els.slideImage.value = String(slide.imageIndex);
        els.focusX.value = String(slide.focusX);
        els.focusY.value = String(slide.focusY);
        els.focusHint.textContent = slide.focusX + '% / ' + slide.focusY + '%';
        const warnings = evaluateSlideQuality(slide);
        if (warnings.length === 0) {
          els.slideQuality.className = 'hint';
          els.slideQuality.textContent = 'Quality checks: clean.';
        } else {
          els.slideQuality.className = 'hint warn';
          els.slideQuality.textContent = 'Quality checks: ' + warnings.join(' • ');
        }
      }

      let previewRequestId = 0;
      let previewTimer = null;

      async function refreshPreview() {
        const slide = state.slides[state.selectedSlide];
        const requestId = ++previewRequestId;
        const payload = {
          brand: els.brand.value,
          website: els.website.value,
          images: state.images.map((image) => ({ name: image.name, dataUrl: image.dataUrl })),
          slideIndex: state.selectedSlide,
          slide: {
            title: slide.title,
            body: slide.body,
            highlight: slide.highlight,
            cta: slide.cta,
            layout: slide.layout,
            imageIndex: slide.imageIndex,
            imagePosition: slide.focusX + '% ' + slide.focusY + '%',
          },
        };

        try {
          const res = await fetch('/preview-render', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Preview render failed.');
          if (requestId !== previewRequestId) return;
          els.previewFrame.srcdoc = data.html || '';
        } catch (error) {
          if (requestId !== previewRequestId) return;
          els.previewFrame.srcdoc = '<!doctype html><html><body style="margin:0;background:#0f0a08;color:#f7f2ea;font-family:sans-serif;display:grid;place-items:center;height:100vh;">' +
            escapeHtml(error.message || String(error)) +
            '</body></html>';
        }
      }

      function schedulePreview() {
        clearTimeout(previewTimer);
        previewTimer = window.setTimeout(refreshPreview, 120);
      }

      function renderGeneratedGrid() {
        els.generatedGrid.innerHTML = '';
        if (!state.generatedSlides.length) {
          els.generatedGrid.innerHTML = '<div class="hint">Generate carousel to see output preview.</div>';
          return;
        }
        state.generatedSlides.forEach((slide, index) => {
          const card = document.createElement('div');
          card.className = 'generated-card';
          card.innerHTML = '<img alt=""><small></small>';
          card.querySelector('img').src = slide.url;
          card.querySelector('img').alt = slide.name;
          card.querySelector('small').textContent = slide.name;
          card.addEventListener('click', () => {
            state.generatedIndex = index;
            openOutputPreview();
          });
          els.generatedGrid.appendChild(card);
        });
      }

      function renderAll() {
        renderSlidesNav();
        renderImageSelect();
        renderInspector();
        renderGeneratedGrid();
        schedulePreview();
      }

      function currentGeneratedSlide() {
        if (!state.generatedSlides.length) return null;
        const idx = ((state.generatedIndex % state.generatedSlides.length) + state.generatedSlides.length) % state.generatedSlides.length;
        state.generatedIndex = idx;
        return state.generatedSlides[idx];
      }

      function openOutputPreview() {
        const slide = currentGeneratedSlide();
        if (!slide) return;
        els.previewModalImg.src = slide.url;
        els.previewModalIndex.textContent = 'Slide ' + String(state.generatedIndex + 1).padStart(2, '0') + ' / ' + String(state.generatedSlides.length).padStart(2, '0');
        els.previewModal.classList.add('show');
      }

      function closeOutputPreview() {
        els.previewModal.classList.remove('show');
      }

      els.syncSlidesBtn.addEventListener('click', syncSlidesFromTextarea);

      els.images.addEventListener('change', async () => {
        const files = Array.from(els.images.files || []);
        state.images = await Promise.all(files.map(async (file) => ({
          name: file.name,
          dataUrl: await toDataUrl(file),
        })));
        state.slides.forEach((slide, index) => {
          if (slide.imageIndex >= state.images.length) slide.imageIndex = state.images.length ? index % state.images.length : 0;
        });
        renderAll();
      });

      els.slideTitle.addEventListener('input', () => {
        state.slides[state.selectedSlide].title = els.slideTitle.value;
        renderAll();
      });
      els.slideBody.addEventListener('input', () => {
        state.slides[state.selectedSlide].body = els.slideBody.value;
        renderAll();
      });
      els.slideHighlight.addEventListener('input', () => {
        state.slides[state.selectedSlide].highlight = els.slideHighlight.value;
        renderAll();
      });
      els.slideCta.addEventListener('input', () => {
        state.slides[state.selectedSlide].cta = els.slideCta.value;
        renderAll();
      });
      els.slideLayout.addEventListener('change', () => {
        state.slides[state.selectedSlide].layout = Number(els.slideLayout.value);
        renderAll();
      });
      els.slideImage.addEventListener('change', () => {
        state.slides[state.selectedSlide].imageIndex = Number(els.slideImage.value || 0);
        renderAll();
      });
      els.focusX.addEventListener('input', () => {
        state.slides[state.selectedSlide].focusX = Number(els.focusX.value);
        renderInspector();
        schedulePreview();
      });
      els.focusY.addEventListener('input', () => {
        state.slides[state.selectedSlide].focusY = Number(els.focusY.value);
        renderInspector();
        schedulePreview();
      });

      els.generateBtn.addEventListener('click', async () => {
        if (state.images.length === 0) {
          setStatus('Upload at least 1 image first.', 'err');
          return;
        }

        const payload = {
          brand: els.brand.value,
          website: els.website.value,
          outDir: els.outDir.value,
          inputPath: els.inputPath.value,
          images: state.images.map((image) => ({ name: image.name, dataUrl: image.dataUrl })),
          slides: state.slides.map((slide) => ({
            title: slide.title,
            body: slide.body,
            highlight: slide.highlight,
            cta: slide.cta,
            layout: slide.layout,
            imageIndex: slide.imageIndex,
            imagePosition: slide.focusX + '% ' + slide.focusY + '%',
          })),
        };

        setStatus('Generating carousel...', 'info');
        els.summary.hidden = true;
        els.previewBtn.hidden = true;
        els.downloadBtn.hidden = true;

        try {
          const res = await fetch('/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Generation failed.');

          state.generatedSlides = Array.isArray(data.slides) ? data.slides : [];
          state.generatedIndex = 0;
          els.summary.hidden = false;
          els.summaryOut.textContent = data.outDir || '';
          els.summaryInput.textContent = data.inputPath || '';
          els.summaryImages.textContent = data.imagesDir || '';
          if (data.downloadUrl) {
            els.downloadBtn.href = data.downloadUrl;
            els.downloadBtn.hidden = false;
          }
          els.previewBtn.hidden = state.generatedSlides.length === 0;
          renderGeneratedGrid();
          setStatus(data.message || 'Carousel generated successfully.', 'ok');
        } catch (error) {
          setStatus(error.message || String(error), 'err');
        }
      });

      els.previewBtn.addEventListener('click', openOutputPreview);
      els.closeOutputBtn.addEventListener('click', closeOutputPreview);
      els.prevOutputBtn.addEventListener('click', () => {
        state.generatedIndex -= 1;
        openOutputPreview();
      });
      els.nextOutputBtn.addEventListener('click', () => {
        state.generatedIndex += 1;
        openOutputPreview();
      });
      els.previewModal.addEventListener('click', (event) => {
        if (event.target === els.previewModal) closeOutputPreview();
      });
      document.addEventListener('keydown', (event) => {
        if (!els.previewModal.classList.contains('show')) return;
        if (event.key === 'Escape') closeOutputPreview();
        if (event.key === 'ArrowLeft') {
          state.generatedIndex -= 1;
          openOutputPreview();
        }
        if (event.key === 'ArrowRight') {
          state.generatedIndex += 1;
          openOutputPreview();
        }
      });

      renderAll();
      setStatus('Paste 10 paragraphs, click Sync Slides, then refine the selected slide and generate.', 'info');
    </script>
  </body>
</html>`;
}

async function handleAsset(url, res) {
  const raw = url.searchParams.get('path');
  if (!raw) return sendJson(res, 400, { error: 'Missing path.' });
  const abs = path.resolve(raw);
  if (!isInsideRoot(abs)) return sendJson(res, 403, { error: 'Forbidden path.' });
  const data = await fs.readFile(abs);
  res.writeHead(200, { 'Content-Type': mimeFromExt(abs), 'Cache-Control': 'no-store' });
  res.end(data);
}

async function handleDownload(url, res) {
  const outDirRaw = url.searchParams.get('outDir');
  if (!outDirRaw) return sendJson(res, 400, { error: 'Missing outDir.' });
  const outDir = path.resolve(outDirRaw);
  if (!isInsideRoot(outDir)) return sendJson(res, 403, { error: 'Forbidden path.' });
  const slides = await listSlides(outDir);
  if (slides.length === 0) return sendJson(res, 404, { error: 'No slide PNG files found.' });

  const zipPath = path.join(os.tmpdir(), `maison-carousel-${Date.now()}.zip`);
  await zipFiles(zipPath, slides);
  const buf = await fs.readFile(zipPath);
  res.writeHead(200, {
    'Content-Type': 'application/zip',
    'Content-Disposition': 'attachment; filename="maison-carousel.zip"',
    'Content-Length': String(buf.length),
  });
  res.end(buf);
}

async function handleGenerate(req, res) {
  try {
    const bodyRaw = await readBody(req);
    const body = JSON.parse(bodyRaw || '{}');

    const brand = String(body.brand || 'Maison de MS').trim();
    const website = String(body.website || 'www.maisondems.com').trim();
    const outDir = path.resolve(ROOT, String(body.outDir || DEFAULT_OUT_DIR).trim());
    const inputPath = path.resolve(ROOT, String(body.inputPath || DEFAULT_TEXT_PATH).trim());
    const images = Array.isArray(body.images) ? body.images : [];
    const slidePayload = Array.isArray(body.slides) ? body.slides : [];

    if (!isInsideRoot(outDir) || !isInsideRoot(inputPath)) {
      return sendJson(res, 403, { error: 'Paths must stay inside project folder.' });
    }

    if (slidePayload.length !== 10) {
      return sendJson(res, 400, { error: `Expected exactly 10 slides, received ${slidePayload.length}.` });
    }

    if (images.length === 0) {
      return sendJson(res, 400, { error: 'Upload at least 1 image.' });
    }

    const runId = new Date().toISOString().replace(/[:.]/g, '-');
    const imagesDir = path.join(UPLOAD_BASE_DIR, runId);
    await fs.mkdir(imagesDir, { recursive: true });

    const savedImages = [];
    for (let i = 0; i < images.length; i += 1) {
      const image = images[i];
      if (!image?.dataUrl) continue;
      const { mime, base64 } = parseDataUrl(image.dataUrl);
      const ext = extFromMime(mime) || path.extname(String(image.name || ''));
      const base = sanitizeFilename(path.basename(String(image.name || `image-${i + 1}`), path.extname(String(image.name || ''))));
      const filename = `${String(i + 1).padStart(2, '0')}-${base}${ext || '.png'}`;
      const fullPath = path.join(imagesDir, filename);
      await fs.writeFile(fullPath, Buffer.from(base64, 'base64'));
      savedImages.push(path.relative(ROOT, fullPath));
    }

    const slides = slidePayload.map((slide, index) => {
      const imageIndex = Number.isFinite(Number(slide.imageIndex)) ? Number(slide.imageIndex) : 0;
      const image = savedImages.length ? savedImages[((imageIndex % savedImages.length) + savedImages.length) % savedImages.length] : '';
      return {
        title: String(slide.title || '').trim(),
        body: String(slide.body || '').trim(),
        highlight: String(slide.highlight || '').trim(),
        cta: String(slide.cta || '').trim(),
        layout: Number(slide.layout || ((index % 5) + 1)),
        image,
        imagePosition: String(slide.imagePosition || '50% 50%').trim(),
      };
    });

    await fs.mkdir(path.dirname(inputPath), { recursive: true });
    await fs.writeFile(inputPath, JSON.stringify({ brand, website, imagePool: savedImages, slides }, null, 2), 'utf8');

    await fs.mkdir(outDir, { recursive: true });
    await runGenerator(inputPath, outDir);

    const generated = await listSlides(outDir);
    return sendJson(res, 200, {
      message: 'Carousel generated successfully.',
      outDir,
      inputPath,
      imagesDir,
      slides: generated.map((abs) => ({ name: path.basename(abs), url: toAssetUrl(abs) })),
      downloadUrl: `/download?outDir=${encodeURIComponent(outDir)}`,
    });
  } catch (err) {
    return sendJson(res, 500, { error: err instanceof Error ? err.message : String(err) });
  }
}

async function handlePreviewRender(req, res) {
  try {
    const bodyRaw = await readBody(req);
    const body = JSON.parse(bodyRaw || '{}');
    const html = buildPreviewDocument(body);
    return sendJson(res, 200, { html });
  } catch (err) {
    return sendJson(res, 500, { error: err instanceof Error ? err.message : String(err) });
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (!req.url) return sendJson(res, 404, { error: 'Not found' });
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (req.method === 'GET' && url.pathname === '/') return sendHtml(res, htmlPage());
    if (req.method === 'GET' && url.pathname === '/health') return sendJson(res, 200, { ok: true });
    if (req.method === 'GET' && url.pathname === '/asset') return handleAsset(url, res);
    if (req.method === 'GET' && url.pathname === '/download') return handleDownload(url, res);
    if (req.method === 'POST' && url.pathname === '/preview-render') return handlePreviewRender(req, res);
    if (req.method === 'POST' && url.pathname === '/generate') return handleGenerate(req, res);
    return sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    return sendJson(res, 500, { error: err instanceof Error ? err.message : String(err) });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Carousel Studio running at http://${HOST}:${PORT}`);
});
