# Radio Group (Grup Radio)

> Kategori: Input · Pola APG: [Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Radio group dipakai untuk memilih **tepat satu** dari 2–7 opsi yang sebaiknya terlihat semuanya. Untuk opsi yang lebih banyak, pakai Select. Untuk pilihan ya/tidak yang langsung berlaku, pakai Switch.

## Anatomi

```
(1) Legend: Metode pengiriman
(2)◉ (3) Reguler — 3–5 hari
   ○     Kilat — 1 hari
   ○     Ambil di toko
```

1. **Legend**: wajib, menjelaskan pertanyaannya.
2. **Lingkaran radio**: 20px, dengan titik di tengah saat terpilih.
3. **Label**: bisa diklik, dengan deskripsi opsional.

## State

Sama seperti Checkbox: selected/unselected × default/hover/focus/pressed/disabled/error.

## Keyboard

| Tombol | Aksi |
|---|---|
| Tab | Masuk ke grup. Fokus jatuh ke opsi yang terpilih, atau ke opsi pertama jika belum ada yang terpilih. Grup hanya punya **satu tab stop** |
| ↓ / → | Pindah ke opsi berikutnya **dan memilihnya** (memutar ke awal setelah opsi terakhir) |
| ↑ / ← | Pindah ke opsi sebelumnya dan memilihnya |
| Space | Memilih opsi yang sedang fokus (jika belum terpilih) |

## ARIA & semantik

- Pakai input native: `<fieldset><legend>…</legend><input type="radio" name="kirim" …></fieldset>`. Atribut `name` yang sama otomatis memberi perilaku tombol panah seperti di bagian Keyboard.
- Implementasi kustom (`role="radiogroup"` + `role="radio"` + `aria-checked`) baru dipakai jika ada alasan kuat. Jika dipakai, implementasinya wajib memakai *roving tabindex*.

## Token

| Token | Default |
|---|---|
| `--uu-comp-radio-size` | 20px |
| `--uu-comp-radio-selected` | `primary` |
| `--uu-comp-radio-unselected` | `on-surface-variant` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Radio button | State layer bulat, anjuran agar opsi saling eksklusif dan jelas | <https://m3.material.io/components/radio-button/overview> |
| Carbon | Radio button | Grup vertikal sebagai default, dengan opsi default terpilih bila memungkinkan | <https://carbondesignsystem.com/components/radio-button/usage/> |
| Atlassian | Radio | Grup dengan label dan pesan validasi | <https://atlassian.design/components/radio> |
| Radix | Radio Group | Primitif dengan roving focus | <https://www.radix-ui.com/primitives/docs/components/radio-group> |

**Pelajaran:** Ada perdebatan soal **pilihan default**. Memilihkan default mempercepat isian, tetapi bisa memaksakan pilihan. Upskill memilih default hanya jika ada opsi yang jelas paling aman dan umum. Jika tidak, tidak ada yang terpilih, dan validasi meminta pengguna memilih.

## Jebakan umum

- ❌ Setiap radio menjadi tab stop sendiri → ✅ satu tab stop per grup (didapat gratis dari `name` yang sama).
- ❌ Tanpa legend → ✅ `fieldset` + `legend`.
- ❌ Radio dipakai untuk aksi (misalnya radio yang langsung memuat halaman lain) → ✅ link atau tabs.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Selected/unselected × default/focus/disabled | `@carbon/web-components` (Apache-2.0) | Selisih ≤ 2% |
| 2 | Grup lengkap dengan validasi | — | Panah memindahkan pilihan, satu tab stop, axe 0 serius |
| 3 | `<uu-radio-group>` form-associated | — | Nilai ikut form, tema, tes |

## Sumber

- WAI-ARIA APG, Radio Group Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/radio/>
- MDN, `<input type="radio">`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio>
- WAI Forms Tutorial, Grouping Controls: <https://www.w3.org/WAI/tutorials/forms/grouping/>
