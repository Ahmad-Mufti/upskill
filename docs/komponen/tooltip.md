# Tooltip

> Kategori: Overlay · Pola APG: [Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) · Prioritas: v1 · Level KMP: L3

## Ringkasan

Tooltip adalah label teks **singkat** yang muncul saat elemen di-hover atau difokus, misalnya nama icon button atau pintasan keyboard. Tooltip **tidak boleh** berisi informasi penting yang tidak tersedia di tempat lain, dan **tidak boleh** berisi elemen interaktif. Untuk konten kaya atau interaktif, pakai Popover atau Hover card.

## Anatomi

```
        ┌──────────────────┐
        │ Simpan (Ctrl+S)  │  (1) container (inverse-surface)
        └────────▽─────────┘  (2) panah opsional
            [ 💾 ]            (3) pemicu
```

## Perilaku (WCAG 1.4.13 Content on Hover or Focus)

| Syarat | Implementasi |
|---|---|
| **Bisa ditutup** tanpa menggeser pointer/fokus | Esc menutup tooltip |
| **Bisa di-hover**: pointer boleh pindah ke tooltip tanpa tooltip hilang | Ada jeda tutup ±100–300 ms dan jembatan area |
| **Persisten** sampai pemicu kehilangan hover/fokus atau ditutup | Tidak hilang sendiri karena timer |

Saat elemen di-hover, tooltip muncul setelah jeda ±500 ms. Saat elemen difokus dengan keyboard, tooltip langsung muncul. Di perangkat sentuh, tooltip muncul saat elemen ditekan lama, atau tidak muncul sama sekali. Karena itu, jangan simpan informasi yang hanya bisa dibaca lewat tooltip.

## ARIA & semantik

- Pemicu: `aria-describedby="tip-1"` jika tooltip menambah deskripsi. Jika tooltip adalah **nama** pemicu (icon button), cukup pakai `aria-label` pada tombol dan buat tooltip `aria-hidden`, atau gunakan `aria-labelledby` ke tooltip.
- Tooltip: `role="tooltip"`, dan tidak menerima fokus.
- Implementasi modern: `popover="hint"` atau `popover="manual"` + CSS anchor positioning, dengan `position-try-fallbacks` supaya tidak keluar layar.

## Token

| Token | Default |
|---|---|
| `--uu-comp-tooltip-container` / `-label` | `inverse-surface` / `inverse-on-surface` |
| `--uu-comp-tooltip-shape` | `shape-xs` |
| `--uu-comp-tooltip-max-width` | 240px |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Tooltips | Plain (label singkat) vs rich (judul + teks + aksi) | <https://m3.material.io/components/tooltips/overview> |
| Carbon | Tooltip / Toggletip | **Toggletip** (dibuka dengan klik) untuk konten yang harus bisa diakses di perangkat sentuh | <https://carbondesignsystem.com/components/tooltip/usage/> |
| Primer | Tooltip | Dipakai untuk label icon button, dengan panduan agar tidak berisi konten penting | <https://primer.style/product/components/tooltip/> |
| Atlassian | Tooltip | Tooltip hanya untuk informasi tambahan, bukan konten penting | <https://atlassian.design/components/tooltip> |

**Pelajaran:** Konsep **toggletip** dari Carbon menjawab masalah perangkat sentuh dan konten yang perlu dibaca dengan tenang. "Rich tooltip" M3 yang berisi aksi secara teknis lebih dekat ke popover. Upskill memisahkan keduanya: `uu-tooltip` hanya berisi teks, sedangkan konten kaya memakai `uu-popover`.

## Jebakan umum

- ❌ Informasi penting hanya ada di tooltip → ✅ tampilkan di halaman.
- ❌ Tooltip pada elemen yang tidak bisa difokus, misalnya `<span>` → ✅ pemicunya harus bisa difokus.
- ❌ Tooltip hilang saat pointer berpindah ke tooltip → ✅ penuhi WCAG 1.4.13.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Tooltip di 4 posisi | `@primer/css` (MIT) | Selisih ≤ 2% |
| 2 | Tooltip + toggletip | — | Muncul saat fokus, Esc menutup, tooltip bisa di-hover, axe 0 |
| 3 | `<uu-tooltip>` dengan anchor positioning + fallback | — | Tidak keluar viewport, tes |

## Sumber

- WAI-ARIA APG, Tooltip Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/>
- WCAG 2.2, 1.4.13 Content on Hover or Focus: <https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html>
- Inclusive Components, "Tooltips & Toggletips": <https://inclusive-components.design/tooltips-toggletips/>
- MDN, Popover API (`popover="hint"`): <https://developer.mozilla.org/en-US/docs/Web/API/Popover_API>
