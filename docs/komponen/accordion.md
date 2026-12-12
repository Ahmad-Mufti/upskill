# Accordion (Akordeon)

> Kategori: Wadah · Pola APG: [Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Accordion adalah sekumpulan bagian yang bisa dibuka dan ditutup secara vertikal, seperti FAQ, filter, atau pengaturan lanjutan. Accordion tepat dipakai jika pengguna hanya butuh **sebagian** konten. Jika semua konten penting, tampilkan saja semuanya.

## Anatomi

```
┌────────────────────────────────────┐
│ (1) Bagaimana cara mendaftar?   ▾ (2)│  ← header: heading + button
├────────────────────────────────────┤
│ (3) Panel berisi jawaban…          │
└────────────────────────────────────┘
│ Apakah gratis?                  ▸ │
```

## State

Header: tertutup/terbuka × default/hover/focus. Ikon chevron berputar saat dibuka (tanpa animasi jika reduced-motion).

## Keyboard

| Tombol | Aksi |
|---|---|
| Enter / Space | Membuka atau menutup bagian |
| Tab | Pindah antar-header dan ke isi panel yang terbuka |
| ↓ / ↑ / Home / End | Opsional menurut APG, untuk berpindah antar-header |

## ARIA & semantik

**Pilihan 1 (disarankan untuk kasus sederhana):** `<details name="faq"><summary>…</summary>…</details>`. Atribut `name` yang sama membuat hanya satu bagian terbuka dalam satu waktu (*exclusive accordion*). Tanpa JavaScript, pencarian halaman (Ctrl+F) bisa menemukan teks di dalam bagian tertutup dan otomatis membukanya.

**Pilihan 2 (pola APG, kontrol penuh):** `<h3><button aria-expanded="false" aria-controls="p1">…</button></h3>` + `<div id="p1" role="region" aria-labelledby="…" hidden>`. Untuk mempertahankan pencarian halaman, panel tertutup bisa memakai `hidden="until-found"`.

## Token

| Token | Default |
|---|---|
| `--uu-comp-accordion-header-height` | 56px |
| `--uu-comp-accordion-divider` | `outline-variant` |
| `--uu-comp-accordion-icon` | `on-surface-variant` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Carbon | Accordion | Ikon chevron bisa diletakkan di awal atau akhir | <https://carbondesignsystem.com/components/accordion/usage/> |
| Fluent 2 | Accordion | Mendukung satu atau banyak bagian terbuka | <https://fluent2.microsoft.design/components/web/react/core/accordion/usage> |
| Spectrum | Accordion | Kepadatan bervariasi | <https://spectrum.adobe.com/page/accordion/> |
| Radix / shadcn | Accordion | Tipe `single`/`multiple`, `collapsible` | <https://ui.shadcn.com/docs/components/accordion> |
| Apple HIG | Disclosure controls | Segitiga pembuka untuk menampilkan detail | <https://developer.apple.com/design/human-interface-guidelines/disclosure-controls> |

**Pelajaran:** Sistem modern menyediakan opsi `single` atau `multiple`. Web platform sekarang menyediakan hal yang sama secara native lewat `<details name>`. Upskill mengajarkan versi native lebih dulu (FE-009), lalu versi APG untuk kebutuhan animasi dan kontrol.

## Jebakan umum

- ❌ Header berupa `<div onclick>` → ✅ `<button>` di dalam heading.
- ❌ Animasi tinggi dengan JS yang patah-patah → ✅ `interpolate-size: allow-keywords` / `::details-content` bila didukung, dengan fallback tanpa animasi.
- ❌ Konten penting disembunyikan di accordion → ✅ tampilkan.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | 3 bagian, satu terbuka | `@carbon/web-components` (Apache-2.0) | Selisih ≤ 2% |
| 2 | Versi APG + `hidden="until-found"` | — | ARIA lengkap, Ctrl+F membuka bagian, axe 0 |
| 3 | `<uu-accordion>` single/multiple | — | Animasi sopan, tes |

## Sumber

- WAI-ARIA APG, Accordion Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/accordion/>
- MDN, `<details>` (atribut `name`): <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details>
- MDN, `hidden="until-found"`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/hidden>
