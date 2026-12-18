# 05 — Design System "Upskill UI"

> Status: Draf v0.1 · Diperbarui 2026-12-12

Upskill UI adalah design system **orisinal** milik platform. Design system ini punya tiga peran:

1. **Identitas visual situs Upskill**: semua halaman platform dibangun dengan Upskill UI.
2. **Contoh solusi**: setiap komponen di [09-inventaris-komponen](09-inventaris-komponen.md) diimplementasikan di Upskill UI sebagai solusi tingkat 3 (Produksi).
3. **Bahan ajar**: cara design system ini dirancang adalah materi J4.

Pendekatannya terinspirasi cara Material 3 mendokumentasikan sistemnya: color roles, state layer, token berlapis, dan spesifikasi per komponen. Nilai, palet, dan gayanya dirancang sendiri.

## 1. Arsitektur token

Token disusun dalam tiga lapis:

```
Lapis 1 — Referensi (ref):    nilai mentah        --uu-ref-teal-40: oklch(0.52 0.09 190)
Lapis 2 — Sistem (sys):       peran/makna          --uu-sys-color-primary: var(--uu-ref-teal-40)
Lapis 3 — Komponen (comp):    pemakaian spesifik   --uu-comp-button-filled-container: var(--uu-sys-color-primary)
```

- Komponen **hanya** boleh membaca token `sys` atau `comp`, tidak boleh membaca `ref`.
- Tema (terang/gelap/kontras tinggi) mengganti lapis `sys`, sedangkan lapis lain tetap.
- Konvensi nama token: `--uu-{lapis}-{kategori}-{peran}[-{varian}][-{state}]`, semuanya huruf kecil dan dipisah tanda hubung.
- Sumber kebenaran token adalah `tokens.json` (format DTCG, Design Tokens Community Group). Berkas ini dikonversi ke CSS custom properties saat build. Mekanisme ini juga diajarkan di J4.9.

## 2. Warna

### 2.1 Palet referensi

Palet dibuat dengan ruang warna **OKLCH** supaya kecerahannya seragam antar-hue. Setiap hue punya 13 tingkat *tone* (0, 10, 20, …, 90, 95, 98, 100).

| Palet | Hue (perkiraan) | Kesan |
|---|---|---|
| `teal` (primary) | 190° | Tenang, teknis, "air laut Nusantara" |
| `amber` (secondary) | 75° | Hangat, semangat belajar |
| `indigo` (tertiary) | 275° | Fokus, untuk aksen kode/sistem |
| `neutral` | 190°, chroma sangat rendah | Permukaan dan teks |
| `neutral-variant` | 190°, chroma rendah | Garis, outline |
| `red` (error) | 25° | Kesalahan |
| `green` (success) | 150° | Sukses/lulus tes |
| `yellow` (warning) | 90° | Peringatan |

Nilai OKLCH final ditetapkan di Fase 1. Penetapannya memakai skrip yang memverifikasi kontras setiap pasangan peran.

### 2.2 Color roles (lapis sistem)

| Peran | Terang (tone) | Gelap (tone) | Dipakai untuk |
|---|---|---|---|
| `primary` / `on-primary` | teal-40 / 100 | teal-80 / 20 | Aksi utama |
| `primary-container` / `on-primary-container` | teal-90 / 10 | teal-30 / 90 | Elemen yang ditekankan secara lembut |
| `secondary` / `on-secondary` | amber-40 / 100 | amber-80 / 20 | Aksi pendukung, sorotan |
| `tertiary` / `on-tertiary` | indigo-40 / 100 | indigo-80 / 20 | Aksen kode, tag teknis |
| `error` / `on-error` (+ container) | red-40 / 100 | red-80 / 20 | Kesalahan |
| `success`, `warning` (+ container) | green/yellow 40 | green/yellow 80 | Hasil tes, peringatan |
| `surface` / `on-surface` | neutral-98 / 10 | neutral-6 / 90 | Latar halaman dan teks |
| `surface-container-{lowest…highest}` | neutral 100 → 90 | neutral 4 → 22 | Lapisan permukaan (pengganti bayangan di mode gelap) |
| `on-surface-variant` | neutral-variant-30 | neutral-variant-80 | Teks sekunder |
| `outline` / `outline-variant` | neutral-variant-50 / 80 | neutral-variant-60 / 30 | Batas, pemisah |
| `inverse-surface` / `inverse-on-surface` | neutral-20 / 95 | neutral-90 / 20 | Snackbar/toast |
| `scrim` | neutral-0 @ 32% | neutral-0 @ 50% | Latar dialog |
| `focus-ring` | indigo-50 | indigo-70 | Indikator fokus |

