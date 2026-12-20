# 02 — Katalog Challenge

> Status: Draf v0.1 · Diperbarui 2026-12-12

Challenge adalah inti Upskill. Pelajar menerima **brief, desain, dan file starter**, lalu membangun sendiri. Hasilnya diperiksa dengan **tes otomatis** atau **rubrik**. Semua brief, desain, dan aset ditulis **orisinal** oleh Upskill.

## 1. Skema ID

| Prefix | Domain | Jalur utama | Cara penilaian |
|---|---|---|---|
| `ORI` | Orientasi & alat kerja | J0 | Skrip cek repo / GitHub Actions |
| `FE` | Frontend (HTML/CSS/JS) | J1–J5 | `tests.js` di playground + Playwright di CI |
| `KMP` | Recreate komponen 1:1 | J4 | Playwright + axe + visual regression |
| `FW` | TypeScript & framework | J6 | Autograder GitHub Actions |
| `SQL` | Database | J8 | Pembanding hasil query di SQL playground |
| `BE` | Backend & API | J7 | Autograder GitHub Actions |
| `OPS` | DevOps & infrastruktur | J9 | Autograder + verifikasi URL live |
| `SEC` | Keamanan (Hack & Patch) | J10 | Exploit test harus gagal setelah patch |
| `TST` | Testing & kualitas | J11 | Mutation/coverage check di Actions |
| `SD` | System design | J12 | Rubrik + review sesama |
| `UX` | UI/UX | J4 | Rubrik + review sesama |
| `PRD` | Produk & rilis | J13–J14 | Rubrik + review sesama |
| `BYO` | Bangun Sendiri | lintas jalur | Autograder GitHub Actions |

**Level**: L1 Pemula · L2 Junior · L3 Menengah · L4 Mahir · L5 Pro.
**Status**: `v1` (ditulis untuk rilis v1) · `lanjut` (setelah v1).

## 2. Format folder challenge

Format folder challenge ditetapkan di [ADR 0007](adr/0007-challenge-sebagai-folder.md):

```
challenges/fe-001-kartu-profil/
├── README.md        # frontmatter + brief (template: docs/templates/challenge.md)
├── starter/         # file awal untuk pelajar
├── solution/        # solusi referensi
├── SOLUSI.md        # walkthrough: langkah, alasan keputusan, alternatif
├── tests/           # tests.js (FE/KMP) | *.test.ts (BE/FW) | expected.json (SQL) | rubric.md (SD/UX/PRD)
└── design/          # desktop.png, mobile.png (FE/KMP; di-render otomatis dari solution/)
```

