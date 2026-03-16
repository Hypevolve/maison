export const config = {
  // Use edge runtime for faster responses and lower latency
  runtime: 'edge',
};

function escapeHtmlAttr(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function normalizeImageUrl(imageUrl, baseUrl) {
  if (!imageUrl) return '';

  try {
    return new URL(imageUrl).href;
  } catch {
    try {
      return new URL(imageUrl, baseUrl).href;
    } catch {
      return '';
    }
  }
}

export default async function handler(req) {
  const url = new URL(req.url);

  // Supports both:
  // 1) /journal/:slug
  // 2) /api/journal?slug=:slug (from rewrite destination)
  const pathParts = url.pathname.split('/').filter(Boolean);
  const slugFromPath = pathParts[0] === 'journal' ? pathParts[1] : null;
  const slugFromQuery = url.searchParams.get('slug');
  const slug = (slugFromQuery || slugFromPath || '').trim();

  if (!slug) {
    // Note: Vercel routes handle this via vercel.json usually, 
    // but we fall back to the origin index for safety
    return fetch(new URL('/index.html', req.url));
  }
 
  const supabaseUrl =
    process.env.VITE_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
   // Missing env vars, fail gracefully by returning standard app
    const htmlRes = await fetch(new URL('/index.html', req.url));
    return new Response(await htmlRes.text(), {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-OG-Debug': 'missing-supabase-env',
      }
    });
  }
  
  try {
    // 1. Fetch the actual content from Supabase REST API
    const supabaseEndpoint = `${supabaseUrl}/rest/v1/content?slug=eq.${encodeURIComponent(slug)}&select=title,image_url,body&limit=1`;
    
    const dbRes = await fetch(supabaseEndpoint, {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
      }
    });
    
    // 2. Fetch the production index.html
    const htmlRes = await fetch(new URL('/index.html', req.url));
    let htmlText = await htmlRes.text();
    
    if (dbRes.ok) {
        const data = await dbRes.json();
        
        if (data && data.length > 0) {
            const post = data[0];
            const escapedTitle = escapeHtmlAttr(post.title || 'Maison de MS Journal');
            
            // Clean up description a bit (strip HTML tags and truncate)
            const plainTextDescRaw = post.body 
              ? post.body.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
              : 'Pročitajte novi članak na Maison de MS Journalu.';
            const plainTextDesc = plainTextDescRaw.length > 160
              ? `${plainTextDescRaw.substring(0, 157)}...`
              : plainTextDescRaw;
            const escapedDesc = escapeHtmlAttr(plainTextDesc);

            const canonicalUrl = new URL(`/journal/${encodeURIComponent(slug)}`, url.origin).href;
            const escapedCanonicalUrl = escapeHtmlAttr(canonicalUrl);

            const normalizedImageUrl = normalizeImageUrl(post.image_url, url.origin);
            const escapedImageUrl = escapeHtmlAttr(normalizedImageUrl);
            const imageIsHttps = normalizedImageUrl.startsWith('https://');
            
            // Generate the meta tags we want to inject
            const metaTags = `
                <title>${escapedTitle} | Maison de MS Journal</title>
                <meta name="description" content="${escapedDesc}" />
                <meta property="og:title" content="${escapedTitle} | Maison de MS Journal" />
                <meta property="og:description" content="${escapedDesc}" />
                <meta property="og:type" content="article" />
                <meta property="og:site_name" content="Maison de MS" />
                <meta property="og:url" content="${escapedCanonicalUrl}" />
                ${normalizedImageUrl ? `<meta property="og:image" content="${escapedImageUrl}" />` : ''}
                ${imageIsHttps ? `<meta property="og:image:secure_url" content="${escapedImageUrl}" />` : ''}
                ${normalizedImageUrl ? `<meta property="og:image:alt" content="${escapedTitle}" />` : ''}
                ${normalizedImageUrl ? `<meta property="og:image:width" content="1200" />` : ''}
                ${normalizedImageUrl ? `<meta property="og:image:height" content="630" />` : ''}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="${escapedTitle} | Maison de MS Journal" />
                <meta name="twitter:description" content="${escapedDesc}" />
                 ${normalizedImageUrl ? `<meta name="twitter:image" content="${escapedImageUrl}" />` : ''}
            `;
            
            // 3. Inject into the <head>
            htmlText = htmlText.replace('</head>', `${metaTags}\n</head>`);
        }
    }
    
    // Return the modified HTML to the client / crawler
    return new Response(htmlText, {
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            // Keep cache short so social scrapers can quickly refresh previews after updates.
            'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
            'X-OG-Debug': 'ok',
        }
    });

  } catch (error) {
    console.error("OG Tag injection error:", error);
    // On failure, return the normal index.html so the site still works
    const htmlRes = await fetch(new URL('/index.html', req.url));
    return new Response(await htmlRes.text(), {
        headers: {
             'Content-Type': 'text/html; charset=utf-8',
             'X-OG-Debug': 'handler-error',
        }
    });
  }
}
