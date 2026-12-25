// Memutuskan apakah sebuah bukti diterima. Kode pelajar tidak pernah dijalankan di sini.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

// Isi hasil.json harus sama persis dengan yang dicatat Upskill saat pengajuan dibuat.
export function cocokkan(hasil, pengajuan, { waktuTandaTangan, sekarangDipakai = [] }) {
  for (const kunci of ['nomor', 'seed', 'repo', 'commit', 'challenge']) {
    if (typeof pengajuan[kunci] !== 'string' || hasil[kunci] !== pengajuan[kunci]) return { diterima: false, alasan: `${kunci} tidak cocok` };
  }
  if (hasil.lulus !== true) return { diterima: false, alasan: 'karya belum lolos' };
  if (sekarangDipakai.includes(pengajuan.nomor)) return { diterima: false, alasan: 'nomor sudah dipakai' };
  const t = Date.parse(waktuTandaTangan);
  if (!(t <= Date.parse(pengajuan.batas))) return { diterima: false, alasan: 'lewat batas waktu' };
  if (!(t >= Date.parse(pengajuan.dibuat))) return { diterima: false, alasan: 'bukti lebih tua dari pengajuan' };
  return { diterima: true, alasan: 'semua syarat terpenuhi' };
}

// `gh` memeriksa tanda tangan Sigstore, workflow penanda tangan beserta versinya,
// repo dan commit asal, serta jenis mesin.
export function periksaTandaTangan(berkas, { repo, commit, workflowResmi, versiWorkflow }) {
  try {
    const keluar = execFileSync('gh', ['attestation', 'verify', berkas,
      '--repo', repo, '--source-digest', commit,
      '--signer-workflow', workflowResmi, '--signer-digest', versiWorkflow,
      '--deny-self-hosted-runners', '--format', 'json'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const waktu = JSON.parse(keluar).flatMap((b) => b.verificationResult.verifiedTimestamps.map((v) => v.timestamp));
    if (!waktu.length) return { sah: false, alasan: 'tidak ada waktu tanda tangan' };
    // Waktu paling akhir dipakai, supaya bukti lama tidak menolong bukti yang terlambat.
    return { sah: true, waktu: new Date(Math.max(...waktu.map(Date.parse))).toISOString() };
  } catch (e) {
    const pesan = String(e.stderr ?? e.message).trim().split('\n').filter(Boolean).at(-1);
    return { sah: false, alasan: pesan };
  }
}

export function periksaBukti(berkas, pengajuan, kebijakan, sekarangDipakai = []) {
  const ttd = periksaTandaTangan(berkas, { ...kebijakan, repo: pengajuan.repo, commit: pengajuan.commit });
  if (!ttd.sah) return { diterima: false, tahap: 'tanda tangan', alasan: ttd.alasan };
  const putusan = cocokkan(JSON.parse(readFileSync(berkas, 'utf8')), pengajuan, { waktuTandaTangan: ttd.waktu, sekarangDipakai });
  return { tahap: 'isi', ...putusan };
}
