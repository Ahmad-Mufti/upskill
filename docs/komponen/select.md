# Select (Daftar Pilihan)

> Kategori: Input · Pola APG: [Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) / [Combobox (select-only)](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) · Prioritas: v1 · Level KMP: L3

## Ringkasan

Select dipakai untuk memilih satu opsi dari daftar yang cukup panjang (sekitar 5–15 opsi), tanpa mengetik. Jika daftarnya sangat panjang atau perlu dicari, pakai Combobox. Jika opsinya sedikit dan perlu terlihat semua, pakai Radio group.

**Urutan pilihan implementasi:**
1. `<select>` native. Paling aman dan aksesibel, dan sudah ramah ponsel.
2. **Customizable select** (`appearance: base-select`). Fitur ini sudah ada di sebagian browser, tetapi belum Baseline per Desember 2026, sehingga dipakai sebagai *progressive enhancement*.
3. Select kustom dengan pola APG "select-only combobox". Dipakai hanya jika opsinya butuh konten kaya (ikon, deskripsi) dan pilihan 2 belum tersedia.

## Anatomi

```
Label
┌──────────────────────────┐
│ Jawa Barat            ▾ │  ← (1) tombol pemicu (combobox)
└──────────────────────────┘
┌──────────────────────────┐
│ ✓ Jawa Barat             │  ← (2) listbox (popup)
│   Jawa Tengah            │  ← (3) option (aktif disorot)
│   Jawa Timur             │
└──────────────────────────┘
```

## State

Pemicu mengikuti state Text field (default/hover/focus/error/disabled). Option punya state: aktif (disorot keyboard/hover), terpilih (✓), dan disabled.

## Keyboard (versi kustom, sesuai APG select-only combobox)

| Tombol | Aksi |
|---|---|
| Enter / Space / ↓ / ↑ / Alt+↓ | Membuka popup |
| ↓ / ↑ | Memindah opsi aktif |
| Home / End | Pindah ke opsi pertama/terakhir |
| Karakter huruf | Lompat ke opsi berawalan huruf itu (*typeahead*) |
| Enter | Memilih opsi aktif dan menutup popup |
| Esc | Menutup popup tanpa mengubah pilihan |
| Tab | Memilih opsi aktif, menutup popup, lalu memindah fokus |

## ARIA & semantik (versi kustom)

- Pemicu: `role="combobox"`, `aria-expanded`, `aria-controls="id-listbox"`, `aria-activedescendant="id-opsi-aktif"`, `aria-labelledby`.
- Popup: `role="listbox"`, setiap opsi `role="option"` + `aria-selected`.
- Fokus DOM **tetap di pemicu**. Opsi aktif ditandai dengan `aria-activedescendant`.

## Token

Memakai token Text field untuk pemicu, ditambah:

| Token | Default |
|---|---|
| `--uu-comp-select-menu-container` | `surface-container` |
| `--uu-comp-select-menu-elevation` | level 2 |
| `--uu-comp-select-option-selected` | `secondary-container` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Menus (exposed dropdown) | Select diwujudkan sebagai text field + menu | <https://m3.material.io/components/menus/overview> |
| Carbon | Dropdown / Select | Membedakan `Select` (native) dan `Dropdown` (kustom) | <https://carbondesignsystem.com/components/dropdown/usage/> |
| Fluent 2 | Dropdown / Select | Juga memisahkan versi native dan kustom | <https://fluent2.microsoft.design/components/web/react/core/dropdown/usage> |
| Spectrum | Picker | Nama "Picker" untuk select kustom | <https://spectrum.adobe.com/page/picker/> |
| Radix / shadcn | Select | Primitif kustom penuh dengan typeahead | <https://www.radix-ui.com/primitives/docs/components/select> |

**Pelajaran:** Sistem yang matang **menyediakan dua jalur**: native untuk kasus umum, kustom untuk kebutuhan khusus. Upskill memakai jalur yang sama, dengan native sebagai default. Challenge KMP tingkat 2 tetap meminta versi kustom supaya pelajar memahami polanya.

## Jebakan umum

- ❌ Fokus DOM dipindah ke setiap opsi, sehingga pembaca layar kehilangan konteks → ✅ `aria-activedescendant`.
- ❌ Popup terpotong `overflow:hidden` induknya → ✅ top layer (Popover API) atau portal.
- ❌ Tidak ada typeahead → ✅ lompat dengan huruf.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Pemicu tertutup/terbuka + daftar opsi | `@carbon/web-components` dropdown (Apache-2.0) | Selisih ≤ 3% |
| 2 | Select kustom penuh | — | Semua tombol di tabel keyboard, `aria-activedescendant`, axe 0 |
| 3 | `<uu-select>` dengan fallback native | — | Progressive enhancement, form-associated, tes |

## Sumber

- WAI-ARIA APG, Select-Only Combobox Example: <https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/>
- WAI-ARIA APG, Listbox Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/listbox/>
- MDN, Customizable select elements: <https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select>
- MDN, Popover API: <https://developer.mozilla.org/en-US/docs/Web/API/Popover_API>
