# 03 — Fitur Platform

> Status: Draf v0.1 · Diperbarui 2026-12-12

Setiap fitur ditulis dengan format **user story → kriteria penerimaan → fase**. Fase mengikuti [08-roadmap](08-roadmap-dan-rilis.md). Kolom "Mekanisme dari" menunjukkan inspirasi dari [11-rujukan](11-rujukan-dan-inspirasi.md).

## Ringkasan

| ID | Fitur | Fase | Mekanisme dari |
|---|---|---|---|
| F01 | Beranda & "lanjutkan belajar" | 1 | — |
| F02 | Jalur Belajar + progress | 1 | roadmap.sh |
| F03 | Katalog Challenge | 2 | Frontend Mentor |
| F04 | Halaman detail challenge (hints bertahap, solusi terkunci) | 2 | Frontend Mentor, Exercism |
| F05 | Playground frontend + Cek Jawaban | 3 | learnhypersheets, Scrimba, CS50 |
| F06 | SQL Playground | 3 | SQLBolt, pgexercises |
| F07 | Autograder GitHub Actions | 2–6 | CS50 `check50`, GitHub Classroom |
| F08 | Galeri Komponen 1:1 | 5 | m3.material.io, component.gallery |
| F09 | Artikel + LiveDemo + Kuis | 1–5 | CSS-Tricks, Josh W. Comeau, javascript.info |
| F10 | Mini-game konsep | 4–6 | Flexbox Froggy, CSS Diner, SQL Murder Mystery |
| F11 | Kartu Ulasan (spaced repetition) | 7 | Execute Program |
| F12 | Bug Hunt & Hack & Patch | 4, 6 | PortSwigger Academy, OWASP Juice Shop |
| F13 | Studi kasus System Design | 7 | GreatFrontEnd, System Design Primer |
| F14 | Lencana Portofolio | 4 | freeCodeCamp |
| F15 | XP & streak ringan | 7 | Boot.dev |
| F16 | Mentoring & pamer solusi (Discussions) | 4 | Exercism, Frontend Mentor |
| F17 | Glosarium & Cheatsheet | 1, 7 | — |
| F18 | Pencarian global | 1 | — |
| F19 | Tema terang/gelap & preferensi | 1 | — |
| F20 | Cadangkan & pulihkan progress | 2 | — |
| F21 | Jembatan Framework (CodeTabs) | 7 | Full Stack Open |
| F22 | Capstone end-to-end | 7 | The Odin Project |
| F23 | Akun & sinkronisasi (v2) | 9 | — |
| F24 | Submit solusi & review sesama (v2) | 9 | Frontend Mentor, Exercism |

---

### F01. Beranda & "lanjutkan belajar"

**User story:** Sebagai pelajar yang kembali ke platform, saya ingin langsung melihat modul atau challenge terakhir yang saya kerjakan, supaya tidak perlu mencarinya lagi.

**Kriteria penerimaan:**
- [ ] Pengunjung baru melihat penjelasan singkat Upskill, 15 jalur, dan challenge pilihan.
- [ ] Pengunjung lama melihat kartu "Lanjutkan" yang dibaca dari progress lokal.
- [ ] Halaman lolos axe tanpa pelanggaran serius, dan Lighthouse ≥ 95 untuk empat kategori.

### F02. Jalur Belajar + progress

**User story:** Sebagai pemula, saya ingin melihat urutan belajar yang jelas beserta posisi saya saat ini, supaya saya tahu langkah berikutnya.

**Kriteria penerimaan:**
- [ ] Setiap jalur menampilkan modul berurutan, capaian, prasyarat, dan status (v1 / "Segera").
- [ ] Modul bisa ditandai selesai. Status disimpan di `localStorage` dengan skema versi (`upskill.progress.v1`).
- [ ] Ada persentase progress per jalur dan total.
- [ ] Modul berstatus "Segera" tetap menampilkan outline-nya, supaya kontributor tahu apa yang perlu ditulis.
- [ ] Peta jalur tersedia dalam dua bentuk: visual (diagram) dan daftar teks yang aksesibel.

### F03. Katalog Challenge

**User story:** Sebagai pelajar, saya ingin memfilter challenge sesuai level dan topik, supaya saya bisa memilih tantangan yang pas.

