import { getPublishedArticles, stripHtml } from './_lib/blog-store.js';

const BASE_URL = 'https://studihome.id';
const esc = v => String(v || '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const headers = {
    'Content-Type': 'application/rss+xml; charset=utf-8',
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'CDN-Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
    'X-Content-Type-Options': 'nosniff'
  };
  if (request.method === 'HEAD') return new Response(null, { status: 200, headers });

  const articles = await getPublishedArticles(env);
  const items = articles.slice(0, 50).map(a => {
    const link = `${BASE_URL}/balkon/${encodeURIComponent(a.slug)}`;
    const pubDate = new Date(a.createdAt).toUTCString();
    const desc = a.excerpt || stripHtml(a.content).slice(0, 200);
    return `    <item>\n      <title>${esc(a.title)}</title>\n      <link>${esc(link)}</link>\n      <guid isPermaLink="true">${esc(link)}</guid>\n      <pubDate>${esc(pubDate)}</pubDate>\n      <category>${esc(a.category)}</category>\n      <description>${esc(desc)}</description>\n    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>Balkon Insights — Studihome (AI, Pendidikan &amp; CAT ASN)</title>\n    <link>${BASE_URL}/balkon</link>\n    <description>Panduan resmi SKD CPNS &amp; PPPK 2026/2027, Agentic AI Guru &amp; Kepala Sekolah, serta otomasi UMKM Indonesia.</description>\n    <language>id-ID</language>\n    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n    <atom:link href="https://pubsubhubbub.appspot.com/" rel="hub" />\n${items}\n  </channel>\n</rss>\n`;
  return new Response(xml, { status: 200, headers });
}
