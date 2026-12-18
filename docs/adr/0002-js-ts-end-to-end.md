# ADR 0002: Gunakan JavaScript → TypeScript sebagai bahasa end-to-end

- **Status:** Diusulkan
- **Tanggal:** 2026-12-12

## Konteks

Profil lulusan Upskill adalah **satu orang mampu membangun aplikasi end-to-end**. Pemula punya waktu dan energi terbatas. Setiap bahasa tambahan berarti sintaks, ekosistem, dan alat baru yang harus dipelajari.

## Keputusan

Jalur utama memakai **satu bahasa dari browser sampai server**: JavaScript, lalu TypeScript mulai J6. Stack backend default:

- Node.js LTS
- Hono (Express disebut sebagai pembanding)
- PostgreSQL
- Drizzle ORM (Prisma sebagai pembanding)
- Zod untuk validasi
- Vitest dan Playwright untuk testing
- Framework kerja frontend: React/Next.js (Vue dan Svelte sebagai perbandingan konsep)

Ekosistem lain (Python/FastAPI-Django, Go, PHP/Laravel) dibahas di **lampiran jalur alternatif**, berupa pemetaan konsep J7–J8.

## Alternatif yang dipertimbangkan

| Opsi | Kelebihan | Kekurangan | Alasan tidak dipilih |
|---|---|---|---|
| Python di backend | Mudah dibaca, populer untuk data/AI | Dua bahasa untuk pemula | Menambah beban kognitif. Tetap ada di lampiran |
| PHP/Laravel | Sangat populer di pasar kerja Indonesia, hosting murah | Dua bahasa | Tetap ada di lampiran. Bisa jadi jalur alternatif penuh di masa depan |
| Go | Performa dan kesederhanaan deploy | Dua bahasa, ekosistem web lebih kecil untuk pemula | Lebih cocok sebagai jalur lanjutan |

## Konsekuensi

**Positif:** satu bahasa, berbagi tipe antara frontend dan backend, alat tes yang sama, dan transisi mulus ke Next.js.

**Negatif:** lowongan kerja PHP/Laravel di Indonesia tetap banyak, jadi lampiran harus cukup kuat. Ekosistem npm juga punya risiko *supply chain*, yang kita jadikan materi di J10.5.

**Pemicu evaluasi ulang:** data minat pelajar menunjukkan kebutuhan kuat jalur PHP atau Python penuh.

## Sumber

- Node.js: <https://nodejs.org/en/learn>
- TypeScript Handbook: <https://www.typescriptlang.org/docs/handbook/intro.html>
- Hono: <https://hono.dev/>
- Drizzle ORM: <https://orm.drizzle.team/>
