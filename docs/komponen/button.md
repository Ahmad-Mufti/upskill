# Button (Tombol)

> Kategori: Aksi · Pola APG: [Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Button memicu **aksi** di halaman yang sama: menyimpan, mengirim, membuka dialog, dan sejenisnya. Jika hasil kliknya adalah **pindah ke halaman/URL lain**, pakai **Link** (`<a href>`), meskipun tampilannya dibuat seperti tombol. Untuk pilihan aktif/nonaktif, pakai **Toggle button** (`aria-pressed`) atau **Switch**.

## Anatomi

```
┌──────────────────────────────┐
│ (1)[ikon]  (2)Label teks     │ ← (3) container
└──────────────────────────────┘
  (4) state layer (di atas container) · (5) cincin fokus (di luar container)
```

1. **Ikon awal**: opsional, 18–20px, dekoratif (`aria-hidden="true"`).
2. **Label**: wajib, berupa kata kerja yang spesifik ("Simpan perubahan", bukan "OK").
3. **Container**: tinggi 40px (standar), radius `shape-full`, padding horizontal 24px (16px jika ada ikon di sisi itu).
4. **State layer**: lihat [05 §8](../05-design-system.md#8-state-layer).
5. **Cincin fokus**: 2px `focus-ring`, offset 2px.

## Varian & ukuran

| Varian | Kapan dipakai | Penekanan |
|---|---|---|
| Filled | Satu aksi utama per area | Tertinggi |
| Tonal | Aksi penting kedua, atau aksi utama yang lebih tenang | Tinggi |
| Outlined | Aksi sekunder di samping filled | Sedang |
| Text | Aksi ringan (Batal, Pelajari lebih lanjut), di dalam dialog/kartu | Rendah |
| Elevated | Di atas latar bergambar/berpola, supaya terpisah | Sedang |
| Danger (modifier) | Aksi destruktif (Hapus) | Mengikuti varian, warna `error` |

Ukuran: `sm` 32px · `md` 40px (default) · `lg` 48px. Area sentuh minimal 44×44px. Untuk `sm`, area sentuh diperluas dengan pseudo-element transparan.

## State

| State | Tampilan | Catatan |
|---|---|---|
| Default | Sesuai varian | — |
| Hover | State layer 8% `on-*` | Hanya `@media (hover: hover)` |
| Focus-visible | Cincin fokus + layer 10% | Pakai `:focus-visible`, bukan `:focus` |
| Pressed | Layer 10% + ripple dari titik sentuh | Ripple tidak muncul saat `prefers-reduced-motion` |
| Disabled | Container `on-surface` 12%, label 38% | Lihat catatan disabled di bawah |
| Loading | Spinner menggantikan ikon, label tetap ada, `aria-busy="true"` | Lebar tombol tidak berubah (mencegah *layout shift*) |

**Disabled:** atribut `disabled` membuat tombol tidak bisa difokus, sehingga pengguna pembaca layar tidak tahu tombol itu ada. Untuk tombol yang penting, misalnya "Kirim" yang disabled karena form belum lengkap, pertimbangkan `aria-disabled="true"`. Dengan cara ini tombol tetap bisa difokus, klik dicegah lewat JS, dan alasannya dijelaskan.

## Keyboard

| Tombol | Aksi |
|---|---|
| Enter | Mengaktifkan tombol |
| Space | Mengaktifkan tombol (saat tombol dilepas) |
| Tab / Shift+Tab | Fokus pindah ke elemen berikutnya/sebelumnya |

Semua perilaku ini sudah didapat gratis dari elemen `<button>`.

## ARIA & semantik

- **Elemen:** `<button type="button">`, atau `type="submit"` di dalam form. Perhatikan bahwa default `type` adalah `submit`, sumber bug klasik.
- Jangan memakai `<div role="button">`, kecuali benar-benar terpaksa. Jika terpaksa, tambahkan `tabindex="0"` serta handler Enter dan Space.
- **Nama aksesibel:** diambil dari label teks. Ikon dekoratif diberi `aria-hidden`.
- Tombol yang membuka menu/dialog: tambahkan `aria-haspopup` dan `aria-expanded` sesuai pola terkait.

## Token

| Token komponen | Default |
|---|---|
| `--uu-comp-button-height` | 40px |
| `--uu-comp-button-shape` | `--uu-sys-shape-full` |
| `--uu-comp-button-label` | `label-lg` |
| `--uu-comp-button-filled-container` / `-label` | `primary` / `on-primary` |
| `--uu-comp-button-tonal-container` / `-label` | `secondary-container` / `on-secondary-container` |
| `--uu-comp-button-outlined-outline` / `-label` | `outline` / `primary` |
| `--uu-comp-button-text-label` | `primary` |
| `--uu-comp-button-danger-container` / `-label` | `error` / `on-error` |

## Responsif & sentuh

- Di layar compact, tombol aksi utama di bagian bawah form boleh dibuat selebar kontainer.
- Jarak antartombol minimal 8px.

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Buttons (common) | Lima tipe berdasarkan penekanan (elevated, filled, tonal, outlined, text), bentuk pil, state layer | <https://m3.material.io/components/buttons/overview> |
| Fluent 2 | Button | Varian appearance (primary, outline, subtle, transparent) + bentuk (rounded, circular, square), ukuran small/medium/large | <https://fluent2.microsoft.design/components/web/react/core/button/usage> |
| Carbon | Button | Hierarki primary, secondary, tertiary, ghost, danger. Sudut tegas, label rata kiri, ikon di kanan | <https://carbondesignsystem.com/components/button/usage/> |
| Primer | Button | Varian default, primary, invisible, danger. Tombol primary dibatasi satu per tampilan | <https://primer.style/product/components/button/> |
| Atlassian | Button | Appearance default, primary, subtle, warning, danger, plus status loading terpisah | <https://atlassian.design/components/button> |
| Spectrum | Button | Varian accent, primary, secondary, negative, dengan gaya fill/outline | <https://spectrum.adobe.com/page/button/> |
| shadcn/ui | Button | Varian default, secondary, outline, ghost, link, destructive | <https://ui.shadcn.com/docs/components/button> |

**Pelajaran:** Semua sistem sepakat soal **hierarki penekanan**: satu aksi utama, beberapa aksi sekunder, dan aksi ringan. Mereka juga sepakat ada varian **destruktif** yang terpisah. Perbedaannya ada di bentuk (pil vs sudut tegas) dan posisi ikon. Upskill memakai bentuk pil dan state layer ala M3 karena konsisten untuk semua komponen. Dari Primer, Upskill mengambil aturan "maksimal satu filled per area".

## Jebakan umum

- ❌ `<a>` tanpa `href` sebagai tombol → ✅ `<button>`.
- ❌ Tombol di dalam form tanpa `type` (default `submit`) → ✅ tulis `type="button"` secara eksplisit.
- ❌ `outline: none` tanpa pengganti → ✅ cincin fokus `:focus-visible`.
- ❌ Label generik "Klik di sini" → ✅ label yang menyebut aksinya.
- ❌ Spinner menggantikan label, sehingga lebar tombol berubah → ✅ lebar tombol dikunci, dan label disembunyikan secara visual saja.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 Tampilan | Filled, tonal, outlined, text (md) di state default/hover/focus/disabled | `@carbon/web-components` atau `@material/web` (versi dikunci, Apache-2.0) | Selisih piksel ≤ 2% per state |
| 2 Perilaku | Semua varian + loading + `aria-disabled` | — | Enter/Space memicu klik, tombol disabled tidak memicu klik, axe 0 serius |
| 3 Produksi | Web component `<uu-button>` atau fungsi pembangun HTML | — | API varian/ukuran/ikon/loading, tema via token, dark mode, tes, dokumentasi |

## Sumber

- WAI-ARIA APG, Button Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/button/>
- HTML Standard, elemen `button` (atribut `type`, default `submit`): <https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element>
- MDN, `:focus-visible`: <https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible>
- MDN, `aria-disabled`: <https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-disabled>
- Tautan dokumentasi sistem: lihat tabel di atas (diperiksa Desember 2026)
