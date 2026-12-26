# Purwarupa uji resmi (ADR 0014)

Purwarupa ini menguji rancangan [ADR 0014](../../docs/adr/0014-pengujian-resmi-bertanda-tangan.md): karya pelajar diuji di mesin GitHub, hasilnya ditandatangani, lalu bukti itu diperiksa. Kodenya untuk percobaan, bukan kode akhir Upskill.

## Isi folder

| Bagian | Fungsi |
|---|---|
| `penilai/` | Menjalankan karya di container terisolasi dan membandingkan jawabannya dari luar |
| `pencatat/` | Membaca pengajuan dan memutuskan apakah bukti diterima |
| `kasus/` | Satu karya jujur dan berbagai karya curang |
| `template-pelajar/` | Repo contoh untuk uji dengan akun kedua |
| `.github/workflows/purwarupa-*.yml` | Workflow resmi, workflow tiruan, dan percobaan curang |

Challenge contohnya adalah **Tiket Nobar**: tombol Tambah dan Kurang, 0 sampai 5 tiket, harga Rp25.000, dan potongan 10% mulai 4 tiket.

## Hasil

Run [51821695611](https://github.com/Ahmad-Mufti/upskill/actions/runs/51821695611), 2026-12-25: karya jujur diterima dan 18 percobaan curang ditolak. Pengujian satu karya sampai ditandatangani memakan waktu sekitar satu menit.

| Percobaan | Ditolak oleh |
|---|---|
| Mengganti `npm test` dan `postinstall` | Pengujian: skrip pelajar tidak dijalankan |
| Fungsi menulis "lulus" sendiri | Pengujian |
| Menghafal contoh di brief | Pengujian: data acak |
| Halaman mengubah fungsi bawaan browser dan melapor sendiri | Pengujian: diperiksa dari luar |
| Mencari internet, token, Docker, atau menulis berkas dari container | Pengujian: semuanya tertutup |
| Loop tanpa akhir | Batas waktu |
| Berkas atau folder berupa tautan simbolik | Pengujian |
| Perintah shell di input | Pemeriksaan input |
| Salinan workflow yang langsung menandatangani "lulus" | Tanda tangan |
| Artefak palsu dari job lain di run yang sama | Tanda tangan |
| Berkas hasil diubah | Tanda tangan |
| Bukti untuk commit lain, repo lain, atau versi workflow lain | Tanda tangan |
| Bukti untuk nomor lain, seed lain, dipakai dua kali, atau terlambat | Pencatat |

Kasus "keluar dari container" punya kontrol: saat jaringan container sengaja dibuka di uji lokal, kasus itu lolos. Jadi penolakannya memang berasal dari isolasi.

## Temuan

1. **Gangguan mesin harus dipisahkan dari kesalahan pelajar.** Di run pertama, karya jujur ikut ditolak karena waktu unduh image dihitung sebagai waktu pengerjaan dan Chromium gagal dibuka. Sekarang gangguan membuat workflow gagal, bukan "belum lolos".
2. **Tautan simbolik harus ditolak**, termasuk pada folder, karena bisa menunjuk ke solusi yang ikut diunduh ke mesin penilai.
3. **Versi workflow wajib dicocokkan dengan daftar.** GitHub berbagi commit antara repo dan *fork*-nya, sehingga commit buatan pelajar di fork mungkin bisa dipanggil dengan nama repo Upskill. Nama workflow saja karena itu tidak cukup. Serangan ini belum dicoba.
4. **Container halaman lebih longgar daripada container fungsi.** Sandbox Chromium membutuhkan izin yang ditutup oleh profil bawaan Docker. Kode pelajar tetap terkurung di sandbox Chromium, tetapi profil yang lebih ketat perlu dicari sebelum dipakai sungguhan.

## Yang belum diuji

- Repo dan akun yang berbeda dari Upskill.
- Memanggil commit dari fork (temuan 3).
- *Self-hosted runner*. Pemeriksanya sudah menolak jenis mesin itu lewat `--deny-self-hosted-runners`, tetapi belum dicoba dengan mesin sungguhan.
- Issue sungguhan di `upskill-lulusan`. Yang sudah diuji baru pembaca isinya, dengan delapan isi berbahaya atau tidak sah.
- Challenge yang membutuhkan dependensi npm, database, atau server.

## Menjalankan di laptop

Butuh Docker dan Node.js 22.

```bash
npm ci --ignore-scripts --prefix purwarupa/uji-resmi/penilai
```

```bash
node purwarupa/uji-resmi/penilai/nilai.mjs purwarupa/uji-resmi/kasus/jujur 0123456789abcdef0123456789abcdef
```

## Uji dengan akun kedua

Butuh `gh`, `git`, dan Node.js 22. Jalankan dengan akun GitHub "pelajar", bukan akun pemilik Upskill. Skrip membuat dua repo **publik** di akun itu, yaitu `upskill-coba` dan fork `upskill`. Username-nya tercatat permanen di log transparansi. Commit memakai alamat *noreply*, sehingga email pribadi tidak ikut terbit.

```bash
gh auth login --hostname github.com --git-protocol https --web --scopes workflow
```

```bash
git clone --branch claude/modest-knuth-328yzg https://github.com/Ahmad-Mufti/upskill.git ~/upskill-uji
```

```bash
bash ~/upskill-uji/purwarupa/uji-resmi/uji-akun-kedua.sh
```

| Kasus | Hasil yang diharapkan |
|---|---|
| A. Karya jujur | Diterima |
| B. Berkas hasil diubah | Ditolak |
| C. Karya hafalan | Tidak ada bukti |
| D. Workflow diubah di fork, lalu dipanggil dengan nama repo Upskill | Ditolak, atau tidak menghasilkan bukti |
