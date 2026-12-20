# 04 — Arsitektur Teknis

> Status: Draf v0.1 · Diperbarui 2026-12-12
> Versi pustaka di dokumen ini dicek pada Desember 2026 dan **wajib dicek ulang** di awal Fase 1.

## 1. Gambaran besar

```
                 ┌─────────────────────────── GitHub repo: ahmad-mufti/upskill ───────────────────────────┐
                 │  docs/ (blueprint)   challenges/ (brief, starter, solusi, tes)   src/ (situs Astro)     │
                 └───────────────┬────────────────────────────────────────────┬───────────────────────────┘
                                 │ push                                       │ "Use this template"
                                 ▼                                            ▼
                     GitHub Actions: CI + build                 Repo pelajar (template challenge BE/OPS/…)
                     • validasi konten & challenge              • devcontainer / Codespaces
                     • tes solusi vs tests                      • workflow upskill-grade.yml
                     • screenshot desain, zip starter           • badge & job summary
                     • Pagefind, Playwright, axe, link check
                                 │ deploy
                                 ▼
                     GitHub Pages (situs statis)
                     ┌─────────────────────────────────────────────────────────┐
                     │ Browser pelajar                                         │
                     │  • halaman Astro (HTML-first, JS seperlunya)            │
                     │  • Playground FE: CodeMirror + iframe sandbox           │
                     │  • SQL Playground: PGlite (Postgres WASM), lazy         │
                     │  • progress, XP, ulasan: localStorage (skema versi)     │
                     └─────────────────────────────────────────────────────────┘
```

v1 **tidak punya server sendiri** ([ADR 0003](adr/0003-tanpa-backend-v1.md)). Semua fitur dinamis berjalan di browser pelajar atau di GitHub Actions milik pelajar.

## 2. Stack v1

| Lapisan | Pilihan | Alasan singkat | ADR |
|---|---|---|---|
| Generator situs | **Astro** (garis 7.x per Des 2026) + MDX | Hasilnya HTML statis, islands untuk interaktivitas, content collections dengan validasi Zod | [0001](adr/0001-astro-mdx.md) |
| Bahasa kode platform | TypeScript | Sama dengan bahasa yang diajarkan | [0002](adr/0002-js-ts-end-to-end.md) |
| Editor playground | CodeMirror 6 | Modular, ringan, aksesibel, MIT | [0004](adr/0004-playground-iframe-codemirror.md) |
| Database di browser | PGlite (Apache-2.0 / PostgreSQL License) | PostgreSQL asli dalam WASM, sama dengan DB yang diajarkan di J8 | [0005](adr/0005-sql-playground-browser.md) |
| Pencarian | Pagefind | Indeks statis, tanpa server, mendukung filter dan *stemming* Bahasa Indonesia | [0012](adr/0012-alat-mutu-dan-pencarian-situs.md) |
| Tes & otomasi | Playwright, @axe-core/playwright, Vitest, Lighthouse CI | Satu set alat untuk platform *dan* challenge | [0012](adr/0012-alat-mutu-dan-pencarian-situs.md) |
| Pemeriksa tautan | lychee (GitHub Action) | Ribuan tautan sumber harus tetap hidup | [0012](adr/0012-alat-mutu-dan-pencarian-situs.md) |
| Hosting | GitHub Pages + Actions | Gratis, dekat dengan repo, mudah dipahami pelajar | [0011](adr/0011-hosting-github-pages.md) |
| Lisensi | MIT (kode), CC BY-SA 4.0 (materi) | Terbuka dan bisa diadaptasi | [0009](adr/0009-lisensi.md) |

**Yang sengaja tidak dipakai di v1:**
- *Framework UI* untuk situs (React dan sejenisnya). Komponen interaktif ditulis dengan vanilla TS atau web component kecil, supaya kode platform bisa dibaca pelajar J3.
- **WebContainers** (Node.js di browser). Lisensinya gratis untuk open source dan non-komersial, tapi memakainya di produksi untuk kepentingan komersial butuh lisensi berbayar. Karena itu kita tidak bergantung padanya. Challenge Node memakai Codespaces/devcontainer ([ADR 0006](adr/0006-autograder-github-actions.md)). Opsi ini bisa dievaluasi ulang untuk demo kecil, selama Upskill tetap non-komersial.

