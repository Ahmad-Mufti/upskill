# ADR 0014: Uji resmi di repo pelajar dengan workflow Upskill dan bukti bertanda tangan

- **Status:** Diusulkan
- **Tanggal:** 2026-12-25

## Konteks

Pemilik ingin penilaian yang tidak bisa dibobol. Penilai di laptop tidak bisa memenuhi itu ([ADR 0013](0013-aplikasi-desktop-tauri.md) aturan 1), jadi hasil resmi harus berasal dari mesin yang tidak dikuasai pelajar.

Rancangan [ADR 0006](0006-autograder-github-actions.md) masih punya tiga celah:

1. Workflow `upskill-grade.yml` berada di repo pelajar dan bisa diubah.
2. Penilaian memanggil `npm test`, padahal isi perintah itu ditentukan `package.json` milik pelajar.
3. Tes FE berjalan di halaman yang sama dengan kode pelajar, sehingga kode itu bisa mengubah runner atau hasilnya.

Menjalankan kode semua pelajar di repo Upskill menutup celah pertama, tetapi antreannya ditanggung akun Upskill. Ketentuan GitHub Actions juga melarang pemakaian yang tidak terkait proyek di repo tempat Actions berjalan. Upskill v1 tetap tidak punya server ([ADR 0003](0003-tanpa-backend-v1.md)).

## Keputusan

Pengujian resmi berjalan di **repo publik pelajar**, tetapi memakai ***reusable workflow* milik Upskill**, yaitu workflow yang dipanggil dari repo lain tanpa bisa diubah pemanggilnya. Hasilnya ditandatangani dengan ***artifact attestation***, yaitu pernyataan bertanda tangan yang mencatat workflow, repo, dan commit asalnya.

### Alur

1. Pelajar menekan **Ajukan**. Aplikasi membuka formulir issue yang sudah terisi di repo pencatatan `upskill-lulusan`. Isinya lencana, repo, dan commit. Pelajar mengirimnya dengan akun GitHub-nya sendiri.
2. Workflow di `upskill-lulusan` membalas dengan **nomor pengajuan, angka acak (*seed*), dan batas waktu**.
3. Pelajar menjalankan workflow pengajuan di reponya dengan nomor dan seed itu. Workflow tersebut memanggil workflow resmi Upskill.
4. Workflow resmi menguji commit yang diajukan, lalu menandatangani hasilnya.
5. Workflow di `upskill-lulusan` **memeriksa tanda tangan, bukan menjalankan kode pelajar**, lalu mencatat hasilnya.

Tahap soal di antara langkah 4 dan 5 diatur di [ADR 0015](0015-kelulusan-oleh-mesin.md). Tes biasa pada setiap push tetap boleh berjalan, tetapi tidak ditandatangani.

### Syarat bukti diterima

Semua syarat berikut harus terpenuhi:

- Penanda tangannya adalah workflow resmi Upskill, dengan versi yang ada di daftar versi yang masih diterima.
- Workflow berjalan di mesin milik GitHub, bukan *self-hosted runner*.
- Repo dan commit sama dengan yang diajukan, dan pemilik repo sama dengan pengirim issue.
- Nomor pengajuan dan seed cocok, belum pernah dipakai, dan belum lewat batas waktu.

### Aturan keamanan workflow resmi

1. **Menguji dan menandatangani adalah dua job terpisah.** Job penguji tidak punya izin `id-token` dan `attestations`, sehingga kode pelajar tidak bisa meminta tanda tangan.
2. **Hasil dikirim lewat *output* job, bukan artefak atau cache.** Job lain di workflow pelajar berada di run yang sama dan bisa mencoba mengganti artefak.
3. **Kode pelajar berjalan di container terisolasi**: tanpa akses ke Docker milik mesin, tanpa secret, tanpa internet saat dites, serta dengan batas waktu, memori, dan proses.
4. **Perintah tes ditentukan Upskill.** Skrip di `package.json` pelajar tidak dipakai untuk menilai, dan dependensi dipasang tanpa menjalankan skrip pemasangan. Challenge yang butuh pengecualian harus menuliskannya.
5. **Penilai berada di luar proses kode pelajar.** Halaman diperiksa dari luar oleh Playwright, API lewat HTTP, dan fungsi lewat proses terpisah. Hasil yang dilaporkan kode pelajar sendiri tidak dipercaya.
6. **Data uji diacak dari seed**, supaya jawaban yang ditulis khusus untuk contoh tes tidak lolos.
7. **Gangguan mesin tidak dihitung sebagai kegagalan karya.** Bila image, browser, atau container gagal disiapkan, workflow berhenti dengan pesan gangguan dan pelajar bisa mengulang.
8. **Input dari pelajar dianggap berbahaya.** Nilainya divalidasi dan tidak pernah disisipkan langsung ke perintah shell. Aturan ini juga berlaku untuk isi issue di `upskill-lulusan`. Tautan simbolik di karya pelajar ditolak.

Aturan 5 berarti `tests.js` FE dari [ADR 0004](0004-playground-iframe-codemirror.md) tetap dipakai untuk umpan balik di laptop, tetapi pemeriksaan resminya harus dijalankan dari luar halaman. Cara menghindari dua set tes yang berbeda isi ditentukan lewat purwarupa.

### Cadangan

Penilai dikemas sebagai **satu image container** yang tidak bergantung pada GitHub Actions. Bila GitHub mengubah aturan, image yang sama dijalankan di server kecil milik Upskill, dan server itu yang menandatangani hasilnya. Perpindahan itu dicatat lewat ADR baru karena menimbulkan biaya dan kewajiban keamanan.

