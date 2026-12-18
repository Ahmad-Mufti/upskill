# Icon Button (Tombol Ikon)

> Kategori: Aksi · Pola APG: [Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Icon button adalah tombol yang hanya berisi ikon. Komponen ini dipakai untuk aksi yang ikonnya dikenal luas: tutup (×), menu (☰), cari, favorit, atau lainnya. Jika maknanya mungkin ambigu, pakai Button dengan label teks. Icon button selalu membutuhkan **nama aksesibel** dan sebaiknya disertai **tooltip**.

## Anatomi

```
   ┌──────┐
   │ (1)★ │  (2) container 40×40 · area sentuh 48×48
   └──────┘
```

1. **Ikon**: 24px, `aria-hidden="true"`.
2. **Container**: 40×40px dengan radius `shape-full`. Area sentuhnya diperluas sampai minimal 44×44px.

## Varian & ukuran

| Varian | Kapan dipakai |
|---|---|
| Standard (tanpa container) | Toolbar, header |
| Filled | Aksi utama berbentuk ikon |
| Tonal | Aksi penting kedua |
| Outlined | Aksi sekunder dengan batas jelas |
| Toggle (semua varian di atas) | Status hidup/mati, misalnya favorit. Memakai `aria-pressed` |

Ukuran: `sm` 32 · `md` 40 · `lg` 48 (container). Ukuran ikon menyesuaikan: 20, 24, 24.

## State

Sama dengan [Button](button.md). Tambahannya, varian toggle punya state **selected**: ikon berganti dari outline menjadi terisi, dan warna container berubah. Perubahan ini tidak boleh hanya mengandalkan warna.

## Keyboard

| Tombol | Aksi |
|---|---|
| Enter / Space | Mengaktifkan tombol. Pada varian toggle, membalik status `aria-pressed` |

## ARIA & semantik

- `<button type="button" aria-label="Tutup">` dengan ikon `aria-hidden="true"`.
- Varian toggle memakai `aria-pressed="true|false"`. **Labelnya tidak berubah** saat status berubah, misalnya tetap "Favorit", karena perubahan status sudah diumumkan lewat `aria-pressed`.
- Tooltip (opsional) memakai teks yang sama dengan `aria-label`. Tooltip tidak menggantikan `aria-label`.

## Token

| Token | Default |
|---|---|
| `--uu-comp-icon-button-size` | 40px |
| `--uu-comp-icon-button-icon-size` | 24px |
| `--uu-comp-icon-button-standard-icon` | `on-surface-variant` |
| `--uu-comp-icon-button-selected-icon` | `primary` |

## Responsif & sentuh

Antar-icon button di toolbar diberi jarak minimal 4px, ditambah area sentuh ≥ 44px. Pada layar compact, aksi yang jarang dipakai dipindah ke menu overflow (⋮).

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Icon buttons | Empat gaya (standard, filled, tonal, outlined) dan dukungan toggle | <https://m3.material.io/components/icon-buttons/overview> |
| Carbon | Button (icon only) | Icon-only adalah mode dari Button dan wajib disertai tooltip | <https://carbondesignsystem.com/components/button/usage/> |
| Primer | IconButton | Komponen terpisah yang **mewajibkan** prop label (`aria-label`) | <https://primer.style/product/components/icon-button/> |
| Atlassian | Icon button | Komponen terpisah dengan label wajib | <https://atlassian.design/components/button/icon-button/examples> |
| Apple HIG | Buttons (icon) | Menekankan simbol yang mudah dikenali dan area sentuh minimal 44×44pt | <https://developer.apple.com/design/human-interface-guidelines/buttons> |

**Pelajaran:** Sistem yang matang **memaksa** adanya label lewat API komponen, misalnya Primer dan Atlassian. Upskill meniru prinsip ini: komponen `<uu-icon-button>` tingkat 3 menolak render (error di konsol) jika tidak ada label.

## Jebakan umum

- ❌ Ikon tanpa `aria-label` sehingga pembaca layar mengucapkan "button" saja → ✅ tambahkan label.
- ❌ Mengganti label saat toggle ("Favorit" → "Hapus favorit") *dan* memakai `aria-pressed` sekaligus → ✅ pilih salah satu.
- ❌ Area sentuh 24px → ✅ minimal 44px.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Empat varian, state default/hover/focus/selected | `@material/web` (Apache-2.0) | Selisih ≤ 2% |
| 2 | Varian toggle + tooltip | — | `aria-pressed` berubah, label konsisten, axe 0 serius |
| 3 | `<uu-icon-button>` dengan label wajib | — | Label wajib divalidasi, tema, tes |

## Sumber

- WAI-ARIA APG, Button Pattern (toggle button, `aria-pressed`): <https://www.w3.org/WAI/ARIA/apg/patterns/button/>
- WCAG 2.2, 2.5.8 Target Size (Minimum): <https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html>
- MDN, `aria-label`: <https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-label>