## 3. Struktur repository (target Fase 1)

```
upskill/
├── README.md · CLAUDE.md · LICENSE · LICENSE-CONTENT · CONTRIBUTING.md
├── docs/                         # blueprint (dokumen ini)
├── challenges/
│   └── <id>-<slug>/              # lihat 02-katalog-challenge §2
├── content/                      # konten non-challenge (MDX/YAML)
│   ├── artikel/<jalur>/<slug>.mdx
│   ├── komponen/<slug>.mdx
│   ├── jalur/<jalur>.yaml
│   ├── glosarium.yaml
│   └── kartu-ulasan/             # (opsional; default di frontmatter artikel)
├── src/
│   ├── content.config.ts         # definisi koleksi + skema Zod
│   ├── components/               # LiveDemo, Quiz, CodeTabs, Callout, ChallengeCard, FilterBar,
│   │                             # Playground, SqlPlayground, TokenTable, AnatomyDiagram, ...
│   ├── layouts/                  # Base, Doc (sidebar + TOC), Challenge, Komponen
│   ├── pages/                    # rute
│   ├── lib/
│   │   ├── progress/             # store localStorage + migrasi skema
│   │   ├── test-runner/          # mini expect() untuk tests.js
│   │   ├── sql/                  # pembungkus PGlite + pembanding hasil
│   │   └── srs/                  # penjadwal kartu ulasan
│   └── styles/                   # tokens.css (Upskill UI), base.css, prose.css
├── scripts/
│   ├── validate-content.ts       # frontmatter, "Sumber" wajib, tautan internal
│   ├── validate-challenges.ts    # kelengkapan folder + solusi lulus tes + starter gagal sebagian
│   ├── render-designs.ts         # solution/ → design/*.png
│   ├── build-starters.ts         # starter/ → public/downloads/<id>.zip
│   └── similarity-check.ts       # cek kemiripan teks vs sumber (07 §2.5)
├── templates/                    # template repo untuk challenge autograder (lihat §5)
├── tests/e2e/                    # tes situs
├── .devcontainer/                # lingkungan kontributor
└── .github/
    ├── workflows/ci.yml · deploy.yml · links.yml
    ├── DISCUSSION_TEMPLATE/      # pamer solusi, minta review
    └── ISSUE_TEMPLATE/
```

## 4. Model konten

Semua konten adalah **Astro content collections** dengan skema Zod. Build gagal jika frontmatter tidak valid.

### 4.1 Koleksi

| Koleksi | Lokasi | Loader |
|---|---|---|
| `challenges` | `challenges/*/README.md` | `glob()` dengan base `challenges/` |
| `artikel` | `content/artikel/**/*.mdx` | `glob()` |
| `komponen` | `content/komponen/*.mdx` | `glob()` |
| `jalur` | `content/jalur/*.yaml` | `file()`/`glob()` |
| `glosarium` | `content/glosarium.yaml` | `file()` |

### 4.2 Skema frontmatter challenge (ringkas)

```ts
// pseudo-skema, finalisasi di Fase 2
{
  id: string,                    // "FE-001"
  judul: string,
  domain: "ORI"|"FE"|"KMP"|"FW"|"SQL"|"BE"|"OPS"|"SEC"|"TST"|"SD"|"UX"|"PRD"|"BYO",
  level: 1|2|3|4|5,
  tipe: "komponen"|"halaman"|"aplikasi"|"bug-hunt"|"hack-patch"|"dokumen"|"bangun-sendiri",
  jalur: string[],               // ["J1.3","J2.2"]
  skill: string[],
  estimasiJam: number,
  prasyarat: reference("artikel")[],
  penilaian: "tests-js"|"playwright-visual"|"sql-expected"|"autograder"|"rubrik",
  komponenTerkait?: reference("komponen")[],
  hints: string[],               // 3–5 tingkat
  bacaanLanjut: {judul, url}[],
  sumber: {judul, url, lisensi?}[],
  status: "draf"|"v1"|"lanjut",
}
```