**Aturan kontras (wajib, diverifikasi di CI):**
- Teks normal pada pasangan `X` / `on-X` minimal **4.5:1**.
- Teks besar (≥ 24px, atau ≥ 18.66px tebal) dan komponen UI non-teks minimal **3:1**.
- Tema kontras tinggi: teks minimal **7:1**.

## 3. Tipografi

- **Font:**
  - Teks: *Plus Jakarta Sans* (OFL), karya desainer Indonesia
  - Kode: *JetBrains Mono* (OFL)

  Kedua font di-self-host dengan subset Latin + Latin Extended, dan memakai `font-display: swap`. Fallback memakai metrik yang disesuaikan (`size-adjust`) untuk menekan CLS.
- **Skala** memakai `clamp()` (fluid) di antara viewport 360px dan 1280px:

| Peran | Ukuran (min → maks) | Tinggi baris | Bobot |
|---|---|---|---|
| `display-lg` | 2.75rem → 4rem | 1.1 | 700 |
| `display-md` | 2.25rem → 3rem | 1.15 | 700 |
| `headline-lg` | 1.75rem → 2.25rem | 1.2 | 700 |
| `headline-md` | 1.5rem → 1.75rem | 1.25 | 650 |
| `title-lg` | 1.25rem → 1.375rem | 1.3 | 600 |
| `title-md` | 1rem → 1.0625rem | 1.4 | 600 |
| `body-lg` | 1.0625rem → 1.125rem | 1.65 | 400 |
| `body-md` | 1rem | 1.6 | 400 |
| `body-sm` | 0.875rem | 1.5 | 400 |
| `label-lg` | 0.9375rem | 1.3 | 600 |
| `label-md` | 0.8125rem | 1.3 | 600 |
| `code` | 0.9em dari induk | 1.6 | 400 |

- Panjang baris prosa: **60–72ch**.
- Teks tidak boleh lebih kecil dari 0.8125rem.

## 4. Spacing & layout

- **Basis 4px.** Skala token: `0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96` px, dengan nama `--uu-sys-space-{nilai}`.
- **Breakpoint** (*window size class*): `compact` < 600px · `medium` 600–839 · `expanded` 840–1199 · `large` 1200–1599 · `xlarge` ≥ 1600.
- Komponen sebaiknya memakai **container query**. Media query hanya dipakai untuk tata letak level halaman.
- Gutter: 16px (compact), 24px (medium ke atas). Lebar konten maksimum 1280px, dan 72ch untuk prosa.

## 5. Shape

| Token | Radius | Contoh |
|---|---|---|
| `shape-none` | 0 | Tabel |
| `shape-xs` | 4px | Chip kecil, tooltip |
| `shape-sm` | 8px | Text field, menu |
| `shape-md` | 12px | Card |
| `shape-lg` | 16px | Dialog, sheet |
| `shape-xl` | 28px | FAB besar, hero card |
| `shape-full` | 9999px | Tombol pil, avatar, switch |

## 6. Elevation

Elevation menyatakan kedalaman lewat **bayangan di mode terang** dan **warna permukaan yang lebih terang di mode gelap**, supaya bayangan tidak hilang di latar gelap.

| Level | Bayangan (terang) | Permukaan (gelap) | Contoh |
|---|---|---|---|
| 0 | none | `surface` | Halaman |
| 1 | kecil | `surface-container-low` | Card |
| 2 | sedang | `surface-container` | Menu, app bar saat di-scroll |
| 3 | besar | `surface-container-high` | Dialog, FAB |
| 4 | sangat besar | `surface-container-highest` | Drag in progress |

## 7. Motion

| Token | Durasi | Easing | Untuk |
|---|---|---|---|
| `motion-short` | 100ms | `standard` | State hover/pressed |
| `motion-medium` | 200ms | `standard` | Expand/collapse |
| `motion-long` | 300ms | `emphasized-decelerate` | Masuk layar (dialog, sheet) |
| `motion-exit` | 200ms | `emphasized-accelerate` | Keluar layar |

- `standard`: `cubic-bezier(0.2, 0, 0, 1)`
- `emphasized-decelerate`: `cubic-bezier(0.05, 0.7, 0.1, 1)`
- `emphasized-accelerate`: `cubic-bezier(0.3, 0, 0.8, 0.15)`

