'use strict';
const fs = require('fs');
const assert = require('node:assert/strict');
const { SEED_ARTICLES } = require('../blog-data.js');

assert.ok(Array.isArray(SEED_ARTICLES) && SEED_ARTICLES.length >= 14, 'Minimal 14 artikel Balkon harus tersedia');

const seenSlugs = new Set();
for (const a of SEED_ARTICLES) {
  assert.ok(a.id && a.slug && a.title && a.excerpt, 'Metadata wajib artikel tidak boleh kosong: ' + a.id);
  const s = String(a.slug).toLowerCase();
  assert.ok(!seenSlugs.has(s), 'Slug duplikat ditemukan: ' + s);
  seenSlugs.add(s);
}

for (const id of ['art-009', 'art-010', 'art-011', 'art-012', 'art-013', 'art-014']) {
  const art = SEED_ARTICLES.find(x => x.id === id);
  assert.ok(art && art.status === 'published', 'Artikel pilar wajib published: ' + id);
  const words = art.content.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  assert.ok(words >= 250, 'Artikel pilar terlalu tipis (' + words + ' kata): ' + id);
  assert.match(art.content, /<h2[^>]*>[^<]*FAQ[^<]*<\/h2>/i, 'Artikel pilar wajib punya blok FAQ untuk GEO: ' + id);
}

const sql = fs.readFileSync('DATABASE_MIGRATION_47_BLOG_ARTICLES_AUTO_INDEX.sql', 'utf8');
assert.ok(sql.includes('ENABLE ROW LEVEL SECURITY'), 'RLS wajib aktif di blog_articles');
assert.ok(sql.includes('(select public.is_admin())'), 'Policy wajib pakai (select public.is_admin())');
assert.ok(sql.includes('REVOKE ALL ON TABLE public.blog_articles'), 'Least privilege REVOKE ALL wajib ada');

const pushFn = fs.readFileSync('functions/api/blog-index-push.js', 'utf8');
assert.ok(pushFn.includes('/rest/v1/rpc/is_admin'), 'blog-index-push wajib verifikasi admin di server');
assert.ok(pushFn.includes('COOLDOWN_MS'), 'blog-index-push wajib punya cooldown anti-spam');
assert.ok(pushFn.includes('pubsubhubbub.appspot.com'), 'blog-index-push wajib ping Google WebSub');
assert.ok(pushFn.includes('api.indexnow.org/indexnow'), 'blog-index-push wajib ping IndexNow');

for (const f of ['functions/api/sitemap.js', 'functions/api/markdown.js', 'functions/_middleware.js', 'functions/rss.xml.js', 'functions/llms.txt.js', 'functions/llms-full.txt.js']) {
  assert.ok(fs.readFileSync(f, 'utf8').includes('blog-store.js'), f + ' wajib memakai shared blog-store.js');
}

const html = fs.readFileSync('index.html', 'utf8');
assert.ok(html.includes('application/rss+xml'), 'index.html wajib punya autodiscovery RSS Feed');
assert.ok(!html.includes('url?id='), 'Tidak boleh ada token link rusak di index.html');

console.log('Blog Auto-Index Engine & 5 Pillar Articles regression: PASS');
