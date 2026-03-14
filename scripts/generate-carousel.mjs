#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const WIDTH = 1080;
const HEIGHT = 1350;
const REQUIRED_SLIDES = 10;
const TITLE_WORD_SOFT_LIMIT = 10;
const TITLE_CHAR_SOFT_LIMIT = 72;
const BODY_CHAR_SOFT_LIMIT = 220;

const STOPWORDS = new Set([
  'i', 'u', 'na', 'od', 'do', 'za', 'je', 'su', 'se', 'uz', 'sa', 'ali', 'to',
  'koji', 'koja', 'koje', 'ova', 'ovaj', 'ovo', 'taj', 'ta', 'te'
]);

const MAISON_IMAGE_CANDIDATES = [
  'public/images/hero.webp',
  'public/images/founder.webp',
  'public/images/serum.webp',
  'public/images/cream.webp',
  'public/images/MS-Serum.png',
  'public/images/MS-Cream.png',
  'public/images/MaisonSerum.png',
  'public/images/MaisonCreme.png',
  'public/images/Limited-V2.png',
  'public/images/founder-original.png'
];

function parseArgs(argv) {
  const args = { requireTen: true };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--input' || arg === '-i') args.input = argv[++i];
    else if (arg === '--out' || arg === '-o') args.out = argv[++i];
    else if (arg === '--images-dir') args.imagesDir = argv[++i];
    else if (arg === '--texts') args.texts = argv[++i];
    else if (arg === '--allow-any-count') args.requireTen = false;
    else if (arg === '--help' || arg === '-h') args.help = true;
  }
  return args;
}

function usage() {
  return `
Usage:
  node scripts/generate-carousel.mjs --input <file.json> --out <output-dir>
  node scripts/generate-carousel.mjs --texts <slides.txt|slides.json> --images-dir <folder> --out <output-dir>

Generates:
  - premium Maison-branded carousel images (PNG only)
  - editorial layouts (10 slides by default)
  - auto photo direction from local brand assets

Input format:
{
  "brand": "Maison de MS",
  "website": "www.maisondems.com",
  "slides": [
    "Slide text 1",
    "Slide text 2"
  ]
}

TXT texts format:
  - One slide per paragraph (separated by empty line)
  - Example:
      Kruna koja se ne nasljeđuje, već zaslužuje.

      Luksuz nije status. Luksuz je standard koji biraš svaki dan.

Advanced optional fields:
{
  "eyebrow": "Banja Luka • 2026",
  "imagePool": ["public/images/hero.webp", "..."],
  "slides": [
    {
      "text": "Main text",
      "title": "Optional title override",
      "body": "Optional body override",
      "highlight": "Optional highlighted phrase",
      "eyebrow": "Optional eyebrow",
      "cta": "Optional CTA",
      "image": "public/images/hero.webp",
      "layout": 1
    }
  ]
}
`;
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normalizeWhitespace(value = '') {
  return String(value).replace(/\s+/g, ' ').trim();
}

function normalizeImageRef(imagePath) {
  if (!imagePath) return '';
  return String(imagePath).trim();
}

function mimeTypeForImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.gif') return 'image/gif';
  return 'application/octet-stream';
}

