# ADR 0013: Jalankan pelatihan lewat aplikasi desktop Tauri, tanpa playground

- **Status:** Diusulkan
- **Tanggal:** 2026-12-25

## Konteks

Pada 2026-12-25 pemilik mengubah arah Upskill: pelatihan dijalankan di laptop pelajar lewat aplikasi yang mudah dipasang, dengan penilai bawaan. Pelajar langsung mencoba di laptopnya, sehingga playground di browser tidak lagi dibutuhkan. Pemilik juga meminta aplikasi yang ringan dan cepat.

Kondisi yang memengaruhi pilihan:

- Pelajar tetap memakai alat sungguhan: editor, Node.js, Git, dan browser kerja, yang dipasang di J0.3 ([ADR 0002](0002-js-ts-end-to-end.md)).
- Materi ditulis dengan Astro + MDX ([ADR 0001](0001-astro-mdx.md)) dan sebaiknya cukup ditulis sekali.
- Progress di localStorage rapuh, terutama di Safari ([ADR 0003](0003-tanpa-backend-v1.md)).
- Pengelola proyek saat ini satu orang.

## Keputusan

Kita akan membuat **aplikasi desktop dengan Tauri 2** sebagai tempat belajar utama. Playground frontend dan SQL di browser tidak dibangun.

### Alur pelajar: Baca, Mulai, Simpan, Ajukan

1. **Baca.** Materi dan brief tampil di aplikasi dan bisa dibaca tanpa internet.
2. **Mulai.** Aplikasi menyalin starter ke repo latihan pelajar, lalu membuka foldernya di editor. Langkah unduh .zip di [ADR 0006](0006-autograder-github-actions.md) tidak diperlukan lagi.
3. **Simpan.** Setiap kali berkas disimpan, tes lokal berjalan dan hasilnya tampil di aplikasi. Pratinjau tampil di browser kerja pelajar. Untuk SQL, aplikasi menampilkan tabel hasil query.
4. **Ajukan.** Tombol ini terbuka setelah semua syarat lencana lolos di laptop. Prosesnya diatur di [ADR 0014](0014-pengujian-resmi-bertanda-tangan.md) dan [ADR 0015](0015-kelulusan-oleh-mesin.md).

Commit dan push tetap dilakukan pelajar sendiri, karena Git adalah bagian dari materi. Aplikasi hanya menunjukkan langkah berikutnya.

### Pembagian tugas

| Bagian | Dibuat dengan |
|---|---|
| Membuka folder, memantau berkas, menyimpan progress, menjalankan proses tes | Rust, sesedikit mungkin, dengan mengutamakan plugin resmi Tauri |
| Tampilan dan materi | Hasil build Astro + TypeScript, dari sumber yang sama dengan situs |
| Tes lokal | Node.js milik pelajar, memakai runner `npm run cek` yang sudah diuji di [ADR 0004](0004-playground-iframe-codemirror.md) |
| Latihan SQL | PGlite untuk Node.js, lalu PostgreSQL, sesuai pembagian di [ADR 0005](0005-sql-playground-browser.md) |
| Pratinjau latihan | Chrome, Firefox, atau Edge milik pelajar |

Rust hanya dipakai pembuat aplikasi. Bahasa yang diajarkan tetap JavaScript dan TypeScript.

### Aturan

1. **Penilai lokal hanya memberi umpan balik.** Pelajar menguasai laptopnya, jadi hasil di laptop selalu bisa diubah. Upskill tidak pernah memakainya sebagai bukti kelulusan.
2. **Logika penilaian tidak ditaruh di aplikasi.** Aplikasi memanggil runner yang juga bisa dijalankan dengan `npm run cek`. Pelajar yang sistem operasinya belum didukung, laptopnya terbatas, atau memakai Codespaces tetap bisa belajar lewat situs dan perintah itu.
3. **Progress disimpan sebagai berkas JSON berversi** di folder data aplikasi. Berkas ditulis ke salinan sementara lalu ditukar, supaya tidak rusak bila laptop mati. Tombol Cadangkan dan Pulihkan dari ADR 0003 tetap ada.
4. **Akses dibuat sesempit mungkin.** Aplikasi hanya membaca dan menulis di folder Upskill serta folder latihan yang dipilih pelajar. Server lokal hanya mendengarkan di `127.0.0.1` dan memakai token acak. Halaman latihan tidak dibuka di jendela aplikasi, sehingga kode pelajar tidak bisa memanggil fungsi Tauri.
5. **Kebutuhan diperiksa di awal.** Bila Node.js, Git, atau editor belum ada, aplikasi menampilkan panduan pemasangannya.
6. **Pembaruan ditandatangani** dengan mekanisme updater Tauri. Kunci privatnya disimpan di luar repo dan punya cadangan, karena kehilangan kunci membuat pengguna lama tidak bisa menerima pembaruan.
7. **Windows dirilis lebih dulu**, lalu macOS dan Linux setelah alurnya stabil.

