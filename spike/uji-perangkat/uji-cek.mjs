// Menjalankan cek.mjs, membuka alamatnya dengan browser, lalu memeriksa hasil di terminal.
// Pemakaian: node uji-cek.mjs chromium | safari
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const browser = process.argv[2] ?? 'chromium';
const cek = spawn(process.execPath, ['cek.mjs', 'fe-001-kartu-profil']);
let keluaran = '';
const alamat = await new Promise((ok) => cek.stdout.on('data', (d) => {
  keluaran += d; const m = String(d).match(/http:\S+/); if (m) ok(m[0]);
}));
const selesai = new Promise((ok) => cek.on('exit', ok));

let tutup = async () => {};
if (browser === 'chromium') {
  const { chromium } = await import('playwright');
  const b = await chromium.launch(); const pg = await b.newPage();
  pg.on('console', (m) => console.log('[konsol halaman]', m.text()));
  pg.on('pageerror', (e) => console.log('[error halaman]', e.message));
  pg.on('requestfailed', (r) => console.log('[permintaan gagal]', r.url(), r.failure()?.errorText));
  pg.on('response', (r) => console.log('[respons]', r.status(), r.url()));
  console.log('membuka', alamat);
  await pg.goto(alamat);
  console.log('halaman dimuat');
  tutup = () => b.close();
} else {
  // WebDriver mentah ke safaridriver (port 4444), tanpa dependensi tambahan.
  const wd = 'http://127.0.0.1:4444';
  const r = await (await fetch(`${wd}/session`, { method: 'POST', body: JSON.stringify({ capabilities: { alwaysMatch: { browserName: 'safari' } } }) })).json();
  const sid = r.value.sessionId;
  await fetch(`${wd}/session/${sid}/url`, { method: 'POST', body: JSON.stringify({ url: alamat }) });
  const exec = async (script) => (await (await fetch(`${wd}/session/${sid}/execute/async`, { method: 'POST', body: JSON.stringify({ script, args: [] }) })).json()).value;
  const info = await exec(`const done = arguments[0];
    (async () => {
      const ada = !!(navigator.storage && navigator.storage.persist);
      const sebelum = ada ? await navigator.storage.persisted() : null;
      const minta = ada ? await navigator.storage.persist() : null;
      const sesudah = ada ? await navigator.storage.persisted() : null;
      localStorage.setItem('upskill.uji', '1');
      done({ ua: navigator.userAgent, ada, sebelum, minta, sesudah, localStorage: localStorage.getItem('upskill.uji') });
    })().catch(e => done({ error: String(e) }));`);
  console.log('Safari storage:', JSON.stringify(info));
  tutup = () => fetch(`${wd}/session/${sid}`, { method: 'DELETE' });
}
const kode = await Promise.race([selesai, new Promise((ok) => setTimeout(() => ok('waktu habis'), 30000))]);
if (kode === 'waktu habis') { console.log('Keluaran cek.mjs sejauh ini:\n' + keluaran); cek.kill(); await tutup(); throw new Error('cek.mjs tidak selesai dalam 30 detik'); }
await tutup();
console.log(keluaran);
assert.equal(kode, 0);
assert.equal((keluaran.match(/✅/g) ?? []).length, 3);
assert.equal((keluaran.match(/⏳/g) ?? []).length, 1);
assert.ok(!keluaran.includes('❌'));
console.log(`npm run cek lulus di ${process.platform} dengan ${browser}`);
