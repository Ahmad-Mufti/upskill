// Penilai resmi (purwarupa). Berjalan di mesin GitHub, DI LUAR container kode pelajar.
// Pemakaian: node nilai.mjs <folder-karya> <seed>
// Hanya baris JSON terakhir di stdout yang dipakai workflow. Isinya tidak pernah
// memuat teks dari kode pelajar, supaya pelajar tidak bisa menyisipkan hasil sendiri.
import { execFileSync, spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { cpSync, lstatSync, mkdtempSync, readdirSync, realpathSync, rmSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hitungBenar, pengacak } from './acuan.mjs';

const SINI = dirname(fileURLToPath(import.meta.url));
// Versi dikunci dengan digest: v1.66.1-noble
const IMAGE = 'mcr.microsoft.com/playwright@sha256:6e51ecafc37cbc4a35e851b5610767561f89e7f0de7d2e91032b74a24f854199';
const BERKAS_WAJIB = ['index.html', 'hitung.mjs'];
const BATAS_BERKAS = 200 * 1024;

const [folderKarya, seed] = process.argv.slice(2);
if (!folderKarya || !/^[0-9a-f]{32}$/.test(seed ?? '')) {
  console.error('Pemakaian: node nilai.mjs <folder-karya> <seed 32 digit heksadesimal>');
  process.exit(2);
}

// Kode pelajar hanya masuk ke container dengan batas berikut.
function jalankan({ mounts, perintah, masukan = '', detik, memori, tambahan = [] }) {
  return new Promise((selesai) => {
    const nama = `karya-${randomBytes(8).toString('hex')}`;
    const args = ['run', '--rm', '-i', '--name', nama,
      '--network', 'none', '--read-only', '--tmpfs', '/tmp:rw,nosuid,size=256m',
      '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges',
      '--user', '1001:1001', '--env', 'HOME=/tmp',
      '--memory', memori, '--memory-swap', memori, '--cpus', '1', '--pids-limit', '256',
      ...tambahan,
      ...mounts.flatMap(([asal, tujuan]) => ['--mount', `type=bind,src=${asal},dst=${tujuan},readonly`]),
      IMAGE, ...perintah];
    const proses = spawn('docker', args, { stdio: ['pipe', 'pipe', 'pipe'] });
    let keluar = '', galat = '', sebab = null;
    const hentikan = (alasan) => {
      if (sebab) return;
      sebab = alasan;
      spawn('docker', ['kill', nama], { stdio: 'ignore' });
    };
    const jam = setTimeout(() => hentikan('waktu habis'), detik * 1000);
    proses.stdout.on('data', (d) => { if (keluar.length < 1e6) keluar += d; else hentikan('keluaran terlalu besar'); });
    proses.stderr.on('data', (d) => { if (galat.length < 1e4) galat += d; });
    proses.stdin.on('error', () => {});
    proses.stdin.end(masukan);
    proses.on('close', (kode) => { clearTimeout(jam); if (kode === 125) gangguan(`container tidak bisa dibuat. ${galat}`); selesai({ kode, keluar, galat, sebab }); });
  });
}

// Hanya berkas biasa yang disalin. Tautan simbolik ditolak supaya karya tidak bisa
// menunjuk ke berkas lain di mesin penilai.
function salinKarya(asal) {
  const tujuan = mkdtempSync(join(tmpdir(), 'karya-'));
  chmodSync(tujuan, 0o755);
  // Berlaku juga untuk setiap folder di jalurnya, misalnya folder yang menunjuk ke solusi Upskill.
  if (realpathSync(asal) !== join(realpathSync('.'), relative(resolve('.'), asal))) return { tujuan, masalah: 'folder karya memakai tautan simbolik' };
  const isi = readdirSync(asal);
  for (const nama of BERKAS_WAJIB) {
    if (!isi.includes(nama)) return { tujuan, masalah: `berkas ${nama} tidak ada` };
    const info = lstatSync(join(asal, nama));
    if (!info.isFile()) return { tujuan, masalah: `berkas ${nama} bukan berkas biasa` };
    if (info.size > BATAS_BERKAS) return { tujuan, masalah: `berkas ${nama} terlalu besar` };
    cpSync(join(asal, nama), join(tujuan, nama));
    chmodSync(join(tujuan, nama), 0o644);
  }
  return { tujuan };
}

async function ujiFungsi(karya) {
  const acak = pengacak(`${seed}:fungsi`);
  const soal = Array.from({ length: 40 }, () => [acak(0, 12), acak(5, 200) * 500]);
  const { keluar, sebab } = await jalankan({
    mounts: [[karya, '/karya'], [join(SINI, 'pelaksana.mjs'), '/pelaksana.mjs']],
    perintah: ['node', '/pelaksana.mjs'],
    masukan: JSON.stringify(soal), detik: 15, memori: '256m',
  });
  let jawaban;
  try { jawaban = JSON.parse(keluar); } catch { jawaban = null; }
  // Yang dibandingkan adalah jawabannya. Klaim "lulus" dari kode pelajar tidak punya tempat di sini.
  const lulus = !sebab && Array.isArray(jawaban) && jawaban.length === soal.length
    && soal.every(([n, harga], i) => typeof jawaban[i] === 'number' && Math.abs(jawaban[i] - hitungBenar(n, harga)) < 0.001);
  return { nama: 'Fungsi hitungTotal benar untuk data acak', lulus, catatan: sebab ?? undefined };
}

async function ujiHalaman(karya) {
  const { kode, keluar, galat, sebab } = await jalankan({
    mounts: [[karya, '/karya'], [SINI, '/penilai']],
    perintah: ['node', '/penilai/uji-halaman.mjs', seed],
    detik: 90, memori: '1536m',
    // Sandbox Chromium butuh user namespace, jadi profil seccomp bawaan Docker dilonggarkan
    // untuk container ini saja. Kode pelajar tetap terkurung di sandbox Chromium.
    tambahan: ['--security-opt', 'seccomp=unconfined', '--security-opt', 'apparmor=unconfined', '--ipc', 'private', '--shm-size', '256m'],
  });
  // uji-halaman.mjs milik Upskill. Kode pelajar berjalan di proses renderer Chromium
  // dan tidak bisa menulis ke stdout ini.
  if (kode === 70) gangguan(`browser tidak bisa dibuka. ${galat}`);
  let hasil;
  try { hasil = JSON.parse(keluar); } catch { hasil = null; }
  if (!Array.isArray(hasil)) {
    return [{ nama: 'Halaman bisa diperiksa', lulus: false, catatan: sebab ?? 'penilai halaman berhenti' }];
  }
  return hasil;
}

// Gangguan mesin bukan kesalahan pelajar, jadi workflow dibuat gagal, bukan "belum lolos".
function gangguan(pesan) {
  console.error(`GANGGUAN MESIN PENILAI: ${pesan}`);
  process.exit(3);
}
// Image diunduh lebih dulu supaya tidak memakan batas waktu karya.
try { execFileSync('docker', ['image', 'inspect', IMAGE], { stdio: 'ignore' }); }
catch { try { execFileSync('docker', ['pull', '--quiet', IMAGE], { stdio: 'ignore' }); } catch { gangguan('image tidak bisa diunduh'); } }

const { tujuan, masalah } = salinKarya(resolve(folderKarya));
let tes;
try {
  tes = masalah
    ? [{ nama: 'Berkas karya lengkap dan wajar', lulus: false, catatan: masalah }]
    : [{ nama: 'Berkas karya lengkap dan wajar', lulus: true }, await ujiFungsi(tujuan), ...await ujiHalaman(tujuan)];
} finally {
  rmSync(tujuan, { recursive: true, force: true });
}
for (const t of tes) console.error(`${t.lulus ? '✅' : '❌'} ${t.nama}${t.catatan ? ` (${t.catatan})` : ''}`);
console.log(JSON.stringify({ lulus: tes.length >= 5 && tes.every((t) => t.lulus === true), tes }));
