'use strict';
const fs = require('fs');
const assert = require('node:assert/strict');

const ssr = fs.readFileSync('functions/_lib/ssr-render.js', 'utf8');
assert.ok(ssr.includes('<h1 class="sh-ssr-h1">Studihome'), 'Home Edge SSR wajib menyertakan H1 bervisual hero');
assert.ok(ssr.includes('sh-ssr-hero') && ssr.includes('sh-ssr-card'), 'Edge SSR wajib memakai visual branded hero & 3D card agar tidak muncul teks polos saat refresh');
assert.ok(ssr.includes('data-edge-ssr="true"'), 'Edge SSR container wajib bertanda semantik');
assert.ok(ssr.includes('normalizeDescription'), 'Helper normalisasi meta description 145-160 karakter wajib ada');

const mw = fs.readFileSync('functions/_middleware.js', 'utf8');
assert.ok(mw.includes("main#main-content"), 'Middleware wajib menyuntik Edge SSR ke main#main-content');
assert.ok(mw.includes('-showcase-layanan'), 'Middleware wajib memberi noindex pada portofolio template/duplikat');
assert.ok(mw.includes("pathname.includes('*')"), 'Middleware wajib memberi noindex pada wildcard literal');

const sm = fs.readFileSync('functions/api/sitemap.js', 'utf8');
assert.ok(!sm.includes('PSEO_SERVICES.forEach'), 'Web sitemap.xml tidak boleh berisi 25 file .md pSEO');
assert.ok(sm.includes('-showcase-layanan'), 'Web sitemap.xml wajib menyaring template showcase-layanan');
assert.ok(sm.includes('countWords(article.content) >= 200'), 'Web sitemap.xml wajib menyaring artikel tipis');

const robots = fs.readFileSync('robots.txt', 'utf8');
for (const token of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'https://studihome.id/sitemap.xml', 'https://studihome.id/rss.xml', 'Disallow: /admin']) {
  assert.ok(robots.includes(token), 'robots.txt kekurangan aturan: ' + token);
}

console.log('Edge SSR H1, Meta Tuning, Sitemap Diet & Multi-Platform Robots regression: PASS');