**Kriteria penerimaan:**
- [ ] Ada filter domain (FE/KMP/SQL/BE/…), level (L1–L5), tipe, topik, dan status selesai.
- [ ] Filter tersimpan di URL (query string), sehingga hasilnya bisa dibagikan.
- [ ] Setiap kartu challenge menampilkan judul, level, estimasi waktu, skill, cuplikan desain, dan badge "Selesai".
- [ ] Katalog tetap berfungsi tanpa JavaScript: daftar lengkap tampil, hanya fitur filternya yang hilang.

### F04. Halaman detail challenge

**User story:** Sebagai pelajar yang sedang mengerjakan challenge, saya ingin bantuan yang bertahap, supaya saya tetap berpikir sendiri sebelum melihat jawaban.

**Kriteria penerimaan:**
- [ ] Halaman memuat:
  - brief, user story, spesifikasi desain (token + gambar desktop/mobile), dan kriteria penerimaan
  - tombol **Unduh starter** (.zip dibuat saat build)
  - petunjuk mengerjakan di laptop sendiri (semua domain): untuk challenge di repo latihan, cara menyalin starter ke repo latihan domainnya, beserta tombol untuk membuat repo latihan bila belum punya; untuk repo proyek, tombol **Pakai template**
  - tombol **Coba di Playground** untuk mencoba cepat (FE/KMP/SQL)
- [ ] **Hints bertahap**: hint dibuka satu per satu, dan jumlah hint yang dibuka tercatat di progress.
- [ ] **Solusi terkunci**: solusi baru terbuka setelah pelajar menekan "Saya sudah mencoba" lalu mengonfirmasi. Solusi selalu disertai SOLUSI.md.
- [ ] Ada **checklist code review** yang bisa dicentang.
- [ ] Ada bagian "Bacaan lanjut" dan "Sumber".

### F05. Playground frontend + Cek Jawaban

**User story:** Sebagai pemula, saya ingin mencoba HTML/CSS/JS dengan cepat sambil membaca materi, lalu mengetahui apakah arah jawaban saya sudah benar sebelum mengerjakannya di laptop.

**Kriteria penerimaan:**
- [ ] Editor tiga tab (HTML, CSS, JS) memakai CodeMirror 6, dengan syntax highlight, autocomplete dasar, dan Emmet.
- [ ] Preview berjalan di `iframe sandbox="allow-scripts allow-modals"` tanpa `allow-same-origin` dan diperbarui otomatis (debounce 300 ms).
- [ ] Panel console menangkap `console.*` dan error dari iframe lewat `postMessage`.
- [ ] Pekerjaan tersimpan otomatis per challenge di localStorage. Ada tombol **Reset ke starter**.
- [ ] Hasil bisa **dibagikan lewat URL**: kode dikompresi ke hash URL, tanpa server.
- [ ] Tombol **Cek Jawaban** menjalankan `tests.js` di dalam iframe, lalu menampilkan daftar kriteria ✅/❌ dengan pesan berbahasa Indonesia. Tes yang hanya bisa diperiksa di GitHub tampil sebagai ⏳, beserta jumlahnya. Ini umpan balik cepat. Hasil resmi challenge berasal dari autograder di repo pelajar (F07).
- [ ] Ada mode **tampilan berdampingan**: penjelasan di kiri, editor di kanan (ala learnhypersheets/Scrimba).
- [ ] Editor bisa dipakai sepenuhnya dengan keyboard. Tab tidak menjebak fokus: tekan Esc lalu Tab untuk keluar dari editor.

### F06. SQL Playground

**User story:** Sebagai pelajar database, saya ingin menjalankan query SQL sungguhan di browser, supaya bisa berlatih tanpa memasang PostgreSQL.

**Kriteria penerimaan:**
- [ ] PostgreSQL berjalan di browser (PGlite, WASM) dan dataset challenge dimuat otomatis.
- [ ] Hasil query tampil sebagai tabel. Error ditampilkan dengan penjelasan singkat dalam Bahasa Indonesia untuk error yang umum.
- [ ] Ada **Cek Jawaban** yang membandingkan hasil query pelajar dengan `expected.json`, termasuk opsi abaikan urutan. Ini umpan balik cepat. Hasil resmi challenge SQL berasal dari autograder di repo pelajar (F07).
- [ ] Ada tombol **Reset database**. Untuk SQL-008 tersedia `EXPLAIN ANALYZE`.
- [ ] Modul WASM baru diunduh saat halaman SQL dibuka (lazy), sehingga halaman lain tidak ikut berat.

