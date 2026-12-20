# 08 — Roadmap & Kesiapan Rilis

> Status: Draf v0.1 · Diperbarui 2026-12-12

## 1. Fase pembangunan platform

Estimasi waktu di bawah mengasumsikan 1 developer utama yang dibantu AI, sekitar 20 jam per minggu. Fase boleh tumpang-tindih bila dependensinya terpenuhi.

| Fase | Nama | Hasil utama | Dependensi | Estimasi |
|---|---|---|---|---|
| **0** | **Blueprint** | Seluruh dokumen `docs/` (dokumen ini) disetujui pemilik | — | 1–2 minggu |
| 1 | Fondasi situs | Scaffold Astro, Upskill UI (token + fondasi), layout, navigasi, tema, content collections, progress store, CI/CD, README/CONTRIBUTING/LICENSE, `.mcp.json`, skill proyek awal | 0 | 3–4 minggu |
| 2 | Mesin challenge | Katalog + filter, halaman detail, hints, solusi terkunci, zip starter, render desain, validasi challenge, 3 challenge contoh (FE-001, FE-009, FE-018) beserta template repo dan autograder-nya | 1 | 3 minggu |
| 3 | Playground FE + SQL | Playground CodeMirror + iframe + console + Cek Jawaban + share URL; SQL playground PGlite + pembanding hasil | 2 | 4 minggu |
| 4 | Konten frontend | 28 challenge FE sisanya, artikel J1–J3, mini-game Flexbox/Grid/Selector, Lencana, Discussions | 3 | 8–10 minggu |
| 5 | Komponen 1:1 | Galeri, spesifikasi 20 komponen v1, KMP tingkat 1–2, pipeline visual regression | 1, 3 | 6–8 minggu |
| 6 | Backend, DB, DevOps, Keamanan | Template autograder, ORI/SQL/BE/OPS/SEC/TST v1, artikel J7–J11 v1 | 3 | 10–12 minggu |
| 7 | System design, produk, framework, capstone | Studi kasus SD v1, PRD v1, FW v1, panduan capstone, kartu ulasan, XP | 4, 6 | 6–8 minggu |
| 8 | **Rilis v1** | Audit penuh (checklist §3), halaman privasi & lisensi, peluncuran | 1–7 | 2 minggu |
| 9 | v2 (dogfooding capstone) | Akun, sinkronisasi, submit solusi, review sesama | 8 | 12+ minggu |

Prinsip: **rilis bertahap.** Situs boleh dipublikasikan sejak Fase 2 dengan label "Pratinjau". Konten yang belum selesai tampil sebagai "Segera" lengkap dengan outline-nya.

## 2. Definition of Done per fase

### Fase 0 — Blueprint
- [ ] Dokumen 00–11, templates, ADR 0001–0010, CLAUDE.md, dan README sudah ditulis.
- [ ] Semua tautan internal valid.
- [ ] Pemilik sudah membaca dan memberi persetujuan (atau mencatat perubahan sebagai ADR baru).

### Fase 1 — Fondasi situs
- [ ] `npm run build` hijau di CI, dan situs pratinjau ter-deploy ke GitHub Pages.
- [ ] Token Upskill UI lolos skrip kontras untuk semua pasangan peran di tema terang/gelap/kontras tinggi.
- [ ] Halaman beranda, jalur, artikel contoh, dan glosarium lolos axe dengan Lighthouse ≥ 95.
- [ ] Store progress punya tes unit, termasuk migrasi skema.
- [ ] Skill `buat-challenge`, `tulis-artikel`, dan `parafrase-bersumber` sudah dibuat dan dicoba. `parafrase-bersumber` dicoba pada satu artikel contoh beserta lembar bandingnya.
- [ ] Situs sudah diuji coba oleh 3–5 pemula, dan temuan yang membuat mereka bingung, bosan, atau terganggu sudah diperbaiki.

### Fase 2 — Mesin challenge
- [ ] `validate:challenges` memverifikasi bahwa solusi lulus semua tes dan starter gagal sebagian.
- [ ] Desain desktop/mobile di-render otomatis.
- [ ] Filter katalog tersimpan di URL. Halaman katalog tetap berfungsi tanpa JS.

### Fase 3 — Playground
- [ ] Kode pelajar tidak bisa mengakses localStorage situs (dibuktikan dengan tes keamanan).
- [ ] Loop tak berujung tidak membekukan tab.
- [ ] Hasil Cek Jawaban di playground sama dengan hasil di CI untuk ketiga challenge contoh.
- [ ] SQL playground dimuat lazy, dan ukuran unduhannya tercatat.

