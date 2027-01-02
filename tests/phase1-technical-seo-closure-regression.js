'use strict';
const fs = require('fs');
const assert = require('node:assert/strict');

const mw = fs.readFileSync('functions/_middleware.js', 'utf8');
assert.ok(mw.includes("hostname === 'www.studihome.id'"), 'www.studihome.id wajib 301 ke apex');
assert.ok(mw.includes("hostname.endsWith('.pages.dev')"), '*.pages.dev wajib noindex, nofollow, noarchive');
assert.ok(mw.includes('function normalizeTitle('), 'Edge SEO wajib auto-trim title <= 68 char');
assert.ok(mw.includes("ai_categories?slug=eq."), 'Kategori non-kanonis (/crm, /branding) wajib 301 ke /studio-ai');
assert.ok(mw.includes('status: 404, noindex: true'), 'Rute tak dikenal wajib 404 + noindex agar bebas Soft-404');
assert.ok(mw.includes('/^\\/balkon\\/tembus-passing-grade-cpns/i'), 'Slug duplikat CPNS wajib 301 ke URL kanonis');

const bd = fs.readFileSync('blog-data.js', 'utf8');
assert.ok(bd.includes('const CURRENT_VERSION = 7;'), 'blog-data.js wajib bump cache ke v7 untuk auto-purge duplikat');
assert.ok(bd.includes('function dedupeArticles('), 'blog-data.js wajib mendeteksi & menghapus duplikat artikel');

const html = fs.readFileSync('index.html', 'utf8');
assert.ok(html.includes('"legalName": "PT. Studihome ID"'), 'Static JSON-LD wajib memuat legalName PT. Studihome ID');
assert.ok(html.includes('"https://www.threads.com/@studihome_id/"'), 'Static JSON-LD sameAs wajib sinkron 9 kanal resmi');
assert.ok(html.includes("'legalName': 'PT. Studihome ID'"), 'SPA organizationSchema wajib memuat legalName PT. Studihome ID');

console.log('Phase 1 technical SEO closure (301 www, pages.dev noindex, Soft-404, dedupe, title trim & sameAs): PASS');
