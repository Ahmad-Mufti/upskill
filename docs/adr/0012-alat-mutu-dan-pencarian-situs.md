# ADR 0012: Gunakan Pagefind, Playwright + axe, Lighthouse CI, dan lychee untuk pencarian dan mutu situs

- **Status:** Diusulkan
- **Tanggal:** 2026-12-20

## Konteks

[04 §7](../04-arsitektur-teknis.md#7-pipeline-build--ci) merencanakan pencarian dan beberapa pemeriksaan mutu di CI, tetapi alatnya belum punya ADR. Kebutuhannya:

- **Pencarian** tanpa server ([ADR 0003](0003-tanpa-backend-v1.md)) yang memahami Bahasa Indonesia, untuk artikel, challenge, komponen, dan glosarium (F-pencarian di [03](../03-fitur-platform.md)).
- **Tes situs dan aksesibilitas**, dengan target 0 pelanggaran axe serius ([00 §Ukuran keberhasilan](../00-visi.md)).
- **Target performa** Lighthouse ≥ 95 ([ADR 0001](0001-astro-mdx.md), [03](../03-fitur-platform.md#persyaratan-non-fungsional-semua-fitur)).
- **Tautan sumber tetap hidup.** Setiap konten wajib punya bagian Sumber ([ADR 0010](0010-kebijakan-sumber.md)), jadi jumlah tautan eksternal akan mencapai ribuan.

Alat ini hanya dipakai untuk membangun dan memeriksa situs. Alat yang diajarkan kepada pelajar diatur di [ADR 0002](0002-js-ts-end-to-end.md).

## Keputusan

Kita akan memakai empat alat berikut, semuanya open source dan gratis:

| Kebutuhan | Alat | Lisensi | Cara pakai |
|---|---|---|---|
| Pencarian | **Pagefind** | MIT | Dijalankan setelah `astro build` untuk membuat indeks statis di `dist/pagefind/`. Setiap halaman memakai `<html lang="id">` supaya Pagefind memakai *stemming* (pemotongan kata ke bentuk dasar) Bahasa Indonesia. Antarmuka bawaan Pagefind dipakai lebih dulu dan disesuaikan dengan token Upskill UI. Bila tidak lolos axe, antarmuka dibuat sendiri di atas JavaScript API Pagefind |
| Tes situs dan aksesibilitas | **Playwright** + **@axe-core/playwright**, dan **Vitest** untuk tes unit kode platform | Apache-2.0, MPL-2.0, MIT | Sama dengan alat yang diajarkan, sehingga kode platform bisa dibaca pelajar sebagai contoh |
| Performa | **Lighthouse CI** (`@lhci/cli`) | Apache-2.0 | Dijalankan pada halaman sampel di setiap PR. Laporan disimpan sebagai artefak workflow (`upload.target: filesystem`), **bukan** diunggah ke penyimpanan publik sementara milik Google |
| Tautan eksternal | **lychee** lewat `lycheeverse/lychee-action` | Apache-2.0 / MIT | Berjalan mingguan, memakai cache, dan memakai `GITHUB_TOKEN` agar tautan ke GitHub tidak terkena batas API. Bila ada tautan mati, workflow membuka issue dengan `gh issue create`, tanpa action tambahan. Tidak memblokir PR |

Aturan untuk keempatnya:

1. **Versi dikunci.** Paket npm dikunci lewat `package-lock.json`, dan action dikunci ke *commit SHA* lalu diperbarui lewat Dependabot.
2. **Pemeriksaan yang memblokir hanya yang hasilnya stabil.** axe dan tes Playwright memblokir merge. Lighthouse dijalankan tiga kali per halaman lalu diambil nilai tengahnya, karena skornya bisa berubah antarjalankan. lychee tidak pernah memblokir PR, karena situs luar bisa mati sementara.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Algolia DocSearch | Pencarian cepat dan matang | Layanan pihak ketiga, perlu pendaftaran, data indeks di server luar | Bertentangan dengan prinsip tanpa server dan tanpa pihak ketiga di v1 |
| Fuse.js atau Lunr dengan indeks JSON buatan sendiri | Ringan, kendali penuh | Indeks satu berkas besar yang diunduh utuh, tidak ada *stemming* Bahasa Indonesia bawaan | Pagefind memecah indeks dan hanya mengunduh bagian yang dibutuhkan |
| Pa11y atau axe CLI terpisah dari Playwright | Mudah dipasang | Alat tambahan, padahal Playwright sudah dipakai untuk tes | Satu alat lebih sedikit |
| Lighthouse CI dengan server LHCI sendiri | Riwayat skor per commit | Butuh server | Bertentangan dengan ADR 0003. Artefak workflow sudah cukup |
| markdown-link-check | Khusus Markdown | Tidak memeriksa HTML hasil build, lebih lambat untuk ribuan tautan | lychee lebih cepat dan memeriksa hasil build |

## Konsekuensi

**Positif:**
- Pencarian berjalan tanpa server dan memahami bentuk kata Bahasa Indonesia.
- Platform dan challenge memakai alat tes yang sama ([ADR 0002](0002-js-ts-end-to-end.md)).
- Laporan Lighthouse tidak diunggah ke pihak luar.

**Negatif / biaya:**
- Pagefind menambah ukuran hasil build (indeks dan antarmukanya), yang ikut dihitung dalam batas 1 GB GitHub Pages ([ADR 0011](0011-hosting-github-pages.md)).
- Lighthouse CI dan Playwright menambah durasi CI karena harus menjalankan Chromium.
- Skor Lighthouse bisa naik-turun antarjalankan. Ambang 95 bisa membuat PR gagal palsu, sehingga ambangnya dievaluasi setelah satu bulan data.
- Situs luar bisa menolak pemeriksa otomatis atau membatasi jumlah permintaan, sehingga lychee melaporkan tautan "mati" yang sebenarnya hidup. Pengecualian dicatat di konfigurasi lychee beserta alasannya.
- Bila satu alat diganti, ADR pengganti menyebut alat mana yang diganti dan ADR ini ditandai digantikan sebagian.

**Yang harus dipantau (pemicu evaluasi ulang):**
- Durasi CI per PR lebih dari 15 menit.
- Laporan pencarian yang tidak menemukan halaman yang relevan.
- Banyak PR gagal karena skor Lighthouse yang naik-turun.

## Sumber

- Pagefind: <https://pagefind.app/>. Dukungan bahasa (Indonesian: UI dan *stemming*): <https://github.com/CloudCannon/pagefind/blob/main/docs/content/docs/languages.md>
- Pagefind, lisensi MIT (npm `pagefind` 1.6.0, dicek 2026-12-20): <https://www.npmjs.com/package/pagefind>
- Playwright: <https://playwright.dev/>. axe-core: <https://github.com/dequelabs/axe-core>
- Lighthouse CI (npm `@lhci/cli` 0.18.0, Apache-2.0): <https://github.com/GoogleChrome/lighthouse-ci>. Konfigurasi `upload.target`: <https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md>
- lychee (Apache-2.0 / MIT): <https://github.com/lycheeverse/lychee>. lychee-action: <https://github.com/lycheeverse/lychee-action>
