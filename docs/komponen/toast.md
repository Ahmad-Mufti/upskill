# Toast / Snackbar (Notifikasi Singkat)

> Kategori: Feedback · Pola APG: — (live region) · Prioritas: v1 · Level KMP: L3

## Ringkasan

Toast memberi umpan balik **singkat** tentang aksi yang baru dilakukan, misalnya "Tersimpan" atau "Challenge dihapus · Urungkan". Toast muncul sementara lalu hilang sendiri. Pesan yang wajib dibaca atau butuh keputusan tidak boleh disampaikan lewat toast. Pakai Alert atau Dialog.

## Anatomi

```
┌──────────────────────────────────────────┐
│ (1) Challenge dihapus.   (2)[URUNGKAN] ✕(3)│
└──────────────────────────────────────────┘
```

1. **Pesan**: satu baris, maksimal dua.
2. **Aksi**: opsional, maksimal satu.
3. **Tutup**: opsional.

**Posisi:** bawah tengah di compact, dan bawah kiri atau kanan di layar lebar. Toast tidak boleh menutupi navigasi bawah atau FAB.

## Perilaku waktu

| Aturan | Nilai |
|---|---|
| Durasi default | 5 detik, ditambah sekitar 1 detik per 120 karakter |
| Dengan aksi (Urungkan) | Minimal 8 detik, atau **tidak hilang sampai ditutup**. WCAG 2.2.1 meminta waktu yang cukup |
| Hover/fokus pada toast | **Timer berhenti** |
| Antrian | Satu toast pada satu waktu. Toast berikutnya mengantre |
| Reduced-motion | Muncul dan hilang tanpa gerak |

## ARIA & semantik

- Region toast permanen di DOM: `<section aria-label="Notifikasi" >` berisi kontainer `role="status"` (polite). Toast error yang kritis memakai `role="alert"`.
- **Fokus tidak dipindahkan** ke toast. Pengguna keyboard bisa melompat ke region toast dengan pintasan, misalnya F6 atau Alt+T (opsional, diumumkan).
- Aksi "Urungkan" juga bisa dijalankan lewat pintasan, misalnya Ctrl+Z, karena pengguna pembaca layar mungkin tidak sempat menjangkau tombolnya.
- Pakai Popover API (`popover="manual"`) supaya toast tetap di atas dialog yang terbuka.

## Token

| Token | Default |
|---|---|
| `--uu-comp-toast-container` / `-label` | `inverse-surface` / `inverse-on-surface` |
| `--uu-comp-toast-action` | `inverse-primary` |
| `--uu-comp-toast-shape` | `shape-xs` |
| `--uu-comp-toast-duration` | 5000ms |

## Bagaimana perusahaan melakukannya

| Sistem | Nama | Keputusan desain yang menonjol | Tautan |
|---|---|---|---|
| Material 3 | Snackbar | Maksimal satu aksi, posisi bawah, satu snackbar pada satu waktu | <https://m3.material.io/components/snackbar/overview> |
| Carbon | Notification (toast) | Toast dengan judul, subjudul, dan cap waktu | <https://carbondesignsystem.com/components/notification/usage/> |
| Atlassian | Flag | Muncul di kiri bawah, bisa ditumpuk, tidak hilang otomatis untuk pesan penting | <https://atlassian.design/components/flag> |
| Fluent 2 | Toast | Toaster sebagai kontainer antrian | <https://fluent2.microsoft.design/components/web/react/core/toast/usage> |
| shadcn/ui | Sonner | Tumpukan toast dengan animasi, berbasis pustaka Sonner | <https://ui.shadcn.com/docs/components/sonner> |

**Pelajaran:** Ada dua aliran: **satu toast pada satu waktu** (M3) dan **tumpukan** (Atlassian, Sonner). Tumpukan informatif, tetapi berisik bagi pembaca layar. Upskill memakai antrian satu per satu, lalu menyediakan **riwayat notifikasi** di v2 untuk pesan yang terlewat.

## Jebakan umum

- ❌ Toast hilang dalam 2 detik saat ada tombol Urungkan → ✅ ≥ 8 detik, dan berhenti saat hover/fokus.
- ❌ Region live disisipkan bersamaan dengan pesan → ✅ region sudah ada sejak awal.
- ❌ Informasi penting hanya lewat toast → ✅ alert/dialog.

## Recreate (challenge KMP)

| Tingkat | Target | Referensi visual | Kriteria lulus |
|---|---|---|---|
| 1 | Toast dengan aksi | `@material/web` / Carbon (Apache-2.0) | Selisih ≤ 2% |
| 2 | Antrian + Urungkan | — | Pengumuman polite, timer berhenti saat hover/fokus, axe 0 |
| 3 | API `toast.show({pesan, aksi})` | — | Antrian, pintasan undo, tes |

## Sumber

- MDN, ARIA `status` role: <https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/status_role>
- WCAG 2.2, 2.2.1 Timing Adjustable; 4.1.3 Status Messages: <https://www.w3.org/TR/WCAG22/>
- Sara Soueidan, "Accessible notifications with ARIA Live Regions": <https://www.sarasoueidan.com/blog/accessible-notifications-with-aria-live-regions-part-1/>