### 4.3 Skema progress lokal

```jsonc
// localStorage["upskill.v1"]
{
  "versi": 1,
  "modul":     { "J2.3": { "selesai": "2026-12-12T10:00:00Z" } },
  "challenge": { "FE-001": { "status": "selesai", "hintDibuka": 2, "solusiDibuka": false } },
  "playground":{ "FE-001": { "html": "...", "css": "...", "js": "...", "diubah": "..." } },
  "ulasan":    { "kartu-id": { "interval": 4, "jatuhTempo": "2026-12-16" } },
  "xp": 1240, "streak": { "hari": 5, "terakhir": "2026-12-12" },
  "preferensi":{ "tema": "sistem", "xpAktif": true, "kurangiAnimasi": false }
}
```

Setiap perubahan skema **wajib** disertai fungsi migrasi `vN → vN+1`. Impor berkas JSON (F20) melewati validasi dan migrasi yang sama.

## 5. Autograder

Semua challenge dinilai di repo pelajar ([ADR 0006](adr/0006-autograder-github-actions.md)), dalam dua bentuk:

- **Repo latihan** per domain (misalnya `upskill-frontend`), dengan satu folder per challenge. Templatenya dibangkitkan otomatis dari folder `challenges/<id>-<slug>/`.
- **Repo proyek** untuk challenge yang layak dipamerkan atau butuh lingkungan khusus. Templatenya berada di folder `templates/`:

```
templates/be-002-rest-api-todo/
├── .devcontainer/devcontainer.json    # Node LTS, Postgres (service), ekstensi VS Code
├── .github/workflows/upskill-grade.yml
├── src/                               # starter
├── tests/                             # salinan tes untuk dijalankan di laptop
├── upskill.json                       # id challenge + versi tes yang dikunci
└── README.md                          # brief singkat + tautan ke halaman challenge
```

Alur `upskill-grade.yml`:
1. Unduh tes resmi dari repo Upskill sesuai id dan versi di `upskill.json`. Salinan `tests/` milik pelajar tidak dipakai. Di repo latihan, langkah 1–4 dijalankan sebagai satu job untuk setiap folder challenge.
2. Siapkan service (Postgres/Redis) bila perlu.
3. Jalankan `npm ci && npm test -- --reporter=json`.
4. Tulis ringkasan kriteria ✅/❌ ke `$GITHUB_STEP_SUMMARY` dan perbarui badge.
5. Khusus OPS-005/006: jalankan pemeriksaan URL live (HTTPS valid, header keamanan, health endpoint) terhadap URL yang ditulis pelajar di `upskill.json`.

Klaim di situs v1: pelajar menempelkan URL repo, lalu browser memanggil GitHub REST API publik untuk membaca run `upskill-grade` terakhir dan daftar job-nya (dua permintaan per repo). Permintaan tanpa autentikasi dibatasi **60 per jam per alamat IP** (dicek 2026-12-20), dan hasilnya disimpan lokal. Situs membaca header `X-RateLimit-Remaining` dan `X-RateLimit-Reset` untuk menampilkan perkiraan waktu coba lagi. Di v2, verifikasi dipindahkan ke server.

Workflow rilis menyinkronkan template ke repo template terpisah: `upskill-<domain>` untuk repo latihan (dari `challenges/`) dan `upskill-<id>` untuk repo proyek (dari `templates/`). Dengan begitu sumber kebenarannya tetap satu, yaitu repo utama.

## 6. Playground

### 6.1 Frontend

