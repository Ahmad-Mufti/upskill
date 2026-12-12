# Checkbox (Kotak Centang)

> Kategori: Input · Pola APG: [Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Checkbox dipakai untuk memilih **nol atau lebih** opsi secara independen, atau untuk satu persetujuan ("Saya setuju…"). Untuk memilih tepat satu dari beberapa opsi, pakai Radio group. Untuk pengaturan yang langsung berlaku tanpa tombol simpan, pakai Switch.

## Anatomi

```
(1)☑ (2) Label yang bisa diklik
     (3) Teks bantuan opsional
```

1. **Kotak**: 18×18px di dalam area sentuh 44×44px. Memiliki tiga keadaan: tidak dicentang, dicentang (✓), dan *indeterminate* (–).
2. **Label**: wajib. Seluruh label ikut menjadi area klik.
3. **Teks bantuan**: opsional.

**Grup checkbox** dibungkus `<fieldset>` + `<legend>`. Checkbox induk "Pilih semua" memakai state indeterminate.

## State

| State | Tampilan |
|---|---|
| Unchecked | Kotak outline `on-surface-variant` |
| Checked | Kotak terisi `primary`, centang `on-primary` |
| Indeterminate | Kotak terisi, tanda strip |
| Hover / Focus / Pressed | State layer berbentuk lingkaran di sekitar kotak. Fokus juga memakai cincin fokus |
| Error | Kotak `error`, pesan di bawah grup |
| Disabled | 38% |

## Keyboard

| Tombol | Aksi |
|---|---|
| Space | Mencentang atau melepas centang |
| Tab | Pindah antar-checkbox (setiap checkbox adalah satu *tab stop*) |

## ARIA & semantik

- Pakai `<input type="checkbox">` native, lalu beri gaya dengan `appearance: none` + pseudo-element, atau sembunyikan secara visual dan gambar kotak dengan CSS. **Jangan** pakai `display: none`, karena checkbox jadi tidak bisa difokus.
- Indeterminate hanya bisa diatur lewat JS (`el.indeterminate = true`). Tidak ada atribut HTML untuk itu.
- Untuk grup: `<fieldset><legend>Pilih topik</legend>…</fieldset>`.

## Token

| Token | Default |
|---|---|
| `--uu-comp-checkbox-size` | 18px |
| `--uu-comp-checkbox-selected-container` / `-icon` | `primary` / `on-primary` |
| `--uu-comp-checkbox-outline` | `on-surface-variant` |
| `--uu-comp-checkbox-shape` | 2px |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Checkbox | Tiga state termasuk indeterminate, state layer bulat | <https://m3.material.io/components/checkbox/overview> |
| Carbon | Checkbox | Grup memakai legend, panduan jelas untuk "pilih semua" | <https://carbondesignsystem.com/components/checkbox/usage/> |
| Atlassian | Checkbox | Indeterminate untuk pemilihan sebagian | <https://atlassian.design/components/checkbox> |
| Radix | Checkbox | Primitif tanpa gaya, dengan state `checked`/`indeterminate` | <https://www.radix-ui.com/primitives/docs/components/checkbox> |

**Pelajaran:** Semua sistem memakai pola tiga state dan grup dengan legend. Yang membedakan mereka hanya gaya visualnya. Upskill memakai input native, karena gratis mendapat semantik, form submit, dan dukungan *forced colors*.

## Jebakan umum

- ❌ `display:none` pada input asli → ✅ sembunyikan secara visual (`appearance:none`, atau teknik *visually-hidden*).
- ❌ Label terpisah yang tidak bisa diklik → ✅ `<label>` membungkus input atau memakai `for`.
- ❌ Checkbox untuk aksi instan (misalnya "Aktifkan mode gelap") → ✅ Switch.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Unchecked/checked/indeterminate × default/focus/disabled | `@fluentui/web-components` (MIT) | Selisih ≤ 2% |
| 2 | Grup + "Pilih semua" | — | Indeterminate tepat, Space berfungsi, axe 0 serius |
| 3 | `<uu-checkbox>` + `<uu-checkbox-group>` | — | Ikut form submit (form-associated custom element), tema, tes |

## Sumber

- WAI-ARIA APG, Checkbox Pattern (termasuk mixed/tri-state): <https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/>
- MDN, `<input type="checkbox">` (properti `indeterminate`): <https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox>
- MDN, `ElementInternals` (form-associated custom elements): <https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals>
