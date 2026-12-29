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

const SSR_CSS = `<style>
.sh-ssr{display:flex;flex-direction:column;gap:20px;font-family:Inter,system-ui,sans-serif;color:#0f172a}
.sh-ssr-hero{position:relative;overflow:hidden;border-radius:24px;padding:28px 24px;color:#fff;background:linear-gradient(135deg,#151c75 0%,#1f2b99 48%,#3f48bf 100%);box-shadow:0 18px 40px -12px rgba(21,28,117,.35)}
.sh-ssr-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:9999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);color:#FACC15;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.sh-ssr-h1{margin:12px 0 8px;font-size:clamp(1.45rem,3.2vw,2.35rem);font-weight:900;line-height:1.18;letter-spacing:-.02em;color:#fff}
.sh-ssr-sub{margin:0;max-width:68ch;font-size:14px;line-height:1.6;color:#dbeafe}
.sh-ssr-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.sh-ssr-btn{display:inline-flex;align-items:center;padding:10px 18px;border-radius:14px;font-size:13px;font-weight:800;text-decoration:none}
.sh-ssr-btn-gold{background:linear-gradient(135deg,#EAB308,#F59E0B);color:#0f172a;box-shadow:0 6px 16px rgba(234,179,8,.3)}
.sh-ssr-btn-ghost{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.24);color:#fff}
.sh-ssr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.sh-ssr-card{background:#fff;border:1px solid #dbe7ff;border-radius:20px;padding:18px;box-shadow:0 10px 24px -8px rgba(21,28,117,.08);text-decoration:none;color:inherit;display:block}
.sh-ssr-card h2,.sh-ssr-card h3{margin:0 0 6px;font-size:15px;font-weight:800;color:#151c75;line-height:1.35}
.sh-ssr-card p{margin:0;font-size:12.5px;line-height:1.55;color:#475569}
.sh-ssr-art{background:#fff;border:1px solid #dbe7ff;border-radius:24px;padding:24px;box-shadow:0 12px 28px -10px rgba(21,28,117,.09)}
.sh-ssr-art h1{margin:8px 0 12px;font-size:clamp(1.35rem,2.8vw,2rem);font-weight:900;line-height:1.22;color:#151c75}
.sh-ssr-art h2{margin:20px 0 8px;font-size:1.15rem;font-weight:800;color:#151c75}
.sh-ssr-art h3{margin:14px 0 6px;font-size:1rem;font-weight:700;color:#1e293b}
.sh-ssr-art p,.sh-ssr-art li{font-size:14px;line-height:1.7;color:#334155}
.sh-ssr-art blockquote{margin:14px 0;padding:12px 16px;border-left:4px solid #EAB308;background:#f8fbff;border-radius:12px}
.sh-ssr-crumb{font-size:12px;font-weight:700;color:#64748b;margin-bottom:8px}
.sh-ssr-crumb a{color:#151c75;text-decoration:none}
</style>`;

