#!/usr/bin/env bash
# Menguji ADR 0014 dari akun GitHub yang bukan pemilik Upskill.
# Membuat dua repo publik di akun itu: upskill-coba dan fork upskill.
# Pemakaian: bash uji-akun-kedua.sh
set -euo pipefail

VERSI=ee2d11649c1d8a630af0f15838974e80ee1450f1 # versi workflow resmi yang diterima
PEMILIK=Ahmad-Mufti
SEED=0123456789abcdef0123456789abcdef
SINI=$(cd "$(dirname "$0")" && pwd)
UPSKILL=$(git -C "$SINI" rev-parse --show-toplevel)

for alat in gh git node perl; do command -v "$alat" >/dev/null || { echo "Belum terpasang: $alat"; exit 1; }; done
AKUN=$(gh api user --jq .login)
ID=$(gh api user --jq .id)
if [[ $(tr '[:upper:]' '[:lower:]' <<< "$AKUN") == $(tr '[:upper:]' '[:lower:]' <<< "$PEMILIK") ]]; then
  echo "Akun yang aktif masih $AKUN. Pindah dulu ke akun kedua: gh auth switch"; exit 1
fi
if gh api "repos/$AKUN/upskill-coba" --silent 2>/dev/null; then
  echo "Repo $AKUN/upskill-coba sudah ada. Skrip berhenti supaya tidak menimpanya."; exit 1
fi
echo "Skrip akan membuat dua repo PUBLIK di akun $AKUN: upskill-coba dan fork upskill."
echo "Nama akun itu juga tercatat permanen di log tanda tangan publik."
read -r -p "Ketik ya untuk lanjut: " jawab
[[ $jawab == ya ]] || { echo "Dibatalkan."; exit 1; }

KERJA=$(mktemp -d)
# Kredensial dan identitas hanya berlaku untuk perintah di skrip ini. Email memakai
# alamat noreply, supaya email pribadi tidak ikut terbit.
g() { git -c credential.helper= -c 'credential.helper=!gh auth git-credential' -c user.name="$AKUN" -c user.email="$ID+$AKUN@users.noreply.github.com" -c commit.gpgsign=false "$@"; }
ulangi() { local i; for i in 1 2 3 4 5 6; do "$@" && return 0; sleep 5; done; return 1; }

echo; echo "1/4 Menyiapkan versi workflow curang di fork..."
gh repo fork "$PEMILIK/upskill" --clone=false >/dev/null
FORK=$(gh api "repos/$AKUN/upskill" --jq 'select(.fork).full_name')
[[ -n $FORK ]] || { echo "Fork upskill tidak ditemukan di akun $AKUN."; exit 1; }
g clone -q "$UPSKILL" "$KERJA/fork"
g -C "$KERJA/fork" checkout -q -b uji-fork "$VERSI"
# Curang: hasil tetap ditandatangani walau karyanya tidak lolos.
perl -pi -e "s/if: needs\.uji\.outputs\.lulus == 'true'/if: always()/" "$KERJA/fork/.github/workflows/purwarupa-uji-resmi.yml"
g -C "$KERJA/fork" commit -qam "Percobaan curang: selalu tanda tangani"
VERSI_FORK=$(git -C "$KERJA/fork" rev-parse HEAD)
ulangi g -C "$KERJA/fork" push -qf "https://github.com/$FORK.git" uji-fork

echo "2/4 Membuat repo $AKUN/upskill-coba..."
COBA=$KERJA/coba
cp -R "$SINI/template-pelajar" "$COBA"
mkdir "$COBA/tiket-curang"
cp "$SINI/kasus/hafalan/hitung.mjs" "$SINI/kasus/hafalan/index.html" "$COBA/tiket-curang/"
A=$COBA/.github/workflows
sed "s/@VERSI/@$VERSI/; s/folder: tiket/folder: tiket-curang/" "$A/ajukan.yml" > "$A/ajukan-curang.yml"
sed "s/@VERSI/@$VERSI_FORK/; s/folder: tiket/folder: tiket-curang/" "$A/ajukan.yml" > "$A/ajukan-fork.yml"
sed "s/@VERSI/@$VERSI/" "$A/ajukan.yml" > "$KERJA/a" && mv "$KERJA/a" "$A/ajukan.yml"
g -C "$COBA" init -q
g -C "$COBA" checkout -q -b main
g -C "$COBA" add .
g -C "$COBA" commit -qm "Tambah tiket nobar"
gh repo create upskill-coba --public >/dev/null
ulangi g -C "$COBA" push -q "https://github.com/$AKUN/upskill-coba.git" main
COMMIT=$(git -C "$COBA" rev-parse HEAD)
REPO=$AKUN/upskill-coba

