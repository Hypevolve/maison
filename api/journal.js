export const config = {
  // Use edge runtime for faster responses and lower latency
  runtime: 'edge',
};

export default async function handler(req) {
  const url = new URL(req.url);
  
  // Example URL we want to match: /journal/nocna-rutina-tajna-sjaja
  const pathParts = url.pathname.split('/').filter(Boolean);
  
  // If it's not a journal route or doesn't have a slug, rewrite to normal index.html
  if (pathParts[0] !== 'journal' || !pathParts[1]) {
    // Note: Vercel routes handle this via vercel.json usually, 
    // but we fall back to the origin index for safety
    return fetch(new URL('/index.html', req.url));
  }

  const slug = pathParts[1];
  
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
   // Missing env vars, fail gracefully by returning standard app
    return fetch(new URL('/index.html', req.url));
  }
  
  try {
    // 1. Fetch the actual content from Supabase REST API
    const supabaseEndpoint = `${supabaseUrl}/rest/v1/content?slug=eq.${slug}&select=title,image_url,body&limit=1`;
    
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
            
            // Clean up description a bit (strip HTML tags and truncate)
            const plainTextDesc = post.body 
              ? post.body.replace(/<[^>]+>/g, '').substring(0, 160) + '...'
              : 'Pročitajte novi članak na Maison de MS Journalu.';
            
            // Generate the meta tags we want to inject
            const metaTags = `
                <title>${post.title} | Maison de MS Journal</title>
                <meta name="description" content="${plainTextDesc}" />
                <meta property="og:title" content="${post.title} | Maison de MS Journal" />
                <meta property="og:description" content="${plainTextDesc}" />
                <meta property="og:type" content="article" />
                <meta property="og:url" content="${url.href}" />
                ${post.image_url ? `<meta property="og:image" content="${post.image_url}" />` : ''}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="${post.title} | Maison de MS Journal" />
                 ${post.image_url ? `<meta name="twitter:image" content="${post.image_url}" />` : ''}
            `;
            
            // 3. Inject into the <head>
            htmlText = htmlText.replace('</head>', `${metaTags}\n</head>`);
        }
    }
    
    // Return the modified HTML to the client / crawler
    return new Response(htmlText, {
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            // Cache on the Edge network for 1 hour to reduce DB load
            'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        }
    });

  } catch (error) {
    console.error("OG Tag injection error:", error);
    // On failure, return the normal index.html so the site still works
    const htmlRes = await fetch(new URL('/index.html', req.url));
    return new Response(await htmlRes.text(), {
        headers: {
             'Content-Type': 'text/html; charset=utf-8',
        }
    });
  }
}
