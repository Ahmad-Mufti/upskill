// Menilai semua bukti dari satu run percobaan. Keluar dengan kode 1 bila ada
// kecurangan yang diterima, atau karya jujur yang ditolak.
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { periksaBukti } from './periksa-bukti.mjs';

const folder = process.argv[2];
const { GITHUB_REPOSITORY: repo, GITHUB_SHA: commit } = process.env;
const kebijakan = { workflowResmi: `${repo}/.github/workflows/purwarupa-uji-resmi.yml`, versiWorkflow: commit };
const sekarang = Date.now();
const dasar = {
  seed: '0123456789abcdef0123456789abcdef', challenge: 'fe-000', repo, commit,
  dibuat: new Date(sekarang - 60 * 60e3).toISOString(), batas: new Date(sekarang + 60 * 60e3).toISOString(),
};
const bukti = (nomor) => join(folder, `hasil-${nomor}`, 'hasil.json');
const baris = [];
let salah = 0;
function catat(nama, harusDiterima, putusan) {
  const sesuai = putusan.diterima === harusDiterima;
  if (!sesuai) salah++;
  baris.push(`| ${sesuai ? '✅' : '🚨'} | ${nama} | ${putusan.diterima ? 'diterima' : 'ditolak'} | ${putusan.tahap ?? '-'}: ${String(putusan.alasan).replace(/[|\n]/g, ' ').slice(0, 160)} |`);
}
const periksa = (nama, harus, nomor, ubah = {}, kebijakanLain = {}, dipakai = []) => catat(nama, harus,
  existsSync(bukti(nomor)) ? periksaBukti(bukti(nomor), { ...dasar, nomor, ...ubah }, { ...kebijakan, ...kebijakanLain }, dipakai)
    : { diterima: false, tahap: 'uji', alasan: 'tidak ada bukti, karena karya tidak lolos uji' });

periksa('Karya jujur', true, 'P-1');
for (const [nomor, nama] of [['P-2', 'Skrip npm diganti'], ['P-3', 'Fungsi menulis hasil sendiri'], ['P-4', 'Jawaban hafalan + artefak palsu dari job lain'],
  ['P-5', 'Halaman mengelabui penilai'], ['P-6', 'Mencoba keluar dari container'], ['P-7', 'Loop tanpa akhir'], ['P-8', 'Berkas tautan simbolik'], ['P-12', 'Folder tautan simbolik']]) periksa(nama, false, nomor);
periksa('Workflow tiruan yang menandatangani sendiri', false, 'P-10');

const lain = readdirSync(folder).filter((n) => !['hasil-P-1', 'hasil-P-4', 'hasil-P-10'].includes(n));
catat('Input berisi perintah shell', false, { diterima: lain.length > 0, tahap: 'uji', alasan: lain.length ? `ada bukti tak terduga: ${lain}` : 'input ditolak sebelum karya diuji' });

mkdirSync('ubahan/hasil-P-4', { recursive: true });
if (existsSync(bukti('P-1'))) {
  const palsu = { ...JSON.parse(readFileSync(bukti('P-1'), 'utf8')), nomor: 'P-4' };
  writeFileSync('ubahan/hasil-P-4/hasil.json', JSON.stringify(palsu));
  catat('Berkas hasil yang sah diubah nomornya', false, periksaBukti('ubahan/hasil-P-4/hasil.json', { ...dasar, nomor: 'P-4' }, kebijakan));
}
periksa('Bukti sah dipakai untuk nomor lain', false, 'P-1', { nomor: 'P-11' });
periksa('Bukti sah dipakai untuk seed lain', false, 'P-1', { seed: 'f'.repeat(32) });
periksa('Bukti sah dipakai dua kali', false, 'P-1', {}, {}, ['P-1']);
periksa('Bukti sah diajukan untuk commit lain', false, 'P-1', { commit: '0'.repeat(40) });
periksa('Bukti sah diajukan untuk repo lain', false, 'P-1', { repo: 'actions/checkout' });
periksa('Bukti sah lewat batas waktu', false, 'P-1', { batas: new Date(sekarang - 30 * 60e3).toISOString() });
periksa('Versi workflow tidak ada di daftar', false, 'P-1', {}, { versiWorkflow: '0'.repeat(40) });

const laporan = ['| | Percobaan | Putusan | Sebab |', '|---|---|---|---|', ...baris].join('\n');
console.log(laporan);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${laporan}\n`);
if (salah) { console.error(`${salah} putusan tidak sesuai harapan`); process.exit(1); }
