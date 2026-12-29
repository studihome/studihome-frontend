'use strict';
const fs = require('fs');
const assert = require('node:assert/strict');

const html = fs.readFileSync('index.html', 'utf8');
assert.ok(html.includes('const _homeLoadPromise = App.home.load()'), 'App.init wajib paralelkan App.home.load()');
assert.ok(html.includes('_edgeSchemaPath:'), 'App.ui wajib mengunci Edge @graph JSON-LD saat hidrasi');
assert.ok(html.includes("'@id': 'https://cat.studihome.id/#app'"), 'organizationSchema SPA wajib mencantumkan cat.studihome.id');
assert.ok(html.includes("'https://github.com/studihome'"), 'organizationSchema wajib mencantumkan sameAs resmi Studihome');
assert.ok(!/andika\s+faris/i.test(html), 'Schema/HTML harus 100% fokus brand Studihome tanpa nama personal');
assert.ok(!html.includes('url?id='), 'Tidak boleh ada token link rusak di index.html');

const sm = fs.readFileSync('functions/api/sitemap.js', 'utf8');
assert.ok(sm.includes('/^(ai-|kursus-ai|jasa-ai|ai-untuk-)/i.test(slug)'), 'sitemap.js wajib menyaring 28 slug kategori Soft-404');
assert.ok(sm.includes('nama-karya-yang-langsung-jelas'), 'sitemap.js wajib menyaring portofolio placeholder');

const mw = fs.readFileSync('functions/_middleware.js', 'utf8');
assert.ok(mw.includes('wordCount: countWords(article.content)'), 'BlogPosting wajib menyertakan wordCount untuk GEO');
assert.ok(mw.includes("isPartOf: { '@id': `${BASE_URL}/balkon#blog` }"), 'BlogPosting wajib terhubung ke entitas Blog Studihome');
assert.ok(!/andika\s+faris/i.test(mw), 'Middleware harus 100% fokus brand Studihome');

console.log('Long-Term SEO/GEO Hardening (Studihome Brand, Soft-404 Diet & Schema Lock) regression: PASS');