Semua challenge dikerjakan di repo GitHub pelajar, dalam dua bentuk ([ADR 0006](adr/0006-autograder-github-actions.md)). Latihan kecil masuk **repo latihan** per domain, misalnya `upskill-frontend`, sebagai satu folder per challenge. Challenge yang layak dipamerkan atau butuh lingkungan khusus mendapat **repo proyek** sendiri lewat "Use this template". Pelajar mengerjakannya di laptop atau Codespaces, lalu GitHub Actions di repo mereka mengambil tes resmi dari repo Upskill dan menjalankannya. Lihat [04-arsitektur-teknis](04-arsitektur-teknis.md#5-autograder).

Kolom **Repo** di tabel FW, BE, OPS, SEC, dan TST memakai tiga nilai:

- **Latihan**: satu folder di repo latihan domainnya, misalnya `upskill-backend`. Daftar repo latihan dan lingkungan tesnya ada di [ADR 0006](adr/0006-autograder-github-actions.md).
- **Proyek**: repo sendiri, karena layak dipamerkan atau butuh lingkungan khusus.
- **Proyek berlanjut**: satu repo bersama untuk rangkaian OPS-002 sampai OPS-012, yang mengolah aplikasi BE-003 tahap demi tahap.

Domain lain tidak memakai kolom ini: FE, KMP, dan SQL selalu masuk repo latihan, sedangkan ORI-001, ORI-002, dan BYO selalu mendapat repo proyek. Tempat ORI-003, ORI-004, dan challenge berbasis rubrik (SD, UX, PRD) belum ditentukan.

## 3. Katalog

### 3.1 Orientasi — `ORI`

| ID | Judul | Ringkasan | Skill | Level | Penilaian | Status |
|---|---|---|---|---|---|---|
| ORI-001 | Halo, Dunia Nyata | Siapkan lingkungan kerja, buat repo, lalu terbitkan halaman profil pertama ke GitHub Pages | terminal, Git, Pages | L1 | Actions mengecek halaman live + `index.html` valid | v1 |
| ORI-002 | Pull Request Pertama | Buat branch, ubah file, selesaikan konflik yang sudah disiapkan, lalu buka PR | branching, merge, konflik | L1 | Actions memeriksa riwayat commit | v1 |
| ORI-003 | Detektif Dokumentasi | Jawab 5 pertanyaan teknis dengan mengutip bagian MDN atau spesifikasi yang tepat | membaca dokumentasi | L1 | Kunci jawaban + tautan | v1 |
| ORI-004 | Belajar Bareng AI | Perbaiki fungsi yang dibuat AI dan mengandung 3 bug halus, lalu tulis alasannya | verifikasi output AI | L2 | Tes unit + refleksi tertulis | v1 |

### 3.2 Frontend — `FE`

**L1 Pemula (HTML & CSS)**

| ID | Judul | Ringkasan | Skill | Kriteria tes utama | Status |
|---|---|---|---|---|---|
| FE-001 | Kartu Profil | Kartu profil satu orang: foto, nama, bio, tautan sosial | HTML semantik, box model | Ada `<img alt>`, heading tunggal, link punya nama yang jelas, lebar kartu ≤ 24rem | v1 |
| FE-002 | Kartu Resep | Resep makanan Nusantara: bahan, langkah, info gizi (tabel) | list, tabel, tipografi | `<ol>` untuk langkah, `<table>` dengan `<th scope>`, kontras ≥ 4.5:1 | v1 |
| FE-003 | Halaman Bio-Link | Halaman tautan ala "link in bio" dengan tombol-tombol besar | flexbox, state hover/focus | Semua tautan terjangkau keyboard, ada `:focus-visible`, target sentuh ≥ 44px | v1 |
| FE-004 | Kartu Harga | Tiga paket langganan, paket tengah disorot | flexbox/grid, responsif | Tersusun vertikal < 600px, horizontal ≥ 900px | v1 |
| FE-005 | Form Pendaftaran Semantik | Form pendaftaran acara dengan validasi bawaan HTML | form, label, validasi, a11y | Setiap input punya label, ada `fieldset` + `legend`, `required` & `type` tepat, error terbaca pembaca layar | v1 |
| FE-006 | Landing Page Responsif | Landing page produk fiktif: hero, fitur, testimoni, CTA, footer | grid, layout responsif | Ada landmark lengkap, tidak ada scroll horizontal di 320px, gambar responsif | v1 |
| FE-007 | Artikel Blog | Halaman artikel panjang dengan tipografi nyaman dibaca | tipografi fluid, `clamp()`, panjang baris | Panjang baris 45–75ch, `font-size` memakai `clamp()`, kode dan kutipan diberi gaya | v1 |
| FE-008 | Navbar Responsif | Navigasi yang menjadi menu ringkas di layar kecil | `:has()`, disclosure, a11y | Tombol menu punya `aria-expanded`, Esc menutup menu, fokus kembali ke tombol | v1 |

**L2 Junior (CSS lanjut + JS dasar)**

| ID | Judul | Ringkasan | Skill | Kriteria tes utama | Status |
|---|---|---|---|---|---|
| FE-009 | Accordion FAQ | FAQ yang bisa dibuka-tutup | `<details>` → JS, pola APG | Atribut ARIA sesuai APG Accordion, navigasi keyboard berfungsi | v1 |
| FE-010 | Tabs Aksesibel | Tab profil/aktivitas/pengaturan | roving tabindex, APG Tabs | Panah kiri/kanan, Home/End, `aria-selected`, `aria-controls` | v1 |
| FE-011 | Modal Konfirmasi | Dialog konfirmasi hapus data | `<dialog>`, focus trap | `showModal()`, fokus awal tepat, Esc menutup, fokus kembali ke pemicu | v1 |
| FE-012 | Toggle Tema Gelap | Tema terang/gelap/sistem yang tersimpan | custom properties, `prefers-color-scheme`, localStorage | Tiga mode, tersimpan setelah reload, tidak berkedip saat dimuat | v1 |
| FE-013 | Kalkulator Patungan | Membagi tagihan makan bersama, termasuk pajak, servis, dan tip | DOM, angka, format Rupiah (`Intl.NumberFormat`) | Hasil benar untuk 10 kasus uji, input tidak valid ditangani | v1 |
| FE-014 | Rating Interaktif | Memberi rating 1–5 lalu menampilkan ucapan terima kasih | radio group, state | Berbasis `input[type=radio]`, bisa dipakai lewat keyboard | v1 |
| FE-015 | Galeri + Lightbox | Galeri foto dengan tampilan besar | grid, dialog, lazy loading | `loading="lazy"`, navigasi panah, Esc menutup | v1 |
| FE-016 | Toast/Snackbar | Notifikasi sementara dengan aksi "Urungkan" | live region, animasi, timer | `role="status"`, berhenti saat di-hover/fokus, menghormati `prefers-reduced-motion` | v1 |
| FE-017 | 🐞 Bug Hunt: Layout Berantakan | Halaman dengan 8 bug CSS yang disengaja | debugging CSS, DevTools | 8 kondisi visual/DOM terpenuhi | v1 |

**L3 Menengah (JS + API)**

| ID | Judul | Ringkasan | Skill | Kriteria tes utama | Status |
|---|---|---|---|---|---|
| FE-018 | Todo + Penyimpanan | Todo dengan filter, edit, hapus, dan penyimpanan lokal | state → render, localStorage, event delegation | CRUD berfungsi, tersimpan setelah reload, jumlah tugas akurat | v1 |
| FE-019 | Aplikasi Cuaca | Cuaca kota-kota Indonesia memakai API Open-Meteo (tanpa API key) | fetch, async, loading/error state | Ada state loading/error/kosong, request dibatalkan saat kota diganti | v1 |
| FE-020 | Pencari Profil GitHub | Mencari user GitHub dan menampilkan repo populernya | fetch, paginasi, rate limit API | Tanggap terhadap 404 dan 403 rate limit, hasil bisa dibagikan lewat URL | v1 |
| FE-021 | Pelacak Pengeluaran | Mencatat pengeluaran harian dengan grafik SVG per kategori | data → SVG, `Intl`, filter tanggal | Total per kategori benar, grafik punya teks alternatif atau tabel | v1 |
| FE-022 | Kuis Pengetahuan | Kuis pilihan ganda dengan skor dan ulasan jawaban | state machine sederhana | Tidak bisa lanjut tanpa memilih, skor benar, bisa diulang | v1 |
| FE-023 | Autocomplete Kota | Kolom pencarian dengan saran dan debounce | combobox APG, debounce | Pola APG Combobox, panah atas/bawah, Enter memilih, request ter-debounce | v1 |
| FE-024 | Papan Kanban | Papan tugas tiga kolom yang bisa di-drag | drag & drop + alternatif keyboard | Bisa dipindah dengan mouse dan keyboard, posisi tersimpan | v1 |
| FE-025 | 🐞 Bug Hunt: Event & Async | Aplikasi kecil dengan 6 bug JS (race condition, listener ganda, dll.) | debugging JS | 6 skenario tes lulus | v1 |

**L4 Mahir (komponen berkualitas produksi)**

| ID | Judul | Ringkasan | Skill | Kriteria tes utama | Status |
|---|---|---|---|---|---|
| FE-026 | Sistem Tombol | Keluarga tombol (filled, tonal, outlined, text, icon) dengan state layer dan ripple | token, state, a11y | Semua state ada, ripple dimatikan saat reduced-motion, kontras lolos | v1 |
| FE-027 | Navigasi Adaptif | Bottom nav di ponsel → rail di tablet → drawer di desktop | container/media query, landmark | Satu markup untuk tiga tata letak, `aria-current` tepat | v1 |
| FE-028 | Date Picker | Pemilih tanggal dengan kalender, format Indonesia | grid APG, `Intl.DateTimeFormat` | Navigasi panah antartanggal, PageUp/PageDown antarbulan, label untuk pembaca layar | v1 |
| FE-029 | Carousel Aksesibel | Carousel produk berbasis scroll-snap | scroll-snap, APG Carousel | Tombol prev/next, autoplay bisa dijeda, tidak menjebak fokus | v1 |
| FE-030 | Dashboard Admin | App shell dengan kartu statistik dan tabel yang bisa diurutkan | grid, tabel, sortir | `aria-sort` benar, layout tetap stabil (CLS < 0.1) | v1 |

**L5 Pro**

| ID | Judul | Ringkasan | Skill | Kriteria tes utama | Status |
|---|---|---|---|---|---|
| FE-031 | Toko Mini SPA | Toko online mini: katalog, detail, keranjang, checkout palsu | router, store, modul ES, arsitektur folder | Router & tombol back berfungsi, keranjang persisten, struktur folder sesuai rubrik | v1 |

**Lanjutan FE**

| ID | Judul | Ringkasan | Level | Status |
|---|---|---|---|---|
| FE-032 | Form Multi-Langkah | Formulir pengajuan dalam 4 langkah dengan validasi skema dan draf tersimpan | L4 | lanjut |
| FE-033 | Feed Tak Berujung | Infinite scroll dengan IntersectionObserver, restorasi posisi scroll, dan alternatif "Muat lagi" | L3 | lanjut |
| FE-034 | Catatan Offline (PWA) | Aplikasi catatan yang tetap berjalan offline | L4 | lanjut |
| FE-035 | Editor Markdown | Editor dengan pratinjau langsung dan sanitasi HTML | L4 | lanjut |
| FE-036 | Landing Page Bercerita | Animasi berbasis scroll (scroll-driven animations) yang tetap sopan | L4 | lanjut |

### 3.3 Recreate Komponen 1:1 — `KMP`

Setiap komponen di [09-inventaris-komponen](09-inventaris-komponen.md) memiliki tiga tingkat:

| Tingkat | ID | Fokus | Penilaian |
|---|---|---|---|
| 1 — Tampilan | `KMP-<nama>-1` | Visual cocok dengan spesifikasi referensi | Visual regression terhadap render paket resmi open-source (toleransi diatur per komponen) |
| 2 — Perilaku | `KMP-<nama>-2` | Semua state, keyboard, ARIA sesuai APG | Playwright (skenario keyboard) + axe |
| 3 — Produksi | `KMP-<nama>-3` | API reusable, tema via token, dark mode, tes & dokumentasi sendiri | Tes tingkat 1–2 + rubrik API & dokumentasi |

Target v1: 20 komponen prioritas (lihat 09) dengan tingkat 1–2, dan 5 komponen dengan tingkat 3.

### 3.4 Framework & TypeScript — `FW`

| ID | Judul | Ringkasan | Level | Repo | Status |
|---|---|---|---|---|---|
| FW-001 | Todo Pindah ke React | Membangun ulang FE-018 dengan React + Vite | L3 | Latihan | v1 |
| FW-002 | Satu Todo, Tiga Framework | Versi Vue & Svelte dari FW-001, lalu menulis perbandingan singkat | L3 | Latihan | v1 |
| FW-003 | TypeScript-kan Toko Mini | Migrasi FE-031 ke TypeScript dengan mode `strict` | L4 | Latihan | v1 |
| FW-004 | Blog Statis Next.js | Blog SSG dengan MDX, sitemap, dan metadata SEO | L4 | Proyek | lanjut |
| FW-005 | Dashboard Next.js | Data fetching di server, caching, loading UI, dan error boundary | L4 | Proyek | lanjut |
| FW-006 | Menguji Komponen React | Menulis tes Testing Library untuk 5 komponen yang sudah disiapkan | L3 | Latihan | lanjut |

### 3.5 Database — `SQL`

Dikerjakan di **SQL playground** di browser (PostgreSQL WASM, lihat [ADR 0005](adr/0005-sql-playground-browser.md)). Dataset fiktif bertema Indonesia: toko daring, perpustakaan, dan rental motor.

| ID | Judul | Ringkasan | Level | Status |
|---|---|---|---|---|
| SQL-001 | Katalog Buku | SELECT, kolom, alias, LIMIT | L1 | v1 |
| SQL-002 | Filter Toko | WHERE, operator, LIKE, ORDER BY, NULL | L1 | v1 |
| SQL-003 | Laporan Penjualan | GROUP BY, agregasi, HAVING | L2 | v1 |
| SQL-004 | Pesanan & Pelanggan | INNER/LEFT JOIN, join banyak tabel | L2 | v1 |
| SQL-005 | Pertanyaan Bertingkat | Subquery, CTE, EXISTS | L3 | v1 |
| SQL-006 | Peringkat Produk | Window function: ROW_NUMBER, RANK, running total | L3 | v1 |
| SQL-007 | Rancang Skema Perpustakaan | ERD → DDL, normalisasi sampai 3NF, constraint | L3 | v1 |
| SQL-008 | Query yang Lambat | EXPLAIN ANALYZE, membuat indeks yang tepat | L4 | v1 |
| SQL-009 | Transfer Saldo | Transaksi, isolation, mencegah saldo negatif | L4 | v1 |
| SQL-010 | 🕵️ Misteri Data | Kasus detektif fiktif yang dipecahkan hanya dengan query | L3 | v1 |
| SQL-011 | Migrasi Tanpa Henti | Mengubah kolom di tabel besar dengan pola expand/contract | L4 | lanjut |
| SQL-012 | Postgres Lebih Jauh | JSONB, full-text search bahasa Indonesia, enum | L4 | lanjut |

### 3.6 Backend & API — `BE`

| ID | Judul | Ringkasan | Level | Repo | Status |
|---|---|---|---|---|---|
| BE-001 | Server Tanpa Framework | Satu endpoint dengan `node:http` yang membalas JSON dan status code yang benar, sebelum memakai Hono | L2 | Latihan | v1 |
| BE-002 | REST API Todo | Dua tahap. Tahap 1 (J7.3): API CRUD dengan Hono, validasi `if` manual, dan format error konsisten. Tahap 2 (J7.4): validasi dirapikan dengan Zod | L3 | Latihan | v1 |
| BE-003 | API + PostgreSQL | Menghubungkan BE-002 ke Postgres dengan migrasi (Drizzle) | L3 | Latihan | v1 |
| BE-004 | Login dengan Session | Registrasi, login, logout, hashing argon2, cookie aman | L4 | Latihan | v1 |
| BE-005 | Siapa Boleh Apa | RBAC dan pencegahan IDOR pada API invoice | L4 | Latihan | v1 |
| BE-006 | Upload Gambar | Presigned URL ke object storage, validasi tipe & ukuran | L4 | Proyek | lanjut |
| BE-007 | Paginasi & Filter | Cursor pagination, filter, sort dengan indeks | L3 | Latihan | lanjut |
| BE-008 | Rate Limiter | Token bucket di memori lalu di Redis | L4 | Latihan | lanjut |
| BE-009 | Webhook Pembayaran | Menerima webhook simulasi gateway: verifikasi tanda tangan, idempotensi | L4 | Latihan | lanjut |
| BE-010 | Antrian Email | Job queue dengan retry dan dead-letter | L4 | Latihan | lanjut |
| BE-011 | Chat Realtime | WebSocket: ruang obrolan, presence, reconnect | L4 | Latihan | lanjut |
| BE-012 | API Terdokumentasi | Spesifikasi OpenAPI + contract test | L4 | Latihan | lanjut |
| BE-013 | Login dengan GitHub | Alur OAuth 2.0 Authorization Code + PKCE | L4 | Proyek | lanjut |
| BE-014 | Cache dengan Redis | Cache-aside, TTL, invalidasi | L4 | Latihan | lanjut |
| BE-015 | GraphQL Secukupnya | Skema, resolver, DataLoader untuk N+1 | L5 | Latihan | lanjut |

### 3.7 DevOps & Infrastruktur — `OPS`

OPS-002 sampai OPS-012 dikerjakan di **satu repo proyek berlanjut**. Pelajar memulainya dengan aplikasi BE-003 miliknya sendiri, atau solusi referensi Upskill bila BE-003-nya belum lulus, lalu membungkus, menguji, men-*deploy*, dan merawat aplikasi yang sama sampai akhir rangkaian. Hasil akhirnya menjadi satu proyek portofolio yang utuh.

| ID | Judul | Ringkasan | Level | Repo | Status |
|---|---|---|---|---|---|
| OPS-001 | Drill Linux | 20 tugas shell: permission, proses, pencarian file, SSH key | L2 | Latihan | v1 |
| OPS-002 | Bungkus dengan Docker | Dockerfile multi-stage untuk BE-003, image < 200 MB, non-root | L3 | Proyek berlanjut | v1 |
| OPS-003 | Satu Perintah, Semua Jalan | Docker Compose: app + Postgres + Redis + healthcheck | L3 | Proyek berlanjut | v1 |
| OPS-004 | Pipeline CI | GitHub Actions: lint, test, build, cache dependensi | L3 | Proyek berlanjut | v1 |
| OPS-005 | Live dengan Domain | Deploy ke PaaS dengan free tier, sambungkan domain, aktifkan HTTPS | L3 | Proyek berlanjut | v1 |
| OPS-006 | VPS dari Nol | Hardening dasar, Caddy sebagai reverse proxy, systemd/Compose | L4 | Proyek berlanjut | v1 |
| OPS-007 | Secret yang Aman | Memindahkan secret dari kode ke env/secret manager, rotasi | L3 | Proyek berlanjut | v1 |
| OPS-008 | Mata & Telinga | Log terstruktur, health endpoint, uptime monitor, alert | L4 | Proyek berlanjut | lanjut |
| OPS-009 | Latihan Bencana | Backup terjadwal + restore ke database baru, waktu diukur | L4 | Proyek berlanjut | lanjut |
| OPS-010 | Aset Secepat Kilat | Cache header, CDN, hashing nama file | L3 | Proyek berlanjut | lanjut |
| OPS-011 | Infra sebagai Kode | OpenTofu untuk DNS + storage | L5 | Proyek berlanjut | lanjut |
| OPS-012 | Deploy Tanpa Henti | Zero-downtime deploy + rollback otomatis saat health check gagal | L5 | Proyek berlanjut | lanjut |

### 3.8 Keamanan — `SEC` (Hack & Patch)

Setiap challenge berisi aplikasi kecil yang **sengaja dibuat rentan** dan hanya dijalankan di lokal atau Codespaces. Pelajar menjalankan exploit yang sudah disediakan, menulis patch, lalu autograder memastikan exploit gagal dan fitur tetap berjalan.

| ID | Judul | Kerentanan | Level | Repo | Status |
|---|---|---|---|---|---|
| SEC-001 | Komentar Berbahaya | Stored XSS | L3 | Latihan | v1 |
| SEC-002 | Pencarian Bocor | SQL Injection | L3 | Latihan | v1 |
| SEC-003 | Invoice Orang Lain | IDOR / broken access control | L3 | Latihan | v1 |
| SEC-004 | Ganti Email Diam-Diam | CSRF | L4 | Latihan | v1 |
| SEC-005 | Password di Brankas Kertas | Penyimpanan password lemah + brute force | L3 | Latihan | v1 |
| SEC-006 | Kunci di Bawah Keset | Secret bocor di riwayat Git | L3 | Proyek | lanjut |
| SEC-007 | Helm Pengaman | Header keamanan & CSP | L3 | Latihan | lanjut |
| SEC-008 | Paket Beracun | Dependensi rentan, audit, lockfile | L4 | Latihan | lanjut |
| SEC-009 | Pratinjau Tautan | SSRF | L4 | Latihan | lanjut |
| SEC-010 | Peta Ancaman | Threat modeling aplikasi booking (rubrik) | L4 | Latihan | lanjut |

### 3.9 Testing & Kualitas — `TST`

| ID | Judul | Ringkasan | Level | Repo | Status |
|---|---|---|---|---|---|
| TST-001 | Tes Pertama | Unit test 10 fungsi utilitas dengan Vitest, lolos mutation score minimum | L2 | Latihan | v1 |
| TST-002 | API Teruji | Integration test BE-003 dengan database tes | L3 | Latihan | lanjut |
| TST-003 | Alur Checkout | E2E Playwright untuk FE-031, tanpa tes yang flaky | L3 | Latihan | v1 |
| TST-004 | Mata Piksel | Visual regression + axe untuk 5 halaman | L3 | Latihan | v1 |
| TST-005 | Uji Beban | Skenario k6, laporan p95/p99, satu bottleneck ditemukan | L4 | Latihan | lanjut |
| TST-006 | Reviewer Andal | Mereview PR yang disediakan (berisi 7 masalah), lalu menulis komentar yang membangun | L3 | Proyek | v1 |

### 3.10 System Design — `SD`

Hasilnya berupa **dokumen desain tertulis** (template: [studi-kasus](templates/studi-kasus.md)) yang dinilai dengan rubrik:

- kebutuhan
- estimasi
- API
- model data
- arsitektur
- trade-off
- skalabilitas
- keamanan
- observability

Pelajar menilai sendiri, lalu meminta review sesama di Discussions.

| ID | Judul | Fokus | Level | Status |
|---|---|---|---|---|
| SD-001 | URL Shortener | Pembuatan ID, read-heavy, cache, analitik | L3 | v1 |
| SD-002 | Autocomplete (frontend) | RADIO: debounce, cache klien, a11y, race condition | L3 | v1 |
| SD-003 | News Feed | Fan-out on write vs read, paginasi, cache | L4 | v1 |
| SD-004 | Checkout & Pembayaran | Idempotensi, saga, rekonsiliasi | L5 | lanjut |
| SD-005 | Chat Realtime | WebSocket, presence, urutan pesan, penyimpanan | L4 | lanjut |
| SD-006 | Sistem Booking | Mencegah double booking, locking, zona waktu | L4 | lanjut |
| SD-007 | Notifikasi Multi-Kanal | Antrian, preferensi pengguna, retry | L4 | lanjut |
| SD-008 | Upload & Pemrosesan Media | Object storage, pipeline asinkron, CDN | L4 | lanjut |
| SD-009 | Rate Limiter Terdistribusi | Algoritma, Redis, konsistensi | L5 | lanjut |
| SD-010 | Design System Multi-Produk | Token pipeline, versioning, distribusi komponen | L5 | lanjut |

### 3.11 UI/UX — `UX`

| ID | Judul | Ringkasan | Level | Status |
|---|---|---|---|---|
| UX-001 | Wireframe Booking | User flow + wireframe 5 layar aplikasi booking lapangan futsal | L2 | lanjut |
| UX-002 | Token dari Brand | Menurunkan design token lengkap (light/dark) dari 1 warna brand fiktif | L3 | v1 |
| UX-003 | Audit A11y | Mengaudit halaman yang sengaja rusak, menulis laporan + perbaikan | L3 | lanjut |
| UX-004 | Evaluasi Heuristik | Menilai aplikasi fiktif dengan 10 heuristik Nielsen | L2 | v1 |

### 3.12 Produk & Rilis — `PRD`

| ID | Judul | Ringkasan | Level | Status |
|---|---|---|---|---|
| PRD-001 | PRD Satu Halaman | Mengubah ide mentah menjadi PRD (template: [prd](templates/prd.md)) | L2 | v1 |
| PRD-002 | Pecah & Estimasi | PRD → user story + kriteria penerimaan + estimasi + prioritas | L2 | v1 |
| PRD-003 | Rencana Metrik | Metrik utama, daftar event, dasbor sederhana | L3 | lanjut |
| PRD-004 | Audit SEO Teknis | Mengaudit dan memperbaiki SEO situs contoh | L3 | lanjut |
| PRD-005 | Siap UU PDP | Inventaris data pribadi, dasar pemrosesan, kebijakan privasi | L3 | lanjut |
| PRD-006 | Terima Pembayaran | Integrasi sandbox payment gateway + webhook + halaman status | L4 | lanjut |
| PRD-007 | Rencana Peluncuran | Mengisi checklist rilis untuk proyek sendiri + rencana komunikasi | L3 | v1 |

### 3.13 Bangun Sendiri — `BYO`

| ID | Judul | Yang dipelajari | Level | Status |
|---|---|---|---|---|
| BYO-001 | Router Sendiri | History API, pencocokan pola, route parameter | L3 | v1 |
| BYO-002 | Store Reaktif | Observer, Proxy, subscribe/unsubscribe | L3 | v1 |
| BYO-003 | Framework Mini | Virtual DOM, diffing, komponen | L5 | lanjut |
| BYO-004 | Server HTTP dari TCP | Parsing HTTP/1.1 di atas `node:net` | L4 | lanjut |
| BYO-005 | Redis Mini | Protokol RESP, struktur data, TTL | L5 | lanjut |
| BYO-006 | Bundler Mini | Graf dependensi, transform, output | L5 | lanjut |
| BYO-007 | Git Mini | Object store, hash, commit, log | L5 | lanjut |
| BYO-008 | Test Runner Mini | describe/it/expect, async, laporan | L3 | lanjut |

## 4. Rekap jumlah

| Domain | v1 | Lanjut | Total |
|---|---|---|---|
| ORI | 4 | 0 | 4 |
| FE | 31 | 5 | 36 |
| KMP | 20 komponen × 2 tingkat + 5 × tingkat 3 = 45 | ±135 | ±180 |
| FW | 3 | 3 | 6 |
| SQL | 10 | 2 | 12 |
| BE | 5 | 10 | 15 |
| OPS | 7 | 5 | 12 |
| SEC | 5 | 5 | 10 |
| TST | 4 | 2 | 6 |
| SD | 3 | 7 | 10 |
| UX | 2 | 2 | 4 |
| PRD | 3 | 4 | 7 |
| BYO | 2 | 6 | 8 |
| **Total (tanpa KMP)** | **79** | **51** | **130** |

Target rilis v1 di [08-roadmap](08-roadmap-dan-rilis.md) dibuat bertahap: 31 challenge FE berstatus `v1` ditulis lebih dulu, karena fondasi playground sudah siap untuk domain itu. Domain lain menyusul per fase.

## 5. Isi wajib setiap challenge

Template lengkap ada di [templates/challenge.md](templates/challenge.md). Ringkasnya:

1. **Brief**: konteks cerita (fiktif, dekat dengan keseharian Indonesia), tujuan, dan batasan.
2. **User stories**: "Sebagai …, saya ingin …, supaya …".
3. **Spesifikasi desain** (FE/KMP): token, ukuran breakpoint, dan gambar desain.
4. **Kriteria penerimaan**: setiap kriteria dipetakan ke satu tes otomatis atau satu butir rubrik.
5. **Hints bertahap** (3–5 tingkat): dari arah umum sampai potongan kode.
6. **Solusi + SOLUSI.md**: langkah, alasan, alternatif, dan jebakan umum.
7. **Checklist code review**: hal yang perlu dicek pelajar sebelum menganggap challenge selesai.
8. **Bacaan lanjut + Sumber**: lihat [07-standar-konten](07-standar-konten.md).

## Sumber

- API cuaca tanpa key: Open-Meteo, <https://open-meteo.com/>
- GitHub REST API (rate limit untuk akses tanpa autentikasi): <https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api>
- WAI-ARIA APG (pola Accordion, Tabs, Dialog, Combobox, Carousel, Grid): <https://www.w3.org/WAI/ARIA/apg/patterns/>
- Format challenge berlevel terinspirasi Frontend Mentor (<https://www.frontendmentor.io/challenges>) dan roadmap.sh projects (<https://roadmap.sh/projects>). Isi challenge orisinal Upskill.
- Konsep "Bangun Sendiri" terinspirasi CodeCrafters (<https://codecrafters.io/>) dan `build-your-own-x` (<https://github.com/codecrafters-io/build-your-own-x>).
