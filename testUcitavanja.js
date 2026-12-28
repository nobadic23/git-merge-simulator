const { provjeriGraf } = require("./provjeraGrafa");
const { ucitajGitPovijest } = require("./ucitajGitPovijest");

const gitPodaci = `
C B
B A
A
`;

const ucitaniCommits = ucitajGitPovijest(gitPodaci);
const rezultat = provjeriGraf(ucitaniCommits);

console.log("TEST 3 - Ispravna povijest");
console.log("Aciklican:", rezultat.aciklican);
console.log("Redoslijed:", rezultat.redoslijed);


// TEST 4: Nedostajuci roditelj

const neispravniPodaci = `
C B
B X
A
`;

try {
  const neispravniCommits =
    ucitajGitPovijest(neispravniPodaci);

  provjeriGraf(neispravniCommits);

  console.log("TEST 4 - Greska nije otkrivena");
} catch (greska) {
  console.log(
    "TEST 4 - Otkriven problem:",
    greska.message
  );
}
