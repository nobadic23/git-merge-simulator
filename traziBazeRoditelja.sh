#!/usr/bin/env bash
set -euo pipefail

REPO="/tmp/git-veliki-repo"

mapfile -t mergeovi < <(
  git -C "$REPO" log --merges \
    --format="%H" -n 100
)

ukupno=0
viseBaza=0
jednaBaza=0
bezBaze=0

echo "ANALIZA RODITELJA MERGE COMMITOVA"
echo "----------------------------------"

for merge in "${mergeovi[@]}"; do

  roditelji=$(git -C "$REPO" show -s --format="%P" "$merge")
  read -r -a listaRoditelja <<< "$roditelji"

  if [ "${#listaRoditelja[@]}" -lt 2 ]; then
    continue
  fi

  x="${listaRoditelja[0]}"
  y="${listaRoditelja[1]}"

  if rezultat=$(git -C "$REPO" merge-base --all "$x" "$y"); then
    brojBaza=$(printf '%s\n' "$rezultat" | wc -l)
  else
    status=$?
    if [ "$status" -eq 1 ]; then
      brojBaza=0
    else
      echo "Greska pri obradi merge commita $merge" >&2
      exit "$status"
    fi
  fi

  ((ukupno+=1))

  if [ "$brojBaza" -gt 1 ]; then
    ((viseBaza+=1))
    echo
    echo "PRONADEN SLUCAJ S VISE MERGE BAZA!"
    echo "Merge commit: $merge"
    echo "Roditelj 1: $x"
    echo "Roditelj 2: $y"
    echo "Broj baza: $brojBaza"
    echo "Baze:"
    echo "$rezultat"
  elif [ "$brojBaza" -eq 1 ]; then
    ((jednaBaza+=1))
  else
    ((bezBaze+=1))
  fi

done

echo
echo "REZULTATI"
echo "Ukupno provjerenih parova: $ukupno"
echo "Parova s jednom bazom: $jednaBaza"
echo "Parova s vise baza: $viseBaza"
echo "Parova bez zajednicke baze: $bezBaze"

if [ "$ukupno" -gt 0 ]; then
  awk -v v="$viseBaza" -v u="$ukupno" \
    'BEGIN {
      printf "Udio parova s vise baza: %.2f%%\n", v/u*100
    }'
fi
