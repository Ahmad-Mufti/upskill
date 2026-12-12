# Alert / Banner / Inline Message (Peringatan)

> Kategori: Feedback · Pola APG: [Alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) · Prioritas: v1 · Level KMP: L2

## Ringkasan

Alert menampilkan pesan **persisten** yang penting tentang suatu konteks:
- **Inline**: di dekat bagian yang bersangkutan, misalnya ringkasan error form.
- **Banner**: di bagian atas halaman, untuk pesan tingkat sistem seperti "Kamu sedang offline".

Untuk pesan singkat yang hilang sendiri, pakai Toast. Untuk pesan yang mewajibkan keputusan, pakai Dialog.

## Anatomi

```
┌─┬────────────────────────────────────────────┬───┐
│▌│ (1)ⓘ (2) Judul singkat                       │ ✕ │ (5)
│▌│      (3) Penjelasan dan apa yang harus dilakukan│   │
│▌│      (4) [Aksi]                             │   │
└─┴────────────────────────────────────────────┴───┘
```

1. **Ikon status**: wajib, membedakan jenis pesan tanpa bergantung pada warna.
2. **Judul**: opsional.
3. **Isi**: wajib.
4. **Aksi**: opsional.
5. **Tombol tutup**: opsional, hanya untuk pesan yang bisa diabaikan.

## Varian

| Varian | Warna | Ikon |
|---|---|---|
| Info | `primary-container` / `tertiary-container` | ⓘ |
| Sukses | `success-container` | ✓ |
| Peringatan | `warning-container` | ⚠ |
| Error | `error-container` | ⛔ |

## ARIA & semantik

- Pesan yang **muncul dinamis** dan mendesak: `role="alert"` (setara `aria-live="assertive"`), dipakai hemat.
- Pesan dinamis yang tidak mendesak: `role="status"` (`aria-live="polite"`).
- Pesan yang **sudah ada saat halaman dimuat**: tidak perlu live region. Pakai heading/landmark biasa.
- Kontainer live region harus **sudah ada di DOM** sebelum isinya diubah. Jika kontainer disisipkan bersamaan dengan isinya, pengumuman bisa terlewat.
- Ringkasan error form: setelah submit gagal, fokus dipindah ke ringkasan (`tabindex="-1"`), dan setiap butir error ditautkan ke kolomnya.

## Token

| Token | Default |
|---|---|
| `--uu-comp-alert-shape` | `shape-sm` |
| `--uu-comp-alert-padding` | 16px |
| `--uu-comp-alert-{varian}-container` / `-on` | Lihat tabel varian |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Carbon | Notification (inline, toast, actionable) | Satu keluarga notifikasi dengan beberapa bentuk | <https://carbondesignsystem.com/components/notification/usage/> |
| Fluent 2 | MessageBar | Pesan di dalam halaman dengan aksi | <https://fluent2.microsoft.design/components/web/react/core/messagebar/usage> |
| Atlassian | Section message & Banner | Memisahkan pesan **bagian** dan pesan **tingkat halaman** | <https://atlassian.design/components/section-message> |
| Spectrum | In-line alert | Pesan di dalam konten, dengan ikon | <https://spectrum.adobe.com/page/in-line-alert/> |
| Primer | Banner | Pesan tingkat halaman atau bagian | <https://primer.style/product/components/banner/> |

**Pelajaran:** Pembedaan **cakupan** pesan (bagian vs halaman vs sementara) lebih penting daripada nama komponennya. Upskill memakai satu komponen `uu-alert` dengan atribut `scope` (`inline`/`banner`). Toast dibuat sebagai komponen terpisah karena perilakunya berbeda.

## Jebakan umum

- ❌ `role="alert"` untuk semua pesan, sehingga pembaca layar "berteriak" terus → ✅ `status` untuk pesan non-kritis.
- ❌ Warna saja → ✅ ikon + teks.
- ❌ Pesan error tanpa solusi → ✅ jelaskan cara memperbaikinya.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Empat varian inline | `@carbon/web-components` notification (Apache-2.0) | Selisih ≤ 2% |
| 2 | Ringkasan error form + banner offline | — | Live region tepat, fokus ke ringkasan, axe 0 |
| 3 | `<uu-alert>` | — | Scope inline/banner, bisa ditutup + diingat, tes |

## Sumber

- WAI-ARIA APG, Alert Pattern: <https://www.w3.org/WAI/ARIA/apg/patterns/alert/>
- MDN, ARIA live regions: <https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions>
- WCAG 2.2, 4.1.3 Status Messages: <https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html>