export function renderEdgeBodyHtml(kind, data = {}) {
  if (kind === 'home') {
    const cards = (data.articles || []).slice(0, 6).map(a =>
      `<a class="sh-ssr-card" href="/balkon/${encodeURIComponent(a.slug)}"><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.excerpt)}</p></a>`
    ).join('');
    return `<article data-edge-ssr="true" class="sh-ssr">${SSR_CSS}
<section class="sh-ssr-hero">
  <span class="sh-ssr-badge">✦ Ekosistem Pembelajaran Digital &amp; Agentic AI</span>
  <h1 class="sh-ssr-h1">Studihome — Platform Pembelajaran Digital, Otomasi &amp; Agentic AI Indonesia</h1>
  <p class="sh-ssr-sub">Produk digital siap pakai untuk Guru, Kepala Sekolah &amp; UMKM, direktori kreator Studio AI, Balkon Insights, serta simulasi CAT BKN standar resmi 2026/2027.</p>
  <div class="sh-ssr-cta">
    <a class="sh-ssr-btn sh-ssr-btn-gold" href="/foyer">Jelajahi Foyer Produk</a>
    <a class="sh-ssr-btn sh-ssr-btn-ghost" href="/studio-ai">Studio AI Creator</a>
    <a class="sh-ssr-btn sh-ssr-btn-ghost" href="https://cat.studihome.id">Tryout CAT BKN 2026/2027</a>
  </div>
</section>
<section class="sh-ssr-grid" aria-label="Ekosistem Utama Studihome">
  <a class="sh-ssr-card" href="/foyer"><h2>✦ Foyer Produk Digital</h2><p>Paket Lengkap Guru Produktif, Paket AI Kepala Sekolah Pro, dan kit otomasi UMKM siap pakai.</p></a>
  <a class="sh-ssr-card" href="/studio-ai"><h2>✦ Studio AI Creator</h2><p>Direktori kreator &amp; portofolio layanan AI terverifikasi untuk pendidikan dan bisnis.</p></a>
  <a class="sh-ssr-card" href="/balkon"><h2>✦ Balkon Insights</h2><p>Panduan resmi SKD CPNS/PPPK 674/2026, Agentic AI Guru &amp; Kepala Sekolah, serta otomasi UMKM.</p></a>
  <a class="sh-ssr-card" href="https://cat.studihome.id"><h2>✦ Siap ASN — CAT BKN</h2><p>Simulasi CAT BKN 2026/2027, Kisi-Kisi 674/2026 &amp; 406/2026, serta Bank Soal latihan resmi.</p></a>
</section>
${cards ? `<section class="sh-ssr-grid" aria-label="Artikel Terbaru Balkon">${cards}</section>` : ''}
</article>`;
  }

  if (kind === 'balkon-index') {
    const cards = (data.articles || []).slice(0, 24).map(a =>
      `<a class="sh-ssr-card" href="/balkon/${encodeURIComponent(a.slug)}"><h2>${escapeHtml(a.title)}</h2><p>${escapeHtml(a.excerpt)}</p></a>`
    ).join('');
    return `<article data-edge-ssr="true" class="sh-ssr">${SSR_CSS}
<section class="sh-ssr-hero">
  <span class="sh-ssr-badge">✦ Balkon Insights Studihome</span>
  <h1 class="sh-ssr-h1">Panduan SKD CPNS/PPPK, Agentic AI Guru &amp; Otomasi UMKM</h1>
  <p class="sh-ssr-sub">Kumpulan artikel riset terbaru berbasis regulasi resmi untuk pendidik, kepala sekolah, pejuang ASN 2026/2027, dan pelaku bisnis digital Indonesia.</p>
</section>
<section class="sh-ssr-grid">${cards}</section>
</article>`;
  }

  if (kind === 'balkon-article' && data.article) {
    const a = data.article;
    const tags = Array.isArray(a.tags) && a.tags.length
      ? `<p style="font-size:12px;color:#64748b;margin:0 0 14px">Topik: ${a.tags.map(escapeHtml).join(' · ')}</p>` : '';
    return `<article data-edge-ssr="true" class="sh-ssr">${SSR_CSS}
<div class="sh-ssr-art">
  <nav class="sh-ssr-crumb" aria-label="Breadcrumb"><a href="/">Beranda</a> &rsaquo; <a href="/balkon">Balkon</a> &rsaquo; <span>${escapeHtml(a.title)}</span></nav>
  <h1>${escapeHtml(a.title)}</h1>
  <p><strong>${escapeHtml(a.excerpt)}</strong></p>
  ${tags}
  <div>${a.content || ''}</div>
  <hr style="margin:20px 0;border:0;border-top:1px solid #e2e8f0">
  <p style="font-size:13px">Ekosistem resmi: <a href="/balkon">Semua Artikel Balkon</a> · <a href="/foyer">Foyer Produk Digital</a> · <a href="/studio-ai">Studio AI</a> · <a href="https://cat.studihome.id">Tryout CAT BKN 2026/2027</a></p>
</div>
</article>`;
  }

  if (kind === 'creator' && data.creator) {
    const name = data.creator.display_name || data.slug;
    const bio = data.creator.bio || `Profil resmi dan portofolio layanan AI dari ${name} di Studio AI Studihome.`;
    return `<article data-edge-ssr="true" class="sh-ssr">${SSR_CSS}
<section class="sh-ssr-hero">
  <span class="sh-ssr-badge">✦ Studio AI Creator</span>
  <h1 class="sh-ssr-h1">${escapeHtml(name)} (@${escapeHtml(data.slug)})</h1>
  <p class="sh-ssr-sub">${escapeHtml(bio)}</p>
  <div class="sh-ssr-cta">
    <a class="sh-ssr-btn sh-ssr-btn-gold" href="/studio-ai">Direktori Studio AI</a>
    <a class="sh-ssr-btn sh-ssr-btn-ghost" href="${BASE_URL}/${encodeURIComponent(data.slug)}.md">Versi Markdown (AI/RAG)</a>
  </div>
</section>
</article>`;
  }

  if (kind === 'portfolio' && data.portfolio && data.creator) {
    const name = data.creator.display_name || data.username;
    const desc = data.portfolio.description || `Portofolio karya ${data.portfolio.title} oleh ${name} di Studio AI Studihome.`;
    return `<article data-edge-ssr="true" class="sh-ssr">${SSR_CSS}
<div class="sh-ssr-art">
  <nav class="sh-ssr-crumb" aria-label="Breadcrumb"><a href="/">Beranda</a> &rsaquo; <a href="/studio-ai">Studio AI</a> &rsaquo; <a href="/${encodeURIComponent(data.username)}">${escapeHtml(name)}</a></nav>
  <h1>${escapeHtml(data.portfolio.title)} — ${escapeHtml(name)}</h1>
  <p>${escapeHtml(desc)}</p>
  <p><a href="/${encodeURIComponent(data.username)}">Profil ${escapeHtml(name)}</a> · <a href="/studio-ai">Direktori Studio AI</a></p>
</div>
</article>`;
  }

  const s = data.seo || {};
  return `<article data-edge-ssr="true" class="sh-ssr">${SSR_CSS}
<section class="sh-ssr-hero">
  <span class="sh-ssr-badge">✦ Studihome Indonesia</span>
  <h1 class="sh-ssr-h1">${escapeHtml(s.title || 'Studihome — Platform Pembelajaran Digital & Agentic AI')}</h1>
  <p class="sh-ssr-sub">${escapeHtml(s.description || '')}</p>
  <div class="sh-ssr-cta">
    <a class="sh-ssr-btn sh-ssr-btn-gold" href="/foyer">Foyer</a>
    <a class="sh-ssr-btn sh-ssr-btn-ghost" href="/studio-ai">Studio AI</a>
    <a class="sh-ssr-btn sh-ssr-btn-ghost" href="/balkon">Balkon</a>
    <a class="sh-ssr-btn sh-ssr-btn-ghost" href="https://cat.studihome.id">CAT Studihome</a>
  </div>
</section>
</article>`;
}
