# ADR 0011: Host situs v1 di GitHub Pages lewat workflow GitHub Actions

- **Status:** Diusulkan
- **Tanggal:** 2026-12-20

## Konteks

Situs v1 adalah situs statis tanpa server ([ADR 0003](0003-tanpa-backend-v1.md)). Hasil build Astro ([ADR 0001](0001-astro-mdx.md)) perlu di-host di tempat yang gratis, dekat dengan repo, dan mudah dipahami pelajar, karena pelajar juga menerbitkan halaman pertamanya sendiri ke GitHub Pages di ORI-001.

Ada tiga batasan yang memengaruhi pilihan ini:

- **Progress pelajar terikat pada alamat situs.** localStorage dipisahkan per *origin* (gabungan protokol, domain, dan port). Bila alamat situs pindah, misalnya dari `*.github.io` ke domain sendiri, browser menganggapnya situs lain dan progress lama tidak terbaca.
- **Ukuran situs akan terus bertambah**: gambar desain challenge, berkas starter (.zip), dan WASM PGlite.
- **Upskill bersifat non-komersial** selama v1.

## Keputusan

Kita akan meng-host situs v1 di **GitHub Pages**, dengan build dan deploy lewat **workflow GitHub Actions** sendiri (`actions/upload-pages-artifact` lalu `actions/deploy-pages`), hanya dari branch `main`.

1. **Alamat situs: `https://ahmad-mufti.github.io/upskill/`** (diputuskan pemilik 2026-12-20). Domain sendiri ditunda. Pemilik mencoba Upskill sendiri lebih dulu di akun pribadi. Bila hasilnya bagus, seluruh repo Upskill dipindahkan ke **organisasi GitHub**, dan alamatnya menjadi `https://<organisasi>.github.io/upskill/` atau domain sendiri. Pemindahan ini dilakukan **sebelum pratinjau publik (Fase 2)**, selagi pengguna situs baru pemilik dan penguji, sehingga hanya progress mereka yang perlu dicadangkan lalu dipulihkan. Pilihan alamat di organisasi dicatat dengan merevisi ADR ini. Akibat alamat di akun pribadi:
   - Astro memakai `base: '/upskill'`, sehingga semua tautan dan aset harus memakai jalur relatif terhadap `base`. Tes e2e memeriksa tidak ada tautan yang mengarah ke root `/`.
   - Origin `ahmad-mufti.github.io` dipakai bersama oleh **semua** situs Pages dari repo lain milik akun `ahmad-mufti`, dan mereka bisa membaca localStorage yang sama. Karena itu semua kunci localStorage Upskill diberi awalan `upskill.`, dan akun ini tidak dipakai untuk menerbitkan halaman dari kode yang tidak tepercaya, misalnya kode pelajar atau contoh rentan dari challenge SEC.
   - Bila kelak pindah ke domain sendiri, progress di browser tidak ikut pindah. Sebelum pindah, situs menampilkan pemberitahuan setidaknya satu bulan agar pelajar menekan **Cadangkan** di alamat lama, lalu **Pulihkan** di alamat baru ([ADR 0003](0003-tanpa-backend-v1.md)). Hasil challenge tetap bisa dibangun ulang dari repo GitHub pelajar.
2. **Ukuran situs dipantau di CI.** Workflow deploy mencatat ukuran folder hasil build dan memberi peringatan bila melewati 700 MB, jauh sebelum batas 1 GB.
3. **Upskill tetap non-komersial selama memakai GitHub Pages.** Ketentuan GitHub melarang Pages dipakai terutama untuk transaksi komersial atau SaaS. Bila Upskill mulai menarik bayaran, hosting dipindahkan lewat ADR baru.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Cloudflare Pages | CDN global, paket gratis (batasnya dicek ulang bila opsi ini dibuka) | Akun dan vendor kedua di luar GitHub, konsep tambahan bagi kontributor | Disimpan sebagai tujuan pindah bila batas bandwidth GitHub Pages tercapai |
| Netlify atau Vercel | Pratinjau per PR, fitur lengkap | Paket gratis punya batas build dan bandwidth sendiri, ketentuan penggunaan komersial berbeda-beda, vendor kedua | Fitur tambahannya belum dibutuhkan v1 |
| Domain sendiri sejak awal | Alamat tidak bergantung pada nama akun GitHub, origin tidak dipakai bersama situs lain, tidak perlu pindah alamat kelak | Biaya domain tahunan, pengaturan DNS dan HTTPS, nama harus dipilih sekarang | Ditunda oleh pemilik. Bisa dibuka lagi sebelum rilis v1 |
| VPS sendiri | Kendali penuh | Biaya bulanan, patch, dan keamanan menjadi tanggung jawab sendiri | Bertentangan dengan biaya nol di v1. Tetap dipakai di capstone v2 |
| Deploy GitHub Pages dari branch (tanpa workflow sendiri) | Paling sederhana | Terkena batas lunak 10 build per jam dan tidak bisa menjalankan build Astro + Pagefind dengan bebas | Workflow sendiri tidak terkena batas itu |