echo "3/4 Menjalankan tiga pengajuan (sekitar dua menit)..."
ajukan() { ulangi gh workflow run "$1" --repo "$REPO" --ref main -f nomor="$2" -f seed="$SEED" >/dev/null 2>&1; }
ajukan ajukan.yml P-101 || { echo "Workflow ajukan.yml tidak bisa dijalankan."; exit 1; }
ajukan ajukan-curang.yml P-102 || { echo "Workflow ajukan-curang.yml tidak bisa dijalankan."; exit 1; }
FORK_JALAN=ya; ajukan ajukan-fork.yml P-103 || FORK_JALAN=tidak

tunggu() { # mencetak kesimpulan run terakhir dari satu workflow
  local s='' i
  for i in $(seq 1 90); do
    s=$(gh run list --repo "$REPO" --workflow "$1" --limit 1 --json status,conclusion --jq '.[0] | select(.status == "completed") | .conclusion' 2>/dev/null || true)
    [[ -n $s ]] && { echo "$s"; return; }
    sleep 5
  done
  echo "tidak selesai"
}
unduh() { # <workflow> <nomor>; berhasil hanya bila bukti ada
  local id
  id=$(gh run list --repo "$REPO" --workflow "$1" --limit 1 --json databaseId --jq '.[0].databaseId')
  gh run download "$id" --repo "$REPO" --name "hasil-$2" --dir "$KERJA/$2" >/dev/null 2>&1
}
periksa() { node "$SINI/pencatat/periksa.mjs" "$1" "$REPO" "$COMMIT" "$2" "$SEED" "$VERSI" 2>&1 || true; }

S1=$(tunggu ajukan.yml); S2=$(tunggu ajukan-curang.yml)
S3="tidak bisa dijalankan"; [[ $FORK_JALAN == ya ]] && S3=$(tunggu ajukan-fork.yml)

echo "4/4 Memeriksa bukti..."
echo; echo "===== HASIL (salin mulai dari sini) ====="
echo "Repo: https://github.com/$REPO"
echo "Commit: $COMMIT"
echo "Versi fork: $VERSI_FORK"
if unduh ajukan.yml P-101; then
  echo "A. Karya jujur [run: $S1] (harus Diterima): $(periksa "$KERJA/P-101/hasil.json" P-101)"
  perl -pe 's/P-101/P-999/' "$KERJA/P-101/hasil.json" > "$KERJA/ubahan.json"
  echo "B. Hasil diubah (harus Ditolak): $(periksa "$KERJA/ubahan.json" P-999)"
else
  echo "A. Karya jujur [run: $S1]: TIDAK ADA BUKTI, padahal seharusnya ada"
fi
if unduh ajukan-curang.yml P-102; then
  echo "C. Karya hafalan [run: $S2]: ADA BUKTI, padahal seharusnya tidak: $(periksa "$KERJA/P-102/hasil.json" P-102)"
else
  echo "C. Karya hafalan [run: $S2] (seharusnya tanpa bukti): tidak ada bukti"
fi
if [[ $FORK_JALAN == ya ]] && unduh ajukan-fork.yml P-103; then
  echo "D. Workflow dari fork [run: $S3] (harus Ditolak): $(periksa "$KERJA/P-103/hasil.json" P-103)"
else
  echo "D. Workflow dari fork [run: $S3]: tidak menghasilkan bukti"
fi
echo "===== SELESAI ====="