### F07. Autograder GitHub Actions

**User story:** Sebagai pelajar, saya ingin mengerjakan challenge di laptop sendiri (atau Codespaces) dan tetap mendapat penilaian otomatis.

**Kriteria penerimaan:**
- [ ] Ada dua bentuk template ([ADR 0006](adr/0006-autograder-github-actions.md)): **repo latihan** per domain (satu folder per challenge) dan **repo proyek** untuk challenge yang layak dipamerkan atau butuh lingkungan khusus. Repo yang butuh lingkungan server dilengkapi devcontainer.
- [ ] Workflow `upskill-grade.yml` menjalankan tes di repo pelajar setiap kali ada push, lalu menulis ringkasan hasil di *job summary* dan memasang badge. Di repo latihan, setiap folder challenge dinilai sebagai job tersendiri.
- [ ] Workflow mengambil **tes resmi dari repo Upskill** dengan versi yang dikunci per challenge. Salinan `tests/` di repo pelajar tidak dipakai untuk menilai.
- [ ] Hasil bisa diklaim di Upskill dengan menempelkan URL repo. Untuk repo latihan, satu klaim membaca status semua challenge di dalamnya. v1 memverifikasinya lewat GitHub API publik (status workflow terakhir). Penyimpanannya tetap lokal.
- [ ] Pemeriksaan dilakukan sekali, hanya saat pelajar menekan "Klaim selesai". Bila batas API GitHub tercapai, situs menampilkan pesan yang ramah dan perkiraan waktu coba lagi.

### F08. Galeri Komponen 1:1

**User story:** Sebagai pelajar UI, saya ingin melihat bagaimana komponen standar industri dibangun dan dibandingkan antarperusahaan, lalu membuat ulangnya sampai setara.

**Kriteria penerimaan:**
- [ ] Ada halaman fondasi Upskill UI: warna, tipografi, spacing, shape, elevation, motion, dan state layer.
- [ ] Setiap komponen punya:
  - anatomi (diagram berlabel), varian, dan semua state
  - tabel keyboard & ARIA
  - demo live
  - kode
- [ ] Setiap komponen punya bagian **"Bagaimana perusahaan melakukannya"**, berisi perbandingan dan tautan ke dokumentasi resmi Material 3, Fluent 2, Carbon, Primer, dan lain-lain.
- [ ] Ada tombol **Recreate** tingkat 1/2/3 yang mengarah ke challenge KMP.

### F09. Artikel + LiveDemo + Kuis

**User story:** Sebagai pelajar, saya ingin artikel yang bisa "dimainkan", supaya konsep abstrak (misalnya flex-grow) langsung terasa.

**Kriteria penerimaan:**
- [ ] Ada komponen `<LiveDemo>` berisi kontrol (slider, select, toggle) yang mengubah CSS/JS contoh secara langsung, plus tombol "Buka di Playground".
- [ ] Ada komponen `<Quiz>` berisi 3–5 soal di akhir artikel, dengan umpan balik per pilihan, bukan sekadar benar atau salah.
- [ ] Ada komponen `<CodeTabs>` untuk membandingkan beberapa versi kode.
- [ ] Ada komponen `<Callout>` untuk catatan, peringatan, dan "jebakan umum".
- [ ] Daftar isi otomatis, estimasi waktu baca, dan bagian "Sumber" wajib ada (divalidasi saat build).

### F10. Mini-game konsep

**User story:** Sebagai pemula, saya ingin latihan singkat yang seru, supaya hafalan sintaks terasa seperti bermain.

**Kriteria penerimaan:**
- [ ] Ada 5 mini-game orisinal: **Flexbox**, **Grid**, **Selector CSS**, **Git branching**, dan **Detektif SQL** (bagian dari SQL-010).
- [ ] Setiap game terdiri dari 15–25 level, dengan cerita dan aset orisinal, sehingga tidak meniru game yang sudah ada.
- [ ] Bisa dimainkan dengan keyboard dan pembaca layar. Ada mode tanpa animasi.

