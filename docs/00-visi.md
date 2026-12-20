# 00 — Visi Upskill

> Status: Draf v0.1 · Fase 0 (Blueprint) · Diperbarui 2026-12-12

## 1. Masalah yang ingin dipecahkan

Banyak pemula di Indonesia tersendat di salah satu titik berikut:

1. **Terjebak di tutorial (*tutorial hell*).** Pemula bisa mengikuti video, tapi bingung saat harus membuat sesuatu sendiri dari halaman kosong.
2. **Hasil kerjanya "jalan" tapi tidak proper.** Tampilan lumayan, tapi markup tidak semantik, tidak aksesibel, rapuh di layar kecil, dan tidak aman.
3. **Pengetahuannya terpotong-potong.** Pemula paham frontend, tapi tidak tahu cara menyimpan data, membuat API, deploy, atau menjaga aplikasi tetap hidup setelah rilis.
4. **Jarak ke dunia kerja jauh.** Framework, testing, system design, keamanan, dan proses rilis jarang diajarkan secara utuh dalam Bahasa Indonesia.
5. **Materi terbaik kebanyakan berbahasa Inggris dan tersebar.** Pemula tidak tahu urutan belajarnya, dan tidak tahu sumber mana yang layak dipercaya.

## 2. Visi

> **Satu orang mampu membangun, merilis, dan merawat aplikasi web yang proper dan bisa dipertanggungjawabkan, dari nol sampai dipakai pengguna nyata.**

Upskill menjadi **jembatan** dari "bisa HTML" ke "siap membangun produk", dengan cara:

- **belajar dengan membangun**: setiap konsep langsung dipakai di challenge;
- **standar industri sejak awal**: komponen UI setara design system perusahaan papan atas, keamanan dan aksesibilitas bukan tambahan belakangan;
- **seluruh siklus**: dari ide dan kebutuhan sampai operasional setelah rilis;
- **dalam Bahasa Indonesia**, dengan rujukan ke sumber primer dunia.

## 3. Persona

| Persona | Kondisi awal | Yang dibutuhkan dari Upskill |
|---|---|---|
| **Rina — pemula total** | Belum pernah ngoding, punya laptop dan semangat | Urutan belajar yang jelas, penjelasan yang ramah, panduan memasang alat di laptop langkah demi langkah, dan tempat mencoba cepat di browser |
| **Bagus — mentok di tutorial** | Sudah menonton banyak video HTML/CSS/JS, tapi belum pernah menyelesaikan proyek sendiri | Challenge berlevel dengan brief dan desain, hints bertahap, solusi beserta alasannya |
| **Sari — calon junior developer** | Bisa membuat website statis, mau melamar kerja | Framework, TypeScript, testing, Git workflow, portofolio, dan pemahaman system design |
| **Dimas — solo builder / freelancer** | Bisa frontend, sering mendapat proyek klien, tapi takut di sisi backend dan deploy | Backend, database, keamanan, DevOps, checklist rilis, biaya, legal (UU PDP), dan payment gateway lokal |

## 4. Profil lulusan

Pelajar yang menyelesaikan semua jalur Upskill mampu:

1. **Mengubah ide menjadi rencana**: menulis PRD singkat, user story, ruang lingkup MVP, dan estimasi.
2. **Mendesain antarmuka**: wireframe, design token, dan komponen yang konsisten serta aksesibel.
3. **Membangun frontend**: HTML semantik, CSS modern, JavaScript, TypeScript, dan framework (React/Next.js).
4. **Membangun backend**: API yang tervalidasi, autentikasi dan otorisasi, background job, serta realtime.
5. **Merancang dan mengelola database**: pemodelan, indeks, transaksi, migrasi, dan backup.
6. **Mengamankan aplikasi**: memahami OWASP Top 10, mengelola secret, dan memasang header keamanan.
7. **Menguji**: unit, integration, dan end-to-end, serta mengotomatiskannya di CI.
8. **Merilis**: deploy, domain, HTTPS, monitoring, dan rollback.
9. **Mengoperasikan**: membaca log, menangani insiden, merawat dependensi, dan memantau biaya.
10. **Mempertanggungjawabkan keputusan**: setiap pilihan teknis bisa dijelaskan lewat ADR.

