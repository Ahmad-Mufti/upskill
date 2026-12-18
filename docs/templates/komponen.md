<!--
Template spesifikasi komponen Upskill UI.
Salin ke docs/komponen/<slug>.md (spesifikasi perilaku) dan content/komponen/<slug>.mdx (halaman galeri, Fase 5).
Hapus komentar petunjuk ini saat mengisi.
-->

# <Nama Komponen> (<Alias Indonesia, hanya jika lazim>)

> Kategori: <Aksi | Input | Navigasi | Overlay | Feedback | Data> · Pola APG: <tautan atau "—"> · Prioritas: <v1 | lanjut> · Level KMP: L<n>

## Ringkasan

<Satu paragraf: apa komponen ini, kapan dipakai, kapan TIDAK dipakai (sebutkan komponen alternatifnya).>

## Anatomi

```
<diagram ASCII bagian-bagian komponen, diberi nomor>
```

1. **<Bagian>**: <fungsi>. Wajib/opsional.

## Varian & ukuran

| Varian | Kapan dipakai | Penekanan |
|---|---|---|

## State

| State | Tampilan | Catatan |
|---|---|---|
| Default | | |
| Hover | State layer 8% | Hanya `@media (hover: hover)` |
| Focus-visible | Cincin fokus 2px + state layer 10% | Wajib terlihat |
| Pressed | State layer 10% (+ ripple) | |
| Disabled | 38% konten / 12% container | Jelaskan: `disabled` vs `aria-disabled` |
| <state khusus> | | |

## Keyboard

| Tombol | Aksi |
|---|---|

## ARIA & semantik

- Elemen dasar: <native element yang dipakai>
- Role/atribut: <…>
- Nama aksesibel: <dari mana>
- Live region / pengumuman: <jika ada>

## Token

| Token komponen | Nilai default (token sistem) |
|---|---|

## Responsif & sentuh

- <perilaku di compact/medium/expanded; target sentuh ≥ 44px>

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | | | |
| Fluent 2 | | | |
| Carbon | | | |
| Primer | | | |
| <lainnya> | | | |

**Pelajaran:** <2–4 kalimat sintesis: apa yang disepakati semua sistem, apa yang diperdebatkan, dan pilihan Upskill beserta alasannya.>

## Jebakan umum

- ❌ <kesalahan> → ✅ <perbaikan>

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 Tampilan | | <paket@versi (lisensi)> | Selisih piksel ≤ <x>% untuk state: … |
| 2 Perilaku | | — | Skenario keyboard: …; axe 0 serius |
| 3 Produksi | | — | API: …; tema via token; dark mode; tes; dokumentasi |

## Sumber

- WAI-ARIA APG: <tautan>
- <dokumentasi sistem 1>
- <MDN/HTML spec untuk elemen native>
