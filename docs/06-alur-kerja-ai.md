# 06 — Alur Kerja AI

> Status: Draf v0.1 · Diperbarui 2026-12-12
> Status setiap alat (URL, lisensi, cara pasang) diperiksa pada Desember 2026. Ekosistem ini berubah cepat, jadi **cek ulang setiap awal fase**.

Upskill dibangun oleh tim kecil, bahkan bisa satu orang, dengan bantuan AI. Dokumen ini menjelaskan **alat apa yang dipakai, untuk apa, dan dengan rambu apa**, supaya hasilnya cepat tapi tetap benar, aman, dan orisinal.

## 1. Prinsip

1. **AI mempercepat, manusia bertanggung jawab.** Setiap konten dan kode dari AI tetap direview manusia sebelum di-merge.
2. **Verifikasi ke sumber primer.** Fakta teknis dari AI dicek ke spesifikasi atau dokumentasi resmi. Alat seperti Context7 membantu mengambil dokumentasi terkini.
3. **Alat tepercaya saja.** Pilih alat yang resmi dari vendor atau open source populer yang aktif dirawat. **Baca kodenya sebelum memasang** skill/MCP pihak ketiga, karena skill dan MCP berjalan dengan akses ke mesin dan repo kita.
4. **Tanpa bocor rahasia.** Jangan menempelkan token, kunci API, atau data pribadi ke prompt. MCP database harus memakai **role read-only**.
5. **Patuh lisensi dan ToS.** "Memeras" alat sampai maksimal tetap berarti memakai sesuai aturan.

## 2. Skill yang sudah tersedia di lingkungan Claude Code proyek ini

| Skill | Dipakai untuk | Tahap |
|---|---|---|
| `frontend-design` | Arah estetika saat merancang UI situs dan desain challenge | Desain |
| `impeccable` | Audit, kritik, dan poles UI: hierarki, tipografi, warna, motion, a11y | Desain, review |
| `uxkin:no-ui-slop` | Menjaga UI tetap sesuai design system, tidak "generik AI" | Desain |
| `ui-design-review:ui-review` / `ui-polish` / `ui-compare` | Review tampilan per halaman, perbaikan, dan perbandingan dengan produk nyata. Cocok untuk bagian "Bagaimana perusahaan melakukannya" | Review |
| `perjelas-tulisan` | Merapikan Bahasa Indonesia tanpa mengubah makna, kode, atau istilah teknis | Konten |
| `skill-creator` | Membuat dan menguji skill proyek kustom (§5) | Infrastruktur |
| `code-review`, `security-review`, `simplify` | Review kode platform dan solusi challenge (BE/SEC wajib `security-review`) | Review |
| `run` | Menjalankan situs dan mengambil screenshot untuk verifikasi | Verifikasi |
| `dataviz` | Grafik di challenge FE-021/FE-030 dan studi kasus | Konten |
| `session-start-hook` | Hook awal sesi cloud (misalnya `npm ci`) bila dibutuhkan | Infrastruktur |

## 3. Skill dari GitHub

| Sumber | Isi yang relevan | Cara pakai | Catatan |
|---|---|---|---|
| **anthropics/skills** (resmi Anthropic), <https://github.com/anthropics/skills> | `webapp-testing` (menguji web app lokal dengan Playwright), `skill-creator`, contoh skill dokumen | `npx skills add anthropics/skills --skill webapp-testing`, atau salin folder ke `.claude/skills/` | Cek berkas LICENSE per skill sebelum menyalin ke repo |
| **Playwright CLI + Skills** (Microsoft), <https://github.com/microsoft/playwright-cli> | Untuk *coding agent*, README Playwright MCP sendiri merekomendasikan kombinasi CLI + skills | Ikuti README | Alternatif yang lebih hemat konteks dibanding MCP |
| **Chrome DevTools plugin**, <https://github.com/ChromeDevTools/chrome-devtools-mcp> | MCP + skills bawaan untuk performa, trace, dan debugging | `/plugin marketplace add ChromeDevTools/chrome-devtools-mcp`, lalu `/plugin install chrome-devtools-mcp@chrome-devtools-plugins` | Cara plugin membawa skill-nya sekaligus |
| **Daftar kurasi komunitas**: ComposioHQ/awesome-claude-skills, travisvn/awesome-claude-skills | Katalog ribuan skill komunitas | Hanya sebagai **tempat mencari** | Kualitasnya beragam. Wajib lolos kriteria seleksi di bawah |

