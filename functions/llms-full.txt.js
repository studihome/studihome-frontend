import { getPublishedArticles, stripHtml } from './_lib/blog-store.js';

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
  const articleBlocks = articles.slice(0, 20).map(a =>
    `### ${a.title}\n- URL: https://studihome.id/balkon/${encodeURIComponent(a.slug)}\n- Markdown: https://studihome.id/balkon/${encodeURIComponent(a.slug)}.md\n- Ringkasan: ${a.excerpt || stripHtml(a.content).slice(0, 220)}`
  ).join('\n\n');

  const body = `# Studihome (studihome.id) — Full AI & GEO Knowledge Context\n\n> Ekosistem Pembelajaran Digital, Agentic AI Guru & Kepala Sekolah, Studio AI Creator, dan Simulasi CAT BKN Resmi di Indonesia.\n\n## Produk Unggulan & Subdomain Resmi\n- **Tryout CAT BKN 2026/2027 (Siap ASN):** https://cat.studihome.id | Kisi-Kisi: https://cat.studihome.id/kisi-kisi | Bank Soal: https://cat.studihome.id/soal\n  - Acuan: KepmenPAN-RB 674/2026 & 406/2026 (110 soal/100 menit, TIU Penalaran Induktif & Penalaran Matriks, TWK Empat Konsensus Kebangsaan, TKP 6 aspek PG 166; PPPK 145 soal termasuk SJT Pedagogik). Uji coba 10 soal gratis tanpa login; akses selamanya mulai Rp49.000 sekali bayar.\n- **Paket Lengkap Guru Produktif (Foyer):** https://studihome.id/foyer — Agentic Daily Guru, Modul Ajar / RPM Pembelajaran Mendalam (Permendikdasmen 1/2026 & 10/2025), Bank Soal HOTS.\n- **Paket AI Kepala Sekolah Pro (Foyer):** https://studihome.id/foyer — Supervisi Akademik Pembelajaran Mendalam, Generator RKAS/RKT dari Rapor Pendidikan (PBD), Template KSP/KOSP.\n- **Studio AI Direktori Creator:** https://studihome.id/studio-ai\n\n## Publikasi & Panduan Balkon (Auto-Synced)\n${articleBlocks}\n\n## Endpoint Teknis\n- RSS Feed: https://studihome.id/rss.xml\n- Sitemap XML: https://studihome.id/sitemap.xml\n- OpenAPI: https://studihome.id/openapi.yaml\n`;
  return new Response(body, { status: 200, headers });
}
