#!/usr/bin/env bash
# Memeriksa tanda tangan DCO (Signed-off-by) pada setiap commit di sebuah PR.
#
# Pemakaian: scripts/check-dco.sh <sha-base> <sha-head>
#
# Setiap commit non-merge di rentang base..head wajib punya baris
# "Signed-off-by: Nama <email>" dengan email yang sama dengan email penulis commit.
#
# Pengecualian hanya berlaku bila PR berasal dari branch di repository ini sendiri
# (PR_INTERNAL=true), karena hanya pemilik yang bisa membuat branch di sini:
# - dependabot[bot]: bot tidak bisa memberi pernyataan DCO;
# - commit sesi AI (noreply@anthropic.com): AI tidak bisa memberi pernyataan DCO,
#   jadi pemilik yang menandatangani saat squash merge (lihat CONTRIBUTING.md).
# PR dari fork tidak mendapat pengecualian ini, supaya email penulis tidak bisa dipalsukan.
set -euo pipefail

base=${1:?sha base belum diisi}
head=${2:?sha head belum diisi}
internal=${PR_INTERNAL:-false}

exempt_emails=(
  "49699333+dependabot[bot]@users.noreply.github.com"
  "noreply@anthropic.com"
)

fail=0
while read -r sha; do
  [[ -z "$sha" ]] && continue
  email=$(git log -1 --format='%ae' "$sha")
  subject=$(git log -1 --format='%s' "$sha")

  if [[ "$internal" == "true" ]]; then
    for e in "${exempt_emails[@]}"; do
      if [[ "$email" == "$e" ]]; then
        echo "DILEWATI: ${sha:0:7} \"$subject\" (penulis $email, PR dari repo ini)"
        continue 2
      fi
    done
  fi

  if git log -1 --format='%(trailers:key=Signed-off-by,valueonly)' "$sha" | grep -qiF "<$email>"; then
    echo "OK: ${sha:0:7} \"$subject\""
  else
    echo "TANPA DCO: ${sha:0:7} \"$subject\" (penulis $email)"
    fail=1
  fi
done < <(git rev-list --no-merges "$base..$head")

if [[ $fail -ne 0 ]]; then
  cat <<'PESAN'

Ada commit tanpa tanda tangan DCO yang cocok dengan email penulisnya.
Untuk commit terakhir:   git commit --amend --no-edit -s
Untuk semua commit di branch ini:   git rebase --signoff origin/main
Lalu push ulang branch kerjamu:   git push --force-with-lease
Penjelasan lengkap ada di CONTRIBUTING.md bagian "Tanda tangan DCO".
PESAN
fi
exit $fail
