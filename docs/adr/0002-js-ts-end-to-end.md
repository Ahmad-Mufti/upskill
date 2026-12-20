# ADR 0002: Gunakan JavaScript → TypeScript sebagai bahasa end-to-end

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12 (direvisi 2026-12-20)

## Konteks

Profil lulusan Upskill adalah **satu orang mampu membangun aplikasi end-to-end**. Pemula punya waktu dan energi terbatas. Setiap bahasa tambahan berarti sintaks, ekosistem, dan alat baru yang harus dipelajari.

Pemilik menetapkan dua arah tambahan:

- **Alat tidak boleh memberatkan pelajar.** Yang dikejar adalah pemahaman konsep yang bisa dibawa ke bahasa dan arsitektur mana pun, bukan hafalan cara memakai alat.
- **Pelajar bekerja di laptop sendiri.** Mereka belajar di Upskill, mencoba di laptop, mengerjakan challenge di laptop, lalu mengirim hasilnya ke Upskill lewat repo GitHub ([ADR 0006](0006-autograder-github-actions.md)).

## Keputusan

### Prinsip: konsep dulu, alat kedua

Alat diperlakukan sebagai **contoh penerapan konsep**. Enam aturan berikut berlaku untuk seluruh materi dan challenge:

1. **Masalah dulu, alat kemudian.** Setiap alat diperkenalkan dengan urutan: masalah yang ingin diselesaikan, penyelesaian secara manual, lalu alatnya. Contohnya, pelajar menulis SQL mentah sebelum memakai Drizzle, dan merasakan repotnya validasi dengan `if` sebelum memakai Zod.
2. **Pilih yang paling jelas memperlihatkan konsepnya, dan coba sekali ke balik layar bila perlu.** Alat untuk bekerja dipilih dengan kriteria "mudah" di bawah, entah alat itu bawaan atau tambahan. Bila sebuah alat tambahan menyembunyikan konsep inti yang berlaku di mana pun, misalnya HTTP atau SQL, materi menyertakan satu latihan kecil **coba sekali ke balik layar**: sekitar 20 baris yang mengerjakan tugas inti alat itu tanpa alatnya. Contohnya, satu endpoint dengan `node:http` sebelum Hono. Alat yang hanya memudahkan pekerjaan tanpa menyembunyikan konsep inti tidak perlu latihan ini, dan bila latihan semacam itu mustahil dibuat sependek itu, cukup tampilkan contoh untuk dibaca. Alat dianggap mudah bila:
   - konsep baru yang dibutuhkan sebelum hasil pertama terlihat hanya sedikit,
   - pesan error-nya bisa dipahami pemula,
   - dokumentasinya ramah pemula, dan
   - bantuan dari komunitasnya banyak.

   Bila ragu di antara dua pilihan, keduanya diuji pada 3–5 pemula, seperti uji coba di [ADR 0001](0001-astro-mdx.md).
3. **Paling banyak satu kebutuhan baru per modul.** Alat yang melayani satu kebutuhan dihitung sebagai satu paket, asalkan alat pendampingnya hanya membantu memakai alat utama dan tidak membawa konsep baru sendiri. Contohnya, PostgreSQL bersama DBeaver untuk melihat isi tabel.
4. **Laptop pelajar adalah tempat kerja utama.** Pelajar memasang alat di laptop sendiri tepat saat alat itu dibutuhkan: editor, Node.js, Git, dan browser kerja (Chrome, Firefox, atau Edge, [ADR 0003](0003-tanpa-backend-v1.md)) di Jalur 0, lalu PostgreSQL di akhir J8.3, sebelum J7.5. Setiap alat disertai panduan langkah demi langkah untuk Windows, macOS, dan Linux, dan hanya memakai alat gratis. Playground di browser menjadi tempat mencoba cepat sambil membaca ([ADR 0004](0004-playground-iframe-codemirror.md), [ADR 0005](0005-sql-playground-browser.md)). GitHub Codespaces menjadi cadangan bagi pelajar yang laptopnya terbatas.
5. **Tes menilai perilaku, bukan alat.** Autograder memeriksa perilaku, misalnya respons HTTP, isi halaman, atau hasil query. Solusi yang memakai alat lain (Express, Laravel, Go, dan sebagainya) tetap lulus selama perilakunya benar.
6. **Tidak menghafal.** Setiap alat punya lembar contekan satu halaman (F17). Kuis menanyakan alasan dan akibat ("kenapa" dan "apa yang terjadi"), bukan nama fungsi.

