
const fs = require("fs");

const { provjeriGraf } = require("./provjeraGrafa");
const { ucitajGitPovijest } = require("./ucitajGitPovijest");

const nazivDatoteke = process.argv[2] || "git-povijest.txt";
const tekst = fs.readFileSync(nazivDatoteke, "utf8");

const commits = ucitajGitPovijest(tekst);

const rezultat = provjeriGraf(commits);

const brojCommitova = Object.keys(commits).length;

const brojVeza = Object.values(commits)
  .reduce((zbroj, commit) => zbroj + commit.parents.length, 0);

const brojMergeCommitova = Object.values(commits)
  .filter(commit => commit.parents.length >= 2).length;

console.log("ANALIZA STVARNOG GIT REPOZITORIJA");
console.log("Datoteka:", nazivDatoteke);
console.log("--------------------------------");
console.log("Broj commitova:", brojCommitova);
console.log("Broj roditeljskih veza:", brojVeza);
console.log("Broj merge commitova:", brojMergeCommitova);
console.log("Graf je aciklican:", rezultat.aciklican);
console.log(
  "Broj topoloski obradenih commitova:",
  rezultat.redoslijed.length
);

console.log(
  "Udio merge commitova:",
  brojCommitova === 0
    ? "Nije definiran"
    : ((brojMergeCommitova / brojCommitova) * 100).toFixed(2) + "%"
);
