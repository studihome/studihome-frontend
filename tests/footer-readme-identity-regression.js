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
  '<strong>PT. Studihome ID.</strong> Jawa Timur, Indonesia',
  'Copyright &copy; 2026 PT. Studihome ID · All Rights Reserved.',
  '<div class="sh-ft-col-title">Sedang Tren</div>',
  '/balkon/panduan-agentic-ai-guru-modul-ajar-pembelajaran-mendalam-rpm-2026',
  '/balkon/contoh-soal-pppk-2026-2027-sjt-pedagogik-guru-manajerial-wawancara',
  'id="sh-float-dock"',
  'id="sh-scroll-top-btn"',
  'class="sh-flt-wa"',
  'Chat Bantuan WhatsApp',
  'class="site-footer', 'href="/privasi"', 'href="/ketentuan"', 'window.StudihomePWA',
  'https://cat.studihome.id', ...sharedSocials
]) {
  assert.ok(html.includes(t), `index.html wajib memuat: ${t}`);
}
assert.ok(!html.includes('class="sh-ft-wa-note"'), 'Tombol kapsul statis lama harus dipindah ke floating dock');

console.log('Footer polish, Sedang Tren (5 items) & floating expandable WA dock regression: PASS');