async function materializeImageSrc(imageRef) {
  if (!imageRef) return '';
  if (/^https?:\/\//i.test(imageRef)) return imageRef;
  const abs = path.resolve(process.cwd(), imageRef);
  const buf = await fs.readFile(abs);
  const mime = mimeTypeForImage(abs);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

async function pathExists(targetPath) {
  try {
    await fs.access(path.resolve(process.cwd(), targetPath));
    return true;
  } catch {
    return false;
  }
}

async function resolveImagePool(inputPool) {
  const candidates = Array.isArray(inputPool) && inputPool.length > 0 ? inputPool : MAISON_IMAGE_CANDIDATES;
  const resolved = [];
  for (const item of candidates) {
    if (typeof item !== 'string' || item.trim() === '') continue;
    if (/^https?:\/\//i.test(item)) {
      resolved.push(item.trim());
      continue;
    }
    if (await pathExists(item.trim())) resolved.push(item.trim());
  }
  return resolved;
}

async function loadImagePoolFromDir(imagesDir) {
  if (!imagesDir) return [];
  const absDir = path.resolve(process.cwd(), imagesDir);
  const entries = await fs.readdir(absDir, { withFileTypes: true });
  const allowed = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => allowed.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((name) => path.join(imagesDir, name));
}

async function loadSlidesFromTextsFile(textsPath) {
  if (!textsPath) return [];
  const absPath = path.resolve(process.cwd(), textsPath);
  const ext = path.extname(absPath).toLowerCase();
  const raw = await fs.readFile(absPath, 'utf8');

  if (ext === '.json') {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (Array.isArray(parsed.slides)) return parsed.slides;
    throw new Error('Texts JSON must be an array or contain a "slides" array.');
  }

  return raw
    .split(/\n\s*\n+/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function pickHighlightPhrase(title) {
  const clean = normalizeWhitespace(title);
  if (!clean) return '';
  const words = clean.split(' ');
  for (let i = words.length - 1; i >= 0; i -= 1) {
    const raw = words[i].replace(/[.,!?;:()"']/g, '');
    const word = raw.toLowerCase();
    if (raw.length >= 5 && !STOPWORDS.has(word)) return raw;
  }
  return '';
}

function splitText(text = '') {
  const raw = String(text).trim();
  if (!raw) return { title: '', body: '' };

  if (raw.includes('\n')) {
    const [first, ...rest] = raw.split('\n').map((s) => s.trim()).filter(Boolean);
    return { title: first ?? '', body: rest.join(' ') };
  }

  const sentenceBreak = raw.match(/[.!?]\s+/);
  if (!sentenceBreak) return { title: raw, body: '' };

  const idx = (sentenceBreak.index ?? 0) + sentenceBreak[0].length;
  return {
    title: raw.slice(0, idx).trim(),
    body: raw.slice(idx).trim(),
  };
}

function rebalanceCopy(title, body) {
  const warnings = [];
  let nextTitle = normalizeWhitespace(title);
  let nextBody = normalizeWhitespace(body);

  const titleWords = nextTitle.split(' ').filter(Boolean);
  if (titleWords.length > TITLE_WORD_SOFT_LIMIT) {
    const head = titleWords.slice(0, TITLE_WORD_SOFT_LIMIT).join(' ');
    const overflow = titleWords.slice(TITLE_WORD_SOFT_LIMIT).join(' ');
    nextTitle = head;
    nextBody = normalizeWhitespace(`${overflow} ${nextBody}`);
    warnings.push(`Title had ${titleWords.length} words; rebalanced to ${TITLE_WORD_SOFT_LIMIT} words.`);
  }

  if (nextTitle.length > TITLE_CHAR_SOFT_LIMIT) {
    warnings.push(`Title is long (${nextTitle.length} chars).`);
  }
  if (nextBody.length > BODY_CHAR_SOFT_LIMIT) {
    warnings.push(`Body is long (${nextBody.length} chars).`);
  }

  return { title: nextTitle, body: nextBody, warnings };
}

function computeSizes(title, body, layout) {
  const tLen = title.length;
  const tWords = title.split(' ').filter(Boolean).length;
  const bLen = body.length;

  let titleSize = 92;
  if (layout === 2 || layout === 3) titleSize = 72;
  if (layout === 4) titleSize = 64;
  if (layout === 5) titleSize = 84;

  if (tWords > 7) titleSize -= 4;
  if (tWords > 9) titleSize -= 5;
  if (tWords > 11) titleSize -= 6;
  if (tLen > 55) titleSize -= 4;
  if (tLen > 80) titleSize -= 6;
  if (tLen > 110) titleSize -= 6;
  titleSize = Math.max(layout === 4 ? 52 : 58, titleSize);

  let bodySize = 24;
  if (layout === 2 || layout === 3) bodySize = 21;
  if (layout === 4) bodySize = 20;
  if (layout === 5) bodySize = 22;
  if (bLen > 120) bodySize -= 2;
  if (bLen > 180) bodySize -= 2;
  if (bLen > 240) bodySize -= 1;
  bodySize = Math.max(22, bodySize);

  return { titleSize, bodySize };
}

function buildSlide(rawSlide, index, defaults) {
  const source = typeof rawSlide === 'string' ? { text: rawSlide } : (rawSlide ?? {});
  const parsed = splitText(source.text ?? '');
  const initialTitle = normalizeWhitespace(source.title ?? parsed.title ?? source.text ?? '');
  const initialBody = normalizeWhitespace(source.body ?? parsed.body ?? '');
  const rebalanced = rebalanceCopy(initialTitle, initialBody);
  const title = rebalanced.title;
  const body = rebalanced.body;
  const highlight = normalizeWhitespace(source.highlight ?? pickHighlightPhrase(title));
  const layout = Number.isFinite(source.layout) ? Math.max(1, Math.min(5, Number(source.layout))) : ((index % 5) + 1);

  const pool = defaults.imagePool ?? [];
  const poolImage = pool.length > 0 ? pool[index % pool.length] : '';
  const image = normalizeImageRef(source.image ?? defaults.defaultImage ?? poolImage);
  const { titleSize, bodySize } = computeSizes(title, body, layout);
  const imagePosition = normalizeWhitespace(source.imagePosition ?? '50% 50%');
  return {
    eyebrow: normalizeWhitespace(source.eyebrow ?? defaults.eyebrow ?? 'Banja Luka • 2026'),
    title,
    body,
    highlight,
    cta: normalizeWhitespace(source.cta ?? ''),
    footerLeft: normalizeWhitespace(source.footerLeft ?? defaults.website ?? ''),
    footerRight: normalizeWhitespace(source.footerRight ?? 'Maison de MS'),
    brand: normalizeWhitespace(defaults.brand ?? 'Maison de MS'),
    image,
    imagePosition,
    layout,
    titleSize,
    bodySize,
    warnings: rebalanced.warnings,
  };
}

function fontFaceCss(fontResolver = (fontPath) => `file://${fontPath}`) {
  const montserrat300 = fontResolver(path.resolve(process.cwd(), 'node_modules/@fontsource/montserrat/files/montserrat-latin-300-normal.woff2'));
  const montserrat400 = fontResolver(path.resolve(process.cwd(), 'node_modules/@fontsource/montserrat/files/montserrat-latin-400-normal.woff2'));
  const montserrat500 = fontResolver(path.resolve(process.cwd(), 'node_modules/@fontsource/montserrat/files/montserrat-latin-500-normal.woff2'));
  const cormorant400 = fontResolver(path.resolve(process.cwd(), 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2'));
  const cormorant400i = fontResolver(path.resolve(process.cwd(), 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2'));
  const cormorant600 = fontResolver(path.resolve(process.cwd(), 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2'));

  return `
    @font-face { font-family: "Montserrat"; src: url("${montserrat300}") format("woff2"); font-weight: 300; font-style: normal; font-display: swap; }
    @font-face { font-family: "Montserrat"; src: url("${montserrat400}") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }
    @font-face { font-family: "Montserrat"; src: url("${montserrat500}") format("woff2"); font-weight: 500; font-style: normal; font-display: swap; }
    @font-face { font-family: "Cormorant Garamond"; src: url("${cormorant400}") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }
    @font-face { font-family: "Cormorant Garamond"; src: url("${cormorant400i}") format("woff2"); font-weight: 400; font-style: italic; font-display: swap; }
    @font-face { font-family: "Cormorant Garamond"; src: url("${cormorant600}") format("woff2"); font-weight: 600; font-style: normal; font-display: swap; }
  `;
}

function decorateTitle(title, highlight) {
  let titleHtml = escapeHtml(title);
  if (!highlight) return titleHtml;

  const lowerTitle = title.toLowerCase();
  const lowerHighlight = highlight.toLowerCase();
  const start = lowerTitle.lastIndexOf(lowerHighlight);
  if (start >= 0) {
    const before = escapeHtml(title.slice(0, start));
    const mid = escapeHtml(title.slice(start, start + highlight.length));
    const after = escapeHtml(title.slice(start + highlight.length));
    return `${before}<span class="highlight">${mid}</span>${after}`;
  }
  return `${escapeHtml(title)} <span class="highlight">${escapeHtml(highlight)}</span>`;
}

function buildSlideHtml(slide, slideIndex, totalSlides, options = {}) {
  const fontResolver = typeof options.fontResolver === 'function'
    ? options.fontResolver
    : (fontPath) => `file://${fontPath}`;
  const titleHtml = decorateTitle(normalizeWhitespace(slide.title), normalizeWhitespace(slide.highlight));
  const body = escapeHtml(slide.body);
  const eyebrow = escapeHtml(slide.eyebrow);
  const cta = escapeHtml(slide.cta);
  const footerLeft = escapeHtml(slide.footerLeft);
  const footerRight = escapeHtml(slide.footerRight);
  const brand = escapeHtml(slide.brand);
  const slideNum = String(slideIndex + 1).padStart(2, '0');
  const totalNum = String(totalSlides).padStart(2, '0');

  const hasImage = Boolean(slide.image);
  const imageStyle = hasImage ? `style="background-image:url('${slide.image}');"` : '';
  const imagePosition = escapeHtml(slide.imagePosition || '50% 50%');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${WIDTH}, initial-scale=1.0" />
    <style>
      ${fontFaceCss(fontResolver)}
      :root {
        --maison-dark: #0F0A08;
        --maison-charcoal: #1C120F;
        --maison-surface: #15100E;
        --maison-overlay: #0F0C0A;
        --maison-gold: #E6C68B;
        --maison-gold-dim: #9C7A48;
        --maison-amber: #D48C45;
        --maison-cream: #F7F2EA;
        --maison-cream-bright: #FFF0D4;
        --maison-stone: #A89F91;
      }

      * { box-sizing: border-box; }
      html, body {
        width: ${WIDTH}px;
        height: ${HEIGHT}px;
        margin: 0;
        background: var(--maison-dark);
      }

      .slide {
        position: relative;
        width: ${WIDTH}px;
        height: ${HEIGHT}px;
        overflow: hidden;
        color: var(--maison-cream);
        font-family: "Montserrat", sans-serif;
        background: var(--maison-dark);
      }

      .bg-grad {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(1300px 800px at 88% 4%, rgba(230,198,139,0.12), transparent 72%),
          radial-gradient(1200px 760px at -14% 96%, rgba(212,140,69,0.15), transparent 76%),
          linear-gradient(160deg, #130D0B 0%, #0F0A08 42%, #0B0706 100%);
      }

      .bg-photo {
        position: absolute;
        inset: 0;
        opacity: 0.18;
        background-size: cover;
        background-position: ${imagePosition};
        filter: saturate(0.6) contrast(1.1);
        transform: scale(1.04);
      }

      .bg-noise {
        position: absolute;
        inset: 0;
        opacity: 0.22;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        mix-blend-mode: overlay;
        pointer-events: none;
      }

      .bg-mask {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at center, transparent 18%, rgba(15,10,8,0.76) 92%),
          linear-gradient(180deg, rgba(15,10,8,0.38) 0%, rgba(15,10,8,0.85) 100%);
      }

      .page-border {
        position: absolute;
        inset: 18px;
        border: 1px solid rgba(230,198,139,0.15);
        border-radius: 4px;
        z-index: 10;
        pointer-events: none;
      }


      .content {
        position: relative;
        z-index: 2;
        height: 100%;
        padding: 66px 72px;
        display: grid;
        grid-template-rows: auto 1fr auto;
        gap: 28px;
      }

      header.top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        min-height: 44px; /* Maintain height when arrow is hidden */
      }

      .eyebrow-wrap {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .eyebrow-line {
        width: 52px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(230,198,139,0.62), transparent);
      }

      .eyebrow {
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.30em;
        color: rgba(230,198,139,0.92);
        font-weight: 500;
      }

      .brand-arrow {
        color: rgba(230,198,139,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        border: 1px solid rgba(230,198,139,0.25);
        border-radius: 50%;
        background: rgba(230,198,139,0.03);
      }

      .main {
        align-self: center;
        display: grid;
        min-height: 780px;
      }

      .copy {
        align-self: center;
      }

      .title {
        margin: 0;
        font-family: "Cormorant Garamond", serif;
        color: var(--maison-cream);
        letter-spacing: -0.02em;
        line-height: 1.04;
        font-weight: 400;
        text-wrap: balance;
        font-size: ${slide.titleSize}px;
      }

      .highlight {
        font-style: italic;
        font-weight: 600;
        color: rgba(230,198,139,0.95);
      }

      .subtitle {
        margin: 28px 0 0;
        color: rgba(247,242,234,0.85);
        line-height: 1.4;
        font-family: "Montserrat", sans-serif;
        font-weight: 300;
        letter-spacing: 0.02em;
        text-wrap: balance;
        font-size: ${slide.bodySize}px;
        max-width: 680px;
      }

      .cta {
        margin-top: 38px;
        display: inline-flex;
        border: 1px solid rgba(230,198,139,0.3);
        padding: 16px 26px;
        color: var(--maison-gold);
        text-transform: uppercase;
        letter-spacing: 0.25em;
        font-size: 13px;
        font-weight: 500;
        background: rgba(230,198,139,0.04);
        border-radius: 2px;
        align-items: center;
        gap: 12px;
      }
      
      .cta svg {
        width: 16px;
        height: 16px;
      }

      .media {
        position: relative;
        border: 1px solid rgba(230,198,139,0.18);
        background: rgba(21,16,14,0.36);
        overflow: hidden;
      }

      .media::before,
      .media::after {
        content: "";
        position: absolute;
        width: 26px;
        height: 26px;
        pointer-events: none;
        z-index: 4;
      }

      .media::before {
        top: 0;
        left: 0;
        border-top: 1px solid rgba(230,198,139,0.42);
        border-left: 1px solid rgba(230,198,139,0.42);
      }

      .media::after {
        right: 0;
        bottom: 0;
        border-right: 1px solid rgba(230,198,139,0.42);
        border-bottom: 1px solid rgba(230,198,139,0.42);
      }

      .media-image {
        position: absolute;
        inset: 0;
        background-size: cover;
        background-position: ${imagePosition};
        filter: saturate(0.9);
        z-index: 1;
      }

      .media-overlay {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, rgba(15,10,8,0.18) 0%, rgba(15,10,8,0.68) 100%),
          radial-gradient(circle at 80% 16%, rgba(230,198,139,0.15), transparent 52%);
        z-index: 2;
      }

      .footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: rgba(230,198,139,0.88);
        font-size: 14px;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }

      .footer-left {
        font-family: "Montserrat", sans-serif;
        font-weight: 400;
        flex: 1;
        opacity: 0.9;
        font-size: 12px;
      }

      .footer-center {
        font-family: "Montserrat", sans-serif;
        font-weight: 400;
        letter-spacing: 0.25em;
        opacity: 0.55;
        flex: 1;
        text-align: center;
        font-size: 13px;
      }

      .footer-right {
        font-family: "Cormorant Garamond", serif;
        font-size: 30px;
        font-style: italic;
        text-transform: none;
        flex: 1;
        text-align: right;
        opacity: 0.95;
      }

      .v1 .main {
        grid-template-columns: 1fr;
        align-items: center;
      }
      .v1 .copy {
        max-width: 860px;
      }
      .v1 .title {
        font-size: ${slide.titleSize}px;
      }
      .v1 .subtitle {
        max-width: 720px;
        font-size: ${slide.bodySize}px;
      }
      .v1 .media { display: none; }

      .v2 .main {
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: center;
      }
      .v2 .copy {
        max-width: 500px;
      }
      .v2 .title {
        font-size: ${Math.max(62, slide.titleSize - 10)}px;
      }
      .v2 .subtitle {
        font-size: ${Math.max(22, slide.bodySize - 1)}px;
        max-width: 480px;
      }
      .v2 .media {
        height: 760px;
        border-radius: 4px;
      }

      .v3 .main {
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: center;
      }
      .v3 .copy {
        order: 2;
        max-width: 500px;
      }
      .v3 .media {
        order: 1;
        height: 760px;
        border-radius: 4px;
      }
      .v3 .title {
        font-size: ${Math.max(62, slide.titleSize - 10)}px;
      }
      .v3 .subtitle {
        font-size: ${Math.max(22, slide.bodySize - 1)}px;
        max-width: 480px;
      }

      .v4 .main {
        grid-template-columns: repeat(12, 1fr);
        gap: 0;
        align-content: center;
      }
      .v4 .copy {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 24px;
        align-items: start;
        margin-bottom: 48px;
        order: 1;
      }
      .v4 .title {
        grid-column: 1 / 7;
        font-size: ${Math.max(56, slide.titleSize - 12)}px;
        line-height: 1.12;
      }
      .v4 .subtitle {
        grid-column: 7 / 13;
        font-size: ${Math.max(22, slide.bodySize)}px;
        margin-top: 6px;
        max-width: none;
      }
      .v4 .media {
        grid-column: 1 / -1;
        order: 2;
        height: 520px;
        border-radius: 2px;
        margin: 0;
      }
      .v4 .cta {
        grid-column: 7 / 13;
        justify-self: start;
        margin-top: 24px;
      }

      .v5 .main {
        grid-template-columns: 1fr;
        align-items: center;
      }
      .v5 .copy {
        max-width: 900px;
        margin-inline: auto;
        text-align: center;
      }
      .v5 .title {
        font-size: ${Math.max(72, slide.titleSize - 2)}px;
      }
      .v5 .subtitle {
        margin-inline: auto;
        max-width: 780px;
        font-size: ${slide.bodySize}px;
      }
      .v5 .cta {
        margin-inline: auto;
      }
      .v5 .media { display: none; }
    </style>
  </head>
  <body>
    <article class="slide v${slide.layout}">
      <div class="bg-grad"></div>
      ${hasImage ? `<div class="bg-photo" ${imageStyle}></div>` : ''}
      <div class="bg-mask"></div>
      <div class="bg-noise"></div>
      <div class="page-border"></div>

      <div class="content">
        <header class="top">
          <div class="eyebrow-wrap">
            <span class="eyebrow-line"></span>
            <span class="eyebrow">${eyebrow}</span>
            <span class="eyebrow-line"></span>
          </div>
          <div class="brand-arrow" style="${slideIndex === totalSlides - 1 ? 'display: none;' : ''}">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 12h16M13 5l7 7-7 7"/></svg>
          </div>
        </header>

        <section class="main">
          <div class="copy">
            <h1 class="title">${titleHtml}</h1>
            ${body ? `<p class="subtitle">${body}</p>` : ''}
            ${cta && slideIndex !== totalSlides - 1 ? `<span class="cta">${cta} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span>` : ''}
          </div>

          <figure class="media">
            ${hasImage ? `<div class="media-image" ${imageStyle}></div>` : ''}
            <div class="media-overlay"></div>
          </figure>
        </section>

        <footer class="footer">
          <span class="footer-left">${footerLeft}</span>
          <span class="footer-center">${slideNum} / ${totalNum}</span>
          <span class="footer-right">${footerRight}</span>
        </footer>
      </div>
    </article>
  </body>
</html>`;
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.out || (!args.input && !args.texts)) {
    console.log(usage());
    process.exit(args.help ? 0 : 1);
  }

  const outDir = path.resolve(process.cwd(), args.out);
  const data = args.input
    ? JSON.parse(await fs.readFile(path.resolve(process.cwd(), args.input), 'utf8'))
    : {};

  const fileSlides = await loadSlidesFromTextsFile(args.texts);
  const rawSlides = fileSlides.length > 0
    ? fileSlides
    : (Array.isArray(data.slides) ? data.slides : []);

  if (rawSlides.length === 0) {
    throw new Error('Input JSON must contain a non-empty "slides" array.');
  }

  if (args.requireTen && rawSlides.length !== REQUIRED_SLIDES) {
    throw new Error(`Expected exactly ${REQUIRED_SLIDES} slides, received ${rawSlides.length}. Use --allow-any-count to bypass.`);
  }

  const dirImages = await loadImagePoolFromDir(args.imagesDir);
  const imagePoolInput = dirImages.length > 0
    ? dirImages
    : (Array.isArray(data.imagePool) ? data.imagePool : undefined);
  const imagePool = await resolveImagePool(imagePoolInput);

  const defaults = {
    brand: data.brand,
    website: data.website,
    eyebrow: data.eyebrow,
    defaultImage: data.defaultImage,
    imagePool,
  };

  const slides = await Promise.all(
    rawSlides.map(async (slide, i) => {
      const built = buildSlide(slide, i, defaults);
      return {
        ...built,
        image: await materializeImageSrc(built.image),
      };
    })
  );

  await ensureDir(outDir);

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });
    for (let i = 0; i < slides.length; i += 1) {
      const slide = slides[i];
      await page.setContent(buildSlideHtml(slide, i, slides.length), { waitUntil: 'load' });
      const pngPath = path.join(outDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
      await page.screenshot({ path: pngPath, type: 'png' });
    }
    console.log(`Generated ${slides.length} premium slide image(s) in: ${outDir}`);
  } finally {
    await browser.close();
  }
}

export {
  buildSlide,
  buildSlideHtml,
  materializeImageSrc,
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  });
}