### Bahasa dan alat

Jalur utama memakai **satu bahasa dari browser sampai server**: JavaScript, lalu TypeScript mulai J6. Alat dibagi menjadi dua sifat:

- **Dasar:** dipakai di semua latihan dan wajib dipahami.
- **Contoh:** dipakai di materi sebagai contoh penerapan konsep. Pelajar boleh menggantinya selama tes perilaku tetap lulus.

| Peran | Alat Upskill | Sifat | Pembanding atau alternatif |
|---|---|---|---|
| Runtime server | Node.js LTS | Dasar | — |
| Database | PostgreSQL | Dasar | MySQL, lewat kotak "Di MySQL berbeda" di J8 |
| Tes unit | Vitest | Dasar | Test runner bawaan Node.js (`node:test`) |
| Tes end-to-end | Playwright (mulai J11) | Dasar | — |
| Framework backend | Hono | Contoh | Express |
| Akses database | Drizzle ORM, setelah SQL mentah | Contoh | Prisma |
| Validasi data | Zod | Contoh | Validasi manual |
| Framework frontend | React/Next.js | Contoh | Vue dan Svelte (perbandingan konsep) |

Waktu dan cara memasang database:

- **SQL dasar tanpa instalasi.** SQL-001 sampai SQL-004 dicoba di playground PGlite di browser ([ADR 0005](0005-sql-playground-browser.md)), dan tesnya di repo latihan `upskill-sql` dijalankan dengan PGlite untuk Node.js, yang ikut terpasang lewat `npm install`. Pelajar belum memasang server database.
- **PostgreSQL dipasang di akhir J8.3**, tepat sebelum J7.5, saat aplikasi pertama kali butuh database yang terus hidup dan bisa diakses program lain. SQL-005 sampai SQL-009 dan BE-003 memakai PostgreSQL ini.
- **Installer resmi adalah cara utama**, karena tersedia untuk Windows, macOS, dan Linux. Panduannya membahas hak admin di Windows dan cara menyimpan password superuser. Docker ditunjukkan di J9 sebagai cara lain, setelah pelajar mengenal Docker. DBngin disebut sebagai pilihan.
- **Untuk melihat isi tabel**, alat utamanya adalah **DBeaver Community** (gratis, Apache-2.0, tersedia untuk Windows, macOS, dan Linux), dipasang bersama PostgreSQL di akhir J8.3 sebagai satu paket (aturan 3). TablePlus disebut sebagai pilihan.
- **PGlite untuk Node.js sudah diuji (2026-12-20)** dan cukup untuk SQL-001 sampai SQL-004: lihat [ADR 0005](0005-sql-playground-browser.md). Dukungan sistem operasi dan harga DBngin serta TablePlus masih dicek sebelum materi J8 ditulis.

### Urutan dan ekosistem lain