### Fase 4–7 — Konten
- [ ] Setiap konten lolos checklist [07 §7](07-standar-konten.md#7-checklist-kualitas-sebelum-merge).
- [ ] Setiap modul `v1` di [01](01-kurikulum.md) punya materi + challenge yang sudah terbit.

### Fase 8 — Rilis v1
- [ ] Seluruh checklist §3 terpenuhi atau pengecualiannya didokumentasikan.

## 3. Checklist kesiapan rilis

Checklist ini dipakai **untuk platform Upskill sendiri** *dan* diajarkan sebagai materi J14.1. Checklist yang sama juga dipakai di [Capstone](10-capstone-end-to-end.md). Setiap butir ditandai ✅ (selesai), ➖ (tidak relevan, dengan alasan), atau ⏳ (dijadwalkan, dengan tanggal).

### 3.1 Fungsionalitas & produk
- [ ] Semua user story MVP memenuhi kriteria penerimaan.
- [ ] Alur utama sudah diuji manual di perangkat nyata: ponsel Android kelas menengah, iPhone, laptop.
- [ ] State kosong, loading, error, dan offline punya tampilan yang jelas.
- [ ] Pesan error bisa dipahami pengguna dan tidak membocorkan detail teknis.
- [ ] Halaman 404/500 informatif.

### 3.2 Kualitas & testing
- [ ] Tes unit/integrasi/e2e hijau di CI. Tidak ada tes yang dinonaktifkan tanpa issue.
- [ ] Alur kritis dilindungi tes e2e (login, pembayaran, simpan data).
- [ ] Tes beban untuk endpoint penting (jika ada backend) memenuhi target p95.

### 3.3 Aksesibilitas
- [ ] WCAG 2.2 AA: axe tanpa pelanggaran serius/kritis.
- [ ] Uji manual keyboard-only dan pembaca layar (NVDA/VoiceOver/TalkBack) untuk alur utama.
- [ ] Zoom 200% dan reflow 320px aman.

### 3.4 Performa
- [ ] Core Web Vitals memenuhi target "baik" (LCP < 2,5 s, INP < 200 ms, CLS < 0,1) di perangkat menengah dengan jaringan 4G.
- [ ] Gambar sudah dioptimasi (format modern, ukuran responsif, lazy).
- [ ] Ukuran JS awal sesuai anggaran.

### 3.5 Keamanan
- [ ] Mitigasi OWASP Top 10 sudah direview (pakai `security-review` + checklist J10).
- [ ] Header keamanan terpasang: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- [ ] Secret tidak ada di repo (dipindai), disimpan di secret manager/env, dengan rencana rotasi.
- [ ] Dependensi diaudit, lockfile dikomit, Dependabot/Renovate aktif.
- [ ] Autentikasi: hashing kuat, rate limit login, cookie `HttpOnly; Secure; SameSite`.
- [ ] Otorisasi diuji untuk IDOR.
- [ ] Backup terenkripsi, dan akses produksi dibatasi.

### 3.6 SEO & berbagi
- [ ] `<title>` dan meta description unik, URL kanonis, `sitemap.xml`, `robots.txt`.
- [ ] Open Graph dan structured data relevan.
- [ ] Atribut `lang` benar.

### 3.7 Privasi & legal (Indonesia)
- [ ] Inventaris data pribadi: apa yang dikumpulkan, untuk apa, berapa lama, dan disimpan di mana.
- [ ] Dasar pemrosesan dan persetujuan sesuai UU No. 27/2022 tentang Pelindungan Data Pribadi.
- [ ] Kebijakan privasi dan syarat layanan dalam Bahasa Indonesia.
- [ ] Ada cara bagi pengguna untuk mengakses, mengoreksi, dan menghapus data pribadinya (hak subjek data).
- [ ] Rencana tindakan bila terjadi kegagalan pelindungan data, termasuk kewajiban pemberitahuan.
- [ ] Lisensi pihak ketiga tercatat (berkas NOTICE/atribusi). Lisensi kode dan konten sendiri jelas.
- [ ] Jika menerima pembayaran: memakai penyedia berizin, rekonsiliasi berjalan, dan kebijakan pengembalian dana tersedia.

### 3.8 Operasional & observability
- [ ] Health check endpoint dan uptime monitor aktif.
- [ ] Log terstruktur tanpa data sensitif. Retensi log sudah ditentukan.
- [ ] Alert untuk error rate, latensi, dan disk/kuota dikirim ke kanal yang benar-benar dibaca.
- [ ] Backup otomatis + **uji restore** terakhir dalam 30 hari.
- [ ] Prosedur rollback terdokumentasi dan pernah dicoba.
- [ ] Runbook singkat untuk 3 insiden paling mungkin terjadi.

### 3.9 Biaya
- [ ] Estimasi biaya bulanan pada beban sekarang dan pada beban ×10.
- [ ] Alert anggaran atau batas kuota sudah diatur di setiap penyedia.

### 3.10 Dokumentasi & komunikasi
- [ ] README: cara menjalankan, menguji, dan deploy.
- [ ] ADR untuk keputusan penting sudah lengkap.
- [ ] Changelog/catatan rilis.
- [ ] Halaman bantuan/FAQ untuk pengguna, dan kanal untuk melapor masalah.
- [ ] Rencana komunikasi peluncuran.

### 3.11 Setelah rilis (7 hari pertama)
- [ ] Pantau error dan metrik harian.
- [ ] Kumpulkan umpan balik pengguna.
- [ ] Lakukan retrospektif tanpa menyalahkan, dan catat perbaikannya.

## 4. Kalender kerja yang disarankan untuk Fase 1

| Minggu | Fokus |
|---|---|
| 1 | Scaffold Astro, CI, deploy pratinjau, `.mcp.json`, skill `buat-challenge` |
| 2 | Token & fondasi Upskill UI (warna, tipografi, spacing, tema), skrip kontras |
| 3 | Layout, navigasi, halaman jalur + progress store |
| 4 | Template artikel (LiveDemo, Quiz, Callout, CodeTabs), glosarium, Pagefind, audit a11y/perf |

## Sumber

- Core Web Vitals: <https://web.dev/articles/vitals>
- OWASP Top 10: <https://owasp.org/www-project-top-ten/>
- OWASP Secure Headers Project: <https://owasp.org/www-project-secure-headers/>
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi: <https://peraturan.bpk.go.id/Details/229798>
- WCAG 2.2: <https://www.w3.org/TR/WCAG22/>
- Google Search Central, SEO starter guide: <https://developers.google.com/search/docs/fundamentals/seo-starter-guide>