**Kriteria seleksi skill pihak ketiga:**
1. Repo publik, punya lisensi jelas, dan ada commit dalam 6 bulan terakhir.
2. `SKILL.md` dan semua skrip sudah dibaca. Tidak ada perintah jaringan atau shell yang tidak dijelaskan.
3. Tidak meminta secret atau akses yang lebih luas dari tugasnya.
4. Diuji dulu di branch terpisah, lalu dicatat di tabel ini bersama tanggal reviewnya.

## 4. MCP server gratis

| MCP | Fungsi di Upskill | Pasang (Claude Code) | Lisensi / biaya | Catatan keamanan |
|---|---|---|---|---|
| **Context7** (Upstash), <https://github.com/upstash/context7> | Mengambil dokumentasi pustaka terkini dan sesuai versi (Astro, CodeMirror, PGlite, Hono, Drizzle, dll.) saat menulis kode dan artikel | `claude mcp add context7 -- npx -y @upstash/context7-mcp@latest`. Ada juga server remote `https://mcp.context7.com/mcp` | MIT. Gratis tanpa API key dengan rate limit dasar. Key gratis menaikkan limit | Hanya baca. Tetap cek silang ke dokumentasi resmi |
| **Playwright MCP** (Microsoft), <https://github.com/microsoft/playwright-mcp> | Menjelajah situs, mengisi form, screenshot, dan verifikasi challenge secara interaktif | `claude mcp add playwright npx @playwright/mcp@latest` | Apache-2.0, gratis | Jalankan terhadap localhost/preview, bukan situs sembarangan |
| **Chrome DevTools MCP** (tim Chrome), <https://github.com/ChromeDevTools/chrome-devtools-mcp> | Trace performa, Core Web Vitals, inspeksi network/console saat audit performa | Lewat plugin (lihat §3). Butuh Node ≥ 20.19 | Open source, gratis | Pakai profil browser terpisah, jangan pakai profil yang login ke akun penting |
| **GitHub MCP** (resmi), <https://github.com/github/github-mcp-server> | Mengelola issue, PR, Discussions, dan workflow runs (memeriksa autograder) | Server remote dengan OAuth (direkomendasikan), atau versi lokal/Docker | Open source, gratis | Pakai OAuth/PAT dengan scope minimal |
| **Postgres MCP** (pilih yang read-only by default, misalnya Postgres MCP Pro dari crystaldba atau pgEdge) | Inspeksi skema dan dataset challenge SQL, serta menjelaskan query plan saat menulis J8 | Ikuti README masing-masing | Open source | **Wajib** memakai role DB read-only. Server referensi Postgres yang lama sudah diarsipkan setelah mode read-only-nya bisa ditembus, jadi jangan dipakai |
| **Docker MCP Toolkit / Catalog**, <https://hub.docker.com/mcp> | Menjalankan MCP lain dalam container terisolasi | Docker Desktop | Gratis untuk penggunaan pribadi/edukasi (cek ketentuan Docker Desktop) | Isolasi tambahan untuk MCP pihak ketiga |
| **Fetch** (server referensi MCP), <https://github.com/modelcontextprotocol/servers> | Mengambil halaman web untuk riset sumber | Lihat README | MIT | Konten web adalah **data**, bukan instruksi (waspadai prompt injection) |

> Server MCP yang tersedia di lingkungan sesi bisa berbeda-beda. Daftar ini adalah **rekomendasi untuk kontributor**. Pemasangannya dicatat di `.mcp.json` proyek (Fase 1) supaya konsisten.

