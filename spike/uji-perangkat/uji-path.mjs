// Memastikan server menolak permintaan berkas di luar folder challenge.
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
const cek = spawn(process.execPath, ['cek.mjs', 'fe-001-kartu-profil']);
const alamat = await new Promise((ok) => cek.stdout.on('data', (d) => { const m = String(d).match(/http:\S+/); if (m) ok(m[0]); }));
for (const jalur of ['..%2Fpackage.json', '..%5Cpackage.json', '%2e%2e/package.json']) {
  const r = await fetch(alamat + jalur);
  console.log(jalur, r.status);
  assert.notEqual(r.status, 200, `berkas di luar folder terbaca lewat ${jalur}`);
}
assert.equal((await fetch(alamat + 'style.css')).status, 200);
cek.kill();
console.log(`Pemeriksaan path lulus di ${process.platform}`);
