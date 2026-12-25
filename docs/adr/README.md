# Architecture Decision Records (ADR)

ADR mencatat keputusan teknis penting beserta konteks, alternatif, dan konsekuensinya. Template: [../templates/adr.md](../templates/adr.md).

Aturan:
- ADR tidak diedit setelah **Diterima**. Untuk mengubah keputusan, buat ADR baru, lalu beri ADR lama status *Digantikan oleh* (*Superseded*) beserta tautan ke ADR baru.
- Nomor urut empat digit, dan judulnya berupa kalimat perintah.

| No | Keputusan | Status |
|---|---|---|
| [0001](0001-astro-mdx.md) | Gunakan Astro + MDX sebagai fondasi situs | Diusulkan |
| [0002](0002-js-ts-end-to-end.md) | Gunakan JavaScript → TypeScript sebagai bahasa end-to-end | Diusulkan |
| [0003](0003-tanpa-backend-v1.md) | Jalankan v1 tanpa backend; progress di localStorage | Diusulkan |
| [0004](0004-playground-iframe-codemirror.md) | Playground: CodeMirror 6 + iframe sandbox | Diusulkan |
| [0005](0005-sql-playground-browser.md) | SQL playground di browser dengan PGlite | Diusulkan |
| [0006](0006-autograder-github-actions.md) | Nilai semua challenge dengan template repo + GitHub Actions + Codespaces | Diusulkan |
| [0007](0007-challenge-sebagai-folder.md) | Setiap challenge sebagai satu folder di `challenges/` | Diusulkan |
| [0008](0008-recreate-1-1-visual-regression.md) | Recreate 1:1 diukur dengan visual regression | Diusulkan |
| [0009](0009-lisensi.md) | Lisensi MIT (kode) + CC BY-SA 4.0 (materi) | Diterima |
| [0010](0010-kebijakan-sumber.md) | Kebijakan sumber, kutipan & parafrase | Diusulkan |
| [0011](0011-hosting-github-pages.md) | Host situs v1 di GitHub Pages lewat workflow GitHub Actions | Diusulkan |
| [0012](0012-alat-mutu-dan-pencarian-situs.md) | Gunakan Pagefind, Playwright + axe, Lighthouse CI, dan lychee untuk pencarian dan mutu situs | Diusulkan |
| [0013](0013-aplikasi-desktop-tauri.md) | Jalankan pelatihan lewat aplikasi desktop Tauri, tanpa playground | Diusulkan |
| [0014](0014-pengujian-resmi-bertanda-tangan.md) | Uji resmi di repo pelajar dengan workflow Upskill dan bukti bertanda tangan | Diusulkan |
| [0015](0015-kelulusan-oleh-mesin.md) | Putuskan kelulusan dengan mesin dan soal otomatis dari kode pelajar | Diusulkan |

ADR 0013–0015 mengubah sebagian isi ADR 0003, 0004, 0005, dan 0006. Selama ketiganya masih *Diusulkan*, ADR lama tetap berlaku. Statusnya baru diubah setelah pemilik menerima ADR penggantinya.
