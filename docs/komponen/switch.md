# Switch (Sakelar)

> Kategori: Input · Pola APG: [Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Switch menyalakan atau mematikan sebuah pengaturan yang **langsung berlaku**, tanpa tombol simpan. Contohnya "Notifikasi email" atau "Mode gelap". Jika pilihan baru berlaku setelah form dikirim, pakai Checkbox.

## Anatomi

```
(1) Label: Notifikasi email          (2)[ ●━━━ ] (3)
```

1. **Label**: menyebut pengaturannya ("Notifikasi email"), **bukan** keadaannya ("Aktif").
2. **Track**: 52×32px.
3. **Handle**: lingkaran yang bergeser, dengan ikon ✓/✕ opsional di dalamnya. Ikon ini membuat status tidak hanya ditunjukkan lewat warna.

## State

| State | Track | Handle |
|---|---|---|
| Off | `surface-container-highest` + outline | `outline`, ukuran kecil |
| On | `primary` | `on-primary`, ukuran besar |
| Hover/Focus/Pressed | State layer di sekitar handle | Saat pressed, handle membesar |
| Disabled | 12% / 38% | — |

## Keyboard

| Tombol | Aksi |
|---|---|
| Space | Membalik status |
| Enter | Membalik status (opsional menurut APG; Upskill mendukungnya) |

## ARIA & semantik

- Pilihan 1: `<button role="switch" aria-checked="false">` dengan label dari `aria-labelledby`.
- Pilihan 2: `<input type="checkbox" role="switch">`. Elemen ini tetap ikut form, dan pembaca layar modern mengumumkannya sebagai "switch".
- Jika perubahan butuh waktu (menyimpan ke server), tampilkan status sementara dan umumkan hasilnya lewat live region. Jika gagal, kembalikan status dan tampilkan pesan.

## Token

| Token | Default |
|---|---|
| `--uu-comp-switch-track-width` / `-height` | 52px / 32px |
| `--uu-comp-switch-selected-track` | `primary` |
| `--uu-comp-switch-selected-handle` | `on-primary` |
| `--uu-comp-switch-unselected-track` | `surface-container-highest` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Switch | Handle membesar saat on, ikon opsional di dalam handle | <https://m3.material.io/components/switch/overview> |
| Carbon | Toggle | Label status on/off opsional ditampilkan di samping | <https://carbondesignsystem.com/components/toggle/usage/> |
| Apple HIG | Toggles | Switch adalah kontrol standar untuk pengaturan iOS | <https://developer.apple.com/design/human-interface-guidelines/toggles> |
| Atlassian | Toggle | Ikon centang/silang di dalam track | <https://atlassian.design/components/toggle> |

**Pelajaran:** Beberapa sistem menambahkan ikon atau teks status, karena warna saja tidak cukup untuk pengguna buta warna atau mode kontras tinggi. Upskill mewajibkan perbedaan posisi + ukuran handle, dan memakai ikon secara default.

## Jebakan umum

- ❌ Label yang berubah "Aktif/Nonaktif" → ✅ label tetap menyebut pengaturannya, status diumumkan oleh `aria-checked`.
- ❌ Switch di dalam form yang butuh tombol Simpan → ✅ checkbox.
- ❌ Animasi geser tetap jalan saat reduced-motion → ✅ transisi instan.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | On/off × default/focus/disabled | `@material/web` (Apache-2.0) | Selisih ≤ 2% |
| 2 | Switch yang menyimpan ke "server" tiruan | — | `aria-checked` tepat, rollback saat gagal, pengumuman live region, axe 0 |
| 3 | `<uu-switch>` | — | Form-associated, tema, tes |

## Sumber

- WAI-ARIA APG, Switch Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/switch/>
- MDN, ARIA `switch` role: <https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/switch_role>
- WCAG 2.2, 1.4.1 Use of Color: <https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html>