- **Isolasi:** pratinjau di `<iframe sandbox="allow-scripts allow-modals">` dengan `srcdoc`. Tidak ada `allow-same-origin`, sehingga kode pelajar tidak bisa membaca localStorage situs.
- **Komunikasi:** skrip *bridge* disisipkan ke `srcdoc` untuk meneruskan `console.*`, `error`, dan `unhandledrejection` lewat `postMessage`. Origin dan bentuk pesan divalidasi di sisi induk.
- **Test runner:** `tests.js` dijalankan di dalam iframe dengan API mini (`test(nama, fn)`, `expect(x).toBe…`, helper DOM `$`, `contrast(el)`), lalu hasilnya dikirim ke induk. Runner yang sama dipakai oleh `npm run cek` di laptop dan oleh Playwright di CI ([ADR 0004](adr/0004-playground-iframe-codemirror.md)).
- **Tes khusus GitHub:** tes yang butuh keyboard sungguhan (`press(key)`, `tab()`), perbandingan gambar, atau jaringan ditandai, misalnya `test(nama, fn, { hanya: 'ci' })`. Di playground dan `npm run cek`, tes ini dilewati dan tampil sebagai "⏳ diperiksa di GitHub".
- **Batas waktu:** setiap tes punya timeout 3 detik. Jika kode pelajar membuat loop tak berujung, playground membuat ulang iframe.
- **Berbagi:** state dikompresi dengan `CompressionStream('deflate-raw')` + base64url ke dalam fragment URL.

### 6.2 SQL

- PGlite dimuat secara dinamis (lazy) di halaman SQL saja, lalu dijalankan di **Web Worker** supaya UI tidak membeku.
- Dataset challenge disimpan sebagai `seed.sql`. Untuk reset, playground membuat instance baru.
- Pembanding hasil membandingkan kolom dan baris dengan opsi `abaikanUrutan`, dan angka dinormalisasi.
- Ukuran unduhan WASM dicatat dan ditampilkan ("mengunduh ±3 MB sekali saja"). Angka pastinya diukur di Fase 3.

## 7. Pipeline build & CI

| Tahap | Perintah (rencana) | Gagal jika |
|---|---|---|
| Lint & format | `npm run lint` | Ada error ESLint/Prettier/markdownlint |
| Validasi konten | `npm run validate:content` | Frontmatter tidak valid, tidak ada bagian "Sumber", tautan internal mati |
| Validasi challenge | `npm run validate:challenges` | Folder tidak lengkap, solusi tidak lulus semua tes, atau starter lulus semua tes (tesnya berarti tidak menguji apa pun) |
| Kemiripan teks | `npm run check:similarity` | Rangkaian kata identik dengan cuplikan sumber yang terdaftar melewati ambang, misalnya kalimat Inggris yang tertempel. Kemiripan lintas bahasa diperiksa oleh skill, bukan CI (07 §2.5) |
| Build | `npm run build` | Build Astro gagal |
| Indeks pencarian | `pagefind --site dist` | — |
| Render desain | `npm run render:designs` | Selisih screenshot desain dengan commit sebelumnya tidak disetujui |
| E2E + a11y | `npm run test:e2e` | Tes gagal, ada pelanggaran axe serius/kritis |
| Lighthouse CI | `lhci autorun` (laporan disimpan sebagai artefak, tidak diunggah ke pihak luar) | Nilai tengah dari tiga kali jalan < 95 di halaman sampel |
| Link check | lychee, jadwal mingguan | Ada tautan eksternal mati (membuka issue lewat `gh issue create`, bukan memblokir) |
| Deploy | `actions/upload-pages-artifact` + `actions/deploy-pages` | Hanya dari branch `main`. Peringatan bila hasil build > 700 MB ([ADR 0011](adr/0011-hosting-github-pages.md)) |

## 8. Analitik yang menghormati privasi

v1 tidak memakai cookie pelacak. Opsi yang dinilai di Fase 8:
- **GoatCounter** atau **Umami** (self-host / cloud dengan tier gratis)
- **Cloudflare Web Analytics**

Kriterianya: tanpa cookie, data agregat, kode open source, dan bisa diumumkan secara transparan di halaman privasi. Keputusannya ditulis sebagai ADR.

