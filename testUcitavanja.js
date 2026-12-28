const assert = require("node:assert/strict");
const { provjeriGraf } = require("./provjeraGrafa");
const { ucitajGitPovijest } = require("./ucitajGitPovijest");

const gitPodaci = `
C B
B A
A
`;

const commits  = ucitajGitPovijest(gitPodaci);
const rezultat = provjeriGraf(commits );

assert.equal(Object.keys(commits).length, 3);
assert.deepEqual(commits.C.parents, ["B"]);
assert.deepEqual(commits.B.parents, ["A"]);
assert.deepEqual(commits.A.parents, []);

assert.equal(rezultat.aciklican, true);
assert.deepEqual(rezultat.redoslijed, ["C", "B", "A"]);

console.log("TEST 3 PROSAO - Ispravno ucitavanje povijesti");

const neispravniPodaci = `
C B
B X
A
`;

const neispravniCommits =
  ucitajGitPovijest(neispravniPodaci);

assert.throws(
  () => provjeriGraf(neispravniCommits),
  /Nepostojeci roditelj: X/
);

console.log("TEST 4 PROSAO - Nepostojeci roditelj otkriven");

const dupliciraniPodaci = `
A
B A
A
`;

assert.throws(
  () => ucitajGitPovijest(dupliciraniPodaci),
  /Duplicirani commit: A/
);

console.log("TEST 5 PROSAO - Duplicirani commit otkriven");
