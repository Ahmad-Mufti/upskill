# ADR 0008: Ukur "Recreate 1:1" dengan visual regression terhadap paket open source resmi

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12

## Konteks

Pemilik meminta komponen UI berskala **1:1** dengan komponen perusahaan yang design system-nya terbaik. Agar "1:1" bukan sekadar klaim, kesetaraan itu harus bisa **diukur**, baik dari sisi tampilan maupun perilaku. Pada saat yang sama, kita harus menghormati hak cipta dan merek dagang.

## Keputusan

1. **Tampilan (tingkat 1):** referensi di-render dari **paket kode resmi berlisensi permisif**, dengan versi dikunci. Contohnya `@carbon/web-components` (Apache-2.0), `@material/web` (Apache-2.0, maintenance mode), `@primer/css` (MIT), dan `@fluentui/web-components` (MIT). Hasil pelajar dibandingkan dengan Playwright `toHaveScreenshot` memakai toleransi per komponen.
2. **Perilaku (tingkat 2):** skenario keyboard dan ARIA mengikuti WAI-ARIA APG, ditambah axe.
3. **Produksi (tingkat 3):** rubrik API, tema, tes, dan dokumentasi.
4. **Etika:** logo, merek dagang, ikon, dan font berlisensi tertutup tidak disalin. Atribusi dan lisensi paket dicantumkan. Sistem yang lisensinya tidak permisif hanya dijadikan tautan rujukan.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Screenshot dari situs dokumentasi perusahaan | Mudah | Hak cipta, tidak stabil, tanpa kontrol state | Tidak etis dan tidak andal |
| Penilaian manual | Fleksibel | Subjektif, tidak skalabel | Hanya untuk tingkat 3 |
| Desain referensi buatan sendiri | Bebas lisensi | Bukan "1:1 dengan perusahaan" | Tetap dipakai untuk challenge FE biasa |

## Konsekuensi

**Positif:** klaim "setara" bisa dibuktikan dengan gambar *diff*, dan pelajar belajar membaca spesifikasi nyata.

**Negatif:**
- Rendering font dan anti-aliasing berbeda antarlingkungan, sehingga butuh toleransi dan lingkungan render yang dikunci (container Playwright).
- Paket dalam maintenance mode bisa usang. Versinya dikunci dan statusnya dicatat.

**Pemicu evaluasi ulang:** perubahan lisensi paket, atau paket tidak lagi bisa dipasang.

## Sumber

- Playwright, Visual comparisons: <https://playwright.dev/docs/test-snapshots>
- WAI-ARIA APG: <https://www.w3.org/WAI/ARIA/apg/>
- Carbon (Apache-2.0): <https://github.com/carbon-design-system/carbon>
- Material Web (maintenance mode): <https://github.com/material-components/material-web/discussions/5642>
- Primer CSS (MIT): <https://github.com/primer/css>
- Fluent UI Web Components (MIT): <https://www.npmjs.com/package/@fluentui/web-components>
