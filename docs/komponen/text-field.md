# Text Field (Kolom Teks)

> Kategori: Input · Pola APG: — (elemen native `input`) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Text field adalah kolom untuk memasukkan teks satu baris: nama, email, kata sandi, angka, atau pencarian. Spesifikasi ini juga mencakup **Form field**, yaitu kerangka label, teks bantuan, dan pesan error yang dipakai ulang oleh komponen input lain. Untuk teks panjang, pakai Textarea. Untuk memilih dari daftar, pakai Select atau Combobox.

## Anatomi

```
(1) Label *
┌─────────────────────────────────────┐
│ (2)🔍  (3) nilai / placeholder  (4)✕ │  ← (5) container
└─────────────────────────────────────┘
(6) Teks bantuan / (7) pesan error            (8) 12/50
```

1. **Label**: wajib dan selalu terlihat. Placeholder tidak menggantikan label.
2. **Ikon awal**: opsional dan dekoratif.
3. **Nilai**: `body-lg`.
4. **Aksi akhir**: opsional, misalnya hapus isi, tampilkan sandi, atau satuan.
5. **Container**: varian *filled* atau *outlined*, tinggi 48px (lebih besar dari tombol, supaya nyaman untuk mengetik).
6. **Teks bantuan**: opsional, ditautkan dengan `aria-describedby`.
7. **Pesan error**: menggantikan teks bantuan saat error. Pesan menjelaskan cara memperbaiki.
8. **Penghitung karakter**: opsional.

## Varian & ukuran

| Varian | Kapan dipakai |
|---|---|
| Outlined (default Upskill) | Form panjang. Batas jelas di latar apa pun |
| Filled | Form pendek di permukaan yang padat |

Penanda wajib/opsional: tandai **yang lebih sedikit** jumlahnya. Jika sebagian besar kolom wajib, tandai kolom yang "(opsional)".

## State

| State | Tampilan | Catatan |
|---|---|---|
| Default | Outline `outline` | — |
| Hover | Outline `on-surface` | — |
| Focus | Outline 2px `primary` + cincin fokus | Label tetap terlihat |
| Terisi | — | — |
| Error | Outline & teks `error`, ikon ⚠, pesan error | `aria-invalid="true"`. Warna bukan satu-satunya penanda |
| Disabled | 38% | Jangan dipakai untuk data yang hanya perlu dibaca. Pakai `readonly` |
| Read-only | Tanpa outline aktif, tetap bisa difokus dan disalin | — |

## Keyboard

Perilaku native. Tambahannya, tombol "hapus isi" bisa difokus, dan setelah ditekan fokus kembali ke input.

## ARIA & semantik

- `<label for="email">Email</label><input id="email" type="email" autocomplete="email" aria-describedby="email-bantuan email-error">`.
- Pakai **`type` yang tepat** (`email`, `tel`, `url`, `number`, `search`, `password`) dan atribut **`autocomplete`** (WCAG 1.3.5) supaya keyboard ponsel dan autofill bekerja.
- `inputmode` untuk angka yang bukan bilangan, misalnya kode OTP (`inputmode="numeric"`).
- Validasi:
  - Pesan error muncul setelah pengguna selesai mengisi (`blur`) atau saat submit, bukan setiap ketikan.
  - Saat submit gagal, fokus dipindah ke kolom pertama yang error, atau ke ringkasan error.
- Tombol tampilkan sandi: `<button aria-pressed>` dengan label "Tampilkan kata sandi".

## Token

| Token | Default |
|---|---|
| `--uu-comp-text-field-height` | 48px |
| `--uu-comp-text-field-shape` | `shape-sm` |
| `--uu-comp-text-field-outline` / `-focus-outline` | `outline` / `primary` |
| `--uu-comp-text-field-error` | `error` |
| `--uu-comp-text-field-label` | `body-sm` (di atas kolom) |

## Responsif & sentuh

- Lebar kolom mencerminkan panjang isi yang wajar. Kode pos, misalnya, cukup 8ch.
- Di layar compact, lebar mengikuti kontainer.
- `font-size` minimal 16px untuk mencegah zoom otomatis di iOS.

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Text fields | Varian filled & outlined, label melayang di dalam kolom | <https://m3.material.io/components/text-fields/overview> |
| Carbon | Text input | Label selalu di atas kolom, gaya bawah bergaris (bottom border) | <https://carbondesignsystem.com/components/text-input/usage/> |
| Atlassian | Text field | Dipisahkan dari Form/Field yang menangani label, pesan, dan validasi | <https://atlassian.design/components/textfield> |
| Spectrum | Text field | Indikator wajib/opsional yang bisa diatur, dan validasi yang jelas | <https://spectrum.adobe.com/page/text-field/> |
| shadcn/ui | Input + Form | Input sederhana dan komposisi Form dengan label/pesan | <https://ui.shadcn.com/docs/components/input> |

**Pelajaran:** Label melayang (M3) hemat ruang, tetapi bisa menyulitkan sebagian pengguna dan membuat placeholder bersaing dengan label. Banyak sistem memilih **label di atas kolom** (Carbon, Atlassian). Upskill juga memilih label di atas kolom karena lebih sederhana dan paling aksesibel. Pemisahan "Field" (label + pesan) dari "Input" (kontrol) ditiru dari Atlassian dan shadcn supaya bisa dipakai ulang oleh Select dan Combobox.

## Jebakan umum

- ❌ Placeholder sebagai label → ✅ label yang terlihat.
- ❌ Error hanya berupa warna merah → ✅ ikon + teks + `aria-invalid`.
- ❌ Validasi agresif setiap ketikan → ✅ validasi saat blur/submit, lalu mengikuti ketikan setelah error pertama.
- ❌ `type="number"` untuk nomor telepon atau kartu → ✅ `type="tel"` atau `inputmode="numeric"`.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Outlined: default/focus/error/disabled | `@carbon/web-components` (Apache-2.0) | Selisih ≤ 2% |
| 2 | Form field lengkap + validasi | — | Label/deskripsi terhubung, fokus ke error saat submit, axe 0 serius |
| 3 | `<uu-field>` + `<uu-text-field>` | — | API label/bantuan/error, tema, tes, dokumentasi |

## Sumber

- HTML Standard, atribut `autocomplete`: <https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill>
- WCAG 2.2, 1.3.5 Identify Input Purpose; 3.3.1 Error Identification; 3.3.3 Error Suggestion: <https://www.w3.org/TR/WCAG22/>
- WAI Forms Tutorial: <https://www.w3.org/WAI/tutorials/forms/>
- MDN, `inputmode`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode>
