# Menu / Dropdown Menu

> Kategori: Navigasi · Pola APG: [Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/), [Menu](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) · Prioritas: v1 · Level KMP: L4

## Ringkasan

Menu menampilkan daftar **aksi** atau pilihan sementara yang dibuka dari sebuah tombol, misalnya "⋮ Lainnya" → Ubah, Duplikat, Hapus. Untuk memilih **nilai** form, pakai Select. Untuk navigasi situs, pakai Navigation. Menu bergaya aplikasi desktop memakai role ARIA `menu`, dan role ini membawa perilaku keyboard tertentu.

## Anatomi

```
[ Lainnya ⋮ ]  (1) tombol pemicu (aria-haspopup, aria-expanded)
┌────────────────────────┐
│ ✎  Ubah        Ctrl+E │ (2) menuitem + (3) pintasan
│ ⧉  Duplikat           │
│ ─────────────────────  │ (4) separator
│ ☐  Tampilkan arsip    │ (5) menuitemcheckbox
│ 🗑  Hapus              │ (6) item destruktif
└────────────────────────┘
```

## State

Item: default, aktif (fokus/hover), disabled, checked (untuk checkbox/radio item). Item yang membuka submenu ditandai ▸.

## Keyboard

| Tombol | Aksi |
|---|---|
| Enter / Space / ↓ (di tombol) | Membuka menu, fokus ke item pertama |
| ↑ (di tombol) | Membuka menu, fokus ke item terakhir |
| ↓ / ↑ | Pindah item (memutar) |
| Home / End | Item pertama/terakhir |
| Karakter | Lompat ke item berawalan huruf itu |
| Enter | Menjalankan item, menutup menu, mengembalikan fokus ke tombol |
| Esc | Menutup menu, fokus ke tombol |
| → / ← | Membuka/menutup submenu |
| Tab | Menutup menu dan melanjutkan tab order |

## ARIA & semantik

- Tombol: `<button aria-haspopup="menu" aria-expanded="false" aria-controls="menu-1">`.
- Menu: `role="menu"` berisi `role="menuitem"`, `menuitemcheckbox`, `menuitemradio`, dan `role="separator"`.
- Fokus pindah ke item, memakai roving tabindex atau `aria-activedescendant`.
- Untuk posisi dan *top layer*, pakai Popover API (`popover`, `popovertarget`) + CSS anchor positioning dengan fallback. Popover sudah menangani "klik di luar untuk menutup" (*light dismiss*).

## Token

| Token | Default |
|---|---|
| `--uu-comp-menu-container` | `surface-container` |
| `--uu-comp-menu-elevation` | level 2 |
| `--uu-comp-menu-shape` | `shape-sm` |
| `--uu-comp-menu-item-height` | 44px |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Menus | Item dengan ikon, pintasan, dan submenu | <https://m3.material.io/components/menus/overview> |
| Carbon | Overflow menu / Menu | Overflow (⋮) untuk aksi tambahan, item danger di bagian bawah | <https://carbondesignsystem.com/components/overflow-menu/usage/> |
| Primer | ActionMenu | Dibangun di atas ActionList, dengan pembagian grup dan aksi destruktif | <https://primer.style/product/components/action-menu/> |
| Atlassian | Dropdown menu | Grup dengan judul, item checkbox dan radio | <https://atlassian.design/components/dropdown-menu> |
| Radix / shadcn | Dropdown Menu | Submenu, item checkbox dan radio, typeahead | <https://www.radix-ui.com/primitives/docs/components/dropdown-menu> |

**Pelajaran:** Konsep "list item" yang dipakai bersama oleh menu, select, dan autocomplete (ActionList di Primer, Command di shadcn) menghemat banyak kode. Upskill tingkat 3 membangun `uu-list-item` lebih dulu, lalu memakainya di Menu, Select, dan Combobox.

## Jebakan umum

- ❌ `role="menu"` untuk navigasi situs → ✅ `<nav>`.
- ❌ Menu terpotong `overflow` induk → ✅ Popover API/top layer.
- ❌ Fokus tidak kembali ke tombol setelah menu ditutup → ✅ kembalikan fokus.
- ❌ Aksi destruktif tanpa konfirmasi atau "urungkan" → ✅ dialog konfirmasi atau toast "Urungkan".

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Menu terbuka dengan ikon, pintasan, separator | `@primer/css` (MIT) atau `@material/web` | Selisih ≤ 3% |
| 2 | Menu button lengkap + submenu | — | Tabel keyboard, fokus kembali, light dismiss, axe 0 |
| 3 | `<uu-menu>` di atas `uu-list-item` | — | Checkbox/radio item, posisi dengan fallback, tes |

## Sumber

- WAI-ARIA APG, Menu Button Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/>
- WAI-ARIA APG, Menu and Menubar Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/menubar/>
- MDN, Popover API: <https://developer.mozilla.org/en-US/docs/Web/API/Popover_API>
- MDN, CSS anchor positioning: <https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning>