## Konsekuensi

**Positif:**
- Biaya nol, satu tempat (GitHub) untuk kode, CI, dan hosting.
- Pelajar melihat cara kerja yang sama dengan yang mereka pakai di ORI-001.
- Deploy lewat workflow sendiri tidak terkena batas 10 build per jam.

**Negatif / biaya:**
- Batas GitHub Pages: situs paling besar 1 GB, bandwidth lunak 100 GB per bulan, dan deploy dibatalkan bila lebih dari 10 menit. Lalu lintas tinggi bisa membuat GitHub membatasi situs (HTTP 429).
- Tidak ada pratinjau otomatis per PR seperti di Netlify atau Vercel. Pratinjau dijalankan di laptop atau dengan artefak build.
- Header HTTP tidak bisa diatur sendiri, misalnya CSP. Kebijakan keamanan yang bisa dipasang lewat `<meta>` dipasang di sana.
- Ketergantungan pada GitHub bertambah: kode, autograder ([ADR 0006](0006-autograder-github-actions.md)), dan hosting ada di satu vendor.
- Alamat `github.io` terikat pada nama akun. Memindahkan repo ke organisasi, seperti yang direncanakan, mengubah alamat situs dengan akibat yang sama seperti pindah domain. Setelah pindah, tautan lain yang memuat nama akun juga harus diperbarui: repo template (`upskill-<domain>`, `upskill-<id>`), alamat tes resmi yang diambil workflow pelajar ([ADR 0006](0006-autograder-github-actions.md)), dan tautan di dokumen. Apakah GitHub mengalihkan alamat lama secara otomatis dicek saat pemindahan.
- Bila pemindahan terlambat, setelah pratinjau publik, pelajar yang sudah memakai Upskill harus mencadangkan dan memulihkan progress, dan template yang sudah mereka pakai masih menunjuk ke alamat lama.
- Pindah ke domain sendiri nanti akan merepotkan pelajar, karena mereka harus mencadangkan lalu memulihkan progress.

**Catatan untuk challenge:** GitHub mengizinkan salinan situs yang sudah ada sebagai latihan di Pages, dengan syarat kodenya ditulis sendiri, tidak mengumpulkan data pengguna, dan ada keterangan jelas bahwa halaman itu bukan situs asli. Syarat ini dicantumkan di brief challenge yang meminta pelajar menerbitkan tiruan halaman ke Pages.

**Yang harus dipantau (pemicu evaluasi ulang):**
- Ukuran hasil build mendekati 700 MB, atau bandwidth bulanan mendekati 100 GB.
- Upskill berencana menarik bayaran.
- Kebutuhan header HTTP sendiri atau pratinjau per PR.
- Rencana memakai domain sendiri. Makin banyak pelajar aktif, makin mahal pindahnya, jadi keputusan ini sebaiknya diambil sebelum rilis v1.

## Sumber

- GitHub Docs, GitHub Pages limits: <https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits> (dibaca lewat repo `github/docs`, 2026-12-20)
- GitHub Docs, Using custom workflows with GitHub Pages: <https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages>
- `actions/deploy-pages`: <https://github.com/actions/deploy-pages>
- Astro, opsi `base`: <https://docs.astro.build/en/reference/configuration-reference/#base>
- MDN, Same-origin policy: <https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy>
