# Navigation (Rail, Drawer, Bottom Bar, Sidebar)

> Kategori: Navigasi · Pola APG: [Landmark regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/), [Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) · Prioritas: v1 · Level KMP: L3

## Ringkasan

Navigasi utama aplikasi memindahkan pengguna antar-tujuan tingkat atas (3–7 tujuan). Bentuknya **beradaptasi** dengan ukuran layar, tetapi tetap memakai satu markup:

| Ukuran jendela | Bentuk |
|---|---|
| Compact (< 600px) | **Bottom navigation bar** (3–5 tujuan), atau drawer modal dari tombol menu |
| Medium (600–839px) | **Navigation rail** (ikon + label pendek, vertikal di kiri) |
| Expanded (≥ 840px) | Rail, atau **drawer/sidebar standar** yang selalu terlihat (ikon + label + subbagian) |

## Anatomi (drawer/sidebar)

```
┌───────────────────────┐
│ (1) Upskill           │
│ (2)▸ 🏠 Beranda  ◀(3) │  item aktif: indikator + aria-current
│     📚 Jalur          │
│     🧩 Challenge      │
│     ▾ 🎨 Komponen (4) │  grup bisa dilipat
│         Fondasi       │
│ ───────────────────── │
│ (5) ⚙ Pengaturan      │
└───────────────────────┘
```

1. **Header**: logo/judul. 2. **Item tujuan**: ikon + label. 3. **Indikator aktif**. 4. **Grup** (disclosure). 5. **Bagian bawah**: akun/pengaturan.

## State

Item: aktif (container `secondary-container` + label tebal), hover, focus, pressed. Grup: terbuka/tertutup. Drawer modal: terbuka/tertutup.

## Keyboard

| Konteks | Tombol | Aksi |
|---|---|---|
| Item | Tab | Pindah antar-item. Navigasi berupa daftar link, **bukan** menu ARIA |
| Grup | Enter / Space | Membuka/menutup grup |
| Drawer modal | Esc | Menutup. Fokus kembali ke tombol menu |

## ARIA & semantik

- `<nav aria-label="Utama"><ul><li><a href aria-current="page">`. Satu markup dipakai untuk ketiga bentuk, dan tata letaknya diatur dengan CSS (container/media query).
- Grup: `<button aria-expanded aria-controls>` + `<ul hidden>`, atau `<details>/<summary>`.
- Drawer modal di layar kecil memakai `<dialog>` (`showModal()`) supaya fokus terjebak di dalamnya dan latar menjadi inert.
- **Jangan** pakai `role="menu"` untuk navigasi situs. Role menu ditujukan untuk menu aplikasi bergaya desktop.

## Token

| Token | Default |
|---|---|
| `--uu-comp-nav-rail-width` | 80px |
| `--uu-comp-nav-drawer-width` | 280px |
| `--uu-comp-nav-bar-height` | 64px (+ `env(safe-area-inset-bottom)`) |
| `--uu-comp-nav-active-indicator` | `secondary-container` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Navigation bar / rail / drawer | Tiga komponen yang dipilih berdasarkan *window size class* | <https://m3.material.io/components/navigation-rail/overview> |
| Carbon | UI shell (left panel) | Navigasi samping sebagai bagian dari "shell" aplikasi | <https://carbondesignsystem.com/components/UI-shell-left-panel/usage/> |
| Atlassian | Side navigation | Grup, item bersarang, dan panel yang bisa diciutkan | <https://atlassian.design/components/side-navigation> |
| Apple HIG | Tab bars & sidebars | Tab bar di iPhone, sidebar di iPad/Mac | <https://developer.apple.com/design/human-interface-guidelines/sidebars> |
| shadcn/ui | Sidebar | Sidebar yang bisa diciutkan menjadi ikon, dengan state tersimpan | <https://ui.shadcn.com/docs/components/sidebar> |

**Pelajaran:** Semua sistem sepakat bahwa navigasi utama **berubah bentuk sesuai ukuran layar**. Bedanya, M3 dan Apple memecahnya menjadi beberapa komponen, sedangkan Carbon dan shadcn membuat satu sidebar yang bisa diciutkan. Upskill memakai satu markup `<nav>` dengan tiga tata letak, karena lebih mudah dirawat dan dipahami pelajar. Pendekatan ini dilatih di challenge FE-027.

## Jebakan umum

- ❌ `role="menu"` untuk navigasi situs → ✅ `<nav>` + link.
- ❌ Item aktif hanya ditandai warna → ✅ `aria-current="page"` + indikator bentuk.
- ❌ Bottom bar menutupi konten atau *home indicator* iOS → ✅ `padding-bottom` + `env(safe-area-inset-bottom)`.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Rail (medium) + drawer (expanded) | `@material/web` / Carbon UI shell (Apache-2.0) | Selisih ≤ 3% |
| 2 | Satu markup, tiga tata letak + drawer modal | — | `aria-current`, Esc menutup, fokus kembali, axe 0 |
| 3 | `<uu-nav>` dengan data tujuan dari JSON | — | Grup, state ciut tersimpan, tes |

## Sumber

- WAI-ARIA APG, Landmark Regions: <https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/>
- WAI-ARIA APG, Disclosure (Show/Hide) Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/>
- MDN, `aria-current`: <https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current>
- MDN, `env()` (safe area insets): <https://developer.mozilla.org/en-US/docs/Web/CSS/env>
