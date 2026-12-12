# Tabs (Tab)

> Kategori: Navigasi · Pola APG: [Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) · Prioritas: v1 · Level KMP: L3

## Ringkasan

Tabs memisahkan konten **setara** dalam satu konteks menjadi beberapa panel, dan hanya satu panel yang terlihat. Jika setiap "tab" sebenarnya halaman berbeda dengan URL sendiri, pakai **navigasi dengan link** (`<nav>` + `aria-current="page"`), bukan pola tabs ARIA.

## Anatomi

```
┌─────────┬──────────┬────────────┐
│ Profil  │ Aktivitas│ Pengaturan │  (1) tablist  (2) tab
└━━━━━━━━━┴──────────┴────────────┘  (3) indikator aktif
┌──────────────────────────────────┐
│ Isi panel Profil                 │  (4) tabpanel
└──────────────────────────────────┘
```

## Varian

| Varian | Kapan dipakai |
|---|---|
| Primary | Di bawah app bar, memisahkan area utama |
| Secondary | Di dalam konten, sebagai sub-bagian |
| Scrollable | Banyak tab di layar sempit (tablist bisa di-scroll horizontal) |

**Aktivasi otomatis vs manual:** pada aktivasi otomatis, panel berganti saat fokus berpindah. Pola ini cocok jika panel sudah dimuat. Pada aktivasi manual, panel baru berganti saat Enter/Space ditekan. Pola ini cocok jika panel dimuat dari server.

## State

Tab: aktif (indikator + warna `primary`), tidak aktif, hover, focus, disabled.

## Keyboard

| Tombol | Aksi |
|---|---|
| Tab | Masuk ke tab yang aktif. Tab berikutnya keluar ke panel |
| ← / → | Pindah tab (memutar) |
| Home / End | Tab pertama/terakhir |
| Enter / Space | Mengaktifkan (mode manual) |

## ARIA & semantik

- `role="tablist"` (dengan `aria-label` atau `aria-labelledby`) berisi `role="tab"` dengan `aria-selected`, `aria-controls`, dan `tabindex` (0 untuk tab aktif, -1 untuk lainnya; ini *roving tabindex*).
- `role="tabpanel"` dengan `aria-labelledby` ke tab-nya. Panel diberi `tabindex="0"` jika tidak berisi elemen yang bisa difokus.
- Hubungkan tab aktif ke URL (`?tab=aktivitas`) supaya bisa dibagikan, tanpa mengubah pola ARIA-nya.

## Token

| Token | Default |
|---|---|
| `--uu-comp-tabs-height` | 48px |
| `--uu-comp-tabs-active-indicator` | `primary`, tinggi 3px |
| `--uu-comp-tabs-active-label` | `primary` |
| `--uu-comp-tabs-inactive-label` | `on-surface-variant` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Tabs | Primary vs secondary, indikator yang beranimasi | <https://m3.material.io/components/tabs/overview> |
| Carbon | Tabs | Line vs contained, dan panduan untuk mode manual | <https://carbondesignsystem.com/components/tabs/usage/> |
| Primer | UnderlineNav vs TabNav | **Membedakan** navigasi antarhalaman (link) dari tabs di dalam halaman | <https://primer.style/product/components/underline-nav/> |
| Atlassian | Tabs | Panel baru dimuat saat tab dibuka | <https://atlassian.design/components/tabs> |
| Radix | Tabs | `activationMode` automatic/manual | <https://www.radix-ui.com/primitives/docs/components/tabs> |

**Pelajaran:** Pemisahan ala Primer antara **navigasi berbasis URL** dan **tabs dalam halaman** adalah keputusan semantik yang penting dan sering diabaikan. Upskill memakai pemisahan yang sama. Mode aktivasi juga dibuat bisa dikonfigurasi, seperti di Radix.

## Jebakan umum

- ❌ Setiap tab menjadi tab stop → ✅ roving tabindex.
- ❌ Pola tabs ARIA untuk navigasi antarhalaman → ✅ `<nav>` + link.
- ❌ Panel tersembunyi dengan `visibility` tetapi masih bisa difokus → ✅ atribut `hidden`.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Tablist 3 tab, aktif/hover/focus | `@carbon/web-components` (Apache-2.0) | Selisih ≤ 2% |
| 2 | Otomatis & manual + sinkron dengan URL | — | Tabel keyboard, ARIA lengkap, axe 0 |
| 3 | `<uu-tabs>` + varian scrollable | — | Indikator beranimasi (hormati reduced-motion), tes |

## Sumber

- WAI-ARIA APG, Tabs Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/tabs/>
- WAI-ARIA APG, Developing a Keyboard Interface (roving tabindex): <https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/>
