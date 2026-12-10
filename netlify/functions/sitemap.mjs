// sitemap.xml and robots.txt for Google, made from the live domain and the published pages in Supabase.
const SB = (process.env.SUPABASE_URL || '').replace(/\/$/, ''), KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const x = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'}[c]));

export default async req => {
  const base = (process.env.URL || new URL(req.url).origin).replace(/\/$/, '');
  if (new URL(req.url).pathname.endsWith('robots.txt')) return new Response(`User-agent: *\nAllow: /\nDisallow: /.netlify/\n\nSitemap: ${base}/sitemap.xml\n`, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
  let pages = [];
  if (SB && KEY) { try { const r = await fetch(`${SB}/rest/v1/pages?published=eq.true&select=slug,updated_at`, {headers: {apikey: KEY, Authorization: `Bearer ${KEY}`}}); if (r.ok) pages = await r.json(); } catch (e) {} }
  const day = d => new Date(d || Date.now()).toISOString().slice(0, 10);
  const urls = [`<url><loc>${base}/</loc><lastmod>${day()}</lastmod><changefreq>daily</changefreq><priority>1.0</priority><image:image><image:loc>${base}/img/share.png</image:loc></image:image></url>`]
    .concat(pages.map(p => `<url><loc>${base}/p/${x(p.slug)}</loc><lastmod>${day(p.updated_at)}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`, {headers: {'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600'}});
};
