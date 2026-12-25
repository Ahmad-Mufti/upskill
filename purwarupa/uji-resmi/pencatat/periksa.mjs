// Memeriksa satu bukti dari terminal. Pemakaian:
// node periksa.mjs <hasil.json> <repo> <commit> <nomor> <seed> <versi-workflow>
import { periksaBukti } from './periksa-bukti.mjs';

const [berkas, repo, commit, nomor, seed, versiWorkflow] = process.argv.slice(2);
if (!versiWorkflow) { console.error('Pemakaian: node periksa.mjs <hasil.json> <repo> <commit> <nomor> <seed> <versi-workflow>'); process.exit(2); }
const sehari = 24 * 60 * 60e3;
const putusan = periksaBukti(berkas, {
  nomor, seed, repo, commit, challenge: 'fe-000',
  dibuat: new Date(Date.now() - sehari).toISOString(), batas: new Date(Date.now() + 60e3).toISOString(),
}, { workflowResmi: 'Ahmad-Mufti/upskill/.github/workflows/purwarupa-uji-resmi.yml', versiWorkflow });
console.log(putusan.diterima ? '✅ Diterima' : '❌ Ditolak', `(${putusan.tahap}: ${putusan.alasan})`);
process.exit(putusan.diterima ? 0 : 1);
