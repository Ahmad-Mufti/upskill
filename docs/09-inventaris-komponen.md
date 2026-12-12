# 09 — Inventaris Komponen UI (Standar Industri, Skala 1:1)

> Status: Draf v0.1 · Diperbarui 2026-12-12

Permintaan pemilik: komponen UI Upskill harus **setara 1:1** dengan komponen yang dipakai perusahaan-perusahaan dengan design system terbaik. Dokumen ini menerjemahkan permintaan itu menjadi dua hal yang bisa diukur:

1. **Cakupan 1:1.** Inventaris Upskill memuat komponen-komponen yang menjadi standar di design system papan atas.
2. **Kualitas 1:1.** Setiap komponen bisa di-*recreate* sampai setara, dengan bukti dari tes otomatis: visual regression, skenario keyboard, dan axe. Lihat [ADR 0008](adr/0008-recreate-1-1-visual-regression.md).

## 1. Design system rujukan

| Sistem | Perusahaan | Dokumentasi | Paket kode open source | Lisensi kode | Dipakai untuk render referensi 1:1? |
|---|---|---|---|---|---|
| Material 3 | Google | <https://m3.material.io/components> | `@material/web` (Material Web Components) | Apache-2.0 | ✅ Ya. Catatan: sejak Juni 2024 MWC berstatus *maintenance mode*, jadi dipakai sebagai referensi visual yang "dibekukan" |
| Fluent 2 | Microsoft | <https://fluent2.microsoft.design/> | `@fluentui/web-components`, `@fluentui/react-components` | MIT | ✅ Ya |
| Carbon | IBM | <https://carbondesignsystem.com/> | `@carbon/web-components`, `@carbon/styles` | Apache-2.0 | ✅ Ya |
| Primer | GitHub | <https://primer.style/> | `@primer/css` (maintenance mode/KTLO), `@primer/react` | MIT | ✅ Ya |
| Spectrum | Adobe | <https://spectrum.adobe.com/> | Spectrum Web Components, React Spectrum | Perlu diverifikasi per paket (React Spectrum: Apache-2.0) | ⏳ Setelah lisensinya diverifikasi |
| Atlassian Design System | Atlassian | <https://atlassian.design/components> | `@atlaskit/*` | Perlu diverifikasi per paket | ⏳ Rujukan tautan sampai lisensinya jelas |
| Polaris | Shopify | <https://polaris.shopify.com/> | Polaris (React / web components) | Lisensi khusus Shopify. Cek ketentuannya | ❌ Rujukan tautan saja |
| Human Interface Guidelines | Apple | <https://developer.apple.com/design/human-interface-guidelines/> | — (bukan pustaka web) | — | ❌ Rujukan prinsip dan pola |
| Radix Primitives / shadcn/ui | WorkOS / komunitas | <https://www.radix-ui.com/primitives>, <https://ui.shadcn.com/> | `@radix-ui/*`, kode shadcn | MIT | ✅ Ya, untuk perilaku. Visual shadcn dipakai sebagai referensi gaya "modern minimal" |

**Standar perilaku dan aksesibilitas:** WAI-ARIA Authoring Practices Guide (APG), <https://www.w3.org/WAI/ARIA/apg/patterns/>.
**Pemetaan lintas sistem:** The Component Gallery, <https://component.gallery/components/>. Situs ini mengumpulkan sekitar 60 jenis komponen dari puluhan design system dan menjadi titik awal inventaris di bawah.

> Status lisensi diperiksa Desember 2026. Sebelum menyiapkan render referensi untuk sebuah komponen, **baca ulang berkas LICENSE paket di versi yang dipakai**, lalu catat versi dan lisensinya di spesifikasi komponen itu.

## 2. Aturan inventaris

- Komponen masuk inventaris jika ada di **mayoritas** sistem rujukan, atau termasuk pola resmi APG.
- Nama kanonis memakai bahasa Inggris (supaya cocok dengan dunia kerja), dengan nama Indonesia sebagai alias.
- Setiap komponen punya: kategori, pola APG (jika ada), prioritas (`v1` atau `lanjut`), dan level challenge KMP.
- Spesifikasi lengkap ada di `docs/komponen/<slug>.md`, ditulis dengan [template komponen](templates/komponen.md).

## 3. Inventaris

Legenda: **P** = prioritas (`v1` / `lanjut`) · **L** = level KMP tingkat 2 (L1–L5) · **Spek** = tautan spesifikasi (✅ sudah ditulis, ⏳ menyusul lewat skill `spesifikasi-komponen` di Fase 5).

### 3.1 Aksi

