# Panduan Kontribusi

Dokumen ini mengatur cara membuat branch, commit, pull request (PR), dan merge di repository Upskill.

## Branch

| Branch | Fungsi | Aturan |
|---|---|---|
| `main` | Satu-satunya branch jangka panjang. Selalu stabil dan siap dibaca atau dirilis. | Tidak ada commit langsung. Perubahan masuk lewat PR. |
| `<jenis>/<ringkasan>` | Branch kerja berumur pendek, dibuat dari `main`. | Terhapus otomatis setelah di-merge. |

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
- Setiap commit ditandatangani dengan DCO (lihat bagian berikut).

## Tanda tangan DCO

Upskill menerima kontribusi dengan *Developer Certificate of Origin* (DCO), bukan perjanjian kontributor (CLA), sesuai [ADR 0009](docs/adr/0009-lisensi.md). DCO adalah pernyataan singkat bahwa kamu berhak mengirimkan perubahan itu dengan lisensi repository ini. Teks lengkapnya ada di <https://developercertificate.org/>.

Caranya, tambahkan `-s` setiap kali membuat commit:

```bash
git commit -s -m "Tambah spesifikasi komponen Dialog"
```

Git akan menambahkan baris `Signed-off-by: Nama Kamu <email@kamu>` di akhir pesan commit. Email di baris itu harus sama dengan email penulis commit. Kalau tidak ingin email pribadimu terlihat publik, pakai alamat *noreply* dari GitHub (Settings → Emails) sebagai `user.email` di Git.

CI menjalankan pemeriksaan `Periksa DCO` di setiap PR. Kalau ada commit yang lupa ditandatangani:

- untuk commit terakhir: `git commit --amend --no-edit -s`;
- untuk semua commit di branch kerja: `git rebase --signoff origin/main`;
- lalu push ulang branch kerja dengan `git push --force-with-lease`. Force-push hanya boleh ke branch kerjamu sendiri, tidak pernah ke `main`.

Pengecualian, hanya untuk PR dari branch di repository ini:

- **Dependabot:** bot tidak bisa memberi pernyataan DCO.
- **Commit sesi AI** (penulis `noreply@anthropic.com`): AI tidak bisa memberi pernyataan hukum, dan tidak boleh menandatangani atas nama siapa pun. Pemilik yang meminta perubahan itu bertanggung jawab atasnya, dan menambahkan baris `Signed-off-by` miliknya di pesan commit saat *squash merge*.

PR dari fork tidak mendapat pengecualian ini.

## Pull request

1. Buat branch kerja dari `main` terbaru.
2. Push, lalu buka PR ke `main`. Judul PR mengikuti gaya pesan commit.
3. Isi deskripsi PR: ringkasan, daftar perubahan, dan hal yang perlu direview.
4. PR berukuran kecil dan satu topik. PR besar dipecah.
5. Selama pemilik masih satu orang, PR tidak wajib disetujui (0 persetujuan), karena GitHub tidak mengizinkan penulis PR menyetujui PR-nya sendiri. Pemilik tetap membaca perubahan sebelum merge. Saat ada kontributor kedua, ruleset dinaikkan menjadi 1 persetujuan dengan review Code Owners.
6. Perubahan keputusan teknis wajib disertai ADR baru.
7. Pengecekan CI `Periksa tautan internal`, `Pindai secret`, dan `Periksa DCO` wajib hijau. GitHub menolak merge selama ketiganya belum lulus.
8. Semua percakapan review harus ditandai selesai (*resolved*) sebelum merge.

## Merge

- **Squash and merge** adalah satu-satunya cara merge ke `main`. Semua commit di PR digabung menjadi satu commit, sehingga riwayat `main` berisi satu commit per PR.
- Ruleset `main` menolak *merge commit* dan *rebase merge*, dan mewajibkan riwayat linear. PR blueprint awal (#1) memakai merge commit karena digabung sebelum aturan ini berlaku.
- Dilarang force-push ke `main`.
- Branch kerja terhapus otomatis setelah merge (*Automatically delete head branches*).

## Tag dan rilis

- Rilis diberi tag `vMAJOR.MINOR.PATCH` (SemVer) pada `main`, misalnya `v1.0.0`.
- Catatan rilis ditulis di `CHANGELOG.md` dan GitHub Releases.
- Fase 0–7 memakai tag pratinjau seperti `v0.x.0`.

## Perlindungan branch dan keamanan

Daftar pengaturan GitHub yang wajib aktif (branch protection, ruleset tag, secret scanning, 2FA, dan lainnya) ada di [`SECURITY.md`](SECURITY.md). Berkas `.github/CODEOWNERS` menandai pemilik sebagai peninjau setiap berkas. Review Code Owners belum diwajibkan selama pemilik masih satu orang. CI memeriksa tautan internal dan memindai pola secret di setiap PR.
