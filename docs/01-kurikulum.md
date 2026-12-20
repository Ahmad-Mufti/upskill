# 01 — Kurikulum

> Status: Draf v0.1 · Diperbarui 2026-12-12

Kurikulum Upskill terdiri dari **15 jalur** (Jalur 0–14). Urutan di bawah ini adalah urutan belajar yang disarankan untuk pemula. Pelajar yang sudah berpengalaman boleh melompat, asalkan prasyarat tiap modul terpenuhi.

## Cara membaca dokumen ini

Setiap modul memuat:

- **ID modul**, misalnya `J3.2` (jalur 3, modul 2).
- **Capaian**: apa yang bisa dilakukan pelajar setelah menyelesaikan modul.
- **Materi**: daftar artikel atau konsep. Jenis materi: 📖 artikel, 🎮 mini-game, 🧪 demo interaktif.
- **Challenge**: ID dari [02-katalog-challenge](02-katalog-challenge.md).
- **Status**: `v1` berarti ditulis untuk rilis v1, sedangkan `lanjut` berarti dijadwalkan setelah v1 (lihat [08-roadmap](08-roadmap-dan-rilis.md)).

Di akhir setiap jalur ada **Lencana Portofolio**. Lencana diklaim dengan menautkan repo proyek yang lolos autograder atau rubrik (lihat [03-fitur-platform](03-fitur-platform.md#f14-lencana-portofolio)).

## Peta besar

```
            ┌── J2 CSS Modern ──┐
J0 → J1 ────┤                   ├── J4 UI/UX & Design System ──┐
Orientasi   └── J3 JavaScript ──┘                              │
Fondasi Web          │                                          ▼
                     └────────→ J5 Arsitektur Client → J6 TypeScript & Framework
                                                               │
              J7 Backend & API ◄───────────────────────────────┘
                     │
              J8 Database ──→ J9 DevOps & Infra ──→ J14 Rilis & Operasional
                     │              ▲                       ▲
              J10 Keamanan ─────────┤                       │
              J11 Testing ──────────┘                       │
              J12 System Design ────────────────────────────┤
              J13 Produk & Manajemen Proyek ────────────────┘
                                                            │
                                                  CAPSTONE (10-capstone)
```

Estimasi total belajar: sekitar **890–1.240 jam** untuk 15 jalur, ditambah 80–150 jam capstone (kurang lebih 11–21 bulan dengan 15–20 jam per minggu). Estimasi per jalur ada di tabel ringkasan di akhir dokumen.

---

## Jalur 0 — Orientasi & Alat Kerja

Tujuan: pelajar siap bekerja seperti developer sungguhan sejak hari pertama.

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J0.1 | Cara belajar ngoding | Menyusun rutinitas belajar, mengenali *tutorial hell*, memakai teknik *retrieval practice* dan *spaced repetition* | 📖 Cara memakai Upskill, 📖 Belajar efektif | — | v1 |
| J0.2 | Komputer & terminal | Bernavigasi di terminal, mengelola file, memahami path dan variabel lingkungan | 📖 Terminal untuk pemula, 🎮 Drill perintah shell | ORI-001 | v1 |
| J0.3 | Editor & lingkungan kerja | Memasang VS Code, Node.js (via version manager), dan Git, lalu memakai Chrome, Firefox, atau Edge sebagai browser kerja beserta DevTools-nya. Pengguna Safari diberi tahu alasannya: Safari bisa menghapus progress Upskill setelah tujuh hari tidak dibuka | 📖 Setup lengkap Windows/macOS/Linux | ORI-001 | v1 |
| J0.4 | Git & GitHub | Membuat commit, branch, merge, dan pull request, serta menyelesaikan konflik | 📖 Git dari nol, 🎮 Simulasi branching | ORI-002 | v1 |
| J0.5 | Membaca dokumentasi | Mencari jawaban di MDN/spesifikasi, membaca pesan error, dan bertanya dengan baik | 📖 Cara membaca MDN, 📖 Anatomi pertanyaan yang baik | ORI-003 | v1 |
| J0.6 | Ngoding bersama AI secara bertanggung jawab | Memakai asisten AI untuk belajar tanpa kehilangan pemahaman, memverifikasi output, dan menjaga privasi serta secret | 📖 AI sebagai tutor, bukan joki | ORI-004 | v1 |

🏅 **Lencana Orientasi**: halaman profil pertama yang di-deploy ke GitHub Pages lewat repo sendiri.

---

## Jalur 1 — Fondasi Web

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J1.1 | Cara kerja internet & web | Menjelaskan perjalanan request: DNS → TCP/TLS → HTTP → render | 📖 Perjalanan sebuah URL, 🧪 Diagram interaktif | — | v1 |
| J1.2 | HTTP dasar | Memahami method, status code, header, dan cookie, serta membaca tab Network | 📖 HTTP untuk pemula | — | v1 |
| J1.3 | HTML semantik | Menyusun dokumen dengan landmark, heading, list, link, dan gambar beserta `alt` | 📖 Anatomi dokumen HTML, 📖 Elemen semantik | FE-001, FE-002, FE-003 | v1 |
| J1.4 | Form HTML | Membuat form dengan label, tipe input, validasi bawaan, dan fieldset | 📖 Form yang ramah | FE-005 | v1 |
| J1.5 | Aksesibilitas dasar | Memahami prinsip POUR (WCAG), keyboard navigation, pembaca layar, dan kontras | 📖 A11y sejak hari pertama, 🧪 Simulasi pembaca layar | FE-005 | v1 |
| J1.6 | Cara kerja browser | Memahami parsing, DOM, CSSOM, layout, paint, dan composite | 📖 Dari HTML ke piksel | — | v1 |

🏅 **Lencana Fondasi Web**: FE-001 sampai FE-005 lolos tes.

---

## Jalur 2 — CSS Modern

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J2.1 | Cascade, spesifisitas, pewarisan | Memprediksi gaya mana yang menang, memakai `@layer` | 📖 Cascade tanpa drama, 🎮 Selector game | FE-002 | v1 |
| J2.2 | Box model & satuan | Memahami `box-sizing`, margin collapse, serta satuan rem/em/%/vw/ch | 📖 Box model | FE-001 | v1 |
| J2.3 | Flexbox | Menyusun layout satu dimensi dengan percaya diri | 📖 Panduan Flexbox lengkap, 🎮 Mini-game Flexbox | FE-003, FE-004 | v1 |
| J2.4 | Grid | Menyusun layout dua dimensi, area bernama, dan `subgrid` | 📖 Panduan Grid lengkap, 🎮 Mini-game Grid | FE-006, FE-030 | v1 |
| J2.5 | Responsif & fluid | Memakai pendekatan mobile-first, media query, `clamp()`, dan container query | 📖 `clamp()` & tipografi fluid, 📖 Container queries | FE-006, FE-007 | v1 |
| J2.6 | Custom properties & tema | Membangun token warna dan dark mode | 📖 Custom properties & tema | FE-012 | v1 |
| J2.7 | Selektor modern | Memakai `:has()`, `:is()`, `:where()`, `:focus-visible`, dan nesting | 📖 `:has()` sang parent selector | FE-008 | v1 |
| J2.8 | Animasi & transisi | Membuat transisi, keyframes, dan animasi berbasis scroll, sambil menghormati `prefers-reduced-motion` | 📖 Animasi yang sopan, 🧪 Playground easing | FE-016 | v1 |
| J2.9 | Fitur platform terbaru | Memakai View Transitions, Popover API, anchor positioning, dan scroll-snap | 📖 View Transitions, 📖 Popover & anchor, 📖 Scroll-snap | FE-029 | v1 |
| J2.10 | Arsitektur CSS | Memahami BEM, utility-first, CSS Modules, dan kapan memakai masing-masing | 📖 Mengorganisasi CSS skala besar | FE-017 | lanjut |

🏅 **Lencana CSS Modern**: FE-006, FE-007, FE-008, dan FE-012 lolos tes.

---

## Jalur 3 — JavaScript & DOM

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J3.1 | Dasar bahasa | Memakai variabel, tipe, operator, percabangan, perulangan, dan fungsi | 📖 JS dari nol (seri), 🧪 Konsol interaktif | — | v1 |
| J3.2 | Struktur data | Mengolah array, object, Map, dan Set, serta memakai metode array fungsional | 📖 Array & object | FE-013 | v1 |
| J3.3 | DOM & event | Memilih elemen, mengubah DOM, memakai event, dan event delegation | 📖 DOM, 📖 Event delegation | FE-009, FE-010, FE-014 | v1 |
| J3.4 | Form & validasi JS | Memakai Constraint Validation API, pesan error yang aksesibel, dan FormData | 📖 Validasi form | FE-005, FE-013 | v1 |
| J3.5 | Asinkron | Memahami callback, Promise, async/await, event loop, fetch, dan penanganan error | 📖 Event loop, 📖 Fetch & error handling | FE-019, FE-020, FE-025 | v1 |
| J3.6 | Penyimpanan di browser | Memakai localStorage, sessionStorage, dan IndexedDB secara ringkas | 📖 Menyimpan data di browser | FE-018 | v1 |
| J3.7 | Modul & tooling dasar | Memakai ES modules, npm, dan Vite | 📖 Modul ES & npm | FE-031 | v1 |
| J3.8 | Pola performa interaksi | Menerapkan debounce, throttle, `requestAnimationFrame`, dan IntersectionObserver | 📖 Debounce & throttle | FE-023, FE-024 | v1 |
| J3.9 | Debugging | Memakai breakpoint, panel Sources/Network/Performance, dan membaca stack trace | 📖 Debugging seperti detektif | FE-017, FE-025 | v1 |
| J3.10 | JS lanjutan | Memahami closure, `this`, prototype, class, iterator/generator, dan Proxy | 📖 JS lanjutan (seri) | BYO-002 | lanjut |

🏅 **Lencana JavaScript**: FE-018, FE-019, FE-021, dan FE-023 lolos tes.

---

## Jalur 4 — UI/UX & Design System

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J4.1 | Prinsip UX | Menerapkan Laws of UX, hierarki visual, dan heuristik Nielsen | 📖 UX untuk developer | UX-004 | v1 |
| J4.2 | Wireframe & alur | Membuat user flow dan wireframe kasar sampai rapi | 📖 Dari sketsa ke wireframe | UX-001 | lanjut |
| J4.3 | Dasar desain visual | Mengatur tipografi, warna, spacing, dan grid (rujukan: Refactoring UI) | 📖 Desain untuk developer | FE-007 | v1 |
| J4.4 | Design token | Menyusun color roles, skala tipografi, spacing, shape, elevation, dan motion | 📖 Mengenal design token, 🧪 Generator palet | UX-002 | v1 |
| J4.5 | Anatomi komponen | Memahami varian, state, dan state layer, dengan membaca [05-design-system](05-design-system.md) | 📖 Membaca spesifikasi komponen | KMP-button-1 | v1 |
| J4.6 | Komponen aksesibel (APG) | Menerapkan pola WAI-ARIA, focus management, dan roving tabindex | 📖 Pola APG, 📖 Focus management | KMP-*-2 | v1 |
| J4.7 | Recreate 1:1 | Membuat ulang komponen setara design system perusahaan dan memverifikasinya dengan visual regression | 📖 Cara kerja Recreate 1:1 | KMP-*-1..3 | v1 |
| J4.8 | Figma untuk developer | Membaca file desain, inspect, dan auto layout | 📖 Figma dasar | — | lanjut |
| J4.9 | Membangun design system | Mengelola token pipeline, dokumentasi, versioning, dan adopsi | 📖 Design system dari nol | SD-010 | lanjut |

🏅 **Lencana Design System**: lolos recreate tingkat 2 untuk 10 komponen dan tingkat 3 untuk 3 komponen.

---

## Jalur 5 — Arsitektur Client

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J5.1 | Dari halaman ke aplikasi | Membandingkan MPA vs SPA dan memahami alasan "state → UI" | 📖 Kenapa SPA? | FE-031 | v1 |
| J5.2 | Routing | Memakai History API, routing berbasis hash vs path, dan route guard | 📖 Routing dari nol | BYO-001 | v1 |
| J5.3 | State management | Membedakan state lokal, global, dan server; membangun store reaktif sederhana | 📖 Jenis-jenis state | BYO-002, FE-031 | v1 |
| J5.4 | Data fetching | Menangani loading, error, dan empty state; membatalkan request (AbortController); menerapkan caching dan revalidasi | 📖 Data fetching yang matang | FE-020, FE-033 | v1 |
| J5.5 | Form kompleks | Membuat form multi-langkah, validasi skema, dan menyimpan draf | 📖 Form skala aplikasi | FE-032 | lanjut |
| J5.6 | Struktur folder & modul | Menerapkan feature-based folder dan separation of concerns | 📖 Menata folder | FE-031 | v1 |
| J5.7 | PWA & offline | Memakai service worker, manifest, dan strategi cache | 📖 PWA praktis | FE-034 | lanjut |
| J5.8 | Performa frontend | Memahami Core Web Vitals, lazy loading, code splitting, dan optimasi gambar | 📖 Core Web Vitals | FE-030 | v1 |

🏅 **Lencana Arsitektur Client**: FE-031 lolos, ditambah satu dari BYO-001/BYO-002.

---

## Jalur 6 — TypeScript & Framework

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J6.1 | Mengapa framework? | Menjelaskan masalah yang dipecahkan framework dan biayanya | 📖 Mengapa framework? | — | v1 |
| J6.2 | TypeScript dasar | Memakai tipe, interface, union, generics, dan narrowing | 📖 TypeScript dasar (seri) | FW-003 | v1 |
| J6.3 | Vite & ekosistem npm | Memahami bundler, dev server, `package.json`, semver, dan lockfile | 📖 Vite & npm | FW-001 | v1 |
| J6.4 | React | Memahami komponen, props, state, effect, hooks, dan pola komposisi | 📖 React dari Todo vanilla | FW-001 | v1 |
| J6.5 | Perbandingan Vue & Svelte | Memahami reaktivitas berbeda untuk konsep yang sama | 📖 Satu Todo, tiga framework | FW-002 | v1 |
| J6.6 | Next.js | Memakai App Router, Server Components, SSR/SSG/ISR, dan server actions | 📖 Strategi rendering | FW-004, FW-005 | lanjut |
| J6.7 | Testing komponen | Memakai Testing Library dan Vitest | 📖 Menguji komponen | FW-006 | lanjut |
| J6.8 | Styling di framework | Membandingkan CSS Modules, Tailwind, dan CSS-in-JS beserta trade-off-nya | 📖 Memilih strategi styling | — | lanjut |

🏅 **Lencana Framework**: FW-001, FW-003, dan FW-005 lolos.

---

## Jalur 7 — Backend & API

Bahasa utama: **TypeScript di Node.js**, sesuai [ADR 0002](adr/0002-js-ts-end-to-end.md). Setiap alat diperkenalkan dengan urutan masalah → cara manual → alat, misalnya SQL mentah sebelum Drizzle. Alat yang menyembunyikan konsep inti didahului satu latihan kecil "coba sekali ke balik layar", misalnya satu endpoint dengan `node:http` sebelum Hono (ADR 0002 aturan 2).

Prasyarat J7.5: SQL dasar (J8.1–J8.3) sudah selesai dan PostgreSQL sudah terpasang di laptop, supaya pelajar memahami SQL sebelum memakai ORM.

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J7.1 | HTTP mendalam | Memahami siklus request-response, header, caching, CORS, dan cookie | 📖 HTTP untuk backend | BE-001 | v1 |
| J7.2 | Node.js | Memahami runtime, modul, stream, event loop di server, dan process | 📖 Node.js dasar | BE-001 | v1 |
| J7.3 | REST API dengan Hono | Mendesain resource, status code, dan format error yang konsisten, lalu memakai Hono saat routing manual mulai merepotkan | 📖 Mendesain REST API | BE-002 (tahap 1), BE-007 | v1 |
| J7.4 | Validasi data | Memeriksa data yang masuk dengan `if` manual, lalu merapikannya dengan skema (Zod) | 📖 Jangan percaya input | BE-002 (tahap 2) | v1 |
| J7.5 | API + database | Memakai lapisan data, ORM/query builder, dan pola repository | 📖 Menghubungkan API & DB | BE-003 | v1 |
| J7.6 | Autentikasi | Membandingkan session dan token, lalu menerapkan hashing password, cookie aman, dan OAuth | 📖 Autentikasi yang benar | BE-004, BE-013 | v1 |
| J7.7 | Otorisasi | Menerapkan RBAC/ABAC dan mencegah IDOR | 📖 Siapa boleh apa? | BE-005 | v1 |
| J7.8 | File & media | Mengunggah file, memakai object storage, presigned URL, dan memproses gambar | 📖 Upload yang aman | BE-006 | lanjut |
| J7.9 | Background job & antrian | Memakai queue, retry, idempotensi, dan cron | 📖 Pekerjaan di belakang layar | BE-010 | lanjut |
| J7.10 | Realtime | Membandingkan WebSocket, SSE, dan polling | 📖 Realtime dasar | BE-011 | lanjut |
| J7.11 | Webhook & integrasi | Memverifikasi tanda tangan, menerapkan idempotensi, dan menangani retry dari pihak ketiga | 📖 Webhook | BE-009 | lanjut |
| J7.12 | Rate limiting & proteksi | Menerapkan token bucket, sliding window, dan proteksi brute force | 📖 Rate limiting | BE-008 | lanjut |
| J7.13 | Dokumentasi & kontrak API | Memakai OpenAPI, contract test, dan versioning | 📖 API yang terdokumentasi | BE-012 | lanjut |
| J7.14 | GraphQL | Memahami skema, resolver, N+1, dan kapan memakainya | 📖 GraphQL secukupnya | BE-015 | lanjut |
| J7.15 | Caching server | Memakai Redis, cache-aside, invalidasi, dan header HTTP cache | 📖 Caching di server | BE-014 | lanjut |

🏅 **Lencana Backend**: BE-002 sampai BE-005 lolos autograder.

---

## Jalur 8 — Database

Konsep J8.1–J8.7 bisa dicoba cepat di browser (PGlite). SQL-001 sampai SQL-004 dikerjakan tanpa memasang server database, karena tesnya memakai PGlite. Di akhir J8.3, pelajar memasang PostgreSQL di laptop sendiri bersama DBeaver Community untuk melihat isi tabel, lalu memakainya mulai SQL-005 dan J7.5 ([ADR 0002](adr/0002-js-ts-end-to-end.md)). Setiap perbedaan dengan MySQL dicatat dalam kotak **"Di MySQL berbeda"**.

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J8.1 | Mengapa database? | Membandingkan file, spreadsheet, dan DBMS; memahami model relasional | 📖 Mengenal database | — | v1 |
| J8.2 | SQL dasar | Menulis SELECT, WHERE, ORDER BY, dan LIMIT | 📖 SQL dasar, 🎮 Latihan SQL di browser | SQL-001, SQL-002 | v1 |
| J8.3 | Agregasi & join | Memakai GROUP BY, HAVING, serta INNER/LEFT JOIN | 📖 Join tanpa bingung | SQL-003, SQL-004 | v1 |
| J8.4 | Query lanjutan | Memakai subquery, CTE, dan window function | 📖 SQL lanjutan | SQL-005, SQL-006 | v1 |
| J8.5 | Pemodelan data | Membuat ERD, menerapkan normalisasi sampai 3NF, dan menentukan kapan melakukan denormalisasi | 📖 Merancang skema | SQL-007 | v1 |
| J8.6 | Indeks & performa | Memahami B-tree, EXPLAIN ANALYZE, dan composite index | 📖 Indeks (rujukan: Use The Index, Luke) | SQL-008 | v1 |
| J8.7 | Transaksi & konsistensi | Memahami ACID, isolation level, locking, dan deadlock | 📖 Transaksi | SQL-009 | v1 |
| J8.8 | Migrasi & seeding | Membuat migrasi yang bisa di-rollback dan memakai pola expand/contract | 📖 Migrasi yang aman | SQL-011, BE-003 | lanjut |
| J8.9 | Fitur PostgreSQL | Memakai JSONB, full-text search, constraint, dan enum | 📖 Postgres lebih dari SQL | SQL-012 | lanjut |
| J8.10 | NoSQL & kapan memakainya | Mengenal document, key-value, wide-column, dan graph | 📖 Memilih database | — | lanjut |
| J8.11 | Backup, restore, & replikasi | Memahami pg_dump, PITR, dan replika baca | 📖 Data tidak boleh hilang | OPS-009 | lanjut |

🏅 **Lencana Database**: SQL-001 sampai SQL-009 lolos, ditambah SQL-010 (Misteri Data).

---

## Jalur 9 — DevOps & Infrastruktur

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J9.1 | Linux dasar | Memahami user, permission, proses, systemd, dan SSH | 📖 Linux untuk developer | OPS-001 | v1 |
| J9.2 | Jaringan praktis | Memahami IP, port, DNS record, TLS, dan reverse proxy | 📖 Jaringan secukupnya | OPS-006 | v1 |
| J9.3 | Docker | Menulis image, Dockerfile multi-stage, dan mengelola volume | 📖 Container dari nol | OPS-002 | v1 |
| J9.4 | Docker Compose | Menjalankan app + DB + cache di lokal | 📖 Compose | OPS-003 | v1 |
| J9.5 | CI/CD | Memakai GitHub Actions untuk lint, test, build, dan deploy | 📖 Pipeline pertama | OPS-004 | v1 |
| J9.6 | Memilih tempat hosting | Membandingkan static hosting, PaaS, serverless, dan VPS, termasuk biayanya | 📖 Ke mana aplikasi dipasang? | OPS-005, OPS-006 | v1 |
| J9.7 | Domain & HTTPS | Mengurus registrar, DNS, sertifikat, dan HSTS | 📖 Domain pertamamu | OPS-005 | v1 |
| J9.8 | Konfigurasi & secret | Menerapkan prinsip 12-factor, env, dan secret manager | 📖 Konfigurasi yang aman | OPS-007 | v1 |
| J9.9 | Observability | Memakai log terstruktur, metrik, tracing, dan alert | 📖 Melihat aplikasi dari dalam | OPS-008 | lanjut |
| J9.10 | CDN & storage | Mengatur cache header, object storage, dan invalidasi | 📖 CDN | OPS-010 | lanjut |
| J9.11 | Infrastructure as Code | Memakai OpenTofu/Terraform dasar | 📖 Infra sebagai kode | OPS-011 | lanjut |
| J9.12 | Strategi deploy | Menerapkan zero-downtime, blue-green, canary, dan rollback | 📖 Deploy tanpa deg-degan | OPS-012 | lanjut |

🏅 **Lencana DevOps**: OPS-002 sampai OPS-005 lolos, ditambah aplikasi live dengan HTTPS.

---

## Jalur 10 — Keamanan

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J10.1 | Pola pikir keamanan | Memahami CIA triad, attack surface, dan defense in depth | 📖 Berpikir seperti penyerang | — | v1 |
| J10.2 | OWASP Top 10 | Memahami setiap kategori beserta contoh dan mitigasinya | 📖 OWASP Top 10 (seri) | SEC-001..004 | v1 |
| J10.3 | Keamanan autentikasi | Memakai hashing (argon2/bcrypt), MFA, reset password yang aman, dan mengelola session | 📖 Login yang aman | SEC-005 | v1 |
| J10.4 | Header & CSP | Memasang CSP, HSTS, dan X-Content-Type-Options, serta mengatur cookie | 📖 Header keamanan | SEC-007 | v1 |
| J10.5 | Secret & supply chain | Mendeteksi secret yang bocor, menjalankan audit dependensi, memakai lockfile, dan SBOM | 📖 Rantai pasok | SEC-006, SEC-008 | lanjut |
| J10.6 | SSRF & keamanan server | Memvalidasi URL dan mengatur egress | 📖 SSRF | SEC-009 | lanjut |
| J10.7 | Threat modeling | Menerapkan STRIDE sederhana dan diagram aliran data | 📖 Threat modeling | SEC-010 | lanjut |

🏅 **Lencana Keamanan**: SEC-001 sampai SEC-005 lolos (dibuktikan dengan exploit test yang gagal setelah patch).

---

## Jalur 11 — Testing & Kualitas

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J11.1 | Mengapa testing? | Memahami testing pyramid/trophy dan biaya bug | 📖 Testing itu investasi | — | v1 |
| J11.2 | Unit test | Memakai Vitest, mock secukupnya, dan TDD dasar | 📖 Unit test pertama | TST-001 | v1 |
| J11.3 | Integration test | Menguji API + DB dengan database tes | 📖 Integration test | TST-002 | lanjut |
| J11.4 | End-to-end | Menulis tes Playwright dan menangani flakiness | 📖 E2E yang stabil | TST-003 | v1 |
| J11.5 | Visual & a11y test | Menjalankan screenshot diff dan axe | 📖 Menguji tampilan | TST-004 | v1 |
| J11.6 | Load test | Memakai k6 dan membaca persentil latensi | 📖 Load test | TST-005 | lanjut |
| J11.7 | Lint, format, & code review | Memakai ESLint/Biome dan Prettier, serta mengikuti etika review | 📖 Code review yang membangun | TST-006 | v1 |

---

## Jalur 12 — System Design & Arsitektur

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J12.1 | Cara mengerjakan soal desain | Memakai kerangka: kebutuhan → estimasi → API → data → arsitektur → trade-off. Untuk frontend: kerangka RADIO | 📖 Kerangka berpikir desain | SD-001 | v1 |
| J12.2 | Monolit vs modular vs microservices | Memahami kapan memecah sistem, dan kapan sebaiknya tidak | 📖 Monolit itu tidak jahat | — | v1 |
| J12.3 | Skalabilitas | Membandingkan skala vertikal vs horizontal, stateless service, dan load balancer | 📖 Menskalakan | SD-001 | v1 |
| J12.4 | Caching berlapis | Memahami caching di browser, CDN, aplikasi, dan DB | 📖 Cache di mana-mana | SD-003 | v1 |
| J12.5 | Antrian & asinkron | Memakai message queue, pub/sub, dan pola outbox | 📖 Antrian | SD-007 | lanjut |
| J12.6 | Konsistensi & data terdistribusi | Memahami CAP/PACELC, replikasi, sharding, dan idempotensi | 📖 Konsistensi (rujukan: DDIA) | SD-004, SD-006 | lanjut |
| J12.7 | Frontend system design | Menangani komponen kompleks, arsitektur aplikasi besar, dan performa | 📖 Desain sistem frontend | SD-002, SD-010 | v1 |
| J12.8 | ADR & dokumentasi arsitektur | Menulis ADR, memakai diagram C4, dan menyusun RFC | 📖 Mendokumentasikan keputusan | — | v1 |
| J12.9 | Studi kasus | Mengerjakan news feed, chat, booking, notifikasi, media, dan rate limiter | 📖 Studi kasus (seri) | SD-003..009 | lanjut |

---

## Jalur 13 — Produk & Manajemen Proyek

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J13.1 | Dari ide ke masalah | Memvalidasi ide, mengenal pengguna, dan menulis problem statement | 📖 Jatuh cinta pada masalah | PRD-001 | v1 |
| J13.2 | PRD & ruang lingkup | Menulis PRD satu halaman, menentukan MVP, dan non-goals | 📖 PRD ringkas | PRD-001 | v1 |
| J13.3 | User story & estimasi | Memakai format story, kriteria penerimaan, estimasi, dan prioritas (MoSCoW) | 📖 Memecah pekerjaan | PRD-002 | v1 |
| J13.4 | Siklus kerja solo | Menerapkan *appetite* dan siklus bertahap ala Shape Up, serta mengelola backlog pribadi | 📖 Bekerja sendiri tanpa kacau | — | v1 |
| J13.5 | Analytics & metrik | Menentukan metrik utama, event tracking, dan analitik yang menghormati privasi | 📖 Mengukur yang penting | PRD-003 | lanjut |
| J13.6 | SEO teknis | Mengatur meta, sitemap, structured data, dan performa | 📖 SEO untuk developer | PRD-004 | lanjut |
| J13.7 | Legal & privasi | Memahami UU PDP (UU 27/2022), kebijakan privasi, ToS, dan cookie | 📖 Legal untuk solo builder | PRD-005 | lanjut |
| J13.8 | Pembayaran | Memakai payment gateway Indonesia (konsep umum, sandbox), webhook, dan rekonsiliasi | 📖 Menerima pembayaran | PRD-006, BE-009 | lanjut |
| J13.9 | Biaya & bisnis | Menghitung biaya infrastruktur, harga jasa, dan kontrak klien | 📖 Hitung-hitungan | — | lanjut |

---

## Jalur 14 — Rilis & Operasional

| ID | Modul | Capaian | Materi | Challenge | Status |
|---|---|---|---|---|---|
| J14.1 | Checklist kesiapan rilis | Menerapkan checklist universal (lihat [08](08-roadmap-dan-rilis.md#3-checklist-kesiapan-rilis)) | 📖 Siap rilis? | PRD-007 | v1 |
| J14.2 | Peluncuran | Menyusun rencana peluncuran, komunikasi, dan dokumentasi pengguna | 📖 Hari H | PRD-007 | lanjut |
| J14.3 | Incident & rollback | Menyusun runbook, menulis postmortem tanpa menyalahkan, dan memulihkan layanan | 📖 Saat semuanya rusak | OPS-012 | lanjut |
| J14.4 | Perawatan | Memperbarui dependensi, mengelola utang teknis, dan menghentikan fitur | 📖 Hidup setelah rilis | — | lanjut |
| J14.5 | Skala & biaya | Memantau biaya, mengatur kapasitas, dan menentukan kapan perlu optimasi | 📖 Tumbuh dengan sehat | — | lanjut |

🏅 **Lencana Full-Stack**: menyelesaikan [Capstone End-to-End](10-capstone-end-to-end.md).

---

## Jalur alternatif & tambahan

- **Bangun Sendiri (BYO)**: membangun ulang alat yang biasa dipakai (router, store, server HTTP, Redis mini, bundler, git mini, test runner) untuk memahami cara kerjanya dari dalam. Jalur ini dimulai setelah J3 dan berjalan paralel. Lihat BYO-001..008 di [02](02-katalog-challenge.md).
- **Ekosistem lain** (lampiran, `lanjut`): pemetaan konsep J7–J8 ke Python (FastAPI/Django), Go, dan PHP (Laravel). Tujuannya agar pelajar bisa berpindah bahasa saat pekerjaan menuntutnya.
- **Persiapan kerja** (v2): interview teknis, portofolio, CV, dan freelance.

## Ringkasan estimasi

| Jalur | Estimasi jam | Modul v1 / total |
|---|---|---|
| J0 Orientasi | 20–30 | 6/6 |
| J1 Fondasi Web | 40–60 | 6/6 |
| J2 CSS Modern | 80–100 | 9/10 |
| J3 JavaScript | 100–140 | 9/10 |
| J4 UI/UX & DS | 60–90 | 6/9 |
| J5 Arsitektur Client | 50–70 | 6/8 |
| J6 TS & Framework | 90–120 | 5/8 |
| J7 Backend & API | 120–160 | 7/15 |
| J8 Database | 70–90 | 7/11 |
| J9 DevOps | 70–100 | 8/12 |
| J10 Keamanan | 40–60 | 4/7 |
| J11 Testing | 40–60 | 5/7 |
| J12 System Design | 60–80 | 6/9 |
| J13 Produk | 30–50 | 4/9 |
| J14 Rilis & Operasional | 20–30 | 1/5 |
| **Capstone** | 80–150 | — |

## Sumber

- WCAG 2.2 (prinsip POUR): <https://www.w3.org/TR/WCAG22/>
- WAI-ARIA Authoring Practices Guide: <https://www.w3.org/WAI/ARIA/apg/>
- OWASP Top 10: <https://owasp.org/www-project-top-ten/>
- The Twelve-Factor App: <https://12factor.net/>
- Shape Up (Basecamp): <https://basecamp.com/shapeup>
- Use The Index, Luke: <https://use-the-index-luke.com/>
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi: <https://peraturan.bpk.go.id/Details/229798>
- Kerangka RADIO untuk front-end system design (GreatFrontEnd): <https://www.greatfrontend.com/front-end-system-design-playbook>
