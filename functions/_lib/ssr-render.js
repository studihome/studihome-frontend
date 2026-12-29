const BASE_URL = 'https://studihome.id';

export function escapeHtml(val) {
  return String(val || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function normalizeDescription(raw, fallback = '') {
  const clean = String(raw || fallback || '')
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const base = clean || 'Platform pembelajaran digital, Agentic AI Guru & Kepala Sekolah, Studio AI Creator, dan simulasi CAT BKN resmi di Indonesia.';
  if (base.length >= 125 && base.length <= 160) return base;
  if (base.length > 160) return base.slice(0, 157).replace(/\s+\S*$/, '') + '...';
  const suffix = ' Akses ekosistem pembelajaran digital, Balkon Insights, Studio AI, dan CAT BKN Studihome.';
  const merged = (base + suffix).slice(0, 158);
  return merged.length > 155 ? merged.replace(/\s+\S*$/, '') + '.' : merged;
}

export function renderEdgeBodyHtml(kind, data = {}) {
  if (kind === 'home') {
    const list = (data.articles || []).slice(0, 8).map(a =>
      `<li><a href="/balkon/${encodeURIComponent(a.slug)}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`
    ).join('');
    return `<article data-edge-ssr="true" class="max-w-5xl mx-auto px-4 py-8 text-slate-800 space-y-5">
<h1>Studihome — Platform Pembelajaran Digital, Otomasi &amp; Agentic AI Indonesia</h1>
<p>Ekosistem produk digital, Agentic AI untuk Guru dan Kepala Sekolah, direktori kreator Studio AI, Balkon Insights, serta simulasi CAT BKN standar resmi 2026/2027 di Indonesia.</p>
<section><h2>Ekosistem Utama Studihome</h2><ul>
<li><a href="/foyer">Foyer Produk Digital</a> — Paket Lengkap Guru Produktif, Paket AI Kepala Sekolah Pro, dan kit otomasi UMKM.</li>
<li><a href="/studio-ai">Studio AI Creator</a> — Direktori kreator dan portofolio layanan AI terverifikasi.</li>
<li><a href="/balkon">Balkon Insights</a> — Panduan resmi SKD CPNS/PPPK 674/2026, Agentic AI pendidikan, dan bisnis digital.</li>
<li><a href="https://cat.studihome.id">Tryout CAT BKN 2026/2027 — Siap ASN</a> (<a href="https://cat.studihome.id/kisi-kisi">Kisi-Kisi Resmi 674/2026 &amp; 406/2026</a> | <a href="https://cat.studihome.id/soal">Bank Soal CAT BKN 2027</a>).</li>
</ul></section>
<section><h2>Artikel &amp; Panduan Terbaru Balkon</h2><ul>${list}</ul></section>
</article>`;
  }

  if (kind === 'balkon-index') {
    const items = (data.articles || []).slice(0, 30).map(a =>
      `<section><h2><a href="/balkon/${encodeURIComponent(a.slug)}">${escapeHtml(a.title)}</a></h2><p>${escapeHtml(a.excerpt)}</p></section>`
    ).join('');
    return `<article data-edge-ssr="true" class="max-w-5xl mx-auto px-4 py-8 text-slate-800 space-y-5">
<h1>Balkon Insights — Panduan SKD CPNS/PPPK, Agentic AI Guru &amp; Otomasi UMKM</h1>
<p>Kumpulan panduan praktis berbasis regulasi terbaru untuk pendidik, kepala sekolah, pejuang ASN 2026/2027, dan pelaku UMKM Indonesia.</p>
${items}
</article>`;
  }

  if (kind === 'balkon-article' && data.article) {
    const a = data.article;
    const tags = Array.isArray(a.tags) && a.tags.length
      ? `<p>Topik: ${a.tags.map(escapeHtml).join(', ')}</p>` : '';
    return `<article data-edge-ssr="true" class="max-w-4xl mx-auto px-4 py-8 text-slate-800 space-y-4">
<nav aria-label="Breadcrumb"><a href="/">Beranda</a> &rsaquo; <a href="/balkon">Balkon</a> &rsaquo; <span>${escapeHtml(a.title)}</span></nav>
<h1>${escapeHtml(a.title)}</h1>
<p><strong>${escapeHtml(a.excerpt)}</strong></p>
${tags}
<div>${a.content || ''}</div>
<hr><p>Jelajahi ekosistem resmi: <a href="/balkon">Semua Artikel Balkon</a> | <a href="/foyer">Foyer Produk Digital</a> | <a href="/studio-ai">Studio AI</a> | <a href="https://cat.studihome.id">Tryout CAT BKN 2026/2027</a></p>
</article>`;
  }

  if (kind === 'creator' && data.creator) {
    const name = data.creator.display_name || data.slug;
    const bio = data.creator.bio || `Profil resmi dan portofolio layanan AI dari ${name} di Studio AI Studihome.`;
    return `<article data-edge-ssr="true" class="max-w-4xl mx-auto px-4 py-8 text-slate-800 space-y-4">
<nav aria-label="Breadcrumb"><a href="/">Beranda</a> &rsaquo; <a href="/studio-ai">Studio AI</a> &rsaquo; <span>${escapeHtml(name)}</span></nav>
<h1>${escapeHtml(name)} (@${escapeHtml(data.slug)}) — Studio AI Studihome</h1>
<p>${escapeHtml(bio)}</p>
<p><a href="/studio-ai">Lihat Semua Creator Studio AI</a> | <a href="${BASE_URL}/${encodeURIComponent(data.slug)}.md">Versi Markdown (AI/RAG)</a></p>
</article>`;
  }

  if (kind === 'portfolio' && data.portfolio && data.creator) {
    const name = data.creator.display_name || data.username;
    const desc = data.portfolio.description || `Portofolio karya ${data.portfolio.title} oleh ${name} di Studio AI Studihome.`;
    return `<article data-edge-ssr="true" class="max-w-4xl mx-auto px-4 py-8 text-slate-800 space-y-4">
<nav aria-label="Breadcrumb"><a href="/">Beranda</a> &rsaquo; <a href="/studio-ai">Studio AI</a> &rsaquo; <a href="/${encodeURIComponent(data.username)}">${escapeHtml(name)}</a> &rsaquo; <span>${escapeHtml(data.portfolio.title)}</span></nav>
<h1>${escapeHtml(data.portfolio.title)} — ${escapeHtml(name)}</h1>
<p>${escapeHtml(desc)}</p>
<p><a href="/${encodeURIComponent(data.username)}">Profil ${escapeHtml(name)}</a> | <a href="/studio-ai">Direktori Studio AI</a></p>
</article>`;
  }

  const s = data.seo || {};
  return `<article data-edge-ssr="true" class="max-w-4xl mx-auto px-4 py-8 text-slate-800 space-y-4">
<h1>${escapeHtml(s.title || 'Studihome — Platform Pembelajaran Digital & Agentic AI')}</h1>
<p>${escapeHtml(s.description || '')}</p>
<p><a href="/">Beranda</a> | <a href="/foyer">Foyer</a> | <a href="/studio-ai">Studio AI</a> | <a href="/balkon">Balkon</a> | <a href="https://cat.studihome.id">CAT Studihome</a></p>
</article>`;
}