Semua animasi **wajib** punya versi `prefers-reduced-motion: reduce`: durasi 0, atau fade saja tanpa gerak.

## 8. State layer

Interaksi ditandai dengan **lapisan transparan** berwarna `on-*` di atas komponen. Konsep teknik ini diambil dari Material 3 karena terbukti konsisten di semua komponen dan tema.

| State | Opasitas lapisan | Catatan |
|---|---|---|
| Hover | 8% | Hanya jika `@media (hover: hover)` |
| Focus | 10% + **cincin fokus** 2px `focus-ring`, offset 2px | Cincin fokus wajib ada, tidak cukup hanya lapisan |
| Pressed | 10% (+ ripple opsional) | Ripple tidak muncul saat reduced-motion |
| Dragged | 16% | — |
| Disabled | Konten 38%, container 12% | Tetap terbaca dan diberi `aria-disabled`/`disabled` |
| Selected | Memakai container `secondary-container` | — |

Implementasinya memakai pseudo-element `::before` dengan `background: currentColor` dan `opacity` dari token, sehingga warnanya otomatis cocok dengan teks.

## 9. Ikon

- Set ikon open source berlisensi permisif. Kandidat: *Lucide* (ISC) atau *Material Symbols* (Apache-2.0). Pilihannya ditetapkan dengan ADR di Fase 1.
- Ikon di-*inline* sebagai SVG dengan `aria-hidden="true"` jika bersifat dekoratif. Ikon yang berdiri sendiri wajib punya label teks (`aria-label` pada tombol, atau teks tersembunyi secara visual).
- Ukuran 20px (padat), 24px (standar), 40px (ilustratif).

## 10. Aksesibilitas (berlaku untuk semua komponen)

- Kontras sesuai §2.2.
- **Target sentuh** minimal 44×44 CSS px. Batas WCAG 2.2 AA (2.5.8) adalah 24×24, sedangkan Upskill memakai 44 sebagai standar internal.
- **Fokus selalu terlihat** (WCAG 2.4.7) dan tidak tertutup elemen lengket (2.4.11).
- Semua komponen interaktif bisa dioperasikan dengan keyboard, sesuai pola WAI-ARIA APG.
- **HTML native dulu.** Pakai `<button>`, `<dialog>`, `<details>`, dan `<input type=…>` sebelum menulis ARIA sendiri. "No ARIA is better than bad ARIA."
- Informasi tidak boleh disampaikan **hanya** lewat warna.
- Teks bisa diperbesar sampai 200% tanpa ada konten yang hilang. Tata letak tetap bisa dipakai di lebar 320px (*reflow*).

## 11. Tema

| Tema | Pemicu |
|---|---|
| Terang | Default, atau saat pengguna memilihnya |
| Gelap | `prefers-color-scheme: dark`, atau saat pengguna memilihnya |
| Kontras tinggi | `prefers-contrast: more`, atau saat pengguna memilihnya |
| Forced colors | `forced-colors: active`: memakai system colors, dengan border tetap terlihat |

Tema diterapkan lewat atribut `data-theme` pada `<html>`. Skrip kecil yang memblokir render di `<head>` mencegah kedipan tema saat halaman dimuat.

## 12. Dokumentasi komponen

Setiap komponen Upskill UI didokumentasikan dengan [template komponen](templates/komponen.md). Spesifikasi perilakunya mengacu ke [`docs/komponen/`](komponen/).

## Sumber

- Konsep color roles, state layer, dan token berlapis terinspirasi Material Design 3: <https://m3.material.io/foundations/design-tokens/overview>, <https://m3.material.io/foundations/interaction/states/state-layers>
- Format token DTCG: Design Tokens Community Group, <https://www.designtokens.org/>
- OKLCH: MDN, <https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch>
- WCAG 2.2, kriteria 1.4.3, 1.4.11, 2.4.7, 2.4.11, 2.5.8, 1.4.10: <https://www.w3.org/TR/WCAG22/>
- "No ARIA is better than bad ARIA": WAI-ARIA APG, Read Me First, <https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/>
- Plus Jakarta Sans (OFL): <https://github.com/tokotype/PlusJakartaSans>
- JetBrains Mono (OFL): <https://github.com/JetBrains/JetBrainsMono>
- Lucide (ISC): <https://lucide.dev/license>
