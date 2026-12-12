# Slider (Penggeser)

> Kategori: Input · Pola APG: [Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/) · Prioritas: v1 · Level KMP: L3

## Ringkasan

Slider dipakai untuk memilih nilai dari sebuah rentang, ketika **nilai persis kurang penting dibanding rasa relatifnya**, misalnya volume, kecerahan, atau rentang harga. Jika nilai harus persis, sediakan juga kolom angka. Varian dua *thumb* dipakai untuk rentang (min–maks).

## Anatomi

```
Harga maksimum                       Rp150.000 (4)
  (1)━━━━━━━━━━━●(2)─────────────── (3)
  Rp0                          Rp500.000 (5)
```

1. **Track aktif**: `primary`.
2. **Thumb**: area sentuh 44px.
3. **Track tidak aktif**: `secondary-container`.
4. **Label nilai**: selalu terlihat atau muncul saat digeser.
5. **Label min/maks**: opsional.

## State

Thumb: default/hover/focus/pressed (melebar)/disabled. Varian *discrete* menampilkan titik tick.

## Keyboard

| Tombol | Aksi |
|---|---|
| → / ↑ | Menambah satu langkah |
| ← / ↓ | Mengurangi satu langkah |
| Page Up / Page Down | Menambah/mengurangi langkah besar (misalnya 10%) |
| Home / End | Nilai minimum/maksimum |

## ARIA & semantik

- Pertama, pakai `<input type="range">` native, lalu beri gaya dengan pseudo-element vendor (`::-webkit-slider-thumb`, `::-moz-range-thumb`).
- Versi kustom: `role="slider"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, dan **`aria-valuetext`** untuk nilai yang manusiawi ("Rp150.000", bukan "150000").
- Dua thumb: setiap thumb adalah slider tersendiri, dengan label "Harga minimum" dan "Harga maksimum". Thumb tidak boleh saling melewati.

## Token

| Token | Default |
|---|---|
| `--uu-comp-slider-track-height` | 4px (aktif 6px saat pressed) |
| `--uu-comp-slider-thumb-size` | 20px |
| `--uu-comp-slider-active-track` | `primary` |
| `--uu-comp-slider-inactive-track` | `secondary-container` |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Sliders | Varian continuous/discrete/range, dengan label nilai di atas thumb | <https://m3.material.io/components/sliders/overview> |
| Carbon | Slider | Slider **selalu dipasangkan dengan input angka** untuk nilai persis | <https://carbondesignsystem.com/components/slider/usage/> |
| Spectrum | Slider | Mendukung range dan *fill offset* (misalnya mulai dari tengah) | <https://spectrum.adobe.com/page/slider/> |
| Radix | Slider | Primitif multi-thumb | <https://www.radix-ui.com/primitives/docs/components/slider> |

**Pelajaran:** Ide Carbon untuk memasangkan slider dengan input angka menjawab kelemahan utama slider, yaitu sulit memilih nilai persis, terutama dengan motorik halus terbatas. Upskill menjadikannya pola default untuk nilai yang penting.

## Jebakan umum

- ❌ Tanpa `aria-valuetext` sehingga pembaca layar mengucapkan angka mentah → ✅ nilai berformat.
- ❌ Thumb kecil 12px → ✅ area sentuh ≥ 44px.
- ❌ Dua thumb bisa saling melewati → ✅ batasi nilainya.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Continuous + discrete, default/focus | `@material/web` (Apache-2.0) | Selisih ≤ 3% |
| 2 | Slider rentang harga + input angka | — | Semua tombol keyboard, valuetext, thumb tidak saling melewati, axe 0 |
| 3 | `<uu-slider>` + `<uu-range-slider>` | — | Form-associated, tema, tes |

## Sumber

- WAI-ARIA APG, Slider Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/slider/>
- WAI-ARIA APG, Multi-Thumb Slider: <https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/>
- MDN, `<input type="range">`: <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range>
