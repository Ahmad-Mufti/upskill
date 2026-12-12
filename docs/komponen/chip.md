# Chip / Tag (Label Kecil)

> Kategori: Data / Input · Pola APG: tergantung jenis (button, checkbox, listbox) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Chip adalah elemen kecil berbentuk pil. **Jenisnya menentukan semantiknya**:

| Jenis | Fungsi | Semantik |
|---|---|---|
| **Assist / aksi** | Memicu aksi kontekstual ("+ Tambah ke kalender") | `<button>` |
| **Filter** | Menyaring hasil, bisa dipilih lebih dari satu | `<button aria-pressed>` atau checkbox dalam `fieldset` |
| **Input** | Nilai yang dimasukkan pengguna, misalnya email penerima, dan bisa dihapus | Teks + tombol hapus `<button aria-label="Hapus rina@contoh.id">` |
| **Tag / label statis** | Kategori, status, tanpa interaksi | `<span>` (atau link jika menuju halaman tag) |

## Anatomi

```
( (1)✓ (2)Frontend (3)✕ )
```

1. **Ikon awal / centang terpilih**: opsional.
2. **Label**: wajib dan singkat.
3. **Tombol hapus**: hanya untuk input chip.

Tinggi 32px. Area sentuh diperluas sampai 44px.

## State

Default, hover, focus, pressed, selected (filter), disabled. Chip filter yang terpilih menampilkan ✓ dan warna container `secondary-container`.

## Keyboard

| Jenis | Tombol | Aksi |
|---|---|---|
| Aksi/filter | Enter / Space | Menjalankan aksi / membalik status |
| Input | Backspace/Delete pada tombol hapus | Menghapus chip, lalu fokus pindah ke chip berikutnya (atau ke input) |
| Grup filter | Tab | Setiap chip satu tab stop. Grup besar boleh memakai roving tabindex dengan `role="toolbar"` |

## ARIA & semantik

- Grup chip filter: `<div role="group" aria-labelledby="judul-filter">`.
- Jumlah hasil setelah filter diumumkan lewat `role="status"`.
- Tag statis yang hanya membedakan status dengan warna wajib punya teks. Jangan memakai titik berwarna saja.

## Token

| Token | Default |
|---|---|
| `--uu-comp-chip-height` | 32px |
| `--uu-comp-chip-shape` | `shape-sm` |
| `--uu-comp-chip-outline` | `outline-variant` |
| `--uu-comp-chip-selected-container` | `secondary-container` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Chips | Empat jenis: assist, filter, input, suggestion | <https://m3.material.io/components/chips/overview> |
| Carbon | Tag | Tag read-only, dismissible, selectable, operational | <https://carbondesignsystem.com/components/tag/usage/> |
| Primer | Label / Token | **Label** untuk status statis, **Token** untuk nilai yang bisa dihapus | <https://primer.style/product/components/label/> |
| Atlassian | Tag / Lozenge | **Lozenge** untuk status, **Tag** untuk kategori yang bisa dihapus | <https://atlassian.design/components/tag> |
| shadcn/ui | Badge | Hanya varian visual; developer yang memakainya menentukan semantiknya | <https://ui.shadcn.com/docs/components/badge> |

**Pelajaran:** Sistem yang matang **memecah** "chip" berdasarkan fungsinya, misalnya Label vs Token di Primer, atau Lozenge vs Tag di Atlassian. Alasannya, tampilan yang sama bisa membawa semantik yang sangat berbeda. Upskill memakai satu tampilan dasar dengan atribut `kind` yang menentukan semantiknya.

## Jebakan umum

- ❌ Chip filter berupa `<span onclick>` → ✅ `<button aria-pressed>`.
- ❌ Tombol hapus tanpa nama ("✕") → ✅ `aria-label` dengan nama chip.
- ❌ Fokus hilang setelah chip dihapus → ✅ pindahkan fokus ke chip berikutnya atau ke input.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Empat jenis, default/selected/focus | `@material/web` chips (Apache-2.0) | Selisih ≤ 2% |
| 2 | Filter katalog + input penerima email | — | Semantik per jenis, fokus setelah hapus, status diumumkan, axe 0 |
| 3 | `<uu-chip kind>` + `<uu-chip-set>` | — | Tema, tes |

## Sumber

- WAI-ARIA APG, Button Pattern (toggle, `aria-pressed`): <https://www.w3.org/WAI/ARIA/apg/patterns/button/>
- WAI-ARIA APG, Toolbar Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/>
- WCAG 2.2, 1.4.1 Use of Color: <https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html>