### Akibat pada ADR lain bila ADR ini diterima

[ADR 0006](0006-autograder-github-actions.md) digantikan sebagian: cara menilai resmi, klaim hasil, dan pernyataan bahwa lencana hanya bukti personal. Bentuk repo latihan dan repo proyek tetap berlaku.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Penilai lokal dengan enkripsi atau tanda tangan | Tanpa internet | Kunci dan programnya ada di laptop pelajar, sehingga bisa dibongkar | Tidak bisa menjadi bukti |
| Workflow di repo pelajar tanpa bukti bertanda tangan (ADR 0006) | Paling sederhana | Workflow dan hasilnya bisa diubah | Tidak memenuhi permintaan pemilik |
| Menjalankan kode semua pelajar di repo Upskill | Workflow dikuasai Upskill | Batas 20 job bersamaan di paket gratis dipakai bersama, dan posisinya terhadap ketentuan GitHub tidak jelas | Diganti pengujian di repo pelajar |
| Server penilai sendiri sejak v1 | Kendali penuh, tidak bergantung pada GitHub | Biaya bulanan, perawatan, dan risiko menjalankan kode tak tepercaya | Disimpan sebagai cadangan |

## Konsekuensi

**Positif:**
- Mengubah aplikasi, tes lokal, atau berkas hasil tidak menghasilkan bukti yang sah.
- Pemakaian Actions untuk menguji kode ditanggung akun setiap pelajar, dan pelajar menguji proyeknya sendiri.
- Siapa pun bisa memeriksa bukti tanpa mempercayai tampilan situs Upskill.
- Tidak perlu server di v1.

**Negatif / biaya:**
- Pelajar wajib punya akun GitHub, repo publik, dan internet saat mengajukan. Pemilik menerima syarat ini.
- Tanda tangan untuk repo publik masuk ke log transparansi publik yang tidak bisa dihapus. Nama repo, termasuk username, ikut tercatat. Aplikasi harus menjelaskannya sebelum pelajar mengirim pengajuan pertama.
- Bila isolasi container bocor, hasil bisa dipalsukan. Ini titik paling rawan dari rancangan ini.
- Tanda tangan membuktikan bahwa **commit ini lolos uji**, bukan siapa yang menulis kodenya.
- `upskill-lulusan` tetap memakai GitHub Actions milik Upskill untuk mencatat pengajuan. Bebannya kecil, tetapi tetap bergantung pada ketentuan GitHub.
- Pengajuan punya lebih banyak langkah daripada menempelkan URL repo.
- Tanpa login, GitHub API dibatasi 60 permintaan per jam per alamat IP. Untuk pertemuan klub dengan satu Wi-Fi, aplikasi menyediakan login GitHub opsional yang hanya membaca data publik, dengan batas 5.000 permintaan per jam per pengguna.

**Yang harus dibuktikan dengan purwarupa sebelum ADR ini diterima:**

Alur jujur harus lolos, dan setiap percobaan curang berikut harus ditolak. [Purwarupa](../../purwarupa/uji-resmi/README.md) dijalankan pada 2026-12-25 di repo Upskill sendiri. Karya jujur diterima dan 18 percobaan curang ditolak. Butir yang dicentang sudah terbukti di sana. Sisanya butuh akun GitHub kedua atau issue sungguhan:

- [x] mengubah berkas hasil atau aplikasi di laptop;
- [x] memakai salinan workflow Upskill yang diubah;
- [x] mengganti `npm test` atau memasang skrip pemasangan;
- [x] kode halaman yang mengubah runner atau melaporkan hasil palsu;
- [x] kode yang mencoba keluar dari container atau membaca token;
- [x] job tambahan yang mengunggah hasil palsu di run yang sama;
- [ ] memakai *self-hosted runner*;
- [x] memakai bukti milik repo lain, commit lain, atau pengajuan lama;
- [ ] menyisipkan perintah lewat judul atau isi issue (pembaca isinya sudah diuji, issue sungguhan belum);
- [ ] memanggil commit dari *fork* Upskill dengan nama repo Upskill;
- [ ] alur jujur dari repo milik akun lain.

**Yang harus dipantau (pemicu evaluasi ulang):**
- Perubahan ketentuan, kuota, atau fitur attestation GitHub.
- Ada cara curang baru yang berhasil.
- Banyak pengajuan gagal karena sebab teknis, bukan karena kode pelajar.

## Sumber

- GitHub, Using artifact attestations and reusable workflows to achieve SLSA v1 Build Level 3: <https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/increase-security-rating>
- GitHub, Artifact attestations (log transparansi untuk repo publik): <https://docs.github.com/en/actions/concepts/security/artifact-attestations>
- `actions/attest` (tersedia untuk repo publik di semua paket GitHub): <https://github.com/actions/attest>
- GitHub, Reusing workflow configurations (runner dan penagihan mengikuti pemanggil): <https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations>
- GitHub CLI, `gh attestation verify`: <https://cli.github.com/manual/gh_attestation_verify>
- GitHub, OpenID Connect reference (`job_workflow_ref`, `runner_environment`): <https://docs.github.com/en/actions/reference/security/oidc>
- GitHub, Terms for Additional Products and Features, bagian Actions: <https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#actions>
- GitHub, Actions limits: <https://docs.github.com/en/actions/reference/limits>
- GitHub, Rate limits for the REST API: <https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api>
