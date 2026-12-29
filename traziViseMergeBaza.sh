#!/usr/bin/env bash
set -euo pipefail

REPO="/tmp/git-veliki-repo"

mapfile -t commitovi < <(
  git -C "$REPO" log --merges \
    --format="%H" -n 30
)

broj=${#commitovi[@]}
ukupno=0
viseBaza=0
jednaBaza=0
bezBaze=0

echo "ANALIZA VISE MERGE BAZA"
echo "------------------------"
echo "Odabrano commitova: $broj"

for ((i=0; i<broj; i++)); do
  for ((j=i+1; j<broj; j++)); do

    x="${commitovi[i]}"
    y="${commitovi[j]}"

    if rezultat=$(git -C "$REPO" merge-base --all "$x" "$y"); then
      brojBaza=$(printf '%s\n' "$rezultat" | wc -l)
    else
      status=$?
      if [ "$status" -eq 1 ]; then
        brojBaza=0
      else
        echo "Git greska za par $x $y" >&2
        exit "$status"
      fi
    fi

    ((ukupno+=1))

    if [ "$brojBaza" -gt 1 ]; then
      ((viseBaza+=1))
      echo "Pronaden par s $brojBaza merge baza:"
      echo "X: $x"
      echo "Y: $y"
      echo "$rezultat"
      echo "------------------------"
    elif [ "$brojBaza" -eq 1 ]; then
      ((jednaBaza+=1))
    else
      ((bezBaze+=1))
    fi

  done
done

echo
echo "REZULTATI"
echo "Ukupno parova: $ukupno"
echo "Parova s jednom bazom: $jednaBaza"
echo "Parova s vise baza: $viseBaza"
echo "Parova bez zajednicke baze: $bezBaze"

if [ "$ukupno" -gt 0 ]; then
  awk -v v="$viseBaza" -v u="$ukupno" \
    'BEGIN {
      printf "Udio parova s vise baza: %.2f%%\n", v/u*100
    }'
fi
