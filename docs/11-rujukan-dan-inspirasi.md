# 11 — Rujukan & Inspirasi

> Status: Draf v0.1 · Diperbarui 2026-12-12
> Status biaya dan ketersediaan setiap sumber diperiksa pada Desember 2026. Sebagian berasal dari artikel perbandingan pihak ketiga, jadi **cek ulang setiap 6 bulan** (lihat §9). Kolom "Modul" merujuk ke ID di [01-kurikulum](01-kurikulum.md).

Dokumen ini adalah peta sumber belajar terbaik dunia. Setiap sumber dicatat dengan dua hal:

1. **Mekanisme belajar** yang kita adopsi. Yang diadopsi adalah cara belajarnya, bukan isinya.
2. Di modul mana sumber itu menjadi **bacaan lanjut**.

Isi sumber tidak disalin, sesuai [07-standar-konten](07-standar-konten.md#2-kebijakan-sumber-kutipan--parafrase).

Legenda biaya: 🆓 gratis · 🆓➕ gratis dengan opsi berbayar · 💲 berbayar.
Legenda lisensi isi: ©️ hak cipta penuh (tautan/kutipan saja) · 🅭 lisensi terbuka (boleh diadaptasi sesuai syarat).

## 1. Kurikulum full-stack terstruktur

| Sumber | URL | Biaya | Lisensi isi | Mekanisme yang diadopsi | Tidak diambil | Modul |
|---|---|---|---|---|---|---|
| The Odin Project | <https://www.theodinproject.com/> | 🆓 | Kurikulum open source (cek LICENSE repo) | Menyiapkan **lingkungan kerja nyata sejak hari pertama**, dan proyek dikerjakan di repo sendiri | Urutan dan teks pelajaran | J0, capstone |
| freeCodeCamp | <https://www.freecodecamp.org/learn> | 🆓 | ©️ (kode BSD-3) | Sertifikasi berbasis proyek → **Lencana Portofolio** | Bentuk sertifikat | Semua lencana |
| Full Stack Open (Univ. Helsinki) | <https://fullstackopen.com/en/> | 🆓 | 🅭 CC BY-NC-SA 3.0 | Pengumpulan bertahap per bagian, kurikulum React/Node/GraphQL/TS yang ketat | Materi (lisensi NC tidak kompatibel dengan CC BY-SA) | J6, J7 |
| MDN Learn Web Development | <https://developer.mozilla.org/en-US/docs/Learn_web_development> | 🆓 | 🅭 CC BY-SA 2.5 | Rujukan kanonis + "baca resmi" di setiap artikel | — (boleh diadaptasi dengan atribusi) | J1–J3 |
| web.dev Learn (Google) | <https://web.dev/learn> | 🆓 | 🅭 CC BY 4.0 (umumnya, cek per halaman) | Kursus HTML, CSS, Accessibility, Performance, Forms | — | J1, J2, J5.8 |
| CS50 / CS50W (Harvard) | <https://cs50.harvard.edu/> | 🆓➕ | 🅭 CC BY-NC-SA | Problem set dengan pengecek otomatis (`check50`) → **autograder** | Materi (NC) | Autograder (F07) |
| MIT Missing Semester | <https://missing.csail.mit.edu/> | 🆓 | 🅭 CC BY-NC-SA | Modul alat kerja: shell, Git, editor, debugging | Materi (NC) | J0 |
| Dicoding | <https://www.dicoding.com/> | 🆓➕ | ©️ | Struktur kelas berbahasa Indonesia, *submission* yang direview | Materi | Rujukan pelengkap |

## 2. Belajar interaktif

| Sumber | URL | Biaya | Mekanisme yang diadopsi | Modul/fitur |
|---|---|---|---|---|
| learnhypersheets | <https://learnhypersheets.com/> | 🆓➕ | Penjelasan berdampingan dengan editor | F05 |
| Scrimba | <https://scrimba.com/> | 🆓➕ | Screencast yang bisa dijeda **lalu diedit** → mode berdampingan + "Buka di Playground" | F05, F09 |
| Josh W. Comeau (CSS for JS Devs, Joy of React) | <https://www.joshwcomeau.com/> | 💲 (blog 🆓) | Demo interaktif dengan kontrol di dalam artikel → `<LiveDemo>` | F09 |
| javascript.info | <https://javascript.info/> | 🆓 | Artikel mendalam + tugas kecil di akhir bab | J3 |
| Eloquent JavaScript | <https://eloquentjavascript.net/> | 🆓 | 🅭 CC BY-NC 3.0. Buku + latihan di browser | J3 |
| Execute Program | <https://www.executeprogram.com/> | 💲 | **Spaced repetition** untuk konsep pemrograman | F11 |
| Exercism | <https://exercism.org/> | 🆓 | Latihan bertes + **mentoring** sukarela | F16 |
| Boot.dev | <https://www.boot.dev/> | 🆓➕ | Gamifikasi (XP, streak) untuk backend | F15 |
| Coddy | <https://coddy.tech/id> | 🆓➕ | Pelajaran interaktif singkat berbahasa Indonesia, dengan petunjuk berbantuan AI | Pembanding UX |

## 3. Mini-game & latihan pendek

| Sumber | URL | Mekanisme yang diadopsi | Modul/fitur |
|---|---|---|---|
| Flexbox Froggy | <https://flexboxfroggy.com/> | Level bertingkat untuk satu properti CSS | F10 (game Flexbox orisinal) |
| Grid Garden | <https://cssgridgarden.com/> | Sama, untuk Grid | F10 |
| CSS Diner | <https://flukeout.github.io/> | Latihan selektor CSS | F10 |
| Learn Git Branching | <https://learngitbranching.js.org/> | Visualisasi graf commit secara interaktif | F10, J0.4 |
| SQL Murder Mystery (Knight Lab) | <https://mystery.knightlab.com/> | Cerita detektif yang dipecahkan dengan SQL | SQL-010 (kasus orisinal) |
| SQLBolt | <https://sqlbolt.com/> | Pelajaran SQL singkat + latihan langsung | J8.2–8.3 |
| Select Star SQL | <https://selectstarsql.com/> | Buku SQL interaktif berbasis satu dataset nyata | J8 |
| PostgreSQL Exercises | <https://pgexercises.com/> | Latihan bertingkat pada satu skema | J8 |

Semua mini-game Upskill dibuat dengan **cerita, aset, dan level orisinal**. Yang diadopsi hanya format "level pendek dengan umpan balik instan".

## 4. Proyek & challenge

| Sumber | URL | Biaya | Mekanisme yang diadopsi | Fitur |
|---|---|---|---|---|
| Frontend Mentor | <https://www.frontendmentor.io/challenges> | 🆓➕ | Brief + desain + aset starter + level, galeri solusi & feedback | F03, F04, F16 |
| roadmap.sh projects | <https://roadmap.sh/projects> | 🆓 | Proyek berjenjang lintas domain (frontend, backend, DevOps) | 02-katalog |
| roadmap.sh roadmaps | <https://roadmap.sh/> | 🆓 | Peta visual jalur belajar | F02 |
| Codewars | <https://www.codewars.com/> | 🆓 | Kata kecil bertes, melihat solusi orang lain setelah lulus | Solusi terkunci (F04) |
| CodeCrafters | <https://codecrafters.io/> | 🆓➕ | "Bangun ulang Redis/Git/HTTP server" dengan tes bertahap | BYO |
| build-your-own-x | <https://github.com/codecrafters-io/build-your-own-x> | 🆓 | Daftar tutorial membangun ulang teknologi | BYO |
| GreatFrontEnd | <https://www.greatfrontend.com/> | 🆓➕ | Soal komponen UI + front-end system design (kerangka RADIO) | KMP, SD-002, J12.7 |

## 5. Komponen, UI & UX

| Sumber | URL | Lisensi isi | Mekanisme/peran | Modul |
|---|---|---|---|---|
| Material Design 3 | <https://m3.material.io/> | ©️ (kode Apache-2.0) | Cara mendokumentasikan design system | J4, 05, 09 |
| The Component Gallery | <https://component.gallery/> | ©️ | Pemetaan komponen lintas puluhan design system | 09 |
| WAI-ARIA APG | <https://www.w3.org/WAI/ARIA/apg/> | W3C | Standar perilaku & keyboard komponen | J4.6, semua KMP |
| Inclusive Components (Heydon Pickering) | <https://inclusive-components.design/> | ©️ | Pembahasan komponen aksesibel dari sudut pandang pengguna | J4.6 |
| Open UI | <https://open-ui.org/> | W3C CG | Riset komponen lintas sistem, cikal bakal select dan popover yang bisa dikustomisasi | J2.9, 09 |
| Every Layout | <https://every-layout.dev/> | ©️ (sebagian 🆓) | Primitif tata letak yang tangguh tanpa media query | J2.4–2.5 |
| Refactoring UI | <https://www.refactoringui.com/> | 💲 | Desain visual untuk developer | J4.3 |
| Laws of UX | <https://lawsofux.com/> | ©️ | Prinsip psikologi UX yang ringkas | J4.1 |
| Nielsen Norman Group | <https://www.nngroup.com/articles/> | ©️ | Heuristik dan riset UX | J4.1, UX-004 |
| Mobbin | <https://mobbin.com/> | 🆓➕ | Galeri layar aplikasi nyata sebagai rujukan pola | J4, F08 |
| CSS-Tricks | <https://css-tricks.com/> | ©️ | Gaya artikel teknik + almanak | F09 |
| Smashing Magazine | <https://www.smashingmagazine.com/> | ©️ | Artikel mendalam front-end & UX | Bacaan lanjut |
| The A11y Project | <https://www.a11yproject.com/> | 🅭 (cek repo) | Checklist aksesibilitas yang ringkas | J1.5, 07 |

## 6. System design & arsitektur

| Sumber | URL | Biaya | Peran | Modul |
|---|---|---|---|---|
| System Design Primer | <https://github.com/donnemartin/system-design-primer> | 🆓 (🅭 CC BY 4.0) | Ringkasan konsep + soal latihan | J12 |
| ByteByteGo | <https://bytebytego.com/> | 🆓➕ | Diagram & penjelasan visual | J12 |
| *Designing Data-Intensive Applications* (Kleppmann) | <https://dataintensive.net/> | 💲 | Fondasi data terdistribusi | J12.6 |
| The Twelve-Factor App | <https://12factor.net/> | 🆓 | Prinsip aplikasi siap produksi | J9.8, J14 |
| C4 model | <https://c4model.com/> | 🆓 (🅭 CC BY 4.0) | Notasi diagram arsitektur | J12.8, capstone |
| Google SRE Books | <https://sre.google/books/> | 🆓 | Monitoring, postmortem, operasi | J9.9, J14.3 |

## 7. Backend, database, DevOps & keamanan

| Sumber | URL | Biaya | Peran | Modul |
|---|---|---|---|---|
| PostgreSQL Tutorial & Docs | <https://www.postgresql.org/docs/current/> | 🆓 | Rujukan primer SQL & Postgres | J8 |
| Use The Index, Luke | <https://use-the-index-luke.com/> | 🆓 | Indeks & performa query | J8.6 |
| Node.js Learn | <https://nodejs.org/en/learn> | 🆓 | Rujukan primer Node | J7.2 |
| iximiuz Labs | <https://labs.iximiuz.com/> | 🆓➕ | Lab langsung Linux, Docker, jaringan, Kubernetes | J9 |
| Killercoda | <https://killercoda.com/> | 🆓➕ | Skenario lab di browser | J9 |
| LabEx | <https://labex.io/> | 🆓➕ (tier gratis terbatas) | Lab Linux & database (MySQL, Redis, MongoDB, PostgreSQL) | J8, J9 |
| OverTheWire Bandit | <https://overthewire.org/wargames/bandit/> | 🆓 | Wargame shell Linux | J9.1, OPS-001 |
| Linux Journey | <https://linuxjourney.com/> | 🆓 | Dasar Linux bertahap | J9.1 |
| Docker Docs: Get started | <https://docs.docker.com/get-started/> | 🆓 | Rujukan primer container | J9.3–9.4 |
| GitHub Actions Docs | <https://docs.github.com/en/actions> | 🆓 | Rujukan primer CI/CD | J9.5 |
| PortSwigger Web Security Academy | <https://portswigger.net/web-security> | 🆓 | Lab kerentanan web bertingkat | J10, SEC |
| OWASP Top 10 & Cheat Sheet Series | <https://owasp.org/www-project-top-ten/>, <https://cheatsheetseries.owasp.org/> | 🆓 (🅭 CC BY-SA 4.0) | Rujukan keamanan (boleh diadaptasi) | J10 |
| OWASP Juice Shop | <https://owasp.org/www-project-juice-shop/> | 🆓 | Aplikasi rentan untuk latihan | J10, SEC |

## 8. Produk, karier & konteks Indonesia

| Sumber | URL | Biaya | Peran | Modul |
|---|---|---|---|---|
| Shape Up (Basecamp) | <https://basecamp.com/shapeup> | 🆓 | Siklus kerja dengan *appetite*, cocok untuk solo builder | J13.4 |
| Indie Hackers | <https://www.indiehackers.com/> | 🆓 | Cerita validasi ide & bisnis kecil | J13.1 |
| UU PDP No. 27/2022 (JDIH BPK) | <https://peraturan.bpk.go.id/Details/229798> | 🆓 | Rujukan primer hukum pelindungan data | J13.7 |
| Dicoding | <https://www.dicoding.com/> | 🆓➕ | Ekosistem belajar terbesar di Indonesia | Pelengkap |
| BuildWith Angga | <https://buildwithangga.com/> | 🆓➕ | Kelas desain & web berbahasa Indonesia | Pelengkap |
| Web Programming UNPAS (YouTube) | <https://www.youtube.com/@sandhikagalihWPU> | 🆓 | Video web dasar berbahasa Indonesia | Pelengkap J1–J3 |
| Petani Kode | <https://www.petanikode.com/> | 🆓 | Tutorial teks berbahasa Indonesia | Pelengkap |
| Codepolitan | <https://www.codepolitan.com/> | 🆓➕ | Kelas & roadmap berbahasa Indonesia | Pelengkap |

Dari sumber-sumber Indonesia, Upskill mempelajari **gaya bahasa dan istilah yang sudah akrab** bagi audiens lokal, serta memetakan **celah** yang belum mereka isi (§10).

## 9. Kebijakan pemeliharaan daftar ini

- Setiap 6 bulan: cek status biaya, keaktifan, dan lisensi (lychee memeriksa tautan setiap minggu).
- Sumber baru bisa diusulkan lewat issue berlabel `rujukan`. Usulan harus menyebutkan mekanisme yang bisa diadopsi dan modul tujuannya.
- Sumber yang mati atau menjadi tidak etis (misalnya penuh iklan menyesatkan) dihapus, lalu tautannya diganti di semua konten.

## 10. Analisis celah: posisi unik Upskill

| Kebutuhan pelajar Indonesia | Sudah dilayani dengan baik oleh | Celah yang diisi Upskill |
|---|---|---|
| Dasar HTML/CSS/JS berbahasa Indonesia | Dicoding, WPU, Petani Kode, BuildWith Angga | Latihan **interaktif bertes** + standar a11y/keamanan sejak awal |
| Challenge berlevel dengan desain | Frontend Mentor (bahasa Inggris) | Challenge orisinal berbahasa Indonesia dengan konteks lokal + tes otomatis |
| Komponen UI berkualitas industri | GreatFrontEnd (Inggris, sebagian berbayar), dokumentasi design system | **Recreate 1:1 yang terukur** (visual regression + APG + axe), gratis |
| Backend, DB, DevOps secara utuh | Full Stack Open, roadmap.sh (Inggris) | Jalur J7–J9 berbahasa Indonesia + autograder di repo pelajar |
| Keamanan praktis | PortSwigger (Inggris) | Hack & Patch berbahasa Indonesia, terhubung ke kode yang pelajar tulis sendiri |
| Legal, privasi & pembayaran lokal | Tersebar, jarang untuk developer | **UU PDP**, payment gateway Indonesia, dan biaya dalam Rupiah sebagai materi |
| Dari ide sampai rilis seorang diri | Hampir tidak ada | **Capstone 14 tahap** + dogfooding Upskill v2 yang didokumentasikan |

## Sumber

- Perbandingan platform full-stack gratis 2026: Scrimba, <https://scrimba.com/articles/best-full-stack-developer-courses-2026/>; Nucamp, <https://www.nucamp.co/blog/best-free-full-stack-development-courses-in-2026-javascript-react-node-path>
- Platform lab DevOps hands-on: DevOpsCube, <https://devopscube.com/websites-to-practice-devops/>
- LabEx free labs (database): <https://labex.io/free-labs/database>
- GreatFrontEnd, front-end system design: <https://www.greatfrontend.com/questions/formats/system-design>
- Lisensi Full Stack Open: <https://fullstackopen.com/en/about/>
- Lisensi MDN: <https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license>
- Lisensi System Design Primer: <https://github.com/donnemartin/system-design-primer/blob/master/LICENSE.txt>
- Dicoding, kelas pemrograman web: <https://www.dicoding.com/academies/123>