### Peran situs

Situs di GitHub Pages ([ADR 0011](0011-hosting-github-pages.md)) tetap ada untuk membaca materi, termasuk dari ponsel, dan untuk mengunduh aplikasi. Demo yang hanya memperlihatkan hasil di dalam artikel tetap boleh ada. Yang ditiadakan adalah editor kode di browser.

### Akibat pada ADR lain bila ADR ini diterima

- [ADR 0004](0004-playground-iframe-codemirror.md): digantikan. Runner dan hasil uji `npm run cek` diteruskan oleh ADR ini.
- [ADR 0005](0005-sql-playground-browser.md): digantikan sebagian. Playground SQL dihapus, sedangkan PGlite untuk Node.js tetap dipakai.
- [ADR 0003](0003-tanpa-backend-v1.md): digantikan sebagian. Tempat utama progress pindah dari localStorage ke berkas di laptop. Prinsip tanpa backend tetap berlaku.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Electron | Seluruhnya JavaScript, mesin browser seragam di semua sistem operasi | Membawa mesin browser sendiri, sehingga unduhan dan memorinya lebih besar serta harus rutin diperbarui | Bertentangan dengan permintaan aplikasi yang ringan |
| Aplikasi native penuh (Rust atau C++) | Kendali penuh atas performa | Tampilan materi harus dibangun dari nol dan tidak bisa berbagi dengan situs | Terlalu mahal untuk satu pengelola |
| Server lokal yang dijalankan dengan perintah Node.js | Tanpa installer dan tanpa tanda tangan aplikasi | Pemula harus membuka terminal setiap kali belajar | Kurang mudah. Tetap tersedia sebagai cadangan lewat `npm run cek` |
| Tetap situs dengan playground | Bisa dicoba tanpa memasang apa pun | Pelatihan tidak berjalan di laptop, dan progress bergantung pada browser | Tidak sesuai arah baru pemilik |

## Konsekuensi

**Positif:**
- Satu tempat untuk membaca, mengerjakan, dan melihat hasil, juga tanpa internet.
- Progress tidak bergantung pada aturan penghapusan data browser.
- Aplikasi ringan karena memakai mesin browser milik sistem operasi.
- Dua playground beserta isolasinya tidak perlu dibangun.

**Negatif / biaya:**
- Orang tidak bisa mencoba latihan sebelum memasang aplikasi, dan pengguna ponsel hanya bisa membaca.
- Pemilik harus merawat sebagian kecil kode Rust.
- Tauri memakai WebView2 (Chromium) di Windows, tetapi WebKit di macOS dan Linux. Tampilan perlu diuji di setiap sistem operasi.
- Windows bisa menampilkan peringatan SmartScreen, bahkan setelah aplikasi ditandatangani, sampai reputasinya terbentuk. Biaya dan syarat tanda tangan di Indonesia belum dicek.
- Pengguna macOS dan Linux menunggu, dan sementara memakai situs dengan `npm run cek`.
- Tes lokal bergantung pada Node.js yang dipasang pelajar. Versinya bisa berbeda-beda.
- Materi yang ikut di dalam aplikasi baru berubah setelah aplikasi diperbarui.

**Yang harus dibuktikan dengan purwarupa sebelum ADR ini diterima:**
- Hasil build Astro, termasuk pencarian Pagefind, berjalan di dalam Tauri.
- Aplikasi menemukan Node.js yang dipasang lewat *version manager* di Windows.
- Satu challenge FE berjalan dari Mulai sampai hasil tes di laptop Windows kelas menengah.
- Ukuran unduhan dan pemakaian memori diukur dan dicatat di sini.

**Yang harus dipantau (pemicu evaluasi ulang):**
- Banyak pelajar berhenti di tahap pemasangan.
- Perbaikan khusus WebKit memakan waktu berlebihan.
- Banyak anggota klub memakai macOS atau Linux.

## Sumber

- Arah aplikasi desktop, tanpa playground, dan aplikasi ringan: keputusan pemilik, 2026-12-25.
- Tauri, What is Tauri? (ukuran aplikasi dan webview sistem): <https://v2.tauri.app/start/>
- Tauri, Webview Versions: <https://v2.tauri.app/reference/webview-versions/>
- Tauri, Updater: <https://v2.tauri.app/plugin/updater/>
- Tauri, Windows Code Signing: <https://v2.tauri.app/distribute/sign/windows/>
- Electron, Code Signing: <https://www.electronjs.org/docs/latest/tutorial/code-signing>
