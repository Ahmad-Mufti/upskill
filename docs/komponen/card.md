# Card (Kartu)

> Kategori: Wadah · Pola APG: — · Prioritas: v1 · Level KMP: L1

## Ringkasan

Card mengelompokkan konten dan aksi tentang **satu subjek**, misalnya satu challenge, satu produk, atau satu artikel. Card bukan komponen interaktif dengan sendirinya. Interaksinya berasal dari link atau tombol di dalamnya.

## Anatomi

```
┌──────────────────────────────┐
│ (1) media (gambar 16:9)      │
├──────────────────────────────┤
│ (2) eyebrow: L2 · Frontend   │
│ (3) Judul Challenge          │  ← link utama (area klik meluas)
│ (4) Deskripsi singkat…       │
│ (5) [chip] [chip]            │
│ (6)               [Aksi ⋮]   │
└──────────────────────────────┘
```

## Varian

| Varian | Tampilan | Kapan dipakai |
|---|---|---|
| Elevated | Bayangan level 1 | Di atas latar polos |
| Filled | `surface-container-highest` | Kontras lembut, banyak kartu |
| Outlined | Outline `outline-variant` | Daftar padat, mode gelap |

## State (kartu yang bisa diklik)

Hover (state layer + elevasi naik 1 level), focus-visible (cincin fokus di **seluruh kartu**), pressed, dragged (opsional).

## Keyboard & semantik

- **Pola "link meluas"** (*block link*): judul ditulis sebagai `<a>`, lalu `a::after { content:""; position:absolute; inset:0 }` membuat seluruh kartu bisa diklik. Tombol aksi sekunder di dalam kartu diberi `position: relative; z-index: 1` supaya tetap bisa diklik terpisah.
- **Jangan** membungkus seluruh kartu dengan `<a>` jika di dalamnya ada tombol atau link lain, karena elemen interaktif tidak boleh bersarang. Membungkus seluruh kartu juga membuat pembaca layar membacakan semua isinya sebagai satu nama link yang panjang.
- Daftar kartu ditulis sebagai `<ul>` dengan `<li>`, dan setiap kartu diberi heading dengan level yang tepat.
- Gambar dekoratif memakai `alt=""`. Gambar yang bermakna memakai `alt` deskriptif.

## Token

| Token | Default |
|---|---|
| `--uu-comp-card-shape` | `shape-md` |
| `--uu-comp-card-padding` | 16px |
| `--uu-comp-card-elevated-container` | `surface-container-low` + elevasi 1 |
| `--uu-comp-card-outlined-outline` | `outline-variant` |

## Responsif

Grid kartu memakai `grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr))`. Isi kartu memakai **container query**, sehingga kartu di kolom sempit otomatis berubah dari tata letak horizontal ke vertikal.

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Cards | Tiga varian (elevated, filled, outlined) | <https://m3.material.io/components/cards/overview> |
| Carbon | Tile | "Tile" yang bisa dipilih, diklik, atau dibuka | <https://carbondesignsystem.com/components/tile/usage/> |
| Spectrum | Cards | Varian untuk galeri aset, dengan pratinjau | <https://spectrum.adobe.com/page/cards/> |
| Polaris | Card | Wadah bagian di panel admin | <https://polaris.shopify.com/> |
| shadcn/ui | Card | Komposisi Header/Content/Footer | <https://ui.shadcn.com/docs/components/card> |

**Pelajaran:** Masalah tersulit card bukan tampilannya, melainkan **area klik dan semantik**. Upskill menetapkan pola "link meluas" sebagai standar untuk kartu katalog challenge dan menjelaskannya di artikel J4.6.

## Jebakan umum

- ❌ `<a>` membungkus seluruh kartu yang juga berisi tombol → ✅ link meluas pada judul.
- ❌ Kartu dengan `onclick` pada `<div>` → ✅ link/tombol asli.
- ❌ Tinggi kartu tidak rata di grid → ✅ `display:grid` + `grid-template-rows: subgrid` (bila didukung) atau flex column.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Tiga varian, default/hover/focus | `@carbon/web-components` tile (Apache-2.0) | Selisih ≤ 2% |
| 2 | Grid kartu katalog dengan link meluas + tombol sekunder | — | Klik kartu = buka judul, tombol tetap terpisah, axe 0 |
| 3 | `<uu-card>` + container query | — | Tata letak adaptif, tema, tes |

## Sumber

- Inclusive Components, "Cards" (Heydon Pickering): <https://inclusive-components.design/cards/>
- HTML Standard, konten interaktif tidak boleh bersarang di `a`: <https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element>
- MDN, CSS container queries: <https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries>
