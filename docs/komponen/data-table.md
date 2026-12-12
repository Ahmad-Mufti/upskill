# Data Table (Tabel Data)

> Kategori: Data · Pola APG: [Table](https://www.w3.org/WAI/ARIA/apg/patterns/table/), [Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) (jika sel interaktif dan navigasinya dengan panah) · Prioritas: v1 · Level KMP: L4

## Ringkasan

Data table menampilkan data terstruktur dalam baris dan kolom, dengan fitur **urut, filter, pilih, dan paginasi**. Ini komponen paling kompleks di inventaris v1, sekaligus paling sering dibutuhkan di dashboard dan panel admin.

**Keputusan semantik penting:**
- **Table** (`<table>`): navigasinya memakai Tab antar-elemen interaktif di dalam sel. Pilihan ini benar untuk sebagian besar tabel.
- **Grid** (`role="grid"`): navigasinya memakai panah antar-sel, seperti spreadsheet. Pilihan ini hanya dipakai jika tabel bisa diedit atau sangat interaktif.

## Anatomi

```
(1) Toolbar: [🔍 Cari…] [Filter ▾]           (2) 2 dipilih · [Hapus]
┌───┬─────────────────┬──────────────┬──────────────┐
│ ☐ │ Nama ▲ (3)      │ Status       │ Tanggal      │ (4) header
├───┼─────────────────┼──────────────┼──────────────┤
│ ☑ │ Rina            │ ● Aktif      │ 12 Des 2026  │ (5) baris (terpilih)
│ ☐ │ Bagus           │ ○ Nonaktif   │ 10 Des 2026  │
└───┴─────────────────┴──────────────┴──────────────┘
(6) 1–20 dari 134   [‹] 1 2 3 … 7 [›]   Baris per halaman [20 ▾]
```

## Fitur & perilaku

| Fitur | Perilaku |
|---|---|
| Urut | Header kolom yang bisa diurutkan berisi `<button>`. Header memakai `aria-sort="ascending/descending/none"`. Hanya satu kolom aktif pada satu waktu (v1) |
| Pilih | Checkbox per baris + "pilih semua" (indeterminate). Toolbar aksi massal muncul saat ada baris terpilih |
| Paginasi | Paginasi di server untuk data besar. Ukuran halaman bisa diubah. Posisi disimpan di URL |
| Filter & cari | Debounce. Jumlah hasil diumumkan lewat `role="status"` |
| Kolom lengket | Header dan kolom pertama `position: sticky` |
| Responsif | Compact: tampil sebagai daftar kartu, **atau** tabel bisa di-scroll horizontal di dalam region berlabel (`role="region" tabindex="0" aria-label`) |
| State | Loading (skeleton baris), kosong ("Belum ada data" + aksi), error (+ coba lagi) |

## ARIA & semantik

- `<table>` dengan `<caption>` (boleh disembunyikan secara visual) sebagai nama tabel.
- `<th scope="col">` untuk header kolom, `<th scope="row">` untuk kolom identitas.
- Angka **rata kanan** dengan `font-variant-numeric: tabular-nums`.
- Perubahan urutan/filter diumumkan: "Diurutkan berdasarkan Nama, naik. 134 baris."

## Token

| Token | Default |
|---|---|
| `--uu-comp-table-row-height` | 52px (padat 40px) |
| `--uu-comp-table-header-container` | `surface-container` |
| `--uu-comp-table-row-hover` | state layer 8% |
| `--uu-comp-table-row-selected` | `secondary-container` |
| `--uu-comp-table-divider` | `outline-variant` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Carbon | Data table | Sangat lengkap: toolbar, batch action, expandable row, ukuran baris | <https://carbondesignsystem.com/components/data-table/usage/> |
| Fluent 2 | DataGrid / Table | Memisahkan Table (statis) dan DataGrid (navigasi grid) | <https://fluent2.microsoft.design/components/web/react/core/table/usage> |
| Atlassian | Dynamic table | Urut dan paginasi bawaan | <https://atlassian.design/components/dynamic-table> |
| Primer | DataTable | Fokus pada aksesibilitas dan tata letak responsif | <https://primer.style/product/components/data-table/> |
| shadcn/ui | Data Table | Resep di atas TanStack Table (headless) | <https://ui.shadcn.com/docs/components/data-table> |

**Pelajaran:** Ada dua filosofi: **komponen lengkap** (Carbon, Atlassian) dan **headless + resep** (shadcn + TanStack). Pemisahan Table vs DataGrid ala Fluent mencerminkan perbedaan semantik table vs grid di APG. Upskill mengajarkan **table semantik + fitur bertahap** di tingkat 2, lalu arsitektur headless (logika dipisah dari tampilan) di tingkat 3.

## Jebakan umum

- ❌ Tabel dari `<div>` → ✅ `<table>` (atau ARIA table lengkap jika terpaksa).
- ❌ `role="grid"` pada tabel biasa → ✅ table. Grid membawa kewajiban keyboard yang berat.
- ❌ Urut hanya ditandai ikon → ✅ `aria-sort` + pengumuman.
- ❌ Mengurutkan tanggal sebagai string → ✅ urutkan nilai mentah, lalu format untuk tampilan.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Tabel dengan header, baris terpilih, paginasi | `@carbon/web-components` data table (Apache-2.0) | Selisih ≤ 3% |
| 2 | Urut + pilih + paginasi + filter | — | `aria-sort`, indeterminate, pengumuman, axe 0, CLS < 0,1 |
| 3 | Inti headless (`createTable(state)`) + renderer | — | Logika diuji unit tanpa DOM, renderer tema, dokumentasi |

## Sumber

- WAI-ARIA APG, Table Pattern dan Sortable Table Example: <https://www.w3.org/WAI/ARIA/apg/patterns/table/>
- WAI-ARIA APG, Grid Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/grid/>
- WAI Tables Tutorial: <https://www.w3.org/WAI/tutorials/tables/>
- MDN, `font-variant-numeric`: <https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric>