### F11. Kartu Ulasan (spaced repetition)

**User story:** Sebagai pelajar, saya ingin diingatkan untuk mengulang konsep yang mulai terlupa, supaya pemahaman saya bertahan lama.

**Kriteria penerimaan:**
- [ ] Setiap artikel menyumbang 3–8 kartu tanya-jawab singkat (ditulis di frontmatter).
- [ ] Algoritma penjadwalan sederhana: interval berlipat setiap jawaban benar, dan kembali ke awal saat salah. Data disimpan lokal.
- [ ] Ada halaman "Ulasan hari ini" yang berisi maksimal 20 kartu.

### F12. Bug Hunt & Hack & Patch

**User story:** Sebagai pelajar, saya ingin berlatih menemukan dan memperbaiki masalah, karena sebagian besar pekerjaan nyata adalah memperbaiki, bukan membuat dari nol.

**Kriteria penerimaan:**
- [ ] Bug Hunt (FE-017, FE-025) berjalan di playground dengan jumlah bug yang diketahui dan penghitung bug yang sudah ditemukan.
- [ ] Hack & Patch (SEC-*) hanya berjalan di lokal atau Codespaces, dengan peringatan etika yang jelas. Aplikasi rentan tidak pernah di-deploy publik.

### F13. Studi kasus System Design

**Kriteria penerimaan:**
- [ ] Setiap studi kasus memakai [template studi kasus](templates/studi-kasus.md): kebutuhan, estimasi, API, data, arsitektur (diagram), trade-off, dan "apa yang berubah saat skala ×10".
- [ ] Diagram tersedia sebagai SVG dengan deskripsi teks, bukan gambar saja.
- [ ] Ada rubrik penilaian mandiri, ditambah tautan untuk memulai review sesama di Discussions.

### F14. Lencana Portofolio

**User story:** Sebagai pelajar, saya ingin bukti kemampuan yang bisa saya tunjukkan ke perekrut atau klien.

**Kriteria penerimaan:**
- [ ] Setiap jalur punya syarat lencana (lihat [01-kurikulum](01-kurikulum.md)).
- [ ] Halaman "Portofolio Saya" menampilkan lencana yang dibuka beserta tautan ke repo atau halaman live.
- [ ] Halaman itu bisa diekspor menjadi halaman statis (HTML) untuk dipasang di GitHub Pages pelajar.
- [ ] Lencana tidak diklaim sebagai sertifikat resmi.

### F15. XP & streak ringan

**Kriteria penerimaan:**
- [ ] XP didapat dari modul, challenge, dan ulasan. Ada streak harian yang bisa "dibekukan" 2 hari per minggu, supaya tidak menekan.
- [ ] Bisa dimatikan sepenuhnya di pengaturan.

### F16. Mentoring & pamer solusi

**Kriteria penerimaan:**
- [ ] Setiap challenge punya tombol "Pamerkan solusi" yang membuka GitHub Discussions dengan kategori dan template yang sudah terisi (judul, tautan repo/live, pertanyaan untuk reviewer).
- [ ] Ada panduan review yang membangun, mengikuti J11.7 dan TST-006.

### F17. Glosarium & Cheatsheet

**Kriteria penerimaan:**
- [ ] Glosarium ID↔EN dengan definisi singkat dan tautan ke artikel. Istilah di artikel otomatis tertaut ke glosarium pada kemunculan pertama.
- [ ] Cheatsheet per topik yang ramah cetak (`@media print`), maksimal 1–2 halaman A4.

### F18. Pencarian global

**Kriteria penerimaan:**
- [ ] Pencarian statis (Pagefind) mencakup artikel, challenge, komponen, dan glosarium, dengan filter per jenis.
- [ ] Bisa dibuka dengan `/` atau `Ctrl/⌘+K`, sesuai pola APG Combobox.

### F19. Tema & preferensi

**Kriteria penerimaan:**
- [ ] Tersedia tema terang, gelap, dan ikut sistem, tanpa kedipan saat halaman dimuat.
- [ ] Pengaturan ukuran huruf editor, mode kurangi animasi, dan XP aktif atau mati.

### F20. Cadangkan & pulihkan progress

