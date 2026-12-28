#!/usr/bin/env bash
set -e

TEST_DIR=$(mktemp -d)
trap 'rm -rf "$TEST_DIR"' EXIT

cd "$TEST_DIR"

git init -q
git config user.name "Test"
git config user.email "test@example.com"

TREE=$(git hash-object -t tree --stdin </dev/null)

R=$(echo "R" | git commit-tree "$TREE")
A=$(echo "A" | git commit-tree "$TREE" -p "$R")
B=$(echo "B" | git commit-tree "$TREE" -p "$R")

M1=$(echo "M1" | git commit-tree "$TREE" -p "$A" -p "$B")
M2=$(echo "M2" | git commit-tree "$TREE" -p "$A" -p "$B")

echo "Ocekivane merge baze: A i B"
echo "A = $A"
echo "B = $B"

echo "Rezultat Git merge-base --all:"
git merge-base --all "$M1" "$M2"
