# Panduan Kontribusi

Dokumen ini mengatur cara membuat branch, commit, pull request (PR), dan merge di repository Upskill.

## Branch

| Branch | Fungsi | Aturan |
|---|---|---|
| `main` | Satu-satunya branch jangka panjang. Selalu stabil dan siap dibaca atau dirilis. | Tidak ada commit langsung. Perubahan masuk lewat PR. |
| `<jenis>/<ringkasan>` | Branch kerja berumur pendek, dibuat dari `main`. | Dihapus setelah di-merge. |

Jenis branch kerja:

- `docs/` untuk dokumen blueprint, ADR, dan template. Contoh: `docs/tambah-spesifikasi-dialog`.
- `konten/` untuk challenge, artikel, dan studi kasus (Fase 2+). Contoh: `konten/fe-001-landing-page`.
- `fitur/` untuk fitur situs atau platform (Fase 1+). Contoh: `fitur/progress-store`.
- `perbaikan/` untuk memperbaiki bug atau salah ketik. Contoh: `perbaikan/tautan-rusak-di-docs-04`.
- `chore/` untuk CI, dependensi, dan konfigurasi. Contoh: `chore/workflow-validasi-tautan`.
- `rilis/` hanya untuk persiapan rilis. Contoh: `rilis/v1.0.0`.

Branch yang dibuat otomatis oleh sesi AI (`claude/...`) boleh dipakai sebagai branch kerja, tetapi tetap mengikuti aturan merge di bawah.

Aturan nama: huruf kecil, kata dipisah tanda hubung, ringkas, dan tanpa tanggal.

## Commit

- Pesan commit dalam Bahasa Indonesia, berbentuk kalimat perintah yang ringkas. Contoh: `Tambah spesifikasi komponen Dialog`.
- Satu commit untuk satu kelompok perubahan yang logis.
- Jangan mengomit secret atau berkas yang dihasilkan otomatis.

## Pull request

1. Buat branch kerja dari `main` terbaru.
2. Push, lalu buka PR ke `main`. Judul PR mengikuti gaya pesan commit.
3. Isi deskripsi PR: ringkasan, daftar perubahan, dan hal yang perlu direview.
4. PR berukuran kecil dan satu topik. PR besar dipecah.
5. Minimal satu persetujuan pemilik sebelum merge. Perubahan keputusan teknis wajib disertai ADR baru.
6. Semua pengecekan CI (bila sudah ada) harus hijau.

## Merge

- **Squash and merge** untuk PR kerja biasa, supaya riwayat `main` satu commit per perubahan.
- **Merge commit** hanya untuk PR yang riwayat commitnya memang perlu dipertahankan, misalnya PR blueprint awal.
- Dilarang force-push ke `main`.
- Setelah merge, hapus branch kerja.

## Tag dan rilis

- Rilis diberi tag `vMAJOR.MINOR.PATCH` (SemVer) pada `main`, misalnya `v1.0.0`.
- Catatan rilis ditulis di `CHANGELOG.md` dan GitHub Releases.
- Fase 0–7 memakai tag pratinjau seperti `v0.x.0`.

## Perlindungan branch dan keamanan

Daftar pengaturan GitHub yang wajib aktif (branch protection, ruleset tag, secret scanning, 2FA, dan lainnya) ada di [`SECURITY.md`](SECURITY.md). Berkas `.github/CODEOWNERS` mewajibkan review pemilik untuk setiap perubahan. CI memeriksa tautan internal dan memindai pola secret di setiap PR.
