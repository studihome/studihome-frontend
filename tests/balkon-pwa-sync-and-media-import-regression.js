'use strict';
const fs = require('fs');
const assert = require('node:assert/strict');

const sql48 = fs.readFileSync('DATABASE_MIGRATION_48_BLOG_MEDIA_STORAGE.sql', 'utf8');
assert.ok(sql48.includes("bucket_id = 'site-media'"), 'Migrasi 48 wajib mengunci bucket site-media');
assert.ok(sql48.includes("(storage.foldername(name))[1] = 'balkon'"), 'Migrasi 48 wajib membatasi folder balkon');
assert.ok(sql48.includes('(select public.is_admin())'), 'Migrasi 48 wajib memakai InitPlan (select public.is_admin())');

const fn = fs.readFileSync('functions/api/blog-image-import.js', 'utf8');
assert.ok(fn.includes('/rest/v1/rpc/is_admin'), 'blog-image-import wajib verifikasi admin di server');
assert.ok(fn.includes('ALLOWED_INPUT_HOSTS'), 'blog-image-import wajib punya allowlist host Google anti-SSRF');
assert.ok(fn.includes('detectImageMagic'), 'blog-image-import wajib validasi magic bytes gambar');
assert.ok(fn.includes('MAX_BYTES = 5 * 1024 * 1024'), 'blog-image-import wajib membatasi ukuran maksimal 5 MB');
assert.ok(fn.includes('storage/v1/object/site-media/'), 'blog-image-import wajib menyimpan permanen ke site-media');

const bd = fs.readFileSync('blog-data.js', 'utf8');
assert.ok(bd.includes(".replace(/[^a-z0-9\\s-]/g, ' ')"), 'slugify() wajib membuang underscore agar lolos Postgres CHECK');
assert.ok(bd.includes('.slice(0, 80)') && bd.includes(".replace(/-+$/g, '')"), 'slugify() wajib trim tanda hubung sesudah potong 80 karakter');
assert.ok(bd.includes('api.syncLocalToCloud = syncLocalToCloud;'), 'blog-data.js wajib menyediakan pemulihan Lokal -> Cloud');
assert.ok(bd.includes('api.uploadImageFile = uploadImageFile;'), 'blog-data.js wajib menyediakan upload gambar auto-WebP');
assert.ok(bd.includes('/api/blog-image-import'), 'blog-data.js wajib terhubung ke /api/blog-image-import');

const html = fs.readFileSync('index.html', 'utf8');
assert.ok(html.includes('/blog-data.js?v=41'), 'index.html wajib cache-bust blog-data.js ke v41');
assert.ok(html.includes('App.blog.syncLocalToCloud(this)'), 'Admin Balkon wajib punya tombol Sinkronkan Lokal -> Cloud');
assert.ok(html.includes('App.blog.uploadImageFile(this)'), 'Admin Balkon wajib punya tombol Upload Gambar (Auto WebP)');
assert.ok(html.includes('App.blog.importImageFromInput(this)'), 'Admin Balkon wajib punya tombol Impor Link Drive / Google Foto');

const sw = fs.readFileSync('sw.js', 'utf8');
assert.ok(sw.includes('studihome-shell-v11') && sw.includes('studihome-runtime-v4'), 'sw.js wajib bump cache ke v11/v4');

console.log('Balkon PWA cloud sync, slugify fix & Drive/Photos/WebP media import regression: PASS');