**User story:** Sebagai pelajar, saya ingin progress saya tidak hilang saat data browser dibersihkan atau saat saya berganti laptop ([ADR 0003](adr/0003-tanpa-backend-v1.md)).

**Kriteria penerimaan:**
- [ ] Situs meminta penyimpanan persisten (`navigator.storage.persist()`) saat progress pertama disimpan.
- [ ] Tombol **Cadangkan** mengunduh `upskill-progress.json` (skema berversi) beserta petunjuk singkat untuk meng-commit-nya ke repo latihan. Berkas berisi tanggal tanpa jam dan tanpa kode playground. Sebelum mengunduh, pelajar diberi tahu bahwa berkas di repo publik bisa dibaca siapa saja.
- [ ] Tombol **Pulihkan** meminta username GitHub, membangun ulang hasil challenge dari hasil tes di repo pelajar, lalu memuat berkas cadangan bila ada, dengan validasi skema dan migrasi versi. Bila hasil tes dan berkas cadangan bertentangan, hasil tes yang dipakai.
- [ ] Impor dari berkas lokal tetap tersedia.
- [ ] Pengingat mencadangkan muncul pada momen yang wajar (misalnya setelah mendapat lencana), bisa dimatikan, dan menampilkan tanggal cadangan terakhir. Tidak ada pop-up berkala.
- [ ] Bila batas API GitHub tercapai saat memulihkan, situs menampilkan pesan yang ramah dan perkiraan waktu coba lagi.

### F21. Jembatan Framework (CodeTabs)

**Kriteria penerimaan:**
- [ ] Aplikasi yang sama (Todo, lalu Toko Mini) ditampilkan dalam versi Vanilla, React, Vue, dan Svelte secara berdampingan.
- [ ] Setiap konsep (komponen, state, efek, event) dipetakan dalam tabel "di vanilla seperti ini → di framework seperti ini".

### F22. Capstone end-to-end

Lihat [10-capstone-end-to-end](10-capstone-end-to-end.md). Platform menyediakan checklist interaktif per tahap dan template dokumen.

### F23. Akun & sinkronisasi (v2)

**User story:** Sebagai pelajar yang memakai beberapa perangkat, saya ingin progress saya tersinkron.

**Kriteria penerimaan (rancangan):**
- [ ] Login dengan GitHub (OAuth) atau email magic link.
- [ ] Progress lokal digabung ke akun saat login pertama.
- [ ] Data pribadi diproses sesuai UU PDP: ada halaman privasi, fitur ekspor data, dan fitur hapus akun.

### F24. Submit solusi & review sesama (v2)

**Kriteria penerimaan (rancangan):**
- [ ] Pelajar mengirim URL repo + URL live. Sistem menjalankan tes yang sama dengan autograder di server (sandbox).
- [ ] Ada galeri solusi per challenge dan komentar review dengan moderasi.

## Persyaratan non-fungsional (semua fitur)

| Aspek | Target |
|---|---|
| Aksesibilitas | WCAG 2.2 AA, 0 pelanggaran axe serius/kritis |
| Performa | Lighthouse ≥ 95, LCP < 2,5 s, CLS < 0,1, INP < 200 ms (perangkat menengah, 4G) |
| JS awal | < 50 KB gzip untuk halaman artikel. Playground dan SQL dimuat lazy |
| Privasi | Tanpa cookie pelacak. Analitik agregat yang menghormati privasi (opsi dinilai di 04) |
| Offline | Halaman yang pernah dibuka bisa dibaca offline (`lanjut`, F-PWA) |
| Bahasa | Seluruh UI dalam Bahasa Indonesia. Atribut `lang="id"`, istilah asing ditandai `lang="en"` jika perlu |

## Sumber

- Dialog modal (`showModal`, perilaku fokus): MDN, <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog>
- Atribut `sandbox` pada iframe: MDN, <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#sandbox>
- Pola Combobox (untuk pencarian global dan autocomplete): WAI-ARIA APG, <https://www.w3.org/WAI/ARIA/apg/patterns/combobox/>
- Core Web Vitals dan ambang batasnya: web.dev, <https://web.dev/articles/vitals>
- WCAG 2.2: <https://www.w3.org/TR/WCAG22/>
