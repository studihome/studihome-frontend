'use strict';
const fs = require('fs');
const assert = require('node:assert/strict');

const waLink = 'https://wa.me/6285111581115?text=Halo%20Studihome%2C%20mohon%20informasi%20layanan.%20Terima%20kasih.';
const sharedSocials = [
  'halo@studihome.id',
  'https://www.tiktok.com/@studihome',
  'https://www.youtube.com/@studihome_id',
  'https://www.instagram.com/studihomeid/',
  'https://www.threads.com/@studihome_id/',
  'https://www.facebook.com/profile.php?id=61575751790041',
  waLink
];

const readme = fs.readFileSync('README.md', 'utf8');
for (const t of ['PT. Studihome', '0802220000648', 'Jawa Timur, Indonesia', ...sharedSocials]) {
  assert.ok(readme.includes(t), `README.md wajib memuat: ${t}`);
}

const html = fs.readFileSync('index.html', 'utf8');
for (const t of [
  '<span class="sh-ft-line sh-ft-line-brand">PT. Studihome ID.</span>',
  '<span class="sh-ft-line">Jawa Timur, Indonesia</span>',
  '<span>halo@studihome.id</span>',
  'Copyright &copy; 2026 PT. Studihome ID · All Rights Reserved.',
  '<div class="sh-ft-col-title">Sedang Tren</div>',
  '/balkon/panduan-agentic-ai-guru-modul-ajar-pembelajaran-mendalam-rpm-2026',
  '/balkon/contoh-soal-pppk-2026-2027-sjt-pedagogik-guru-manajerial-wawancara',
  'id="sh-float-dock"',
  'id="sh-scroll-top-btn"',
  'background:rgba(255,255,255,.72)',
  'color:rgba(15,23,42,.62)',
  'window.scrollY>=(maxScroll*0.5)',
  '@media(hover:hover) and (pointer:fine)',
  'class="sh-flt-wa"',
  'Chat Bantuan WhatsApp',
  'class="site-footer', 'href="/privasi"', 'href="/ketentuan"', 'window.StudihomePWA',
  'https://cat.studihome.id', ...sharedSocials
]) {
  assert.ok(html.includes(t), `index.html wajib memuat: ${t}`);
}

console.log('Footer 3-line identity, translucent lower-half scroll button & mobile auto-close WA regression: PASS');