## 5. Prinsip

1. **Bangun dulu, teori secukupnya, lalu bangun lagi.** Setiap modul berakhir dengan sesuatu yang bisa dilihat atau dijalankan.
2. **Orisinal dan bersumber.** Materi ditulis sendiri. Fakta teknis selalu merujuk ke sumber primer (lihat [07-standar-konten](07-standar-konten.md)).
3. **Aksesibilitas, keamanan, dan performa sejak hari pertama.** Ketiganya diajarkan sejak awal, bukan sebagai bab tambahan.
4. **Standar industri yang terukur.** Komponen dibandingkan dengan design system perusahaan nyata, dan "1:1" dibuktikan dengan tes otomatis (lihat [09-inventaris-komponen](09-inventaris-komponen.md)).
5. **Gratis dan terbuka.** Platform bisa dipakai tanpa biaya. Kode memakai MIT dan materi memakai CC BY-SA 4.0.
6. **Tanpa hambatan awal.** Latihan awal berjalan di browser. Instalasi alat kerja diajarkan sebagai materi tersendiri di Jalur 0.
7. **Makan masakan sendiri (*dogfooding*).** Platform Upskill v2 dibangun sebagai capstone resmi, dan seluruh prosesnya didokumentasikan.

## 6. Situs rujukan

Detail lengkapnya ada di [11-rujukan-dan-inspirasi](11-rujukan-dan-inspirasi.md).

| Situs | Yang diambil (mekanisme) | Yang **tidak** diambil |
|---|---|---|
| learnhypersheets.com | Latihan interaktif di samping penjelasan | Isi materi dan desain situsnya |
| m3.material.io | Cara mendokumentasikan design system: token, anatomi, state, aksesibilitas | Identitas visual Material sebagai identitas Upskill |
| css-tricks.com | Artikel teknik mendalam + almanak referensi | Teks artikel |
| frontendmentor.io/challenges | Katalog berlevel, brief + desain + aset starter | Brief, desain, dan aset challenge mereka |
| roadmap.sh/projects | Proyek berjenjang dengan solusi | Teks proyek dan roadmap mereka |

## 7. Non-goals (yang tidak dikerjakan di v1)

- Akun pengguna dan login (direncanakan di v2, lihat [04-arsitektur-teknis](04-arsitektur-teknis.md)).
- Video course. Fokus v1 adalah teks interaktif, demo, dan challenge.
- Sertifikat resmi berbayar. Sebagai gantinya ada **Lencana Portofolio** yang dibuktikan dengan repo proyek.
- Bahasa pemrograman selain JavaScript/TypeScript sebagai jalur utama. Python, Go, dan PHP hanya muncul di lampiran jalur alternatif.
- Aplikasi mobile native.
- Forum sendiri. v1 memakai GitHub Discussions.

## 8. Metrik keberhasilan

| Metrik | Target 6 bulan setelah rilis v1 | Cara mengukur |
|---|---|---|
| Challenge yang diselesaikan | 1.000 penyelesaian | Event anonim (analitik tanpa cookie, lihat 04) |
| Pelajar yang menyelesaikan satu jalur penuh | 100 orang | Lencana Portofolio yang diklaim lewat Discussions |
| Kontributor konten eksternal | 10 orang | Jumlah PR konten yang di-merge |
| Kualitas | 0 pelanggaran axe serius, Lighthouse ≥ 95 di semua halaman | CI |
| Kepercayaan | 100% konten punya bagian "Sumber" | Validasi otomatis |

## Sumber

- Profil lulusan dan prinsip di dokumen ini adalah rumusan orisinal Upskill.
- Situs rujukan: [learnhypersheets.com](https://learnhypersheets.com/), [m3.material.io](https://m3.material.io/), [css-tricks.com](https://css-tricks.com/), [frontendmentor.io/challenges](https://www.frontendmentor.io/challenges), [roadmap.sh/projects](https://roadmap.sh/projects).