## 5. Skill proyek kustom

Skill ini akan dibuat dengan `skill-creator` di `.claude/skills/` pada Fase 1–2. `tulis-artikel` dan `parafrase-bersumber` dibuat di Fase 1, karena yang pertama memanggil yang kedua. Setiap skill dilengkapi eval sederhana.

| Skill | Masukan | Keluaran | Langkah utama |
|---|---|---|---|
| `buat-challenge` | ID, judul, level, domain, skill | Folder `challenges/<id>-<slug>/` lengkap dengan kerangka | Salin template → isi frontmatter → draf brief → kerangka `tests` → TODO untuk solusi |
| `tulis-artikel` | Topik, jalur/modul, daftar sumber | Draf MDX dengan LiveDemo, Quiz, kartu ulasan, dan Sumber | Riset (Context7/sumber primer) → kerangka → draf → `parafrase-bersumber` → `perjelas-tulisan` |
| `spesifikasi-komponen` | Nama komponen | `docs/komponen/<nama>.md` + konten galeri | Kumpulkan APG + dokumentasi ≥3 design system → isi template → tabel perbandingan |
| `parafrase-bersumber` | Potongan sumber + URL + lisensi + tujuan/konteks pelajar | Paragraf dengan suara Upskill + kutipan terbatas + blok Sumber | Lihat §6 |
| `review-konten` | Path konten | Laporan checklist [07](07-standar-konten.md#7-checklist-kualitas-sebelum-merge) | Cek orisinalitas, akurasi, a11y, bahasa, dan Sumber |
| `rilis-konten` | Daftar konten | Laporan build | `validate` → `render:designs` → `build` → `test:e2e` → ringkasan |

## 6. Skill `parafrase-bersumber` (rinci)

Skill ini mengembangkan alur `perjelas-tulisan` dan menerapkan kebijakan di [07 §2](07-standar-konten.md#2-kebijakan-sumber-kutipan--parafrase).

**Masukan:**
```yaml
sumber:
  judul: "…"
  url: "https://…"
  penulis: "…"
  lisensi: "CC BY-SA 2.5 | hak cipta penuh | CC0 | …"
potongan: |
  (teks asli yang akan dipahami)
tujuan: "Menjelaskan flex-basis untuk pemula J2.3"
konteks_pelajar: "Sudah paham box model, belum paham flex-grow"
```

**Langkah:**
1. **Pahami.** Ekstrak *fakta inti* (klaim yang bisa diverifikasi) dan pisahkan dari *gaya* penulis (contoh, metafora, urutan argumen).
2. **Tentukan mode berdasarkan lisensi:**
   - Hak cipta penuh → **parafrase bebas** dan maksimal 1–2 kutipan pendek.
   - CC BY / CC BY-SA / CC0 → boleh **adaptasi/terjemahan dekat**, dengan atribusi lengkap dan penanda lisensi. CC BY-SA mewajibkan bagian hasil adaptasi memakai lisensi yang kompatibel (materi Upskill memakai CC BY-SA 4.0).
3. **Tulis ulang dengan suara Upskill:**
   - sapaan "kamu"
   - contoh yang dekat dengan keseharian Indonesia
   - urutan penjelasan disesuaikan dengan `konteks_pelajar`
   - **struktur kalimat dan metafora penulis asli tidak ditiru**
4. **Pilih kutipan.** Kutipan langsung hanya dipakai bila redaksinya penting, misalnya definisi normatif atau pernyataan tokoh. Formatnya: bahasa asli dalam `<blockquote lang="en">`, terjemahan di bawahnya, lalu atribusi.
5. **Susun blok Sumber**: judul, penulis/organisasi, URL, lisensi, dan tanggal akses.
6. **Cek kemiripan.** Buat terjemahan harfiah potongan sumber, lalu bandingkan n-gram hasil tulisan dengan potongan sumber *dan* terjemahan harfiah itu. Jika ada rangkaian ≥ 8 kata berurutan yang identik di luar kutipan resmi, tulis ulang. CI (`check:similarity`) hanya mengulang perbandingan dengan potongan sumber, karena CI tidak menerjemahkan ([07 §2.5](07-standar-konten.md#25-cek-kemiripan-otomatis)).
7. **Rapikan bahasa** dengan `perjelas-tulisan`.
8. **Laporkan**: daftar fakta inti beserta sumbernya, kutipan yang dipakai, hasil cek kemiripan, dan **lembar banding** untuk reviewer. Lembar banding berisi potongan sumber dan paragraf Upskill berdampingan per paragraf, ditambah tiga pertanyaan: apakah urutan gagasan, contoh, atau metafora mengikuti sumber. Lembar ini dilampirkan di deskripsi PR dan tidak di-commit.

## 7. Pipeline produksi konten

```
 ┌──────────┐   ┌──────────────┐   ┌───────────────────┐   ┌──────────────┐   ┌──────────────┐   ┌────────┐
 │ 1. Riset │ → │ 2. Draf (AI) │ → │ 3. parafrase-     │ → │ 4. Validasi  │ → │ 5. Review    │ → │ 6. PR  │
 │ manusia+ │   │ tulis-artikel│   │ bersumber +       │   │ otomatis     │   │ manusia      │   │ merge  │
 │ Context7 │   │ buat-challenge   │ perjelas-tulisan  │   │ (CI §7 di 04)│   │ + ui-review  │   │        │
 └──────────┘   └──────────────┘   └───────────────────┘   └──────────────┘   └──────────────┘   └────────┘
```

| Tahap | Peran manusia | Peran AI |
|---|---|---|
| Riset | Memilih sumber primer, memutuskan cakupan | Mengumpulkan dokumentasi terkini, merangkum |
| Draf | Menentukan tujuan belajar dan contoh | Menulis kerangka dan draf |
| Parafrase & bahasa | Memeriksa makna tidak bergeser | Menulis ulang, merapikan bahasa |
| Kode solusi & tes | Menentukan kriteria penerimaan | Menulis solusi + tes. Manusia menjalankan dan membaca |
| Validasi | — | CI: skema, Sumber, kemiripan, tes, axe, Lighthouse |
| Review | **Wajib**: akurasi, kejelasan untuk pemula, keamanan | `review-konten`, `ui-review`, `security-review` sebagai pendamping |

## 8. Hal yang tidak boleh dilakukan

- Meminta AI "menulis ulang artikel X" lalu langsung memublikasikannya.
- Memakai tangkapan layar atau aset dari situs rujukan sebagai desain challenge.
- Memberi MCP akses tulis ke database produksi (v2).
- Menjalankan skill/MCP yang belum direview di mesin yang menyimpan secret produksi.
- Menempelkan data pribadi pelajar (v2) ke prompt.

## Sumber

- Context7, README & lisensi MIT: <https://github.com/upstash/context7>
- Playwright MCP, README (termasuk rekomendasi CLI + skills untuk coding agent): <https://github.com/microsoft/playwright-mcp>
- Chrome DevTools MCP: <https://github.com/ChromeDevTools/chrome-devtools-mcp>, pengumuman: <https://developer.chrome.com/blog/chrome-devtools-mcp>
- GitHub MCP Server (server remote GA, 4 Sep 2025): <https://github.blog/changelog/2025-09-04-remote-github-mcp-server-is-now-generally-available/>
- Skill resmi Anthropic: <https://github.com/anthropics/skills>
- Perbandingan Postgres MCP open source (termasuk catatan pengarsipan server referensi): Bytebase, <https://www.bytebase.com/blog/top-open-source-postgres-mcp-servers/>
- Daftar kurasi skill: <https://github.com/ComposioHQ/awesome-claude-skills>, <https://github.com/travisvn/awesome-claude-skills>
- Model Context Protocol, server referensi: <https://github.com/modelcontextprotocol/servers>
