# 10 — Capstone End-to-End

> Status: Draf v0.1 · Diperbarui 2026-12-12

Capstone adalah ujian akhir Upskill. **Satu orang membangun satu aplikasi nyata dari nol sampai dipakai orang lain**, lalu mempertanggungjawabkan setiap keputusannya. Panduan ini juga dipakai untuk membangun **Upskill v2** sendiri (*dogfooding*, lihat [04 §9](04-arsitektur-teknis.md#9-arsitektur-v2-sekaligus-capstone)).

## 1. Pilihan proyek

| Proyek | Inti masalah | Fitur kunci yang memaksa belajar |
|---|---|---|
| **A. Booking Lapangan** | Pemilik lapangan futsal/badminton menerima pesanan lewat chat dan sering terjadi jadwal ganda | Ketersediaan slot, **pencegahan double booking** (transaksi/locking), zona waktu, pembayaran DP, notifikasi |
| **B. Marketplace Mini** | UMKM lokal butuh etalase + pesanan sederhana | Katalog + pencarian, keranjang, checkout, status pesanan, peran penjual/pembeli (RBAC), upload gambar |
| **C. SaaS Mini: Undangan & RSVP** | Acara komunitas butuh undangan digital + daftar hadir | Multi-tenant ringan, tautan unik, impor CSV, email, dasbor statistik |
| **D. Upskill v2** | Pelajar ingin progres tersinkron dan solusi direview | Auth OAuth, sinkronisasi data lokal → server, antrian autograder dalam sandbox, moderasi, UU PDP |

Pelajar juga boleh mengusulkan proyek sendiri, asalkan proyek itu memenuhi **syarat minimum**:

- autentikasi
- minimal 3 entitas data yang saling berelasi
- satu proses asinkron (job/email/webhook)
- deploy publik dengan domain
- monitoring

## 2. Siklus 14 tahap

Setiap tahap menghasilkan **artefak wajib** yang dikomit ke repo proyek di folder `docs/`. Setiap tahap juga punya **gerbang**, yaitu syarat yang harus dipenuhi sebelum lanjut ke tahap berikutnya.

| # | Tahap | Artefak wajib | Gerbang (harus terpenuhi) | Jalur rujukan |
|---|---|---|---|---|
| 1 | **Ide & masalah** | `docs/01-masalah.md`: siapa penggunanya, apa sakitnya, bukti (wawancara 3 orang) | Masalah bisa dijelaskan dalam 2 kalimat tanpa menyebut solusi | J13.1 |
| 2 | **PRD** | `docs/02-prd.md` ([template](templates/prd.md)) | Tujuan terukur, MVP ≤ 6 minggu kerja, non-goals tertulis | J13.2 |
| 3 | **Wireframe & desain** | Wireframe alur utama, token desain, daftar komponen dari [09](09-inventaris-komponen.md) | Alur utama bisa "diklik" di prototipe kasar, lolos evaluasi heuristik singkat | J4 |
| 4 | **Arsitektur & ADR** | Diagram C4 level 1–2, ADR untuk stack, hosting, dan auth | Setiap keputusan besar punya ADR dengan alternatif yang dipertimbangkan | J12.8 |
| 5 | **Skema database** | ERD + migrasi awal + seed | Normalisasi beralasan, indeks untuk query utama, constraint integritas | J8 |
| 6 | **Kontrak API** | Spesifikasi OpenAPI (atau daftar endpoint + contoh) | Format error konsisten, paginasi, versi, dan otorisasi per endpoint tertulis | J7.3, J7.12 |
| 7 | **Frontend** | Halaman alur utama dengan komponen aksesibel | Semua state (loading/kosong/error) ada, axe 0 serius | J1–J6 |
| 8 | **Auth & otorisasi** | Login, sesi, peran, tes IDOR | Tes otorisasi untuk setiap endpoint sensitif | J7.5–7.6, J10 |
| 9 | **Testing** | Unit + integration + e2e untuk alur kritis | CI hijau, coverage alur kritis 100% (bukan baris) | J11 |
| 10 | **CI/CD** | Workflow lint → test → build → deploy | Deploy otomatis dari `main`, dan ada preview per PR (jika platform mendukung) | J9.5 |
| 11 | **Deploy & domain** | Aplikasi live + HTTPS + domain | Header keamanan lolos, secret tidak ada di repo | J9.6–9.8 |
| 12 | **Monitoring** | Health check, uptime monitor, log terstruktur, alert, backup + uji restore | Alert benar-benar terkirim (diuji), restore berhasil | J9.9, J8.11 |
| 13 | **Peluncuran** | Checklist [08 §3](08-roadmap-dan-rilis.md#3-checklist-kesiapan-rilis) terisi + kebijakan privasi + rencana komunikasi | Semua butir ✅/➖ beralasan | J14, J13.7 |
| 14 | **Iterasi** | Laporan 2 minggu pertama: metrik, umpan balik, 3 perbaikan, retrospektif | Minimal satu perbaikan dirilis berdasarkan data | J13.5, J14.4 |

## 3. Pengalaman setiap tahap (contoh: Proyek A, Booking Lapangan)

**Tahap 5, skema (ringkas):**
```
lapangan(id, nama, jenis, harga_per_jam, zona_waktu)
slot(id, lapangan_id → lapangan, mulai timestamptz, selesai timestamptz)
pemesanan(id, slot_id → slot UNIQUE*, pengguna_id → pengguna, status, dibuat_pada)
pengguna(id, nama, email UNIQUE, peran)
pembayaran(id, pemesanan_id → pemesanan, jumlah, status, referensi_gateway UNIQUE)
* atau EXCLUDE USING gist (lapangan_id WITH =, tstzrange(mulai, selesai) WITH &&)
  agar rentang waktu tidak tumpang-tindih
```

Pelajaran inti: pencegahan double booking **di level database** (constraint/exclusion), bukan hanya di level aplikasi.

**Tahap 8, tes otorisasi (contoh skenario):**
- Pengguna A **tidak bisa** membaca `/pemesanan/{id-milik-B}` → 404 (bukan 403, supaya keberadaan data tidak bocor).
- Peran `pemilik` hanya bisa mengubah lapangan miliknya sendiri.

**Tahap 12, alert minimum:**
- Health check gagal 2 kali berturut-turut → notifikasi.
- Error 5xx lebih dari 1% dalam 5 menit → notifikasi.
- Backup harian gagal → notifikasi.

## 4. Penilaian

| Aspek | Bobot | Bukti |
|---|---|---|
| Fungsionalitas MVP | 20% | Demo + tes e2e |
| Kualitas kode & testing | 15% | CI, coverage alur kritis, review |
| Keamanan | 15% | Tes otorisasi, header, secret, audit dependensi |
| Aksesibilitas & performa | 10% | axe, Lighthouse, Core Web Vitals |
| Data & arsitektur | 15% | ERD, migrasi, ADR, alasan trade-off |
| Operasional | 10% | Monitoring, alert teruji, restore teruji |
| Produk & dokumentasi | 15% | PRD, README, kebijakan privasi, laporan iterasi |

Penilaian dilakukan sendiri dengan rubrik, lalu ditambah **review sesama** (minimal 2 reviewer) di Discussions. Lulus berarti mendapat 🏅 **Lencana Full-Stack**.

## 5. Struktur repo capstone yang disarankan

```
proyek/
├── apps/
│   ├── web/            # frontend (React/Next atau Astro + islands)
│   └── api/            # Hono + TypeScript
├── packages/
│   ├── db/             # skema Drizzle, migrasi, seed
│   └── ui/             # komponen dari Upskill UI (opsional)
├── docs/               # artefak tahap 1–14 + adr/
├── infra/              # Dockerfile, compose, Caddyfile, (IaC)
├── .github/workflows/
└── README.md
```

Monorepo dipakai hanya jika membantu. Proyek kecil boleh memakai satu app (misalnya Next.js full-stack). **Keputusan ini sendiri harus ditulis sebagai ADR.**

## 6. Dogfooding: Upskill v2 sebagai capstone resmi

- Setiap tahap pembangunan Upskill v2 menghasilkan artefak yang sama seperti di tabel §2. Artefak itu dipublikasikan di `docs/v2/` sebagai **contoh nyata**.
- Kesalahan dan perbaikannya juga ditulis, dalam bentuk postmortem tanpa menyalahkan. Pelajar melihat bahwa proses nyata tidak selalu mulus.
- Biaya bulanan nyata dipublikasikan sebagai bahan ajar J13.9 dan J14.5.

## Sumber

- Model C4 untuk diagram arsitektur (Simon Brown): <https://c4model.com/>
- PostgreSQL, Exclusion Constraints: <https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-EXCLUSION>
- PostgreSQL, Range Types (`tstzrange`): <https://www.postgresql.org/docs/current/rangetypes.html>
- OWASP, Authorization Cheat Sheet (termasuk IDOR): <https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html>
- Google SRE Book, "Postmortem Culture": <https://sre.google/sre-book/postmortem-culture/>
- OpenAPI Specification: <https://spec.openapis.org/oas/latest.html>
