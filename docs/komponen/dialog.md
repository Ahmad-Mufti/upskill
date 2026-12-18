# Dialog / Modal

> Kategori: Overlay · Pola APG: [Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [Alert Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/) · Prioritas: v1 · Level KMP: L3

## Ringkasan

Dialog **menginterupsi** pengguna untuk meminta keputusan atau informasi penting, misalnya konfirmasi hapus atau form singkat. Karena menginterupsi, pakai dialog seminimal mungkin. Untuk pesan yang tidak butuh keputusan, pakai Toast atau Alert. Untuk konten panjang, pakai halaman atau Sheet.

## Anatomi

```
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ (1) scrim
░░ ┌──────────────────────────┐ ░░
░░ │ (2) ⚠ Hapus challenge?   │ ░░ (3) judul
░░ │ (4) Progresmu di FE-018  │ ░░
░░ │     akan hilang.         │ ░░
░░ │        (5)[Batal] [Hapus]│ ░░ aksi: utama di kanan
░░ └──────────────────────────┘ ░░
```

1. **Scrim**: menutupi latar, yang menjadi inert.
2. **Ikon**: opsional.
3. **Judul**: wajib, menjadi nama aksesibel.
4. **Isi**: wajib.
5. **Aksi**: 1–3 tombol. Aksi utama ditempatkan paling akhir (kanan), dan aksi destruktif memakai varian danger.

## Varian

| Varian | Kapan dipakai |
|---|---|
| Dialog dasar | Konfirmasi, form pendek |
| Alert dialog | Pesan kritis yang **wajib** direspons. Scrim tidak menutup dialog |
| Full-screen (compact) | Form panjang di ponsel |

## State

Masuk (fade + scale, `motion-long`), terbuka, keluar (`motion-exit`). Pada reduced-motion, hanya fade cepat.

## Keyboard & fokus

| Momen | Perilaku |
|---|---|
| Dibuka | Fokus ke elemen pertama yang masuk akal: tombol yang **paling aman** (Batal) untuk dialog destruktif, atau kolom pertama untuk form |
| Tab / Shift+Tab | Berputar di dalam dialog (fokus terjebak) |
| Esc | Menutup (kecuali alert dialog yang wajib dijawab) |
| Ditutup | Fokus **kembali** ke elemen pemicu |

## ARIA & semantik

- Pakai `<dialog>` + `showModal()`. Dengan begitu kita mendapat gratis: top layer, latar inert, Esc, dan pseudo-element `::backdrop`.
- Nama aksesibel: `aria-labelledby` ke judul. Deskripsi: `aria-describedby` ke isi (untuk dialog pendek).
- Alert dialog: `role="alertdialog"` pada `<dialog>`.
- Kunci scroll latar: `html:has(dialog[open]) { overflow: hidden }`, dengan `scrollbar-gutter: stable` agar halaman tidak bergeser.
- Atribut `closedby="any"` mengizinkan klik di luar untuk menutup, jika didukung browser. Jika tidak, deteksi klik pada `::backdrop` lewat koordinat.

## Token

| Token | Default |
|---|---|
| `--uu-comp-dialog-container` | `surface-container-high` |
| `--uu-comp-dialog-shape` | `shape-lg` |
| `--uu-comp-dialog-max-width` | 560px |
| `--uu-comp-dialog-scrim` | `scrim` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Dialogs | Basic vs full-screen, aksi berupa text button di kanan bawah | <https://m3.material.io/components/dialogs/overview> |
| Carbon | Modal | Ukuran xs–lg, varian "danger" dengan tombol merah | <https://carbondesignsystem.com/components/modal/usage/> |
| Atlassian | Modal dialog | Tombol utama di kanan, dengan panduan teks tombol yang spesifik | <https://atlassian.design/components/modal-dialog> |
| Apple HIG | Alerts / Sheets | Alert hanya untuk informasi kritis, dengan teks tombol yang spesifik | <https://developer.apple.com/design/human-interface-guidelines/alerts> |
| Radix / shadcn | Dialog & Alert Dialog | Memisahkan dua komponen, karena alert dialog tidak boleh ditutup lewat klik luar | <https://www.radix-ui.com/primitives/docs/components/alert-dialog> |

**Pelajaran:** Semua sistem menekankan **teks tombol yang spesifik** ("Hapus", bukan "Ya") dan memisahkan alert dialog. Ada perbedaan soal fokus awal: sebagian memfokuskan aksi utama, sebagian memfokuskan aksi paling aman. Upskill mengikuti saran APG: untuk aksi yang tidak bisa dibatalkan, fokus awal ke aksi paling aman.

## Jebakan umum

- ❌ Dialog `<div>` buatan sendiri tanpa focus trap → ✅ `<dialog>.showModal()`.
- ❌ Fokus tidak kembali ke pemicu → ✅ simpan pemicu, kembalikan fokus saat `close`.
- ❌ Tombol "Ya/Tidak" → ✅ "Hapus/Batal".
- ❌ Dialog di atas dialog → ✅ ubah alurnya.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Dialog konfirmasi + scrim | `@carbon/web-components` modal (Apache-2.0) | Selisih ≤ 2% |
| 2 | Dialog + alert dialog | — | Focus trap, fokus awal tepat, Esc, fokus kembali, latar inert, axe 0 |
| 3 | `<uu-dialog>` + API `confirm()` berbasis Promise | — | Animasi sopan, scroll lock, tes |

## Sumber

- WAI-ARIA APG, Dialog (Modal) Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/>
- WAI-ARIA APG, Alert Dialog Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/>
- MDN, `<dialog>`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog>
- MDN, `closedby`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog#closedby>
