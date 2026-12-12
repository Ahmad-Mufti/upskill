# Progress Indicator & Spinner (Indikator Progres)

> Kategori: Feedback · Pola APG: — (`progressbar`), [Meter](https://www.w3.org/WAI/ARIA/apg/patterns/meter/) untuk nilai statis · Prioritas: v1 · Level KMP: L2

## Ringkasan

Progress menunjukkan bahwa sebuah proses sedang berjalan:
- **Determinate**: persentase diketahui, misalnya unggah 40%.
- **Indeterminate**: durasi tidak diketahui. Bentuknya bisa linear atau melingkar (spinner).

Untuk nilai statis dalam rentang, misalnya kuota terpakai atau progress belajar 7/15 modul, pakai **meter** (`<meter>`), bukan progressbar. Untuk konten yang sedang dimuat, pertimbangkan **Skeleton** agar tata letak tidak meloncat.

## Anatomi

```
Mengunggah foto… 40%                 (1) label + nilai
████████████░░░░░░░░░░░░░░░░         (2) indikator aktif (3) track
```

## Kapan memakai yang mana

| Durasi | Rekomendasi |
|---|---|
| < 1 detik | Tidak perlu indikator. Kemunculan indikator yang berkedip justru mengganggu |
| 1–3 detik | Spinner/indeterminate, ditampilkan setelah jeda sekitar 300 ms |
| > 3 detik | Determinate + teks (dan estimasi bila mungkin) |
| Memuat konten halaman | Skeleton |

## ARIA & semantik

- Pertama, pakai `<progress value="40" max="100">` native. Tanpa atribut `value`, elemen ini menjadi indeterminate.
- Versi kustom memakai `role="progressbar"` + `aria-valuenow/min/max` (tanpa `valuenow` untuk indeterminate) + `aria-label`/`aria-labelledby`.
- Area yang sedang dimuat diberi `aria-busy="true"`. Saat selesai, umumkan lewat `role="status"` ("Unggahan selesai").
- Jangan mengumumkan setiap perubahan persen, karena terlalu berisik. Cukup umumkan tonggak (25/50/75/100) atau saat selesai.

## Token

| Token | Default |
|---|---|
| `--uu-comp-progress-active` | `primary` |
| `--uu-comp-progress-track` | `secondary-container` |
| `--uu-comp-progress-height` | 4px |
| `--uu-comp-spinner-size` | 40px (sm 24px) |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Progress indicators | Linear & circular, determinate & indeterminate | <https://m3.material.io/components/progress-indicators/overview> |
| Carbon | Progress bar / Loading | Memisahkan progress bar dari loading (spinner) | <https://carbondesignsystem.com/components/progress-bar/usage/> |
| Atlassian | Progress bar / Spinner | Spinner dengan panduan jeda kemunculan | <https://atlassian.design/components/spinner> |
| Apple HIG | Progress indicators | Indeterminate hanya bila durasi benar-benar tidak diketahui | <https://developer.apple.com/design/human-interface-guidelines/progress-indicators> |

**Pelajaran:** Semua sistem memisahkan **determinate** dari **indeterminate** dan menyarankan determinate bila memungkinkan. Panduan **jeda kemunculan** spinner adalah detail kecil yang sangat memengaruhi kesan "cepat".

## Jebakan umum

- ❌ Spinner muncul untuk proses 100 ms → ✅ jeda sekitar 300 ms.
- ❌ `<progress>` untuk nilai statis (kuota) → ✅ `<meter>`.
- ❌ Animasi spinner tetap berputar saat reduced-motion → ✅ animasi pelan/opasitas, atau teks "Memuat…".

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Linear determinate 0/40/100% + circular | `@material/web` (Apache-2.0) | Selisih ≤ 2% |
| 2 | Unggah tiruan dengan progress + pengumuman tonggak | — | ARIA benar, jeda spinner, axe 0 |
| 3 | `<uu-progress>` (linear/circular/indeterminate) | — | Reduced-motion, tes |

## Sumber

- MDN, `<progress>`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/progress>
- MDN, `<meter>`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meter>
- MDN, ARIA `progressbar` role: <https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role>
- Nielsen Norman Group, "Response Times: The 3 Important Limits": <https://www.nngroup.com/articles/response-times-3-important-limits/>