## 9. Arsitektur v2 (sekaligus capstone)

v2 menambahkan akun (F23), sinkronisasi progress, submit solusi, dan review sesama (F24). Proses pembangunannya didokumentasikan penuh sebagai studi kasus [10-capstone](10-capstone-end-to-end.md).

### 9.1 Kebutuhan

- Autentikasi (GitHub OAuth + email magic link), profil, progress tersinkron.
- Penyimpanan submission + hasil autograder yang dijalankan di server (sandbox).
- Review/komentar dengan moderasi, laporan penyalahgunaan.
- Kepatuhan UU PDP: ekspor data, hapus akun, kebijakan privasi, pencatatan pemrosesan.

### 9.2 Opsi platform yang dibandingkan

| Opsi | Komponen | Kelebihan | Risiko / biaya |
|---|---|---|---|
| **A. Supabase** | Postgres + Auth + Storage + Edge Functions | Cepat, Postgres (sesuai J8), Row Level Security | Ketergantungan vendor, batas free tier, proyek tidur jika tidak aktif |
| **B. Cloudflare** | Workers + D1 (SQLite) + R2 + Queues | Murah di edge, R2 tanpa biaya egress | D1 adalah SQLite (berbeda dari Postgres yang diajarkan), model runtime khusus |
| **C. Neon/Turso + PaaS** | Postgres serverless (Neon) + server Hono di PaaS | Postgres, branching DB untuk preview | Dua vendor, perlu mengelola auth sendiri |
| **D. VPS + Docker** | Hono + Postgres + Caddy di satu VPS | Paling edukatif (J9 penuh), biaya bisa diprediksi | Operasional sepenuhnya tanggung jawab sendiri: patch, backup, keamanan |

**Rekomendasi awal:** mulai dengan **opsi D** sebagai jalur capstone utama, karena paling banyak memakai materi J7–J9 dan J14. Opsi A ditulis sebagai varian "jalur cepat" untuk membandingkan trade-off. Keputusan final dibuat di Fase 9 lewat ADR baru, dengan memperhitungkan biaya nyata saat itu.

### 9.3 Sketsa komponen v2

```
Browser ──HTTPS──► Caddy (TLS, header keamanan, rate limit dasar)
                      │
                      ├─► Situs statis (Astro build)  ← tetap statis
                      └─► API Hono (Node, TS)
                             ├─ Auth: session cookie (httpOnly, Secure, SameSite=Lax)
                             ├─ Postgres (Drizzle, migrasi)
                             ├─ Antrian job (pg-boss / BullMQ) → runner autograder (container terisolasi)
                             └─ Object storage (screenshot submission)
Observability: log JSON → agregator; uptime monitor; alert ke email/Telegram
Backup: pg_dump harian + uji restore bulanan (OPS-009)
```

## Sumber

- Astro: dokumentasi content collections, <https://docs.astro.build/en/guides/content-collections/>. Rilis 7.x: <https://astro.build/blog/>
- PGlite (lisensi ganda Apache-2.0 / PostgreSQL License): <https://github.com/electric-sql/pglite>
- WebContainers, lisensi penggunaan komersial: <https://webcontainers.io/enterprise>
- CodeMirror 6: <https://codemirror.net/>
- Pagefind: <https://pagefind.app/>
- Playwright: <https://playwright.dev/>. axe-core: <https://github.com/dequelabs/axe-core>
- lychee link checker: <https://github.com/lycheeverse/lychee>
- iframe `sandbox`: MDN, <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#sandbox>
- `CompressionStream`: MDN, <https://developer.mozilla.org/en-US/docs/Web/API/CompressionStream>
- Dev Containers: <https://containers.dev/>. GitHub Codespaces: <https://docs.github.com/en/codespaces>
- GitHub REST API, workflow runs: <https://docs.github.com/en/rest/actions/workflow-runs>
- The Twelve-Factor App: <https://12factor.net/>