| Komponen | Alias | Pola APG | P | L | Spek |
|---|---|---|---|---|---|
| Button | Tombol | [button](https://www.w3.org/WAI/ARIA/apg/patterns/button/) | v1 | L2 | ✅ [button](komponen/button.md) |
| Icon button | Tombol ikon | button | v1 | L2 | ✅ [icon-button](komponen/icon-button.md) |
| Toggle button | Tombol aktif/nonaktif | button (`aria-pressed`) | lanjut | L2 | ⏳ |
| Segmented control / Button group | Kontrol tersegmen | radio group / toolbar | lanjut | L3 | ⏳ |
| Split button | Tombol dengan menu | button + [menu-button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) | lanjut | L3 | ⏳ |
| FAB | Tombol aksi melayang | button | lanjut | L2 | ⏳ |
| Link | Tautan | [link](https://www.w3.org/WAI/ARIA/apg/patterns/link/) | lanjut | L1 | ⏳ |

### 3.2 Input & form

| Komponen | Alias | Pola APG | P | L | Spek |
|---|---|---|---|---|---|
| Text field | Kolom teks | — (native `input`) | v1 | L2 | ✅ [text-field](komponen/text-field.md) |
| Textarea | Area teks | — (native) | lanjut | L1 | ⏳ |
| Checkbox | Kotak centang | [checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) | v1 | L2 | ✅ [checkbox](komponen/checkbox.md) |
| Radio group | Grup radio | [radio](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) | v1 | L2 | ✅ [radio-group](komponen/radio-group.md) |
| Switch | Sakelar | [switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) | v1 | L2 | ✅ [switch](komponen/switch.md) |
| Select | Daftar pilihan | [listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) / native `select` | v1 | L3 | ✅ [select](komponen/select.md) |
| Combobox / Autocomplete | Kolom isian dengan saran | [combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) | v1 | L4 | ✅ [combobox](komponen/combobox.md) |
| Slider | Penggeser | [slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/) | v1 | L3 | ✅ [slider](komponen/slider.md) |
| Number stepper | Pengatur angka | [spinbutton](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/) | lanjut | L3 | ⏳ |
| Search field | Kolom cari | combobox / `search` landmark | lanjut | L3 | ⏳ |
| Date picker | Pemilih tanggal | [dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) + [grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) | lanjut (FE-028) | L4 | ⏳ |
| Time picker | Pemilih waktu | spinbutton / listbox | lanjut | L4 | ⏳ |
| File upload / Dropzone | Unggah berkas | — (native `input[type=file]`) | lanjut | L3 | ⏳ |
| OTP / PIN input | Kolom kode | — | lanjut | L3 | ⏳ |
| Color picker | Pemilih warna | slider + grid | lanjut | L5 | ⏳ |
| Rating | Penilaian | radio | lanjut (FE-014) | L2 | ⏳ |
| Form field (label, bantuan, error) | Kolom berlabel | — | v1 (bagian dari text-field) | L2 | ↪ text-field |

### 3.3 Navigasi

| Komponen | Alias | Pola APG | P | L | Spek |
|---|---|---|---|---|---|
| Header / Top app bar | Bilah atas | [landmarks](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/) | lanjut | L2 | ⏳ |
| Navigation rail / Drawer / Sidebar | Navigasi samping | landmarks + [disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) | v1 | L3 | ✅ [navigation](komponen/navigation.md) |
| Bottom navigation | Navigasi bawah | landmarks | v1 (bagian dari navigation) | L2 | ↪ navigation |
| Tabs | Tab | [tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) | v1 | L3 | ✅ [tabs](komponen/tabs.md) |
| Breadcrumbs | Jejak navigasi | [breadcrumb](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) | lanjut | L1 | ⏳ |
| Pagination | Paginasi | — (nav + link) | lanjut | L2 | ⏳ |
| Stepper | Penanda langkah | — | lanjut | L3 | ⏳ |
| Menu / Dropdown menu | Menu | [menu-button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) | v1 | L4 | ✅ [menu](komponen/menu.md) |
| Context menu | Menu konteks | [menu](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) | lanjut | L4 | ⏳ |
| Command palette | Palet perintah | combobox + dialog | lanjut | L5 | ⏳ |
| Tree view | Daftar bertingkat | [treeview](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) | lanjut | L5 | ⏳ |
| Skip link | Tautan lompat | — | lanjut | L1 | ⏳ |
| Table of contents | Daftar isi | landmarks | lanjut | L2 | ⏳ |

### 3.4 Overlay & wadah

| Komponen | Alias | Pola APG | P | L | Spek |
|---|---|---|---|---|---|
| Card | Kartu | — | v1 | L1 | ✅ [card](komponen/card.md) |
| Accordion | Akordeon | [accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) | v1 | L2 | ✅ [accordion](komponen/accordion.md) |
| Dialog / Modal | Dialog | [dialog-modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [alertdialog](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/) | v1 | L3 | ✅ [dialog](komponen/dialog.md) |
| Sheet (samping/bawah) | Panel geser | dialog | lanjut | L3 | ⏳ |
| Popover | Popover | dialog (non-modal) / Popover API | lanjut | L3 | ⏳ |
| Tooltip | Tooltip | [tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) | v1 | L3 | ✅ [tooltip](komponen/tooltip.md) |
| Hover card | Kartu melayang | — | lanjut | L3 | ⏳ |
| Divider | Pemisah | — (`hr`/`separator`) | lanjut | L1 | ⏳ |
| Carousel | Galeri geser | [carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) | lanjut (FE-029) | L4 | ⏳ |
| Split pane | Panel terbagi | [windowsplitter](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/) | lanjut | L4 | ⏳ |
| Scroll area | Area gulir | — | lanjut | L2 | ⏳ |

### 3.5 Feedback

| Komponen | Alias | Pola APG | P | L | Spek |
|---|---|---|---|---|---|
| Alert / Banner / Inline message | Peringatan | [alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) | v1 | L2 | ✅ [alert](komponen/alert.md) |
| Toast / Snackbar | Notifikasi singkat | live region (`status`/`alert`) | v1 | L3 | ✅ [toast](komponen/toast.md) |
| Progress (linear/circular) | Indikator progres | `progressbar` / [meter](https://www.w3.org/WAI/ARIA/apg/patterns/meter/) | v1 | L2 | ✅ [progress](komponen/progress.md) |
| Spinner | Indikator memuat | `progressbar` (indeterminate) | v1 (bagian dari progress) | L1 | ↪ progress |
| Skeleton | Kerangka muat | — (`aria-busy`) | lanjut | L2 | ⏳ |
| Empty state | Keadaan kosong | — | lanjut | L1 | ⏳ |
| Badge | Penanda angka | — | lanjut | L1 | ⏳ |
| Notification center | Pusat notifikasi | dialog + [feed](https://www.w3.org/WAI/ARIA/apg/patterns/feed/) | lanjut | L4 | ⏳ |

### 3.6 Tampilan data

| Komponen | Alias | Pola APG | P | L | Spek |
|---|---|---|---|---|---|
| Data table | Tabel data | [table](https://www.w3.org/WAI/ARIA/apg/patterns/table/) / [grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) | v1 | L4 | ✅ [data-table](komponen/data-table.md) |
| List | Daftar | [listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) (jika bisa dipilih) | lanjut | L2 | ⏳ |
| Avatar / Avatar group | Avatar | — | lanjut | L1 | ⏳ |
| Chip / Tag | Label kecil | button / checkbox (tergantung jenis) | v1 | L2 | ✅ [chip](komponen/chip.md) |
| Calendar | Kalender | grid | lanjut | L4 | ⏳ |
| Timeline | Linimasa | — (list) | lanjut | L2 | ⏳ |
| Stat / KPI card | Kartu statistik | — | lanjut (FE-030) | L2 | ⏳ |
| Code block | Blok kode | — | lanjut | L2 | ⏳ |
| Kbd | Tombol keyboard | — (`kbd`) | lanjut | L1 | ⏳ |
| Description list | Daftar deskripsi | — (`dl`) | lanjut | L1 | ⏳ |

### 3.7 Pola halaman

| Pola | Isi | P | Challenge |
|---|---|---|---|
| Login / Daftar | Form, error, show password, passkey (lanjut) | lanjut | KMP-pola-login |
| Onboarding | Stepper, progress, lewati | lanjut | — |
| Halaman pengaturan | Grup form, switch, simpan otomatis vs tombol simpan | lanjut | — |
| Pencarian berfaset | Kolom cari, filter (chip/checkbox), hasil, paginasi | lanjut | — |
| Tabel harga | Kartu paket, toggle bulanan/tahunan | v1 | FE-004 |
| App shell dashboard | Navigasi adaptif, header, konten grid | v1 | FE-030 |

**Ringkasan:** sekitar 60 entri. **20 komponen prioritas v1** sudah punya spesifikasi lengkap:

button, icon-button, text-field, checkbox, radio-group, switch, select, combobox, slider, tabs, navigation, menu, card, accordion, dialog, tooltip, alert, toast, progress, data-table.

Chip ditambahkan sebagai komponen ke-21, karena dipakai luas di filter.

## 4. Matriks keberadaan lintas sistem (komponen v1)

✓ = sistem itu mendokumentasikan komponen setara (nama bisa berbeda, lihat kolom spesifikasi). Matriks ini disusun dari dokumentasi publik masing-masing sistem. Tautan langsung per sistem ada di setiap spesifikasi komponen, dan **wajib dicek oleh link checker di CI**.

| Komponen | M3 | Fluent 2 | Carbon | Primer | Spectrum | Atlassian | Polaris | Apple HIG | Radix/shadcn |
|---|---|---|---|---|---|---|---|---|---|
| Button | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Icon button | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Text field | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Checkbox | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — (macOS) | ✓ |
| Radio group | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| Switch / Toggle | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ | ✓ |
| Select | ✓ (menu) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (pop-up button) | ✓ |
| Combobox | ✓ (search/menu) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| Slider | ✓ | ✓ | ✓ | — | ✓ | ✓ | ✓ | ✓ | ✓ |
| Tabs | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (tab bar) | ✓ |
| Navigation (rail/drawer/sidebar/bottom) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Menu | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Card | ✓ | ✓ | ✓ (tile) | — | ✓ | — | ✓ | — | ✓ |
| Accordion | — (list/expansion) | ✓ | ✓ | — | ✓ | — | ✓ (collapsible) | — (disclosure) | ✓ |
| Dialog | ✓ | ✓ | ✓ (modal) | ✓ | ✓ | ✓ | ✓ | ✓ (alert/sheet) | ✓ |
| Tooltip | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (help tag) | ✓ |
| Alert / Banner | ✓ (banner) | ✓ (message bar) | ✓ (notification) | ✓ (flash/banner) | ✓ (in-line alert) | ✓ (section message, banner) | ✓ (banner) | ✓ (alert) | ✓ |
| Toast / Snackbar | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (flag) | ✓ | — | ✓ |
| Progress | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Data table | — | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| Chip / Tag | ✓ | ✓ | ✓ | ✓ (label/token) | ✓ | ✓ | ✓ | — | ✓ (badge) |

> Sel "—" berarti tidak ditemukan komponen setara yang terdokumentasi saat riset awal. Matriks ini diverifikasi ulang saat menulis atau memperbarui setiap spesifikasi.

## 5. Recreate 1:1: cara mengukurnya

1. **Referensi.** Untuk sistem dengan lisensi permisif (§1), komponen di-render dari paket resminya, dengan versi dikunci, di halaman uji standar. Halaman uji memakai ukuran viewport, font, dan state yang sudah ditetapkan.
2. **Skenario.** Setiap state (default, hover, focus-visible, pressed, disabled, error, dsb.) diambil screenshot-nya.
3. **Hasil pelajar.** Komponen pelajar di-render di halaman uji yang sama.
4. **Perbandingan.** Playwright `toHaveScreenshot` membandingkan piksel dengan toleransi `maxDiffPixelRatio` per komponen (default 0,02). Toleransi ini perlu karena anti-aliasing font berbeda di tiap lingkungan.
5. **Perilaku.** Skenario keyboard dan ARIA dari APG dijalankan, ditambah axe.
6. **Hasil.** Pelajar mendapat laporan per state berisi gambar *diff*.

**Batasan dan etika:**
- Hanya untuk **latihan**. Pelajar tidak memakai identitas visual perusahaan untuk produk mereka.
- **Logo, merek dagang, ikon berhak cipta, dan font berlisensi tertutup tidak disalin.** Jika referensi memakai font proprietary, misalnya Segoe UI, halaman uji memakai fallback berlisensi terbuka di kedua sisi.
- Atribusi paket dan lisensi ditampilkan di halaman challenge.

## 6. Urutan pengerjaan Fase 5

1. Fondasi Upskill UI (token, state layer).
2. Button → Icon button → Text field → Checkbox → Radio → Switch (fondasi interaksi).
3. Card → Chip → Alert → Progress → Tooltip (tampilan).
4. Tabs → Accordion → Dialog → Toast (pola APG inti).
5. Select → Menu → Combobox → Slider (pola APG kompleks).
6. Navigation → Data table (komposisi).

## Sumber

- WAI-ARIA Authoring Practices Guide, Patterns: <https://www.w3.org/WAI/ARIA/apg/patterns/>
- The Component Gallery: <https://component.gallery/components/>
- Material Web, status *maintenance mode*: <https://github.com/material-components/material-web/discussions/5642>
- Carbon, lisensi Apache-2.0: <https://github.com/carbon-design-system/carbon>
- Primer CSS, lisensi MIT dan status KTLO: <https://github.com/primer/css>
- Fluent UI Web Components, lisensi MIT: <https://www.npmjs.com/package/@fluentui/web-components>
- Radix Primitives: <https://www.radix-ui.com/primitives>. shadcn/ui: <https://ui.shadcn.com/>
- Playwright, visual comparisons: <https://playwright.dev/docs/test-snapshots>
