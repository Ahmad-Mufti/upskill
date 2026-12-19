# Kebijakan Keamanan

## Melaporkan kerentanan

Jangan membuka issue publik untuk masalah keamanan. Gunakan **Report a vulnerability** di tab *Security* repository ini (private vulnerability reporting). Kami berusaha menanggapi dalam 7 hari.

## Aturan menjaga repository

- Tidak ada commit langsung ke `main`. Semua perubahan lewat PR yang direview pemilik (lihat `.github/CODEOWNERS`).
- Force-push dan penghapusan `main` dilarang.
- Secret tidak boleh masuk repo. Bila terlanjur, anggap bocor: putar kredensialnya, baru bersihkan riwayat.
- Workflow GitHub Actions memakai izin minimal (`contents: read`) dan tidak menyimpan kredensial checkout.
- Review otomatis oleh Claude (`.github/workflows/claude-review.yml`) hanya memberi komentar dan tidak menyetujui PR. Butuh secret `ANTHROPIC_API_KEY` di Settings → Secrets and variables → Actions. Pemilik tetap yang memutuskan merge.
- Dependabot memperbarui versi action setiap minggu. Review perubahannya seperti PR lain.
- Jangan menambah dependensi atau layanan pihak ketiga tanpa ADR atau persetujuan pemilik.

## Pengaturan GitHub yang harus aktif (oleh pemilik)

Beberapa pengaturan tidak bisa diatur dari dalam repo dan harus diaktifkan manual di Settings:

1. **Default branch** diubah ke `main`.
2. **Branch protection / ruleset** untuk `main`: wajib PR (0 persetujuan selama pemilik tunggal; naikkan ke 1 dan wajibkan review Code Owners saat ada kontributor kedua), konversasi harus selesai, status check `Periksa tautan internal` dan `Pindai secret` wajib lulus, riwayat linear, tanpa force-push, tanpa penghapusan, tanpa daftar bypass.
3. **Ruleset tag** `v*`: tag rilis tidak bisa dihapus atau dipindah (tanpa *Restrict creations*, supaya rilis baru tetap bisa dibuat).
4. **Actions → General**: izin workflow default *Read repository contents*, dan nonaktifkan *Allow GitHub Actions to create and approve pull requests*. Untuk PR dari fork, wajibkan persetujuan sebelum workflow berjalan.
5. **Code security**: aktifkan *Secret scanning*, *Push protection*, *Dependabot alerts*, dan *Private vulnerability reporting*.
6. **Akun pemilik**: wajibkan 2FA dan pakai passkey atau kunci keamanan.
7. Hapus branch lama yang sudah ter-merge.

Status per 2026-12-19: poin 1–5 sudah aktif di repo ini (ruleset `main` dan tag `v*`, secret scanning, push protection, private vulnerability reporting, Dependabot).
