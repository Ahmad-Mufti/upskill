# Kebijakan Keamanan

## Melaporkan kerentanan

Jangan membuka issue publik untuk masalah keamanan. Gunakan **Report a vulnerability** di tab *Security* repository ini (private vulnerability reporting). Kami berusaha menanggapi dalam 7 hari.

## Aturan menjaga repository

- Tidak ada commit langsung ke `main`. Semua perubahan lewat PR dan di-merge oleh pemilik dengan *squash merge* (lihat `CONTRIBUTING.md` dan `.github/CODEOWNERS`).
- Force-push dan penghapusan `main` dilarang.
- Secret tidak boleh masuk repo. Bila terlanjur, anggap bocor: putar kredensialnya, baru bersihkan riwayat.
- Workflow GitHub Actions memakai izin minimal (`contents: read`) dan tidak menyimpan kredensial checkout.
- Tidak ada secret di repo ini dan tidak ada workflow yang memakai kredensial API. Review dan merge dilakukan oleh pemilik, dibantu sesi Claude atas permintaan pemilik. Jika nanti menambahkan secret, pakai kunci khusus dengan batas pengeluaran dan batasi workflow ke PR dari repo ini.
- Dependabot memperbarui versi action setiap minggu. Review perubahannya seperti PR lain.
- Jangan menambah dependensi atau layanan pihak ketiga tanpa ADR atau persetujuan pemilik.

## Pengaturan GitHub yang harus aktif (oleh pemilik)

Beberapa pengaturan tidak bisa diatur dari dalam repo dan harus diaktifkan manual di Settings:

1. **Default branch** diubah ke `main`.
2. **Branch protection / ruleset** untuk `main`: wajib PR (0 persetujuan selama pemilik tunggal; naikkan ke 1 dan wajibkan review Code Owners saat ada kontributor kedua), percakapan harus selesai, status check `Periksa tautan internal`, `Pindai secret`, dan `Periksa DCO` wajib lulus, riwayat linear, hanya *squash merge*, tanpa force-push, tanpa penghapusan, tanpa daftar bypass.
3. **Ruleset tag** `v*`: tag rilis tidak bisa dihapus atau dipindah (tanpa *Restrict creations*, supaya rilis baru tetap bisa dibuat).
4. **Actions → General**: izin workflow default *Read repository contents*, dan nonaktifkan *Allow GitHub Actions to create and approve pull requests*. Untuk PR dari fork, wajibkan persetujuan sebelum workflow berjalan.
5. **Code security**: aktifkan *Secret scanning*, *Push protection*, *Dependabot alerts*, dan *Private vulnerability reporting*.
6. **Akun pemilik**: wajibkan 2FA dan pakai passkey atau kunci keamanan.
7. **Pull Requests** di Settings → General: hanya *Allow squash merging* yang aktif, dan *Automatically delete head branches* dinyalakan.

Status per 2026-12-20: poin 1–7 sudah aktif.

- Poin 1–3, 5, dan 7 diperiksa lewat API GitHub: ruleset `main` (hanya *squash merge*, tiga status check wajib termasuk `Periksa DCO`), ruleset tag `v*`, secret scanning, push protection, private vulnerability reporting, Dependabot, dan branch terhapus otomatis setelah merge.
- Poin 4 dan 6 diperiksa pemilik lewat terminal dan Settings, karena tidak bisa dibaca dari luar: izin workflow *read*, Actions tidak bisa menyetujui PR, persetujuan untuk PR dari fork, serta 2FA dan passkey.
