'use strict';
const fs = require('fs');
const assert = require('node:assert/strict');

const waLink = 'https://wa.me/6285111581115?text=Halo%20Studihome%2C%20mohon%20informasi%20layanan.%20Terima%20kasih.';
const required = [
  'PT. Studihome',
  '0802220000648',
  'Jawa Timur, Indonesia',
  'halo@studihome.id',
  'https://www.tiktok.com/@studihome',
  'https://www.youtube.com/@studihome_id',
  'https://www.instagram.com/studihomeid/',
  'https://www.threads.com/@studihome_id/',
  'https://www.facebook.com/profile.php?id=61575751790041',
  waLink
];

for (const file of ['README.md', 'index.html']) {
  const content = fs.readFileSync(file, 'utf8');
  for (const token of required) {
    assert.ok(content.includes(token), `${file} wajib memuat: ${token}`);
  }
}

const html = fs.readFileSync('index.html', 'utf8');
for (const guard of ['class="site-footer', 'href="/privasi"', 'href="/ketentuan"', 'window.StudihomePWA', 'https://cat.studihome.id', 'sh-ft-grid', 'sh-ft-bottom']) {
  assert.ok(html.includes(guard), `Footer index.html kekurangan kontrak: ${guard}`);
}

console.log('Footer redesign & README corporate identity regression: PASS');