- SQL dasar (J8.1–J8.3) diselesaikan sebelum J7.5 (API + database), supaya pelajar memahami SQL sebelum memakai ORM.
- Artikel J7–J8 memuat kotak **"Di ekosistem lain"** yang menunjukkan konsep yang sama di Python (FastAPI/Django), Go, dan PHP (Laravel).
- Pemetaan konsep yang lebih lengkap tetap ada di **lampiran jalur alternatif**.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Python di backend | Mudah dibaca, populer untuk data/AI | Dua bahasa untuk pemula | Menambah beban kognitif. Tetap ada di lampiran dan kotak "Di ekosistem lain" |
| PHP/Laravel | Sangat populer di pasar kerja Indonesia, hosting murah | Dua bahasa | Tetap ada di lampiran. Bisa jadi jalur alternatif penuh di masa depan |
| Go | Performa dan kesederhanaan deploy | Dua bahasa, ekosistem web lebih kecil untuk pemula | Lebih cocok sebagai jalur lanjutan |
| MySQL sebagai database utama | Sangat umum di proyek PHP dan hosting murah di Indonesia | Kami belum menemukan padanan PGlite yang matang untuk MySQL, sehingga latihan cepat di browser sulit. Perlu dicek ulang bila opsi ini dibuka kembali | PostgreSQL dipakai. Perbedaan MySQL dibahas di J8 |
| Selalu memakai fitur bawaan lebih dulu (rumusan awal aturan 2) | Pelajar melihat cara kerja di balik alat | Fitur bawaan tidak selalu lebih mudah. Contohnya, `node:http` memaksa pelajar mengurus *stream* dan routing manual, dan pesan error `node:test` kurang ramah dibanding Vitest. Pelajar jadi sibuk dengan detail, bukan konsep | Diganti dengan kriteria "mudah" + coba sekali ke balik layar bila perlu. Fitur bawaan tetap dipilih bila memang lebih jelas, misalnya SQL mentah dan DOM |
| Mengajarkan banyak alat sekaligus sejak awal | Terlihat lengkap dan "siap kerja" | Pelajar sibuk menghafal alat, konsepnya tertinggal | Bertentangan dengan prinsip konsep dulu |
| Memasang PostgreSQL di Jalur 0 atau di awal J8 | Semua alat siap sejak awal | Di Jalur 0, alat dipasang tanpa alasan yang terasa dan menambah beban di titik pemula paling mudah berhenti. Di awal J8, instalasi menghalangi pelajar yang baru belajar `SELECT` | Dipasang di akhir J8.3, saat masalahnya terasa |
| Hanya playground di browser, tanpa instalasi | Hambatan awal paling kecil | Pelajar tidak terbiasa bekerja seperti developer sungguhan | Playground tetap ada sebagai tempat mencoba cepat |

## Konsekuensi

**Positif:**
- Satu bahasa, berbagi tipe antara frontend dan backend, alat tes yang sama, dan transisi mulus ke Next.js.
- Konsep yang dipelajari (HTTP, SQL, autentikasi, caching, dan lainnya) bisa dibawa ke bahasa dan arsitektur lain.
- Pelajar terbiasa bekerja di laptop sendiri dengan Git dan repo, dan repo itu sekaligus menjadi portofolio.

**Negatif / biaya:**
- Lowongan kerja PHP/Laravel di Indonesia tetap banyak, jadi lampiran dan kotak "Di ekosistem lain" harus cukup kuat.
- Ekosistem npm punya risiko *supply chain*, yang kita jadikan materi di J10.5.
- Instalasi di laptop bisa menghambat pemula. Ini dikurangi dengan panduan per sistem operasi, playground untuk mencoba cepat, dan Codespaces sebagai cadangan.
- Penulisan materi lebih lama karena setiap alat butuh langkah manual, lembar contekan, dan kotak "Di ekosistem lain".

**Yang harus dipantau (pemicu evaluasi ulang):**
- Data minat pelajar menunjukkan kebutuhan kuat jalur PHP atau Python penuh.
- Banyak pelajar berhenti di tahap instalasi (J0.3 atau pemasangan PostgreSQL di akhir J8.3).

## Sumber

- Node.js: <https://nodejs.org/en/learn>
- Node.js, modul `http`: <https://nodejs.org/api/http.html>
- Node.js, test runner bawaan: <https://nodejs.org/api/test.html>
- TypeScript Handbook: <https://www.typescriptlang.org/docs/handbook/intro.html>
- Hono: <https://hono.dev/>
- Drizzle ORM: <https://orm.drizzle.team/>
- PGlite: <https://github.com/electric-sql/pglite>
- PostgreSQL, unduhan resmi: <https://www.postgresql.org/download/>
- DBeaver Community (Apache-2.0): <https://github.com/dbeaver/dbeaver>
- GitHub Codespaces: <https://docs.github.com/en/codespaces/overview>
