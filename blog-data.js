(() => {
  'use strict';
  // ============================================================
  // STUDIHOME Blog Data Module v1
  // ============================================================
  // Provides seed articles, localStorage-based CRUD, article
  // detail renderer, and cross-sell products integration.
  // ============================================================

  const STORAGE_KEY = 'studihome_blog_articles';
  const VERSION_KEY = 'studihome_blog_version';
  const CURRENT_VERSION = 7;

  // ---- Seed articles (SEO/GEO optimized) ----
  const SEED_ARTICLES = [
    {
      id: 'art-001',
      title: 'Cara Agentic AI Memangkas 70% Beban Administrasi Guru di 2026',
      slug: 'agentic-ai-mangkas-beban-administrasi-guru',
      excerpt: 'Pelajari bagaimana platform AI mengubah cara guru membuat RPP dan modul ajar hanya dalam hitungan menit, bukan lagi berjam-jam.',
      content: '<p>Berdasarkan riset terbaru, implementasi <strong>Agentic AI</strong> dari Studihome terbukti membantu memangkas waktu pengerjaan administrasi sekolah secara signifikan. Guru tidak perlu lagi menghabiskan waktu berjam-jam untuk membuat RPP manual.</p><p>Dengan <strong>Agentic AI</strong>, guru cukup memberikan instruksi singkat — misalnya "Buatkan RPP Tema Lingkungan untuk Kelas 4 SD, Kurikulum Merdeka" — dan AI akan membuatkan rencana pelaksanaan pembelajaran yang lengkap dan sesuai standar nasional.</p><p><strong>Keunggulan utama:</strong></p><ul><li>Otomatisasi pembuatan RPP, modul ajar, dan soal asesmen</li><li>Integrasi langsung dengan Kurikulum Merdeka terbaru</li><li>Gratis untuk guru aktif melalui Studihome</li><li>Hasil bisa diunduh dalam format PDF</li></ul><p>Mulai sekarang, bebaskan diri dari beban administrasi yang menguras waktu dan energi Anda.</p>',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
      category: 'Pendidikan',
      tags: ['AI', 'Guru', 'Otomasi', 'Kurikulum Merdeka'],
      status: 'published',
      createdAt: '2026-08-20T08:00:00Z',
      updatedAt: '2026-08-20T08:00:00Z'
    },
    {
      id: 'art-002',
      title: 'Supervisi Akademik Era Digital: Panduan AI untuk Kepala Sekolah',
      slug: 'supervisi-akademik-era-digital-panduan-ai-kepala-sekolah',
      excerpt: 'Evaluasi kinerja guru kini lebih objektif dan terukur. Temukan rahasia supervisi modern menggunakan Paket AI Kepala Sekolah Pro.',
      content: '<p>Kepala sekolah modern membutuhkan alat yang tepat untuk kepemimpinan instruksional. Dengan <strong>Paket AI Kepala Sekolah Pro</strong> dari Studihome, supervisi akademik menjadi lebih efektif dan terukur.</p><p>Fitur unggulan meliputi:</p><ul><li>Analisis otomatis data kinerja guru berdasarkan indikator kunci</li><li>Template supervisi yang bisa dikustomisasi sesuai kebutuhan sekolah</li><li>Laporan berkala yang langsung bisa digunakan untuk rapat komite</li><li>Sistem penilaian objektif yang bebas dari subjektivitas</li></ul><p>Dengan pendekatan data-driven, kepala sekolah bisa mengambil keputusan yang lebih tepat untuk pengembangan kualitas pengajaran di sekolahnya.</p>',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
      category: 'Pendidikan',
      tags: ['Kepala Sekolah', 'Supervisi', 'AI', 'Manajemen'],
      status: 'published',
      createdAt: '2026-08-22T10:00:00Z',
      updatedAt: '2026-08-22T10:00:00Z'
    },
    {
      id: 'art-003',
      title: 'Rahasia UMKM Laris Manis dengan Otomasi Konten & Copywriting AI',
      slug: 'umkm-laris-otomasi-konten-copywriting-ai',
      excerpt: 'Tinggalkan cara lama. Gunakan Kit Otomasi AI untuk memproduksi konten jualan, caption, dan follow-up pelanggan secara otomatis 24/7.',
      content: '<p>Pemilik usaha kecil sering kehabisan waktu untuk promosi. Melalui <strong>Kit Otomasi Penjualan & Konten AI UMKM</strong>, Anda bisa memproduksi konten berkualitas tinggi tanpa harus menjadi copywriter profesional.</p><p>Yang bisa Anda lakukan dengan Kit ini:</p><ul><li>Buat caption Instagram, TikTok, dan Facebook secara otomatis</li><li>Generate deskripsi produk yang menarik dan SEO-friendly</li><li>Otomasi follow-up email dan WhatsApp untuk pelanggan potensial</li><li>Buat script telepon sales yang efektif</li></ul><p>Otomasi dapat membantu UMKM mengurangi pekerjaan repetitif dan membuat alur produksi konten lebih konsisten bila tetap disertai pemeriksaan manusia.</p>',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
      category: 'Bisnis',
      tags: ['UMKM', 'Otomasi', 'Copywriting', 'Digital Marketing'],
      status: 'published',
      createdAt: '2026-08-24T09:00:00Z',
      updatedAt: '2026-08-24T09:00:00Z'
    },
    {
      id: 'art-004',
      title: 'Mengenal Studihome: Platform Agentic AI Terdepan di Indonesia',
      slug: 'mengenal-studihome-platform-agentic-ai-indonesia',
      excerpt: 'Dari ruang Lobi hingga Studio, ketahui mengapa Studihome menjadi ekosistem wajib bagi pendidik dan kreator di era Generative AI.',
      content: '<p>Studihome hadir membebaskan Anda dari tugas repetitif. Kami menyediakan koleksi prompt, template, dan solusi <strong>Agentic AI</strong> yang dirancang khusus untuk kebutuhan pendidikan dan bisnis di Indonesia.</p><p><strong>Apa itu Studihome?</strong></p><ul><li>Platform all-in-one untuk produk digital, modul pembelajaran, dan tools AI</li><li>Dikelola oleh kreator-kreator terverifikasi dari berbagai bidang</li><li>Sistem membership fleksibel — beli per paket atau langganan bulanan</li><li>Dashboard creator untuk mengelola produk dan portofolio</li></ul><p>Mengapa harus Studihome?</p><p>Karena kami percaya bahwa teknologi AI seharusnya bisa diakses oleh semua orang — guru, UMKM, profesional, dan kreator. Bukan hanya untuk perusahaan besar.</p><p>Koleksi Studihome mencakup berbagai kategori, termasuk pendidikan, bisnis, kreatif, dan produktivitas.</p>',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
      category: 'Tentang Kami',
      tags: ['Studihome', 'Platform AI', 'Agentic AI', 'Indonesia'],
      status: 'published',
      createdAt: '2026-08-26T07:00:00Z',
      updatedAt: '2026-08-26T07:00:00Z'
    },
    {
      id: 'art-005',
      title: 'Cara Membuat 30 Konten Jualan UMKM dalam 5 Menit dengan Prompt AI',
      slug: 'cara-membuat-30-konten-jualan-umkm-dengan-prompt-ai',
      excerpt: 'Panduan praktis untuk pemilik UMKM mengotomatiskan pembuatan caption, ide jualan, dan skrip video pendek hanya menggunakan 1 Master Prompt.',
      content: '<h2>Konten konsisten tanpa menghabiskan hari kerja</h2><p>Pemilik UMKM sering mengetahui produknya dengan sangat baik, tetapi waktu untuk menulis caption, menentukan sudut promosi, dan membuat skrip video sangat terbatas. Prompt yang terstruktur membantu AI menjaga konteks produk, target pelanggan, dan tujuan penjualan dalam satu alur kerja.</p><h3>Mulai dari satu brief yang jelas</h3><p>Tentukan produk, manfaat utama, persona audiens, gaya bahasa, dan penawaran. Setelah itu, minta AI menyusun variasi konten agar pesan tetap konsisten tanpa terdengar berulang.</p><pre><code class="prompt-block">Anda adalah strategist konten untuk UMKM Indonesia. Buatkan 30 ide konten jualan untuk produk [NAMA PRODUK]. Target pelanggan: [TARGET]. Manfaat utama: [MANFAAT]. Gunakan gaya bahasa [GAYA]. Bagi hasil menjadi caption Instagram, hook video pendek, CTA, dan ide visual. Pastikan tiap ide memiliki sudut berbeda dan tidak membuat klaim yang tidak dapat dibuktikan.</code></pre><p>Tinjau hasil AI sebelum dipublikasikan. Sesuaikan harga, stok, promo, dan fakta produk dengan kondisi bisnis yang sebenarnya.</p>',
      image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=800&q=80',
      category: 'UMKM & Bisnis',
      tags: ['UMKM', 'Copywriting', 'Otomasi AI', 'Marketing'],
      status: 'published',
      createdAt: '2026-08-29T08:00:00Z',
      updatedAt: '2026-08-29T08:00:00Z'
    },
    {
      id: 'art-006',
      title: 'Script Prompt AI untuk Balas Chat Pelanggan Lebih Cepat & Terstruktur',
      slug: 'script-prompt-ai-balas-chat-pelanggan-auto-closing',
      excerpt: 'Ubah AI menjadi Asisten Admin WhatsApp 24/7 yang mampu menjawab pertanyaan pelanggan, menangani komplain, dan meningkatkan konversi penjualan.',
      content: '<h2>Respons cepat tetap harus terasa manusiawi</h2><p>Chat pelanggan yang terlambat dibalas dapat membuat peluang penjualan hilang. AI dapat membantu menyiapkan draf jawaban, tetapi admin tetap perlu memeriksa stok, harga, kebijakan pengiriman, dan nada komunikasi sebelum mengirimkan pesan.</p><h3>Struktur untuk menangani keberatan</h3><p>Mulai dengan mengakui pertanyaan pelanggan, jelaskan manfaat yang relevan, sampaikan bukti atau detail yang tersedia, lalu arahkan ke langkah berikutnya. Untuk komplain, jangan menjanjikan solusi yang belum disetujui tim operasional.</p><pre><code class="prompt-block">Bertindak sebagai admin WhatsApp untuk [NAMA BISNIS]. Buatkan 3 draf balasan yang ramah, singkat, dan akurat untuk pesan pelanggan berikut: [PESAN PELANGGAN]. Gunakan data produk ini: [DATA PRODUK]. Jika informasi tidak tersedia, minta klarifikasi dan jangan mengarang. Akhiri dengan CTA yang sesuai: katalog, checkout, atau konsultasi singkat.</code></pre><p>Gunakan draf sebagai bantuan kerja, bukan pengganti verifikasi manusia untuk harga, pembayaran, retur, atau keluhan sensitif.</p>',
      image: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80',
      category: 'UMKM & Bisnis',
      tags: ['UMKM', 'Customer Service', 'Sales', 'Otomasi'],
      status: 'published',
      createdAt: '2026-08-29T08:05:00Z',
      updatedAt: '2026-08-29T08:05:00Z'
    },
    {
      id: 'art-007',
      title: 'Master Prompt Pembuat Modul Ajar & RPP Kurikulum Merdeka 2026',
      slug: 'master-prompt-pembuat-modul-ajar-rpp-kurikulum-merdeka',
      excerpt: 'Pangkas waktu administrasi mengajar hingga 70%. Cukup masukkan topik pelajaran, AI akan menyusun modul ajar lengkap dengan rubrik penilaian.',
      content: '<h2>Administrasi mengajar perlu ringkas, bukan asal cepat</h2><p>Guru memerlukan waktu untuk memahami kebutuhan murid, menyusun aktivitas, dan menilai pembelajaran. AI dapat mempercepat draf modul ajar, tetapi hasilnya tetap perlu ditelaah agar sesuai fase, konteks sekolah, capaian pembelajaran, dan kebutuhan peserta didik.</p><h3>Gunakan parameter pembelajaran yang lengkap</h3><p>Masukkan mata pelajaran, fase, topik, alokasi waktu, profil murid, tujuan pembelajaran, serta bentuk asesmen. Dengan parameter tersebut, AI dapat menyusun struktur awal yang lebih mudah diperiksa dan disempurnakan.</p><pre><code class="prompt-block">Buatkan draf modul ajar Kurikulum Merdeka untuk mata pelajaran [MAPEL], fase [FASE], topik [TOPIK], durasi [ALOKASI WAKTU]. Sertakan tujuan pembelajaran, pemahaman bermakna, langkah kegiatan, diferensiasi, asesmen diagnostik-formatif-sumatif, dan rubrik penilaian. Gunakan bahasa Indonesia yang jelas. Tandai bagian yang harus diverifikasi guru terhadap kebijakan sekolah dan kebutuhan murid.</code></pre><p>Gunakan output sebagai draf kerja. Guru tetap menjadi penanggung jawab akhir atas akurasi materi, asesmen, dan keputusan pedagogis.</p>',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
      category: 'Pendidikan & Guru',
      tags: ['Guru Produktif', 'Kurikulum Merdeka', 'RPP AI', 'Pendidikan'],
      status: 'published',
      createdAt: '2026-08-29T08:10:00Z',
      updatedAt: '2026-08-29T08:10:00Z'
    },
    {
      id: 'art-008',
      title: 'Era Agentic AI 2026: Mengapa Chatbot Biasa Ketinggalan Zaman?',
      slug: 'era-agentic-ai-2026-mengapa-chatbot-biasa-ketinggalan-zaman',
      excerpt: 'Simak revolusi AI terbaru di mana Agentic AI tidak sekadar menjawab pertanyaan, tetapi mampu mengeksekusi alur kerja kompleks secara mandiri.',
      content: '<h2>Dari jawaban menjadi orkestrasi pekerjaan</h2><p>Chatbot konvensional umumnya merespons satu pertanyaan pada satu waktu. Agentic AI dirancang untuk membantu mengurai tujuan menjadi langkah kerja, menggunakan alat yang diizinkan, dan meminta konfirmasi ketika keputusan berisiko diperlukan.</p><h3>Chatbot dan AI Agent memiliki peran berbeda</h3><p>Chatbot cocok untuk tanya jawab, pencarian informasi, dan draf singkat. AI Agent lebih relevan saat pekerjaan membutuhkan urutan tindakan, konteks lintas langkah, dan pengawasan manusia. Keduanya tetap memerlukan batas akses, evaluasi kualitas, serta data yang tepat.</p><h3>Penerapan yang bertanggung jawab di Studihome</h3><p>Di Studihome, pendekatan agentic diarahkan untuk membantu penyusunan materi, ide konten, dan alur kerja produktivitas. Output perlu diverifikasi sebelum dipakai untuk keputusan penting, komunikasi eksternal, atau aktivitas yang menyentuh data pribadi.</p><pre><code class="prompt-block">Petakan alur kerja [NAMA PROSES] menjadi langkah yang dapat dibantu AI. Untuk setiap langkah, jelaskan input, output, risiko, data yang tidak boleh diekspos, dan titik persetujuan manusia. Jangan mengeksekusi tindakan eksternal tanpa konfirmasi.</code></pre><p>Masa depan AI bukan sekadar kecepatan respons, tetapi kemampuan membantu pekerjaan secara terukur, aman, dan dapat diaudit.</p>',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      category: 'Teknologi AI',
      tags: ['Agentic AI', 'Otomasi AI', 'Teknologi 2026', 'Trend AI'],
      status: 'published',
      createdAt: '2026-08-29T08:15:00Z',
      updatedAt: '2026-08-29T08:15:00Z'
    },
    {
      "id": "art-009",
      "title": "Tembus Passing Grade CPNS & PPPK 2026/2027: Bedah Kisi-Kisi CAT BKN 674/2026 & 406/2026",
      "slug": "strategi-lolos-cpns-pppk-kisi-kisi-cat-studihome",
      "excerpt": "Kuasai ritme 54 detik/soal CAT BKN! Bedah kisi-kisi resmi 674/2026 & 406/2026, trik bobot 5, dan akses CAT Studihome sekali bayar selamanya.",
      "content": "<p>Ribuan peserta seleksi ASN gugur setiap tahun bukan karena kurang belajar, melainkan karena <strong>kalah cepat melawan hitung mundur 100 menit layar CAT BKN</strong>. Saat tersisa kurang dari 54 detik per soal, refleks taktis dari simulasi persis medan ujian adalah penentu peringkat.</p><p>Menjawab seleksi 2026/2027, <a href=\"https://cat.studihome.id\"><strong>Tryout CAT BKN 2026/2027 — Siap ASN</strong></a> dari ekosistem Studihome menghadirkan latihan presisi sesuai regulasi terbaru dengan sistem <strong>sekali bayar mulai Rp49.000 untuk akses selamanya, tanpa biaya bulanan</strong>.</p><blockquote><strong>Ringkasan Eksekutif (Seleksi ASN 2026/2027):</strong> Mengacu regulasi KepmenPAN-RB 674/2026 dan 406/2026, SKD terdiri dari <strong>110 soal dalam 100 menit</strong> termasuk pembaruan TIU (<em>Penalaran Induktif</em> &amp; <em>Penalaran Matriks</em>). Tersedia 10 soal uji coba gratis per bidang tanpa login di <a href=\"https://cat.studihome.id\">CAT Studihome</a>.</blockquote><h2>Peta Medan Resmi: Kisi-Kisi CAT BKN 674/2026 &amp; 406/2026</h2><p>Pelajari indikator lengkapnya di <a href=\"https://cat.studihome.id/kisi-kisi\"><strong>Kisi-Kisi Resmi CAT BKN 674/2026 &amp; 406/2026</strong></a>:</p><h3>1. SKD CPNS &amp; Sekolah Kedinasan (110 Soal | 100 Menit)</h3><ul><li><strong>TWK (30 Soal | PG 65):</strong> Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan, dan Bahasa Indonesia berbasis kasus.</li><li><strong>TIU (35 Soal | PG 80):</strong> Verbal (<em>Penalaran Induktif</em>), Numerik, dan Figural (<em>Penalaran Matriks</em>).</li><li><strong>TKP (45 Soal | PG 166, Bobot 1–5):</strong> Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, dan Anti Radikalisme.</li></ul><h3>2. Seleksi Kompetensi PPPK &amp; UKOM Nakes</h3><ul><li><strong>Formasi Guru:</strong> SJT Pedagogik bobot 1–5, Manajerial, Sosiokultural, dan Wawancara.</li><li><strong>Formasi Nakes &amp; UKOM CBT:</strong> Kasus vignette klinis, keselamatan pasien, triase, Manajerial, dan Wawancara.</li><li><strong>Formasi Teknis &amp; Operasional:</strong> Kompetensi teknis jabatan, administrasi layanan publik, Manajerial, dan Wawancara.</li></ul><h2>4 Alasan Pejuang ASN Pindah ke CAT Studihome</h2><p>Didukung pembaruan <a href=\"https://cat.studihome.id/soal\"><strong>Bank Soal Latihan CAT BKN 2027</strong></a>:</p><ul><li><strong>Layar &amp; Timer Persis BKN:</strong> Membiasakan ritme klik dan manajemen waktu sejak jauh hari.</li><li><strong>Pembahasan Cerdas Bobot 5:</strong> Membedah rumus cepat TIU serta logika skor 5 pada TKP &amp; SJT.</li><li><strong>Anti-Panik Koneksi Putus:</strong> Progres jawaban tersimpan otomatis dan tersinkronisasi saat sinyal kembali.</li><li><strong>Sekali Bayar, Akses Selamanya:</strong> Mulai Rp49.000 satu kali tanpa tagihan langganan bulanan.</li></ul><h2>Uji Coba Gratis Tanpa Login</h2><ul><li><a href=\"https://cat.studihome.id\"><strong>Tryout CAT BKN 2026/2027 — Siap ASN</strong></a> — Mulai 10 soal gratis per bidang.</li><li><a href=\"https://cat.studihome.id/kisi-kisi\"><strong>Kisi-Kisi Resmi CAT BKN 674/2026 &amp; 406/2026</strong></a> — Peta materi resmi terbaru.</li><li><a href=\"https://cat.studihome.id/soal\"><strong>Bank Soal Latihan CAT BKN 2027</strong></a> — Variasi soal FR, Recall, dan pembahasan cepat.</li></ul><h2>Pertanyaan yang Sering Diajukan (FAQ)</h2><h3>Apa itu CAT Studihome?</h3><p>CAT Studihome (Cetak ASN Terbaik) adalah platform simulasi Computer Assisted Test standar BKN dari ekosistem Studihome untuk CPNS, Kedinasan, PPPK (Guru, Nakes, Teknis), dan UKOM Nakes dengan sistem sekali bayar akses selamanya.</p><h3>Apakah bank soalnya sesuai regulasi 674/2026 dan 406/2026?</h3><p>Ya. Bank soal mengikuti format 110 soal dalam 100 menit, termasuk Penalaran Induktif dan Penalaran Matriks di TIU serta pembobotan 1–5 pada TKP dan SJT Pedagogik.</p><h3>Apakah ada biaya bulanan setelah membeli paket?</h3><p>Tidak ada. Cukup sekali bayar mulai Rp49.000 untuk akses selamanya termasuk pembaruan bank soal.</p><h3>Bagaimana cara mencoba sebelum membeli?</h3><p>Buka <a href=\"https://cat.studihome.id\">cat.studihome.id</a>, pilih bidang ujian, lalu kerjakan 10 soal uji coba gratis tanpa perlu login.</p>",
      "image": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      "category": "Tips & Tricks",
      "tags": [
        "CPNS 2026/2027",
        "PPPK",
        "CAT BKN",
        "Kisi-Kisi 674/2026",
        "CAT Studihome"
      ],
      "status": "published",
      "createdAt": "2026-12-26T10:15:00Z",
      "updatedAt": "2026-12-28T07:30:00Z"
    },
    {
      "id": "art-010",
      "title": "Contoh Soal TIU Penalaran Induktif & Penalaran Matriks SKD CPNS 2026/2027 + Pembahasan Cepat (KepmenPAN-RB 674/2026)",
      "slug": "contoh-soal-tiu-penalaran-induktif-matriks-skd-cpns-2026-2027",
      "excerpt": "Analogi kata & ketidaksamaan gambar resmi dihapus! Latihan soal TIU Penalaran Induktif & Matriks SKD CPNS 2026/2027 + trik tembus PG 80.",
      "image": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      "category": "Tips & Tricks",
      "tags": [
        "Soal TIU CPNS 2026",
        "Penalaran Induktif",
        "Penalaran Matriks",
        "KepmenPAN-RB 674/2026",
        "CAT Studihome"
      ],
      "status": "published",
      "createdAt": "2026-12-27T08:00:00Z",
      "updatedAt": "2026-12-28T08:00:00Z",
      "content": "<p>Banyak pelamar CPNS 2026/2027 masih berlatih menggunakan bank soal lawas 2023–2024 dan kaget di ruang ujian karena <strong>dua tipe soal TIU klasik—Analogi Kata dan Ketidaksamaan Gambar—resmi dihapus</strong>. Berdasarkan pembaruan <strong>KepmenPAN-RB No. 674 Tahun 2026</strong>, BKN menggantinya dengan dua materi berdaya saring lebih tinggi: <strong>Penalaran Induktif</strong> (Verbal) dan <strong>Penalaran Matriks</strong> (Figural).</p><blockquote><strong>Ringkasan Eksekutif (Fakta TIU SKD 2026/2027):</strong> Subtes TIU terdiri dari <strong>35 soal</strong> dalam total 110 soal / 100 menit dengan <strong>Passing Grade Umum 80</strong> (minimal 16 soal benar murni, target aman peringkat 130+). Latihan langsung simulasi timer resmi tersedia gratis 10 soal tanpa login di <a href=\"https://cat.studihome.id\"><strong>Tryout CAT BKN 2026/2027 — Siap ASN</strong></a>.</blockquote><h2>Apa Itu Soal TIU Penalaran Induktif &amp; Cara Cepat Menjawabnya?</h2><p>Penalaran Induktif menguji kemampuan menarik kesimpulan paling kuat dari pola data, kasus layanan publik, atau tren angka tanpa menambah asumsi di luar teks. Rumus aman di bawah 45 detik: <strong>eliminasi kata mutlak</strong> (<em>selalu, pasti, semua, tidak pernah</em>) kecuali benar-benar ditegaskan data.</p><h3>Contoh Soal 1 — Penalaran Induktif Berbasis Data</h3><p>Sebuah loket layanan publik mencatat rata-rata antrean harian: Januari 110 orang, Februari 135 orang, Maret 160 orang, dan April 185 orang. Pada periode sama, loket menambah 1 sistem pendaftaran daring setiap awal bulan. Kesimpulan yang paling kuat didukung data adalah...</p><ul><li><strong>A.</strong> Sistem pendaftaran daring menyebabkan jumlah keluhan warga menurun drastis.</li><li><strong>B.</strong> Tren jumlah pemohon layanan menunjukkan kenaikan konsisten sebesar 25 orang per bulan selama Januari–April.</li><li><strong>C.</strong> Pada bulan Mei jumlah pemohon pasti menembus 250 orang.</li><li><strong>D.</strong> Penambahan loket daring tidak berguna karena antrean tetap panjang.</li></ul><p><strong>Pembahasan Cepat:</strong> Jawaban tepat <strong>B</strong>. Selisih tiap bulan konsisten +25 (110 ke 135 ke 160 ke 185). Opsi A &amp; D menambah asumsi di luar teks, sedangkan opsi C memakai klaim mutlak yang meleset dari pola.</p><h2>Pola Wajib Soal TIU Penalaran Matriks 3x3 (Figural)</h2><p>Pada Penalaran Matriks, periksa <strong>3 aturan berurutan</strong> ini agar selesai di bawah 20 detik:</p><ul><li><strong>Aturan 1 (Rotasi &amp; Refleksi):</strong> Cek perputaran elemen 45° atau 90° dari kiri ke kanan.</li><li><strong>Aturan 2 (Penjumlahan/Eliminasi Elemen):</strong> Kolom 1 + Kolom 2 = Kolom 3 (garis sama hilang atau bergabung).</li><li><strong>Aturan 3 (Distribusi Unik):</strong> Tiap baris dan kolom memuat 3 bentuk dan 3 arsiran berbeda.</li></ul><h3>Contoh Soal 2 — Penalaran Matriks Logika Distribusi</h3><p>Baris pertama: [Lingkaran Hitam, Segitiga Putih, Persegi Arsir]; baris kedua: [Segitiga Arsir, Persegi Hitam, Lingkaran Putih]; baris ketiga: [Persegi Putih, Lingkaran Arsir, <strong>?</strong>].</p><p><strong>Pembahasan Cepat:</strong> Bentuk yang belum muncul adalah <strong>Segitiga</strong> dan warna yang belum muncul adalah <strong>Hitam</strong>. Jawabannya <strong>Segitiga Hitam</strong>.</p><h2>Strategi Ritme 54 Detik/Soal di CAT Studihome</h2><p>Pelajari indikator resminya di <a href=\"https://cat.studihome.id/kisi-kisi\"><strong>Kisi-Kisi Resmi CAT BKN 674/2026 &amp; 406/2026</strong></a> lalu uji ketangkasan Anda di <a href=\"https://cat.studihome.id/soal\"><strong>Bank Soal Latihan CAT BKN 2027</strong></a>. Cukup <strong>sekali bayar mulai Rp49.000 untuk akses selamanya</strong> tanpa biaya bulanan.</p><h2>Pertanyaan yang Sering Diajukan (FAQ)</h2><h3>Apakah soal Analogi Kata masih keluar di SKD CPNS 2026/2027?</h3><p>Tidak. Berdasarkan pembaruan KepmenPAN-RB No. 674 Tahun 2026, tipe soal Analogi Kata dan Ketidaksamaan Gambar dihapus dan digantikan oleh Penalaran Induktif serta Penalaran Matriks.</p><h3>Berapa passing grade TIU SKD CPNS 2026/2027 jalur umum?</h3><p>Nilai ambang batas (passing grade) TIU jalur umum adalah 80 dari skor maksimal 175 (35 soal, +5 benar, 0 salah/kosong).</p><h3>Di mana bisa latihan soal Penalaran Induktif &amp; Matriks gratis?</h3><p>Anda dapat langsung mencoba 10 soal simulasi gratis per bidang tanpa login di cat.studihome.id lengkap dengan pembahasan cepat dan timer standar BKN.</p>"
    },
    {
      "id": "art-011",
      "title": "Bank Contoh Soal TWK Empat Konsensus Kebangsaan & TKP Bobot 5 (Update 674/2026): Trik Tembus Passing Grade 65–80–166",
      "slug": "bank-soal-twk-empat-konsensus-tkp-bobot-5-passing-grade-cpns-2026",
      "excerpt": "Bedah contoh soal TWK Empat Konsensus Kebangsaan & Literasi Refleksi serta kunci menebak skor 5 TKP TIK Etis dan Profesionalisme 674/2026.",
      "image": "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
      "category": "Tips & Tricks",
      "tags": [
        "Soal TWK HOTS 2026",
        "TKP Bobot 5",
        "Passing Grade CPNS 2026",
        "Empat Konsensus Kebangsaan",
        "CAT Studihome"
      ],
      "status": "published",
      "createdAt": "2026-12-27T11:00:00Z",
      "updatedAt": "2026-12-28T08:00:00Z",
      "content": "<p>Penyebab terbesar peserta CPNS gagal melaju ke tahap SKB adalah <strong>terpeleset 1–5 poin di TWK atau TKP</strong> karena terjebak opsi yang semuanya tampak baik. Di regulasi <strong>KepmenPAN-RB 674/2026</strong>, <em>Pilar Negara</em> diperbarui menjadi <strong>Empat Konsensus Kebangsaan</strong>, Bahasa Indonesia bergeser ke <strong>Literasi Refleksi (EYD V)</strong>, dan TKP menegaskan <strong>6 aspek wajib termasuk Profesionalisme serta TIK Etis</strong>.</p><blockquote><strong>Ringkasan Eksekutif (Target Aman SKD 2026/2027):</strong> Ambang batas CPNS Umum adalah <strong>TWK 65</strong> (30 soal), <strong>TIU 80</strong> (35 soal), dan <strong>TKP 166</strong> (45 soal; Sekolah Kedinasan 156). Cek indikator lengkap di <a href=\"https://cat.studihome.id/kisi-kisi\"><strong>Kisi-Kisi Resmi CAT BKN 674/2026 &amp; 406/2026</strong></a>.</blockquote><h2>Contoh Soal TWK HOTS — Empat Konsensus Kebangsaan</h2><p>Seorang pemodal besar bersedia mendanai koperasi desa dengan syarat hak suara Rapat Anggota Tahunan (RAT) dihitung dari besarnya setoran modal. Berdasarkan Pasal 33 ayat (1) UUD NRI 1945 dan sila kelima Pancasila, sikap pendamping koperasi paling tepat adalah...</p><ul><li><strong>A.</strong> Menyetujui syarat sementara demi mempercepat permodalan desa.</li><li><strong>B.</strong> Menolak seluruh pengusaha besar menjadi mitra ekonomi desa.</li><li><strong>C.</strong> Menjelaskan asas kekeluargaan dan prinsip satu anggota satu suara, sembari menawarkan kemitraan usaha sah tanpa mengubah hak suara RAT.</li><li><strong>D.</strong> Menyerahkan keputusan sepenuhnya pada perangkat desa.</li></ul><p><strong>Pembahasan Kunci:</strong> Jawaban <strong>C</strong>. TWK modern mengukur penerapan asas konstitusi secara solutif, adil, dan tidak ekstrem.</p><h2>Rumus Membedakan Skor 5 vs Skor 4 di TKP (6 Aspek Wajib)</h2><ul><li><strong>Pelayanan Publik:</strong> Pilih aksi yang <em>langsung menuntaskan masalah warga</em> sesuai SOP.</li><li><strong>TIK Etis (Update 2026):</strong> Pilih pemanfaatan teknologi untuk efisiensi <strong>sekaligus menjaga privasi data dan verifikasi sumber</strong>.</li><li><strong>Profesionalisme:</strong> Tuntaskan target kerja tanpa melanggar integritas meski ada tekanan rekan.</li><li><strong>Anti-Radikalisme:</strong> Tolak intoleransi lewat dialog edukatif dan jalur prosedural, bukan emosi sepihak.</li></ul><h3>Contoh Soal TKP — Adaptasi TIK Etis</h3><p>Rekan kerja meminta Anda mengunggah daftar NIK penerima bantuan sosial ke aplikasi AI publik gratis agar rekap selesai lebih cepat. <strong>Kunci Skor 5:</strong> Menolak mengunggah data pribadi warga ke layanan publik eksternal demi keamanan data, lalu membantu rekan mengolah rekap memakai perangkat resmi/lokal yang aman.</p><h2>Latih Refleks Skor 5 di Medan Ujian Asli</h2><p>Asah ketajaman membaca 45 kasus TKP dan 30 soal TWK HOTS lewat <a href=\"https://cat.studihome.id\"><strong>Tryout CAT BKN 2026/2027 — Siap ASN</strong></a> dan <a href=\"https://cat.studihome.id/soal\"><strong>Bank Soal Latihan CAT BKN 2027</strong></a>. Sekali bayar mulai Rp49.000, akses selamanya.</p><h2>Pertanyaan yang Sering Diajukan (FAQ)</h2><h3>Apa beda Empat Konsensus Kebangsaan dengan Pilar Negara di TWK 2026?</h3><p>Substansinya mencakup Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika, namun di KepmenPAN-RB 674/2026 penamaannya resmi menjadi Empat Konsensus Kebangsaan berbasis studi kasus nyata ASN.</p><h3>Berapa minimal jawaban benar agar lolos passing grade TWK 65 dan TKP 166?</h3><p>TWK 65 minimal 13 soal benar dari 30 soal (+5/benar). TKP 166 dari 45 soal menuntut rata-rata minimal 3,7 per soal sehingga konsistensi skor 4 dan 5 adalah kunci aman.</p><h3>Bagaimana cara cepat menaikkan skor TKP di atas 190?</h3><p>Baca kalimat terakhir soal terlebih dahulu untuk mengenali aspeknya, eliminasi opsi pasif atau melanggar SOP, lalu pilih tindakan proaktif dan solutif.</p>"
    },
    {
      "id": "art-012",
      "title": "Contoh Soal PPPK 2026/2027 Lengkap (145 Soal: SJT Pedagogik Guru, Manajerial, Sosiokultural & Wawancara) + Kunci Skor Maksimal",
      "slug": "contoh-soal-pppk-2026-2027-sjt-pedagogik-guru-manajerial-wawancara",
      "excerpt": "Pahami struktur 145 soal PPPK (Teknis 90, Manajerial 25, Sosiokultural 20, Wawancara 10) + contoh soal SJT Pedagogik Guru bobot 1–5.",
      "image": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      "category": "Tips & Tricks",
      "tags": [
        "Soal PPPK 2026",
        "SJT Pedagogik Guru",
        "PPPK Teknis Nakes",
        "Manajerial Sosiokultural",
        "CAT Studihome"
      ],
      "status": "published",
      "createdAt": "2026-12-27T14:00:00Z",
      "updatedAt": "2026-12-28T08:00:00Z",
      "content": "<p>Berbeda dari SKD CPNS, <strong>Seleksi Kompetensi PPPK 2026/2027 memakai sistem pemeringkatan nilai tertinggi</strong> dari total <strong>145 soal dalam 130 menit</strong> (120 menit Kompetensi + 10 menit Wawancara). Anda wajib mengamankan skor puncak di <strong>Teknis/SJT (90 soal), Manajerial (25 soal), Sosiokultural (20 soal), dan Wawancara (10 soal)</strong>.</p><blockquote><strong>Ringkasan Eksekutif (Struktur 145 Soal PPPK):</strong> Kompetensi Teknis <strong>90 soal</strong> (Guru fokus <em>Situational Judgment Test</em> / SJT bobot 1–5; Teknis &amp; Nakes studi kasus jabatan), Manajerial <strong>25 soal</strong> (1–4), Sosiokultural <strong>20 soal</strong> (1–4), dan Wawancara <strong>10 soal</strong> (1–4). Simulasi resmi tersedia di <a href=\"https://cat.studihome.id\"><strong>Tryout CAT BKN 2026/2027 — Siap ASN</strong></a>.</blockquote><h2>Contoh Soal 1 — SJT Pedagogik PPPK Guru (Bobot 1–5)</h2><p>Di kelas heterogen, 6 siswa sangat cepat memahami pecahan sementara 5 siswa masih bingung konsep dasar pembilang dan penyebut. Langkah pembelajaran berdiferensiasi paling tepat adalah...</p><ul><li><strong>A.</strong> Melanjutkan materi ke bab berikutnya agar target kurikulum tepat waktu.</li><li><strong>B.</strong> Memberikan soal tambahan yang sama untuk seluruh siswa sebagai PR.</li><li><strong>C.</strong> Memetakan kesiapan belajar, mendampingi kelompok kecil 5 siswa dengan media konkret sambil memberi tantangan pemecahan masalah terapan bagi 6 siswa yang lebih cepat.</li><li><strong>D.</strong> Meminta 6 siswa yang pintar mengajar seluruh kelas menggantikan guru.</li></ul><p><strong>Kunci Skor 5:</strong> Opsi <strong>C</strong>. Prinsip emas SJT Guru: berpusat pada murid, asesmen diagnostik nyata, diferensiasi proses/konten, dan refleksi aktif.</p><h2>Contoh Soal 2 — Manajerial &amp; Sosiokultural (Bobot 1–4)</h2><p>Tim lintas unit terpecah pendapat karena perbedaan gaya kerja antar-generasi saat tenggat laporan tinggal 2 hari. <strong>Kunci Skor 4:</strong> Memfasilitasi diskusi singkat fokus pada target bersama, membagi peran sesuai kekuatan anggota tanpa menghakimi gaya kerja, dan menyepakati jadwal cek bersama hingga tuntas tepat waktu.</p><h2>Kunci Menaklukkan 10 Soal Wawancara PPPK dalam 10 Menit</h2><p>Wawancara berbasis komputer mengukur <strong>Integritas</strong> dan <strong>Moralitas</strong>. Pilih opsi yang menegaskan kejujuran penuh, penolakan tegas terhadap gratifikasi, loyalitas pelayanan publik di daerah penempatan, dan komitmen belajar berkelanjutan.</p><h2>Latihan Khusus Guru, Nakes, &amp; Teknis di CAT Studihome</h2><p>Akses paket bidang Anda di <a href=\"https://cat.studihome.id/soal\"><strong>Bank Soal Latihan CAT BKN 2027</strong></a> dan pelajari pemetaan indikator di <a href=\"https://cat.studihome.id/kisi-kisi\"><strong>Kisi-Kisi Resmi CAT BKN 674/2026 &amp; 406/2026</strong></a>. Uji coba 10 soal gratis tanpa login; akses penuh sekali bayar mulai Rp49.000 selamanya.</p><h2>Pertanyaan yang Sering Diajukan (FAQ)</h2><h3>Berapa jumlah total soal dan durasi ujian PPPK 2026/2027?</h3><p>Total 145 soal: 90 Kompetensi Teknis, 25 Manajerial, 20 Sosiokultural (120 menit), plus 10 Wawancara berbasis komputer (10 menit).</p><h3>Apa kunci mendapat skor 5 pada soal SJT PPPK Guru?</h3><p>Prioritaskan kebutuhan belajar murid, gunakan pendekatan aktif berdiferensiasi, berkolaborasi dengan orang tua/sejawat, dan jaga etika profesi guru.</p><h3>Apakah CAT Studihome menyediakan latihan untuk PPPK Guru, Nakes, dan Teknis sekaligus?</h3><p>Ya. CAT Studihome menyediakan bidang terpisah untuk PPPK Guru (SJT Pedagogik), PPPK Nakes &amp; UKOM CBT, PPPK Teknis, SKD CPNS, dan Sekolah Kedinasan dengan bedah bobot lengkap.</p>"
    },
    {
      "id": "art-013",
      "title": "Panduan Lengkap Agentic AI untuk Guru 2026/2027: Buat Modul Ajar Pembelajaran Mendalam (RPM), CP–TP–ATP & Soal HOTS dalam 5 Menit",
      "slug": "panduan-agentic-ai-guru-modul-ajar-pembelajaran-mendalam-rpm-2026",
      "excerpt": "Pangkas 80% waktu administrasi guru! Alur Agentic AI menyusun RPM Pembelajaran Mendalam (Permendikdasmen 1/2026 & 10/2025), ATP, dan soal HOTS.",
      "image": "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      "category": "AI & Pendidikan",
      "tags": [
        "Agentic AI Guru",
        "Pembelajaran Mendalam",
        "Modul Ajar RPM",
        "Kurikulum Merdeka 2026",
        "Paket Guru Produktif"
      ],
      "status": "published",
      "createdAt": "2026-12-27T17:00:00Z",
      "updatedAt": "2026-12-28T08:00:00Z",
      "content": "<p>Sebagian besar guru menghabiskan 6 hingga 10 jam setiap pekan hanya untuk mengetik perangkat ajar, memetakan CP–TP–ATP, merakit rubrik asesmen, dan menyusun soal HOTS. Di tahun ajaran 2026/2027, mengetik perintah pendek di chatbot biasa menghasilkan dokumen generik yang tidak selaras dengan <strong>Permendikdasmen No. 1 Tahun 2026 (Standar Proses)</strong> dan <strong>8 Dimensi Profil Lulusan (Permendikdasmen No. 10 Tahun 2025)</strong>.</p><blockquote><strong>Ringkasan Eksekutif (Agentic AI Guru 2026/2027):</strong> <strong>Agentic AI Guru</strong> bekerja dengan alur berantai terkunci: memetakan <strong>CP BSKAP 046/H/KR/2025 ke TP/ATP lalu Rencana Pembelajaran Mendalam (RPM)</strong> dengan 3 pengalaman belajar (<em>Memahami, Mengaplikasi, Merefleksi</em>) serta prinsip <em>Berkesadaran, Bermakna, Menggembirakan</em>, hingga otomatis melahirkan soal HOTS dan rubrik rapor yang saling nyambung.</blockquote><h2>Mengapa Chatbot Biasa Gagal untuk Perangkat Ajar Pembelajaran Mendalam?</h2><ul><li><strong>Tanpa Konteks Fase &amp; Murid:</strong> Hasil sering melompat antar-jenjang dan tidak berdiferensiasi.</li><li><strong>Terputus antara Modul, Soal &amp; Rapor:</strong> Tujuan Pembelajaran di modul berbeda dari indikator soal sumatif.</li><li><strong>Minim Konteks Lokal Indonesia:</strong> Contoh kasus generik sehingga kurang bermakna bagi murid.</li></ul><h2>Kerangka 4-Langkah Agentic AI Guru (Siap Pakai)</h2><ol><li><strong>Kunci Peran &amp; Fase:</strong> Tetapkan kelas, fase, mata pelajaran, alokasi JP, dan kesiapan nyata murid.</li><li><strong>Peta CP ke TP &amp; ATP:</strong> Turunkan Capaian Pembelajaran menjadi Tujuan Pembelajaran terukur + 2–3 dimensi Profil Lulusan relevan.</li><li><strong>Rakit Pengalaman Belajar Mendalam:</strong> Wajibkan tahap <em>Memahami</em> (pertanyaan pemantik), <em>Mengaplikasi</em> (proyek/studi kasus lokal), dan <em>Merefleksi</em> (asesmen formatif).</li><li><strong>Turunkan ke Asesmen &amp; Soal HOTS:</strong> Dari TP yang sama, susun kisi-kisi, soal C4–C6, kunci jawaban, pembahasan, dan rubrik 4 level.</li></ol><h2>Contoh Prompt Master RPM Pembelajaran Mendalam</h2><blockquote><em>\"Bertindaklah sebagai Desainer Instruksional Kurikulum Merdeka ahli Pembelajaran Mendalam. Susun Rencana Pembelajaran Mendalam (RPM) untuk [Mapel/Kelas/Fase], topik [Topik], durasi [JP], mengacu Permendikdasmen 1/2026 &amp; 8 Dimensi Profil Lulusan. Wajib memuat: (1) Identifikasi kesiapan murid, (2) 2 TP terukur, (3) 3 pengalaman belajar Memahami–Mengaplikasi–Merefleksi berlatar lokal Indonesia, (4) Asesmen formatif + rubrik 4 level, dan (5) 5 soal HOTS C4–C6 lengkap pembahasan.\"</em></blockquote><h2>Solusi Instan Tanpa Ribet: Paket Lengkap Guru Produktif Studihome</h2><p>Di <a href=\"https://studihome.id/foyer\"><strong>Foyer Studihome — Paket Lengkap Guru Produktif</strong></a> (Rp99.000 sekali bayar), Anda langsung memperoleh <strong>Agentic Daily Guru</strong>, generator <strong>Modul Ajar / RPM Unlimited</strong>, dan bank prompt <strong>Soal Asesmen HOTS Unlimited</strong>. Untuk persiapan seleksi ASN, akses juga <a href=\"https://cat.studihome.id\"><strong>CAT Studihome</strong></a>.</p><h2>Pertanyaan yang Sering Diajukan (FAQ)</h2><h3>Apa bedanya Agentic AI Guru dengan bertanya biasa ke ChatGPT atau Gemini?</h3><p>Chatbot biasa menjawab terpisah dan sering generik. Agentic AI Guru mengunci regulasi Kurikulum Merdeka, CP–TP–ATP, konteks kelas, dan menghubungkan modul, rubrik, hingga soal HOTS dalam satu alur.</p><h3>Apakah perangkat ajar hasil AI aman dipakai untuk supervisi kepala sekolah?</h3><p>Aman dan sangat efektif selama guru melakukan kurasi akhir sesuai karakter murid di kelas.</p><h3>Di mana mendapatkan paket prompt Agentic AI Guru siap pakai?</h3><p>Anda dapat mengakses Paket Lengkap Guru Produktif di studihome.id/foyer dengan sistem sekali bayar.</p>"
    },
    {
      "id": "art-014",
      "title": "Agentic AI untuk Kepala Sekolah 2026/2027: Otomasi Supervisi Akademik Pembelajaran Mendalam, Rapor Pendidikan ke RKAS/RKT & KSP",
      "slug": "agentic-ai-kepala-sekolah-supervisi-akademik-rkas-rkt-ksp-2026",
      "excerpt": "Transformasi kepemimpinan sekolah berbasis data! Pakai Agentic AI untuk supervisi akademik Pembelajaran Mendalam, analisis Rapor Pendidikan ke RKAS/RKT & KSP.",
      "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      "category": "AI & Pendidikan",
      "tags": [
        "Agentic AI Kepala Sekolah",
        "Supervisi Akademik",
        "RKAS RKT Otomatis",
        "KSP KOSP",
        "Paket AI Kepala Sekolah Pro"
      ],
      "status": "published",
      "createdAt": "2026-12-27T20:00:00Z",
      "updatedAt": "2026-12-28T08:00:00Z",
      "content": "<p>Tantangan terbesar Kepala Sekolah modern adalah <strong>tumpukan dokumen tata kelola yang menyita waktu kepemimpinan instruksional</strong>: membedah akar masalah Rapor Pendidikan, menyusun Perencanaan Berbasis Data (PBD) ke dalam RKT dan RKAS, merevisi KSP/KOSP, sekaligus melaksanakan supervisi akademik yang manusiawi kepada seluruh guru.</p><blockquote><strong>Ringkasan Eksekutif (Kepemimpinan Sekolah Berbasis Agentic AI):</strong> Dengan alur <strong>Agentic AI Kepala Sekolah</strong>, indikator Rapor Pendidikan langsung terpetakan menjadi matriks <em>Identifikasi–Refleksi–Benahi</em>, draf RKT/RKAS, instrumen supervisi berbasis <strong>Pembelajaran Mendalam</strong> (pra-observasi, observasi kelas, dialog reflektif), hingga Rencana Tindak Lanjut (RTL) guru dalam hitungan menit.</blockquote><h2>3 Sektor Strategis yang Langsung Berubah dengan Agentic AI</h2><h3>1. Supervisi Akademik Kemitraan Berbasis Pembelajaran Mendalam</h3><ul><li><strong>Pra-Observasi:</strong> Menyepakati fokus peningkatan kelas (pertanyaan pemantik &amp; diferensiasi).</li><li><strong>Observasi Kelas:</strong> Rubrik ringkas indikator <em>Berkesadaran, Bermakna, Menggembirakan</em>.</li><li><strong>Pasca-Observasi &amp; RTL:</strong> Draf umpan balik apresiatif yang spesifik dan menghasilkan RTL 30 hari terukur per guru.</li></ul><h3>2. Perencanaan Berbasis Data (PBD): Rapor Pendidikan ke RKT &amp; RKAS</h3><p>Masukkan ringkasan indikator merah/kuning Rapor Pendidikan (tanpa data pribadi sensitif), lalu biarkan alur AI memecah akar masalah menjadi program prioritas, indikator keberhasilan, jadwal semester, serta draf usulan RKT dan RKAS yang akuntabel.</p><h3>3. Penyusunan &amp; Review KSP / KOSP Tanpa Begadang</h3><p>Mempercepat penyusunan analisis karakteristik satuan pendidikan, penyelarasan visi-misi dengan 8 Dimensi Profil Lulusan, pengorganisasian intrakurikuler–kokurikuler, hingga kalender evaluasi kurikulum secara konsisten antar-bab.</p><h2>Contoh Prompt Eksekutif Supervisi &amp; RTL Kepala Sekolah</h2><blockquote><em>\"Bertindaklah sebagai Konsultan Kepemimpinan Instruksional &amp; Pengawas Sekolah ahli Pembelajaran Mendalam. Berdasarkan catatan observasi kelas berikut: [ringkasan temuan kelas], susun: (1) 3 poin apresiasi konkret bagi guru, (2) 2 area penguatan prioritas keterlibatan murid, (3) 4 pertanyaan coaching reflektif pasca-observasi, dan (4) Tabel RTL 30 hari yang realistis.\"</em></blockquote><h2>Siap Dipakai Hari Ini: Paket AI Kepala Sekolah Pro Studihome</h2><p>Dapatkan sistem siap pakai di <a href=\"https://studihome.id/foyer\"><strong>Foyer Studihome — Paket AI Kepala Sekolah Pro</strong></a> (Rp99.000 sekali bayar): lengkap dengan <strong>Prompt Supervisi &amp; Evaluasi Kinerja Guru</strong>, <strong>Generator RKAS &amp; RKT Otomatis</strong>, dan <strong>Template Dokumen KOSP/KSP</strong>. Jelajahi juga kolaborasi kreator digital di <a href=\"https://studihome.id/studio-ai\"><strong>Studio AI Studihome</strong></a>.</p><h2>Pertanyaan yang Sering Diajukan (FAQ)</h2><h3>Apakah penggunaan AI untuk RKT, RKAS, dan KSP diperbolehkan untuk sekolah?</h3><p>Diperbolehkan sebagai alat bantu draf dan analisis data selama Kepala Sekolah bersama Tim Pengembang Kurikulum memverifikasi akurasi, menjaga privasi data, dan menyesuaikan keputusan dengan kondisi nyata sekolah.</p><h3>Bagaimana menjaga keamanan data sekolah saat memakai Agentic AI?</h3><p>Jangan pernah memasukkan NIK, nomor rekening, atau data pribadi sensitif murid/guru ke layanan AI publik. Gunakan data agregat, indikator mutu, atau inisial.</p><h3>Apa saja isi Paket AI Kepala Sekolah Pro di Studihome?</h3><p>Mencakup alur prompt supervisi &amp; evaluasi kinerja guru, generator RKAS &amp; RKT berbasis data, template dokumen KSP/KOSP, dan panduan kepemimpinan instruksional di studihome.id/foyer.</p>"
    }
  ];

  // Server-side read-only export for the Markdown endpoint. Browser execution continues unchanged.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SEED_ARTICLES };
    return;
  }

  function normalizeTitleKey(title) {
    return String(title || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function dedupeArticles(list) {
    const seedSlugs = new Set(SEED_ARTICLES.map(a => a.slug));
    const seedIds = new Set(SEED_ARTICLES.map(a => a.id));
    const byId = new Map(), bySlug = new Map(), byTitle = new Map();
    const score = (a) => (seedSlugs.has(a.slug) ? 4 : 0) + (seedIds.has(a.id) ? 2 : 0) + (String(a.title || '').includes(':') ? 1 : 0);
    const out = [];
    for (const a of (Array.isArray(list) ? list : [])) {
      if (!a || !a.title) continue;
      const tKey = normalizeTitleKey(a.title);
      const prevIdx = byId.has(a.id) ? byId.get(a.id) : (bySlug.has(a.slug) ? bySlug.get(a.slug) : (tKey && byTitle.has(tKey) ? byTitle.get(tKey) : -1));
      if (prevIdx >= 0) {
        if (score(a) >= score(out[prevIdx])) out[prevIdx] = a;
        continue;
      }
      const idx = out.push(a) - 1;
      if (a.id) byId.set(a.id, idx);
      if (a.slug) bySlug.set(a.slug, idx);
      if (tKey) byTitle.set(tKey, idx);
    }
    return out;
  }

  // ---- Data helpers ----
  function getAll() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      const storedVersion = parseInt(localStorage.getItem(VERSION_KEY) || '0', 10);
      if (stored && Array.isArray(stored)) {
        if (storedVersion >= CURRENT_VERSION) return dedupeArticles(stored);
        const correctedLegacyImage = 'https://images.unsplash.com/photo-1556742049-0a67daf40955?auto=format&fit=crop&w=800&q=80';
        const seedById = new Map(SEED_ARTICLES.map(article => [article.id, article]));
        const migrated = stored.map(article => {
          if (!article) return article;
          const seed = seedById.get(article.id);
          if (article.id === 'art-005' && article.image === correctedLegacyImage) {
            return Object.assign({}, article, { image: seed.image });
          }
          if (seed && ['art-001', 'art-002', 'art-003', 'art-004'].includes(article.id) && !String(article.image || '').trim()) {
            return Object.assign({}, article, { image: seed.image });
          }
          return article;
        });
        const existingKeys = new Set(migrated.filter(Boolean).flatMap(article => [article.id, article.slug]));
        const additions = SEED_ARTICLES.filter(article => !existingKeys.has(article.id) && !existingKeys.has(article.slug));
        const merged = dedupeArticles(migrated.concat(additions));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        localStorage.setItem(VERSION_KEY, String(CURRENT_VERSION));
        return merged;
      }
    } catch (e) { /* fall through */ }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_ARTICLES));
    localStorage.setItem(VERSION_KEY, String(CURRENT_VERSION));
    return SEED_ARTICLES.slice();
  }

  function getPublished() {
    return getAll()
      .filter(a => a.status === 'published')
      .slice()
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }

  function getBySlug(slug) {
    return getAll().find(a => a.slug === slug && a.status === 'published') || null;
  }

  function getById(id) {
    return getAll().find(a => a.id === id) || null;
  }

  function normalizeTags(value) {
    const raw = Array.isArray(value) ? value : String(value || '').split(',');
    const seen = new Set();
    return raw.reduce((tags, item) => {
      const tag = String(item || '').trim().replace(/^#+/, '').slice(0, 40);
      const key = tag.toLocaleLowerCase('id-ID');
      if (tag && !seen.has(key) && tags.length < 12) {
        seen.add(key);
        tags.push(tag);
      }
      return tags;
    }, []);
  }

  function save(article) {
    const articles = getAll();
    if (!article.id) {
      article.id = 'art-' + Date.now().toString(36);
    }
    // Auto-generate slug from title
    if (!article.slug || article.titleChanged) {
      article.slug = slugify(article.title);
      delete article.titleChanged;
    }
    article.tags = normalizeTags(article.tags);
    article.updatedAt = new Date().toISOString();
    if (!article.createdAt) article.createdAt = article.updatedAt;

    const idx = articles.findIndex(a => a.id === article.id);
    if (idx >= 0) {
      articles[idx] = { ...articles[idx], ...article };
    } else {
      articles.push(article);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dedupeArticles(articles)));
    return article;
  }

  function remove(id) {
    const articles = getAll().filter(a => a.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  }

  function slugify(text) {
    const cleaned = String(text || 'article')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80)
      .replace(/-+$/g, '');
    return cleaned || ('artikel-' + Date.now().toString(36));
  }

  // ---- HTML helpers ----
  function normalizeArticleImageSrc(value) {
    const source = String(value || '').trim().split('\\').join('/');
    if (!source) return '';
    if (source.startsWith('data:image/') || source.startsWith('blob:') || source.startsWith('https://') || source.startsWith('http://')) return source;
    if (source.startsWith('//')) return 'https:' + source;
    return '/' + source.replace(/^[./]+/, '');
  }

  function renderBlogImageGuardStyles() {
    return `<style id="blog-mobile-image-guard">
      .balkon-card-media{width:100%;aspect-ratio:16 / 9;height:auto;overflow:hidden}
      .balkon-card-image{width:100%;height:100%;display:block;object-fit:cover;object-position:center}
      .blog-article-hero-image{width:100%;aspect-ratio:16 / 9;height:auto;display:block;object-fit:cover;object-position:center}
      .blog-article-content img{max-width:100%!important;height:auto!important;display:block!important;margin:1.5rem auto!important;border-radius:.75rem!important}
    </style>`;
  }

  function getArticleImageSrc(article) {
    const source = normalizeArticleImageSrc(article && article.image);
    if (source) return source;

    // A deterministic, locally rendered cover for articles without an uploaded image.
    // It uses only the article's existing public title/category and avoids remote stock assets.
    const category = String(article && article.category || 'Artikel').replace(/[<>&"]/g, '').slice(0, 28);
    const title = String(article && article.title || 'Studihome').replace(/[<>&"]/g, '').slice(0, 54);
    const palette = category === 'Bisnis'
      ? ['#0f766e', '#14b8a6']
      : category === 'Tentang Kami'
        ? ['#7c3aed', '#a78bfa']
        : ['#151c75', '#3f48bf'];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img" aria-label="${title}">
      <defs>
        <linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${palette[0]}"/><stop offset="1" stop-color="${palette[1]}"/></linearGradient>
        <filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="28"/></filter>
      </defs>
      <rect width="1200" height="675" fill="url(#b)"/>
      <circle cx="1040" cy="80" r="220" fill="#facc15" fill-opacity=".22" filter="url(#s)"/>
      <circle cx="160" cy="610" r="260" fill="#fff" fill-opacity=".10" filter="url(#s)"/>
      <path d="M0 510C250 410 520 680 1200 420V675H0Z" fill="#fff" fill-opacity=".10"/>
      <text x="78" y="100" fill="#fff" fill-opacity=".88" font-family="Arial, sans-serif" font-size="30" font-weight="700" letter-spacing="4">STUDIHOME</text>
      <text x="78" y="165" fill="#fef3c7" font-family="Arial, sans-serif" font-size="26" font-weight="700">${category.toUpperCase()}</text>
      <text x="78" y="510" fill="#fff" font-family="Arial, sans-serif" font-size="52" font-weight="700">${title}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function renderCardHTML(article, showExcerpt) {
    const dateStr = new Date(article.createdAt).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
    const categoryColors = {
      'Pendidikan': 'bg-blue-100 text-blue-700',
      'Bisnis': 'bg-amber-100 text-amber-700',
      'Tentang Kami': 'bg-emerald-100 text-emerald-700'
    };
    const catClass = categoryColors[article.category] || 'bg-slate-100 text-slate-600';
    const imageSrc = getArticleImageSrc(article);

    return `<article class="blog-card"><a href="/balkon/${encodeURIComponent(article.slug)}" data-balkon-link data-balkon-slug="${esc(article.slug)}" class="block h-full group">
      <div class="card-3d rounded-2xl overflow-hidden bg-white border border-blue-50 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
        <div class="w-full h-auto overflow-hidden rounded-t-2xl bg-slate-100">
          <img src="${esc(imageSrc)}" alt="${esc(article.title)}" class="block w-full h-[200px] sm:h-[220px] md:h-[240px] object-cover object-center rounded-t-2xl transition-transform duration-700 ease-in-out group-hover:scale-105" loading="lazy">
        </div>
        <div class="p-3">
          <div class="flex items-center gap-2 mb-1.5">
            <span class="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${catClass}">${esc(article.category || 'Artikel')}</span>
            <span class="text-[10px] text-slate-400">${dateStr}</span>
          </div>
          <h3 class="text-sm font-extrabold text-[#151c75] leading-snug mb-1 line-clamp-2 group-hover:text-[#3f48bf] transition-colors">${esc(article.title)}</h3>
          ${showExcerpt !== false ? `<p class="text-xs text-slate-500 leading-relaxed line-clamp-2">${esc(article.excerpt || '')}</p>` : ''}
        </div>
      </div>
    </a></article>`;
  }

  function renderBalkonCardHTML(article, index) {
    const imageSrc = getArticleImageSrc(article);
    const prioritize = Number(index) < 4;
    const loading = prioritize ? 'eager' : 'lazy';
    const fetchPriority = Number(index) < 2 ? 'high' : 'auto';

    return `<article class="w-full">
      <a href="/balkon/${encodeURIComponent(article.slug)}" data-balkon-link data-balkon-slug="${esc(article.slug)}" class="block w-full cursor-pointer transition-transform hover:-translate-y-1 group">
        <div class="card-3d w-full rounded-2xl overflow-hidden flex flex-col bg-white p-3.5 sm:p-4 border border-slate-200/80 transition-all duration-200 hover:shadow-md">
          <div class="balkon-card-media relative w-full rounded-xl overflow-hidden mb-2.5 card-3d-inset">
            <img src="${esc(imageSrc)}" alt="${esc(article.title)}" class="balkon-card-image block w-full h-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105" loading="${loading}" fetchpriority="${fetchPriority}" referrerpolicy="no-referrer">
          </div>
          <h2 class="font-extrabold text-sm sm:text-base leading-snug text-[#151c75] transition-colors group-hover:text-[#3f48bf]">${esc(article.title)}</h2>
          <p class="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">${esc(article.excerpt || '')}</p>
        </div>
      </a>
    </article>`;
  }

  function renderBalkonPage() {
    const main = document.getElementById('main-content');
    if (!main) return;
    const posts = getPublished();
    const featuredPosts = posts.slice(0, 2);
    const regularPosts = posts.slice(2);
    const featuredCards = featuredPosts.map((article, index) => renderBalkonCardHTML(article, index)).join('');
    const regularCards = regularPosts.map((article, index) => renderBalkonCardHTML(article, index + featuredPosts.length)).join('');

    main.innerHTML = `${renderBlogImageGuardStyles()}<section class="py-8 sm:py-12">
      <a href="/" data-balkon-home-link class="inline-flex items-center gap-1.5 text-xs font-bold text-[#151c75] hover:text-[#3f48bf] transition-colors mb-6">
        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Kembali ke Teras
      </a>
      <header class="mb-8 sm:mb-10">
        <h1 class="balkon-title text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-8 flex items-center gap-2 whitespace-nowrap">
          <span class="text-amber-500">Balkon</span>
          <span class="text-blue-900">Studihome</span>
        </h1>
      </header>
      ${posts.length ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">${featuredCards}</div>
        ${regularPosts.length ? `<div class="grid grid-cols-1 md:grid-cols-3 gap-6">${regularCards}</div>` : ''}
      ` : `<div class="rounded-2xl bg-white px-6 py-16 text-center shadow-sm"><i class="fa-regular fa-newspaper text-4xl text-slate-300" aria-hidden="true"></i><h2 class="mt-4 text-lg font-bold text-slate-700">Belum ada artikel</h2><p class="mt-1 text-sm text-slate-500">Artikel baru akan segera hadir.</p></div>`}
    </section>`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function prefetchBalkonArticle(slug) {
    return getBySlug(slug) || null;
  }

  function openBalkonArticle(slug) {
    const article = getBySlug(slug);
    if (!article) { App.router.navigate('balkon'); return; }
    const main = document.getElementById('main-content');
    if (!main) return;
    const data = App.state.publicData || {};
    main.innerHTML = `<div class="max-w-6xl mx-auto px-2 sm:px-4 md:px-6 py-8 sm:py-12">${renderArticleDetail(article, data.products || [])}</div>`;
    const back = main.querySelector('.blog-article-back');
    if (back) {
      back.onclick = (event) => {
        event.preventDefault();
        App.router.navigate('balkon');
      };
      back.innerHTML = '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Kembali ke Balkon';
    }
    const canonicalPath = '/balkon/' + encodeURIComponent(article.slug);
    App.ui.updateSeo({
      title: article.title + ' | Balkon Studihome',
      description: article.excerpt || article.title,
      path: canonicalPath,
      ogType: 'article',
      image: article.image || 'https://studihome.id/assets/og-image.png',
      markdownPath: canonicalPath + '.md',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt || article.title,
        image: [article.image || 'https://studihome.id/assets/og-image.png'],
        datePublished: article.createdAt || null,
        dateModified: article.updatedAt || article.createdAt || null,
        author: { '@type': 'Organization', name: 'Studihome' },
        publisher: { '@type': 'Organization', name: 'Studihome', url: 'https://studihome.id/' },
        mainEntityOfPage: 'https://studihome.id' + canonicalPath
      }
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // Previous / next article navigation rendered directly below the article canvas.
  // Follows the same newest-first ordering used by the Balkon listing page and the
  // delegated /balkon/:slug SPA links. Minimal controls: one soft-rounded button per
  // side that carries only the neighboring article's title (direction is communicated
  // by a small arrow on the outer edge + an accessible aria-label).
  function renderArticleNav(article) {
    const posts = getPublished();
    if (!article || !posts || posts.length < 2) return '';
    const index = posts.findIndex(p => p && p.slug === article.slug);
    if (index === -1) return '';

    const previous = index > 0 ? posts[index - 1] : null;
    const next = index < posts.length - 1 ? posts[index + 1] : null;
    if (!previous && !next) return '';

    function sideButton(post, isNext) {
      if (!post) return '';
      const title = esc(post.title || '');
      const slug = encodeURIComponent(post.slug || '');
      const label = isNext ? 'Postingan Berikutnya' : 'Postingan Sebelumnya';
      const arrow = isNext ? '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>' : '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>';
      return `<a class="balkon-pnav-btn ${isNext ? 'is-next' : 'is-prev'}" href="/balkon/${slug}" data-balkon-link data-balkon-slug="${esc(post.slug || '')}" aria-label="${label}: ${title}" title="${title}">
        ${isNext ? `<span class="balkon-pnav-title">${title}</span>${arrow}` : `${arrow}<span class="balkon-pnav-title">${title}</span>`}
      </a>`;
    }

    return `<nav class="balkon-pnav" aria-label="Navigasi artikel Balkon">${sideButton(previous, false)}${sideButton(next, true)}</nav>`;
  }

  function renderArticleDetail(article, products) {
    const dateStr = new Date(article.createdAt).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
    const imageSrc = getArticleImageSrc(article);

    // Contextual promo banner logic
    const cat = (article.category || '').toLowerCase();
    const tags = (article.tags || []).map(t => t.toLowerCase()).join(' ');
    const allText = cat + ' ' + tags;

    let promo = {};
    if (allText.includes('umkm') || allText.includes('bisnis') || allText.includes('penjualan')) {
      promo = {
        badge: '🔥 Promo Khusus Pembaca Bisnis',
        title: 'Otomatiskan Penjualan & Konten UMKM Anda!',
        desc: 'Kit Otomasi Penjualan & Konten AI — produksi konten jualan, caption, follow-up pelanggan secara otomatis 24/7.',
        originalPrice: 250000,
        promoPrice: 111000,
        cta: 'Ambil Promo Sekarang'
      };
    } else if (allText.includes('guru') || allText.includes('sekolah') || allText.includes('pendidikan') || allText.includes('kepala')) {
      promo = {
        badge: '🔥 Promo Khusus Pendidik',
        title: 'Paket AI Lengkap untuk Guru & Sekolah!',
        desc: 'Paket AI Kepala Sekolah Pro + Guru Produktif — RPP, modul ajar, asesmen, dan supervisi digital dalam satu langganan.',
        originalPrice: 199000,
        promoPrice: 99000,
        cta: 'Ambil Promo Sekarang'
      };
    } else {
      promo = {
        badge: '🔥 Promo Starter Pack',
        title: 'Mulai Perjalanan AI Anda di Studihome!',
        desc: 'Studihome Starter Pack — akses koleksi prompt, template, dan solusi Agentic AI untuk produktivitas tanpa batas.',
        originalPrice: 149000,
        promoPrice: 49000,
        cta: 'Klaim Promo Sekarang'
      };
    }

    const discount = Math.round((1 - promo.promoPrice / promo.originalPrice) * 100);

    let promoHTML = `
      <aside aria-label="Penawaran Spesial" class="blog-article-promo rounded-2xl overflow-hidden shadow-xl" style="background:linear-gradient(135deg,#1a3a8a,#2d5be3);padding:1px">
        <div class="rounded-2xl" style="display:flex;flex-wrap:wrap;align-items:center;gap:clamp(16px,2vw,28px);padding:clamp(20px,3vw,32px);background:linear-gradient(135deg,#1e3a8a,#3b5bdb)">
          <!-- Left: text -->
          <div style="flex:1 1 360px;min-width:0;display:flex;flex-direction:column;align-items:flex-start">
            <span style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:9999px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:8px;white-space:nowrap;background:rgba(250,204,21,.2);color:#facc15">${promo.badge}</span>
            <h3 style="color:#fff;font-size:18px;font-weight:800;line-height:1.3;margin:0">${promo.title}</h3>
          </div>

          <!-- Right: CTA -->
          <div style="flex:1 1 260px;min-width:min(100%,260px);max-width:360px">
            <button onclick="App.router.navigate('products')" style="width:100%;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 24px;border-radius:12px;font-size:14px;font-weight:800;white-space:nowrap;cursor:pointer;border:none;transition:all .2s;background:linear-gradient(135deg,#f59e0b,#d97706);color:#1e3a8a;box-shadow:0 4px 14px rgba(245,158,11,.35)" onmouseover="this.style.transform='translateY(-1px)';this.style.boxShadow='0 6px 20px rgba(245,158,11,.45)'" onmouseout="this.style.transform='';this.style.boxShadow='0 4px 14px rgba(245,158,11,.35)'">
              ${promo.cta} <i class="fa-solid fa-arrow-right" style="font-size:12px"></i>
            </button>
          </div>
        </div>
      </aside>`;

    // ISO date for <time datetime>
    const isoDate = article.createdAt ? article.createdAt.slice(0, 10) : '';
    const readMin = Math.ceil((article.content || '').replace(/<[^>]*>/g, '').split(/\s+/).length / 200);
    const articleNav = renderArticleNav(article);

    return `${renderBlogImageGuardStyles()}
      <style>
        .blog-article-page{width:min(100%,48rem);margin:0 auto;padding:0 0 clamp(2.5rem,5vw,3rem);box-sizing:border-box}
        .blog-article-canvas,.blog-article-promo{width:100%;box-sizing:border-box}
        .blog-article-promo{margin-top:clamp(1.5rem,4vw,2.5rem)}
        .blog-article-inner{padding:clamp(1.25rem,3vw,2rem) clamp(.75rem,4vw,3rem) clamp(1.5rem,4vw,2.5rem)}
        .blog-article-back{margin-bottom:clamp(1.25rem,2.5vw,1.75rem)}
        .blog-article-category{margin:clamp(.5rem,1vw,.75rem) 0 clamp(1.25rem,2.5vw,1.75rem)}
        .blog-article-actions{margin:clamp(2.5rem,5vw,3.5rem) 0 clamp(.75rem,2vw,1.25rem);padding-top:clamp(1.5rem,3vw,2rem)}
        .balkon-pnav{display:flex;gap:.6rem;margin:clamp(1.25rem,3vw,2rem) 0 0;box-sizing:border-box}
        .balkon-pnav-btn{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:.5rem;padding:.72rem 1rem;border:1px solid #e6ebf5;border-radius:.9rem;background:#f8fafc;color:#475569;text-decoration:none;transition:border-color .18s ease,background .18s ease,color .18s ease;box-sizing:border-box}
        .balkon-pnav-btn:hover{border-color:#c7d6f7;background:#eef4ff;color:#151c75}
        .balkon-pnav-btn i{flex:0 0 auto;font-size:.75rem;line-height:1;color:#94a3b8;transition:color .18s ease}
        .balkon-pnav-btn:hover i{color:#151c75}
        .balkon-pnav-btn .balkon-pnav-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:700;line-height:1.35;transition:color .18s ease}
        .balkon-pnav-btn.is-next .balkon-pnav-title{text-align:right}
        @media (max-width:520px){.balkon-pnav{flex-direction:column}.balkon-pnav-btn.is-next .balkon-pnav-title{text-align:left}}
        @media (max-width:639px){.blog-article-canvas,.blog-article-promo{width:min(100vw,calc(100% + 16px));margin-left:50%;margin-right:0;transform:translateX(-50%)}.blog-article-inner{padding-inline:clamp(.875rem,4vw,1.25rem)}}
      </style>
      <div class="blog-article-page">
        <!-- Back button -->
        <button onclick="App.router.navigate('home')" class="blog-article-back inline-flex items-center gap-1.5 text-xs font-bold text-[#151c75] hover:text-[#3f48bf] transition-colors">
          <i class="fa-solid fa-arrow-left"></i> Kembali ke Teras
        </button>

        <!-- White Canvas Article Container -->
        <article class="blog-article-canvas w-full bg-white rounded-3xl md:shadow-md md:border border-slate-100 overflow-hidden">
          <div class="blog-article-inner">
            <!-- Category (semantic) -->
            <nav aria-label="Kategori Artikel" class="blog-article-category">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
                <i class="fa-solid fa-folder-open text-[9px]"></i>${esc(article.category || 'Artikel')}
              </span>
            </nav>

            <!-- Title (H1 semantic) -->
            <h1 class="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-4">${esc(article.title)}</h1>

            <!-- Meta: date + reading time (semantic <time>) -->
            <div class="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-6 pb-6 border-b border-slate-100">
              ${isoDate ? '<time datetime="' + isoDate + '" class="inline-flex items-center gap-1"><i class="fa-regular fa-calendar"></i>' + dateStr + '</time>' : '<span><i class="fa-regular fa-calendar mr-1"></i>' + dateStr + '</span>'}
              <span class="inline-flex items-center gap-1"><i class="fa-regular fa-clock"></i>${readMin} menit baca</span>
            </div>

            <!-- Hero image -->
            <figure class="rounded-2xl overflow-hidden mb-8 bg-slate-50 border border-slate-100">
              <img src="${esc(imageSrc)}" alt="${esc(article.title)}" class="blog-article-hero-image block w-full h-auto object-cover object-center rounded-2xl my-6 shadow-md" loading="eager">
            </figure>

            <!-- Article body -->
            <div class="prose prose-sm max-w-none text-slate-700 leading-relaxed" style="font-size:15px;line-height:1.85">
              ${App.blog.processContent(article.content || '<p class="text-slate-400 italic">Konten artikel belum tersedia.</p>')}
            </div>

            <!-- Tags + Share (inline) -->
            <div class="blog-article-actions flex flex-wrap items-center justify-between gap-4 border-t border-slate-100/80">
              <!-- Left: tags -->
              ${article.tags && article.tags.length ? '<div class="flex flex-wrap gap-2">' + article.tags.map(t => '<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100 transition-colors">#' + esc(t) + '</span>').join('') + '</div>' : ''}
              <!-- Right: single share button -->
              <button onclick="App.blog.shareArticle('${esc(article.title)}', '${esc(article.slug)}')" class="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-medium rounded-full transition-colors shrink-0">
                <i class="fa-solid fa-share-nodes text-xs"></i> Bagikan
              </button>
            </div>
          </div>
        </article>

        <!-- Previous / next article navigation (below the canvas) -->
        ${articleNav}

        <!-- Contextual Promo Banner (OUTSIDE white canvas) -->
        ${promoHTML}
      </div>`;
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, c =>
      ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]
    );
  }

  // Process article content: wrap prompt blocks with styled container + copy button
  function processContent(html) {
    if (!html) return '';
    const articleImageClass = 'blog-article-content-image block w-full h-auto object-cover rounded-xl my-6';
    const normalizedHtml = html.replace(/<img\b([^>]*)>/gi, function(match, attrs) {
      const sourceMatch = attrs.match(/\ssrc=(["'])(.*?)\1/i);
      const normalizedSource = normalizeArticleImageSrc(sourceMatch ? sourceMatch[2] : '');
      const withoutClass = attrs
        .replace(/\sclass=(["'])[^"']*\1/gi, '')
        .replace(/\ssrc=(["'])(.*?)\1/gi, '');
      const srcAttr = normalizedSource ? ' src="' + esc(normalizedSource) + '"' : '';
      return '<img' + withoutClass + srcAttr + ' class="' + articleImageClass + '" style="max-width:100%;height:auto;display:block;margin:1.5rem auto;border-radius:0.75rem;">';
    });
    return normalizedHtml.replace(/<pre><code(?:\s+class="prompt-block")?>([\s\S]*?)<\/code><\/pre>/gi, function(match, code) {
      const decoded = code.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
      const id = 'pb-' + Math.random().toString(36).slice(2, 8);
      return '<figure class="my-6 relative rounded-2xl overflow-hidden border border-blue-200/80 shadow-sm" style="background:linear-gradient(160deg,#eff6ff,#dbeafe)">' +
        '<button onclick="App.blog.copyPrompt(this, \''+id+'\')" class="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-blue-700 transition-all duration-200 hover:bg-blue-600 hover:text-white" style="background:rgba(255,255,255,.92);border:1px solid #bfdbfe;backdrop-filter:blur(6px);box-shadow:0 2px 8px rgba(59,130,246,.14)" data-id="'+id+'">' +
          '<i class="fa-regular fa-copy text-[11px]"></i> <span class="btn-label">Salin</span>' +
        '</button>' +
        '<pre id="'+id+'" class="p-5 overflow-x-auto text-[13px] md:text-sm leading-relaxed text-blue-950" style="margin:0;background:transparent;font-family:\'JetBrains Mono\',\'Fira Code\',\'Cascadia Code\',monospace;tab-size:2"><code>' + decoded + '</code></pre>' +
      '</figure>';
    });
  }

  function shareArticle(title, slug) {
    const url = 'https://studihome.id/balkon/' + slug;
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url).then(() => {
        App.ui && App.ui.toast && App.ui.toast('Link artikel disalin!', 'success');
      }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = url; ta.style.cssText = 'position:fixed;left:-9999px';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); App.ui && App.ui.toast && App.ui.toast('Link artikel disalin!', 'success'); } catch(e) {}
        document.body.removeChild(ta);
      });
    }
  }

  function copyPrompt(btn, id) {
    const pre = document.getElementById(id);
    if (!pre) return;
    const text = pre.textContent || pre.innerText;
    const label = btn.querySelector('.btn-label');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        if (label) label.textContent = 'Tersalin! \u2705';
        btn.classList.add('text-emerald-400');
        setTimeout(() => { if (label) label.textContent = 'Salin Prompt'; btn.classList.remove('text-emerald-400'); }, 2000);
      }).catch(() => fallbackCopy(text, btn, label));
    } else {
      fallbackCopy(text, btn, label);
    }
  }

  function fallbackCopy(text, btn, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); if (label) label.textContent = 'Tersalin! \u2705'; btn.classList.add('text-emerald-400'); setTimeout(() => { if (label) label.textContent = 'Salin'; btn.classList.remove('text-emerald-400'); }, 2000); } catch(e) {}
    document.body.removeChild(ta);
  }

  // ---- Blog module (App.blog) ----
  window.App = window.App || {};
  App.blog = {
    getAll,
    getPublished,
    getBySlug,
    getById,
    normalizeTags,
    save,
    remove,
    renderCardHTML,
    renderBalkonPage,
    openBalkonArticle,
    prefetchBalkonArticle,
    renderArticleDetail,
    slugify,
    processContent,
    copyPrompt,
    shareArticle,

    // Open article detail page
    // Render blog listing page
    renderPage() {
      const main = document.getElementById('main-content');
      if (!main) return;
      const articles = this.getPublished();
      if (articles.length === 0) {
        main.innerHTML = `<div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div class="text-center py-16">
            <i class="fa-regular fa-newspaper text-4xl text-slate-300 mb-4"></i>
            <h2 class="text-lg font-bold text-slate-400">Belum ada artikel</h2>
            <p class="text-xs text-slate-400 mt-1">Artikel akan segera hadir.</p>
          </div>
        </div>`;
        return;
      }
      main.innerHTML = `<div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <button onclick="App.router.navigate('home')" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#151c75] hover:text-[#3f48bf] transition-colors mb-6">
          <i class="fa-solid fa-arrow-left"></i> Kembali ke Teras
        </button>
        <h1 class="text-2xl sm:text-3xl font-black text-[#151c75] mb-2">Blog & Artikel</h1>
        <p class="text-sm text-slate-500 mb-8">Insights, tips, dan berita terbaru seputar AI dan pendidikan.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          ${articles.map(a => this.renderCardHTML(a)).join('')}
        </div>
      </div>`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this._startAutoSlider();
    },

    // Start slider after render
    _startAutoSlider() {
      if (App.featuredSlider) {
        setTimeout(() => App.featuredSlider.start(), 500);
      }
    },

    openArticle(slug) {
      const article = getBySlug(slug);
      if (!article) { App.router.navigate('home'); return; }
      const main = document.getElementById('main-content');
      if (!main) return;
      const data = App.state.publicData || {};
      const products = data.products || [];
      main.innerHTML = `<div class="max-w-6xl mx-auto px-2 sm:px-4 md:px-6 py-8 sm:py-12">${renderArticleDetail(article, products)}</div>`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Update SEO (canonical /balkon path even in the legacy renderer)
      App.ui.updateSeo({
        title: article.title + ' | Balkon Studihome',
        description: article.excerpt || article.title,
        path: '/balkon/' + article.slug,
        ogType: 'article'
      });
    }
  };

  // ------------------------------------------------------------------
  // Legacy /blog -> canonical /balkon redirect (SEO/GEO).
  // Server-side 301s (vercel.json) already cover full page loads and
  // crawlers. This guards SPA navigation: any in-app call that still
  // targets a retired /blog path is normalized to its /balkon twin
  // (/blog/<slug> keeps the slug), and the browser URL is rewritten so
  // the legacy path never stays visible. The original router methods are
  // wrapped, never replaced, so existing behavior is preserved.
  // ------------------------------------------------------------------
  function toBalkonPath(path) {
    const value = String(path || '');
    if (value === '/blog' || value === '/blog/') return '/balkon';
    if (value.indexOf('/blog/') === 0) {
      const rest = value.slice('/blog/'.length).replace(/^\/+|\/+$/g, '');
      return rest ? '/balkon/' + rest : '/balkon';
    }
    return null;
  }

  function installLegacyBlogCanonicalRedirect() {
    const router = (typeof App !== 'undefined' && App && App.router) || null;
    if (!router || router._blogCanonicalRedirectInstalled) return;
    router._blogCanonicalRedirectInstalled = true;

    const originalNavigate = typeof router.navigate === 'function' ? router.navigate.bind(router) : null;
    const originalRoutePath = typeof router.routePath === 'function' ? router.routePath.bind(router) : null;

    if (originalRoutePath) {
      router.routePath = function (path) {
        const canonical = toBalkonPath(path);
        if (!canonical) return originalRoutePath(path);
        const target = canonical + (window.location.search || '');
        if (window.location.pathname + window.location.search !== target) {
          try { window.history.replaceState({}, '', target); } catch (e) { /* never break on redirect bookkeeping */ }
        }
        return originalRoutePath(canonical);
      };
    }

    if (originalNavigate) {
      router.navigate = function (tab, options) {
        if (tab === 'blog') return originalNavigate('balkon', options);
        return originalNavigate(tab, options);
      };
    }

    // Edge case: if the page somehow loaded while already sitting on a
    // /blog URL (e.g. sandbox/preview without the Vercel 301), move it to
    // the canonical URL and let the router re-render the Balkon view.
    const flushLegacyUrl = function () {
      const canonical = toBalkonPath(window.location.pathname);
      if (!canonical) return;
      try {
        const target = canonical + (window.location.search || '');
        if (window.location.pathname + window.location.search !== target) {
          window.history.replaceState({}, '', target);
        }
        if (typeof App.router.handlePath === 'function') App.router.handlePath();
      } catch (e) { /* ignore; page is still usable */ }
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', flushLegacyUrl, { once: true });
    } else {
      flushLegacyUrl();
    }
  }


  /* === STUDIHOME_BLOG_CLOUD_SYNC_AUTO_INDEX === */
  function installBlogCloudSyncAndAutoIndex() {
    if (typeof window === 'undefined' || !window.App || !window.App.blog) return;
    const api = window.App.blog;
    if (api.__cloudSyncInstalled) return;
    api.__cloudSyncInstalled = true;

    const GOOGLE_MEDIA_RE = /^https:\/\/(?:drive\.google\.com|docs\.google\.com|drive\.usercontent\.google\.com|photos\.app\.goo\.gl|photos\.google\.com|lh[3-6]\.googleusercontent\.com)\//i;

    function isGoogleMediaUrl(url) {
      return GOOGLE_MEDIA_RE.test(String(url || '').trim());
    }

    function setMediaStatus(msg, tone) {
      const el = document.getElementById('blog-image-media-status');
      if (!el) return;
      el.textContent = msg || '';
      el.className = 'mt-1 text-[10px] font-semibold ' + (
        tone === 'error' ? 'text-red-600' :
        tone === 'success' ? 'text-emerald-700' : 'text-[#151c75]'
      );
    }

    function updateImagePreview() {
      const input = document.getElementById('blog-article-image');
      const wrap = document.getElementById('blog-image-preview-wrap');
      const img = document.getElementById('blog-image-preview-img');
      const importBtn = document.getElementById('blog-image-import-btn');
      if (!input) return;
      const val = String(input.value || '').trim();
      const isGoogle = isGoogleMediaUrl(val);
      if (importBtn) {
        importBtn.classList.toggle('ring-2', isGoogle);
        importBtn.classList.toggle('ring-amber-400', isGoogle);
      }
      if (isGoogle) {
        setMediaStatus('Link Google Drive / Foto terdeteksi — klik "Impor Drive/Foto" (atau langsung Simpan) agar disimpan permanen ke server.', 'info');
      }
      if (wrap && img) {
        if (val && !isGoogle) {
          img.src = normalizeArticleImageSrc(val);
          wrap.classList.remove('hidden');
        } else {
          wrap.classList.add('hidden');
        }
      }
    }

    function refreshAdminBlogListDom() {
      const listEl = document.getElementById('blog-articles-list');
      if (!listEl || !window.App?.utils?.escapeHtml) return;
      const items = api.getAll().slice().sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      listEl.innerHTML = items.map(a => `
        <div class="card-3d p-2.5 rounded-xl flex items-center justify-between bg-white">
          <div class="flex items-center gap-2 min-w-0">
            <span class="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${a.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}">${a.status === 'published' ? 'Live' : 'Draft'}</span>
            <span class="text-xs font-bold text-[#151c75] truncate">${window.App.utils.escapeHtml(a.title)}</span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button onclick="App.admin.editBlogArticle('${window.App.utils.escapeHtml(a.id)}')" class="text-xs text-[#151c75] font-bold hover:underline">Edit</button>
            <button onclick="App.admin.deleteBlogArticle('${window.App.utils.escapeHtml(a.id)}')" class="text-xs text-red-500 font-bold hover:underline">Hapus</button>
          </div>
        </div>`).join('');
    }

    function toDbRow(a) {
      const cleanTitle = String(a.title || '').trim();
      const safeTitle = cleanTitle.length >= 8 ? cleanTitle : (cleanTitle + ' — Studihome').trim();
      const safeSlug = slugify(a.slug || safeTitle);
      return {
        id: String(a.id),
        slug: safeSlug,
        title: safeTitle,
        excerpt: String(a.excerpt || '').trim(),
        content: String(a.content || ''),
        image: String(a.image || '').trim(),
        category: String(a.category || 'Tips & Tricks').trim(),
        tags: Array.isArray(a.tags) ? a.tags : normalizeTags(a.tags),
        status: a.status === 'published' ? 'published' : 'draft',
        created_at: a.createdAt || new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
    }

    function fromDbRow(r) {
      return {
        id: r.id,
        slug: r.slug,
        title: r.title,
        excerpt: r.excerpt || '',
        content: r.content || '',
        image: r.image || '',
        category: r.category || 'Tips & Tricks',
        tags: Array.isArray(r.tags) ? r.tags : [],
        status: r.status || 'published',
        createdAt: r.created_at,
        updatedAt: r.updated_at || r.created_at
      };
    }

    async function getAdminToken() {
      const db = window.supabaseClient;
      if (!db) return null;
      const { data } = await db.auth.getSession();
      return data?.session?.access_token || null;
    }

    async function importGoogleImageUrl(rawUrl, tokenOverride) {
      const token = tokenOverride || await getAdminToken();
      if (!token) throw new Error('Sesi Admin tidak aktif. Silakan login ulang.');
      const res = await fetch('/api/blog-image-import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ url: String(rawUrl || '').trim() })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || ('Gagal mengimpor gambar (HTTP ' + res.status + ').'));
      return data.url;
    }

    async function compressImageToWebp(file) {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        throw new Error('Pilih file gambar (JPG, PNG, atau WebP).');
      }
      if (file.size > 12 * 1024 * 1024) {
        throw new Error('Ukuran file asal terlalu besar (maksimal 12 MB).');
      }
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
        reader.readAsDataURL(file);
      });
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('File bukan gambar yang valid.'));
        el.src = dataUrl;
      });
      const maxWidth = 1200;
      const scale = img.naturalWidth > maxWidth ? (maxWidth / img.naturalWidth) : 1;
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const blob = await new Promise(resolve => canvas.toBlob(b => resolve(b), 'image/webp', 0.82))
        || await new Promise(resolve => canvas.toBlob(b => resolve(b), 'image/jpeg', 0.85));
      if (!blob) throw new Error('Gagal mengompresi gambar di browser.');
      const ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
      return { blob, mime: blob.type || 'image/webp', ext };
    }

    async function uploadImageFile(inputEl) {
      const file = inputEl?.files?.[0];
      if (!file) return;
      const db = window.supabaseClient;
      if (!db) {
        setMediaStatus('Koneksi Supabase belum siap.', 'error');
        return;
      }
      setMediaStatus('Mengompresi & mengunggah gambar ke server...', 'info');
      try {
        const token = await getAdminToken();
        if (!token) throw new Error('Sesi Admin habis. Login ulang terlebih dahulu.');
        const { blob, mime, ext } = await compressImageToWebp(file);
        const path = 'balkon/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
        const { error } = await db.storage.from('site-media').upload(path, blob, {
          contentType: mime,
          cacheControl: '31536000',
          upsert: true
        });
        if (error) throw new Error(error.message || 'Gagal upload ke storage site-media/balkon.');
        const { data: pub } = db.storage.from('site-media').getPublicUrl(path);
        const urlInput = document.getElementById('blog-article-image');
        if (urlInput && pub?.publicUrl) urlInput.value = pub.publicUrl;
        updateImagePreview();
        const kb = Math.max(1, Math.round(blob.size / 1024));
        setMediaStatus('Gambar terunggah permanen (' + kb + ' KB ' + ext.toUpperCase() + ').', 'success');
        window.App?.ui?.toast?.('Gambar berhasil diunggah (' + kb + ' KB).', 'success');
      } catch (err) {
        const msg = err?.message || 'Gagal mengunggah gambar.';
        setMediaStatus(msg, 'error');
        window.App?.ui?.toast?.(msg, 'error');
      } finally {
        if (inputEl) inputEl.value = '';
      }
    }

    async function importImageFromInput(btn) {
      const urlInput = document.getElementById('blog-article-image');
      const rawUrl = String(urlInput?.value || '').trim();
      if (!rawUrl) {
        setMediaStatus('Tempelkan link Google Drive atau Google Foto terlebih dahulu.', 'error');
        return;
      }
      if (!isGoogleMediaUrl(rawUrl)) {
        setMediaStatus('URL ini bukan link Google Drive / Google Foto (sudah bisa dipakai langsung jika HTTPS gambar).', 'info');
        updateImagePreview();
        return;
      }
      if (btn) btn.disabled = true;
      setMediaStatus('Mengimpor gambar dari Google ke server Studihome...', 'info');
      try {
        const permanentUrl = await importGoogleImageUrl(rawUrl);
        urlInput.value = permanentUrl;
        updateImagePreview();
        setMediaStatus('Berhasil diimpor permanen ke server Studihome (siap tayang & anti-403).', 'success');
        window.App?.ui?.toast?.('Gambar Google Drive/Foto berhasil diimpor permanen!', 'success');
      } catch (err) {
        const msg = err?.message || 'Gagal mengimpor gambar Google.';
        setMediaStatus(msg, 'error');
        window.App?.ui?.toast?.(msg, 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    async function hydrateFromSupabase() {
      const db = window.supabaseClient;
      if (!db || api.__hydrating) return;
      api.__hydrating = true;
      try {
        const { data, error } = await db
          .from('blog_articles')
          .select('id,slug,title,excerpt,content,image,category,tags,status,created_at,updated_at')
          .order('created_at', { ascending: false })
          .limit(300);
        if (error || !Array.isArray(data) || !data.length) return;

        const local = api.getAll();
        const byKey = new Map();
        local.forEach(item => { if (item?.slug) byKey.set(String(item.slug).toLowerCase(), item); });
        let changed = false;
        data.forEach(row => {
          const mapped = fromDbRow(row);
          const key = String(mapped.slug || '').toLowerCase();
          if (!key) return;
          const prev = byKey.get(key);
          if (!prev || String(prev.updatedAt || '') !== String(mapped.updatedAt || '') || prev.title !== mapped.title || prev.image !== mapped.image) {
            changed = true;
          }
          byKey.set(key, mapped);
        });

        if (changed) {
          const merged = dedupeArticles(Array.from(byKey.values())).sort(
            (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
          );
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          localStorage.setItem(VERSION_KEY, String(CURRENT_VERSION));
          refreshAdminBlogListDom();
          if (typeof window.dispatchEvent === 'function') {
            window.dispatchEvent(new CustomEvent('studihome:blog-synced', { detail: { count: merged.length } }));
          }
        }
      } catch { /* fallback lokal tetap aman */ } finally {
        api.__hydrating = false;
      }
    }

    async function upsertArticleRow(db, row) {
      let { error } = await db.from('blog_articles').upsert(row, { onConflict: 'id' });
      if (error && /blog_articles_slug_key/i.test(String(error.message || ''))) {
        const altRow = Object.assign({}, row, { slug: (row.slug.slice(0, 72) + '-' + Date.now().toString(36).slice(-4)).replace(/-+/g, '-') });
        const retry = await db.from('blog_articles').upsert(altRow, { onConflict: 'id' });
        if (!retry.error) return { row: altRow, error: null };
        error = retry.error;
      }
      return { row, error };
    }

    async function syncAndAutoPush(saved, opts = {}) {
      const silent = !!opts.silent;
      try {
        const db = window.supabaseClient;
        if (!db) {
          if (!silent) window.App?.ui?.toast?.('Artikel baru tersimpan di perangkat ini (Supabase offline). Klik "Sinkronkan Lokal → Cloud" saat online.', 'error');
          return { ok: false, reason: 'Supabase client belum siap' };
        }
        const token = await getAdminToken();
        if (!token) {
          if (!silent) window.App?.ui?.toast?.('Artikel baru tersimpan lokal saja (sesi Admin belum aktif/habis). Login ulang lalu klik "Sinkronkan Lokal → Cloud".', 'error');
          return { ok: false, reason: 'Sesi Admin tidak aktif' };
        }

        if (isGoogleMediaUrl(saved.image)) {
          try {
            const permanentUrl = await importGoogleImageUrl(saved.image, token);
            saved.image = permanentUrl;
            const list = api.getAll().map(a => a.id === saved.id ? Object.assign({}, a, { image: permanentUrl }) : a);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(dedupeArticles(list)));
            const imgInput = document.getElementById('blog-article-image');
            if (imgInput && isGoogleMediaUrl(imgInput.value)) {
              imgInput.value = permanentUrl;
              updateImagePreview();
            }
          } catch (imgErr) {
            if (!silent) window.App?.ui?.toast?.('Artikel tetap disimpan, namun impor gambar Google gagal: ' + (imgErr?.message || ''), 'error');
          }
        }

        const row = toDbRow(saved);
        if (row.slug !== saved.slug) {
          saved.slug = row.slug;
          const list = api.getAll().map(a => a.id === saved.id ? Object.assign({}, a, { slug: row.slug, title: row.title }) : a);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(dedupeArticles(list)));
        }

        const { row: finalRow, error } = await upsertArticleRow(db, row);
        if (error) {
          const reason = error.message || 'Gagal menyimpan ke tabel blog_articles.';
          if (!silent) window.App?.ui?.toast?.('Gagal sinkron ke Cloud Supabase: ' + reason, 'error');
          return { ok: false, reason };
        }

        if (finalRow.status === 'published') {
          const pushRes = await fetch('/api/blog-index-push', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ slug: finalRow.slug })
          });
          const info = await pushRes.json().catch(() => ({}));
          if (!silent) {
            if (pushRes.ok && info.success) {
              window.App?.ui?.toast?.('Cloud sync & Auto-Index (IndexNow + Google WebSub) berhasil!', 'success');
            } else if (pushRes.status === 429) {
              window.App?.ui?.toast?.('Tersimpan di Cloud! Auto-Index menunggu cooldown 10 menit.', 'info');
            } else if (pushRes.status === 422 && info.error) {
              window.App?.ui?.toast?.('Tersimpan di Cloud Supabase. ' + info.error, 'info');
            } else {
              window.App?.ui?.toast?.('Tersimpan di Cloud Supabase! Siap tampil di semua perangkat.', 'success');
            }
          }
        } else if (!silent) {
          window.App?.ui?.toast?.('Draft artikel tersimpan di Cloud Supabase.', 'success');
        }
        refreshAdminBlogListDom();
        return { ok: true, slug: finalRow.slug };
      } catch (err) {
        const reason = err?.message || 'Koneksi terputus saat sinkron ke Cloud.';
        if (!silent) window.App?.ui?.toast?.('Gagal sinkron Cloud: ' + reason, 'error');
        return { ok: false, reason };
      }
    }

    function notifySync(msg, tone, statusEl) {
      if (statusEl) {
        statusEl.textContent = msg;
        statusEl.className = 'text-[10px] font-semibold ' + (
          tone === 'error' ? 'text-red-600' :
          tone === 'success' ? 'text-emerald-700' : 'text-[#151c75]'
        );
      }
      if (window.App?.ui?.toast) {
        window.App.ui.toast(msg, tone || 'info');
      }
    }

    async function syncLocalToCloud(btn) {
      const statusEl = document.getElementById('blog-sync-status');
      const origLabel = btn ? btn.innerHTML : '';
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i> Menyinkronkan...';
      }
      notifySync('Memeriksa sesi & artikel lokal...', 'info', statusEl);

      const withTimeout = (promise, ms, label) => Promise.race([
        promise,
        new Promise((_, reject) => setTimeout(() => reject(new Error(label || 'Timeout')), ms))
      ]);

      try {
        const db = window.supabaseClient;
        if (!db) {
          notifySync('Koneksi Supabase belum siap. Muat ulang halaman lalu coba lagi.', 'error', statusEl);
          return;
        }
        const sessionRes = await withTimeout(db.auth.getSession(), 8000, 'Timeout memeriksa sesi Admin');
        const token = sessionRes?.data?.session?.access_token || null;
        if (!token) {
          notifySync('Sesi Admin habis/belum login di HP. Login ulang lalu klik lagi.', 'error', statusEl);
          return;
        }

        const cloudRes = await withTimeout(
          db.from('blog_articles').select('id,slug,updated_at,image').limit(300),
          10000,
          'Timeout membaca data Cloud'
        );
        if (cloudRes?.error) throw new Error(cloudRes.error.message);

        const cloudRows = cloudRes?.data || [];
        const cloudById = new Map(cloudRows.map(r => [String(r.id), r]));
        const cloudBySlug = new Map(cloudRows.map(r => [String(r.slug).toLowerCase(), r]));
        const localAll = dedupeArticles(api.getAll());
        const pending = localAll.filter(a => {
          const existing = cloudById.get(String(a.id)) || cloudBySlug.get(slugify(a.slug || a.title));
          if (!existing) return true;
          if (isGoogleMediaUrl(a.image) || isGoogleMediaUrl(existing.image)) return true;
          return new Date(a.updatedAt || 0).getTime() > (new Date(existing.updated_at || 0).getTime() + 5000);
        });

        if (!pending.length) {
          await hydrateFromSupabase();
          notifySync('Semua artikel lokal sudah sinkron dengan Cloud.', 'success', statusEl);
          return;
        }

        let synced = 0;
        let lastErr = '';
        for (const art of pending) {
          const res = await withTimeout(syncAndAutoPush(art, { silent: true }), 15000, 'Timeout sinkron artikel');
          if (res?.ok) synced++; else lastErr = res?.reason || lastErr;
        }
        await hydrateFromSupabase();
        refreshAdminBlogListDom();

        if (synced > 0) {
          notifySync(synced + ' artikel lokal berhasil disinkronkan ke Cloud.', 'success', statusEl);
        } else {
          notifySync('Gagal sinkron: ' + (lastErr || 'Periksa hak akses Admin / RLS.'), 'error', statusEl);
        }
      } catch (err) {
        notifySync('Error sinkron Cloud: ' + (err?.message || 'Coba lagi.'), 'error', statusEl);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = origLabel;
        }
      }
    }
    const origSave = api.save.bind(api);
    api.save = function (article) {
      const result = origSave(article);
      const saved = (result && result.slug) ? result : (article?.id ? api.getById(article.id) : api.getAll().find(a => a.title === article?.title));
      if (saved) syncAndAutoPush(saved);
      return result;
    };

    const origRemove = api.remove.bind(api);
    api.remove = function (id) {
      const result = origRemove(id);
      const db = window.supabaseClient;
      if (db && id) {
        db.auth.getSession().then(({ data }) => {
          if (data?.session?.access_token) db.from('blog_articles').delete().eq('id', id).then(() => {});
        }).catch(() => {});
      }
      return result;
    };

    api.isGoogleMediaUrl = isGoogleMediaUrl;
    api.uploadImageFile = uploadImageFile;
    api.importImageFromInput = importImageFromInput;
    api.updateImagePreview = updateImagePreview;
    api.syncLocalToCloud = syncLocalToCloud;
    api.syncFromCloud = hydrateFromSupabase;
    if (window.supabaseClient) hydrateFromSupabase();
    window.addEventListener('studihome:supabase-client-ready', hydrateFromSupabase, { once: true });
  }

  installBlogCloudSyncAndAutoIndex();

  installLegacyBlogCanonicalRedirect();
})();
