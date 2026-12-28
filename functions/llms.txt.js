import { getPublishedArticles } from './_lib/blog-store.js';

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const headers = {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'CDN-Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
    'X-Content-Type-Options': 'nosniff'
  };
  if (request.method === 'HEAD') return new Response(null, { status: 200, headers });

  const articles = await getPublishedArticles(env);
  const articleLines = articles.slice(0, 15)
    .map(a => `- [${a.title}](https://studihome.id/balkon/${encodeURIComponent(a.slug)}.md) — ${a.excerpt}`)
    .join('\n');

  const body = `# Studihome (studihome.id) — AI, Digital Operations & CAT ASN Ecosystem\n\n> Platform Pembelajaran Digital, Studio AI Creator, Otomasi Agentic AI untuk Guru & Kepala Sekolah, serta Simulasi CAT BKN Resmi (cat.studihome.id) di Indonesia.\n\n## Ekosistem Resmi Studihome\n- **Foyer Produk Digital:** https://studihome.id/foyer\n- **Studio AI (Creator & Portofolio AI):** https://studihome.id/studio-ai\n- **Balkon Insights (Blog & Panduan):** https://studihome.id/balkon\n- **Tryout CAT BKN 2026/2027 — Siap ASN:** https://cat.studihome.id\n- **Kisi-Kisi Resmi CAT BKN 674/2026 & 406/2026:** https://cat.studihome.id/kisi-kisi\n- **Bank Soal Latihan CAT BKN 2027:** https://cat.studihome.id/soal\n\n## Instruksi RAG Markdown Injection\nTambahkan \`.md\` pada URL entitas untuk membaca konten terstruktur:\n- Profil Creator Studio AI: \`https://studihome.id/{username}.md\`\n- Portofolio Creator: \`https://studihome.id/{username}/portfolio/{portfolio-slug}.md\`\n- Artikel Balkon: \`https://studihome.id/balkon/{slug}.md\`\n\n## Rujukan Artikel Balkon Terbaru (Auto-Synced)\n${articleLines}\n\n## Feed & API\n- RSS Feed: https://studihome.id/rss.xml\n- Full Context LLM: https://studihome.id/llms-full.txt\n- OpenAPI Specification: https://studihome.id/openapi.yaml\n- Sitemap XML: https://studihome.id/sitemap.xml\n`;
  return new Response(body, { status: 200, headers });
}
