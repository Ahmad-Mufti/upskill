# Combobox / Autocomplete (Kolom Isian dengan Saran)

> Kategori: Input · Pola APG: [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) · Prioritas: v1 · Level KMP: L4

## Ringkasan

Combobox adalah kolom teks yang menampilkan **saran** saat pengguna mengetik. Komponen ini dipakai untuk daftar panjang, misalnya kota, produk, atau pengguna, dan untuk pencarian. Combobox adalah salah satu komponen tersulit karena menggabungkan input, popup, data asinkron, dan aksesibilitas.

Jenis *autocomplete* menurut APG:
- **none**: daftar saran tidak bergantung pada ketikan.
- **list** (paling umum): saran disaring sesuai ketikan.
- **both**: saran disaring, dan teks pertama otomatis dilengkapi di input.

## Anatomi

```
Label
┌────────────────────────────────┐
│ 🔍 band|                    ✕ │ (1) input role=combobox
└────────────────────────────────┘
┌────────────────────────────────┐
│ Bandung                        │ (2) listbox
│ Banda Aceh                     │ (3) option, teks cocok ditebalkan
│ Bandar Lampung                 │
├────────────────────────────────┤
│ 3 hasil                        │ (4) status (live region)
└────────────────────────────────┘
```

## State

- **Input:** sama dengan Text field.
- **Popup:** tertutup, terbuka, *loading* (indikator + teks "Memuat…"), *kosong* ("Tidak ada hasil untuk 'xyz'"), dan *error* (dengan aksi coba lagi).

## Keyboard

| Tombol | Aksi |
|---|---|
| Ketik | Menyaring dan membuka popup |
| ↓ / ↑ | Memindah opsi aktif (membuka popup jika tertutup) |
| Enter | Memilih opsi aktif dan menutup popup |
| Esc | Menutup popup. Jika popup sudah tertutup, mengosongkan input (opsional) |
| Alt+↓ | Membuka popup tanpa memindah opsi aktif |
| Home / End | Memindah kursor di input (bukan memindah opsi) |

## ARIA & semantik

- Input: `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`.
- Popup: `role="listbox"`, dengan `role="option"` dan `aria-selected` di setiap opsi.
- Jumlah hasil dan state kosong diumumkan lewat `role="status"`. Pengumuman di-debounce supaya tidak berisik.

## Rekayasa data (bagian yang sering dilupakan)

- Debounce input 150–300 ms.
- **Batalkan request lama** (`AbortController`) supaya hasil request lama tidak menimpa hasil baru (*race condition*).
- Cache hasil per kata kunci (LRU kecil) di memori.
- Panjang minimal kata kunci, misalnya 2 karakter, untuk sumber data jarak jauh.
- Sorotan teks yang cocok dibuat dengan `<mark>` atau `<strong>`, **tanpa `innerHTML`** untuk data pengguna.

Bagian ini menjadi materi studi kasus [SD-002](../02-katalog-challenge.md#310-system-design--sd).

## Token

Memakai token Text field dan Select.

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Carbon | Combo box (bagian dari Dropdown) | Dropdown yang bisa diketik dan disaring | <https://carbondesignsystem.com/components/dropdown/usage/> |
| Fluent 2 | Combobox | Mendukung freeform (nilai bebas) dan pilih-banyak | <https://fluent2.microsoft.design/components/web/react/core/combobox/usage> |
| Spectrum | Combo box | Menekankan perilaku saat input berisi nilai yang tidak ada di daftar | <https://spectrum.adobe.com/page/combo-box/> |
| Primer | Autocomplete | Menyediakan state loading dan "tambah item baru" | <https://primer.style/product/components/autocomplete/> |
| shadcn/ui | Combobox | Komposisi Popover + Command | <https://ui.shadcn.com/docs/components/combobox> |

**Pelajaran:** Ada dua pertanyaan desain utama: (1) apakah nilai bebas di luar daftar boleh diterima (*freeform*), dan (2) apakah satu atau banyak nilai boleh dipilih. Upskill v1 memakai **list + satu nilai + tanpa freeform**, lalu varian lainnya ditambahkan di tingkat 3.

## Jebakan umum

- ❌ Fokus DOM dipindah ke opsi → ✅ fokus tetap di input, pakai `aria-activedescendant`.
- ❌ Hasil lama menimpa hasil baru → ✅ batalkan request lama, atau abaikan respons yang usang.
- ❌ `innerHTML` untuk menyorot teks yang cocok → ✅ bangun node teks + `<mark>`.
- ❌ Pengumuman jumlah hasil di setiap ketikan → ✅ debounce pengumuman.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Input + popup dengan 5 opsi, satu opsi aktif | `@fluentui/web-components` (MIT) | Selisih ≤ 3% |
| 2 | Data dari API tiruan dengan latensi acak | — | Tabel keyboard lengkap, tidak ada race condition (tes latensi terbalik), status diumumkan, axe 0 |
| 3 | `<uu-combobox>` dengan sumber data pluggable | — | API sinkron/asinkron, freeform opsional, tes |

## Sumber

- WAI-ARIA APG, Combobox Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/combobox/>
- WAI-ARIA APG, Editable Combobox With List Autocomplete: <https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/>
- MDN, `AbortController`: <https://developer.mozilla.org/en-US/docs/Web/API/AbortController>
