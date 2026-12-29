
const fs = require("fs");
const { ucitajGitPovijest } = require("./ucitajGitPovijest");
const { provjeriGraf } = require("./provjeraGrafa");

function analiziraj(datoteka, naziv) {
  const tekst = fs.readFileSync(datoteka, "utf8");
  const commits = ucitajGitPovijest(tekst);
  const lista = Object.values(commits);

  const rezultat = provjeriGraf(commits);

  if (!rezultat.aciklican) {
    throw new Error("Graf nije aciklican: " + naziv);
  }

  return {
    naziv,
    commitovi: lista.length,
    veze: lista.reduce(
      (zbroj, c) => zbroj + c.parents.length, 0
    ),
    merge: lista.filter(
      c => c.parents.length >= 2
    ).length
  };
}

const podaci = [
  analiziraj("git-povijest.txt", "Nas projekt"),
  analiziraj("git-povijest-2.txt", "Hello-World"),
  analiziraj("git-povijest-3.txt", "git/git")
];
const podaciSlika1 = podaci.filter(repo => repo.naziv === "git/git");

const boje = ["#2563eb", "#10b981", "#f59e0b"];
const pokazatelji = [
  ["commitovi", "Commitovi"],
  ["veze", "Roditeljske veze"],
  ["merge", "Merge commitovi"]
];

const maksimum = Math.max(
  1,
  ...podaci.flatMap(p =>
    pokazatelji.map(([kljuc]) => p[kljuc])
  )
);

let svg = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="760" height="420"
     viewBox="0 0 760 420">

<rect width="760" height="420" fill="white"/>

<text x="380" y="35" text-anchor="middle"
      font-size="21" font-family="Arial"
      font-weight="bold">
 Broj commitova, roditeljskih veza i merge commitova u repozitoriju git/git
</text>

<line x1="75" y1="325" x2="700" y2="325"
      stroke="#333" stroke-width="2"/>
`;


podaciSlika1.forEach((repo, i) => {
  pokazatelji.forEach(([kljuc], j) => {
    const vrijednost = repo[kljuc];
    const visina = vrijednost / maksimum * 230;
    const x = 85 + i * 215 + j * 55;
    const y = 325 - visina;

    svg += `
      <rect x="${x}" y="${y}"
            width="45" height="${visina}"
            fill="${boje[j]}"/>

      <text x="${x + 22}" y="${y - 9}"
            text-anchor="middle"
            font-size="15" font-family="Arial"
            fill="#222">${vrijednost}</text>
    `;
  });

  svg += `
    <text x="${150 + i * 215}" y="352"
          text-anchor="middle"
          font-size="16" font-family="Arial">
      ${repo.naziv}
    </text>
  `;
});

pokazatelji.forEach(([kljuc, naziv], i) => {
  const x = 100 + i * 210;

  svg += `
    <rect x="${x}" y="385" width="15" height="15"
          fill="${boje[i]}"/>
    <text x="${x + 22}" y="398"
          font-family="Arial" font-size="13">
      ${naziv}
    </text>
  `;
});

svg += "</svg>";

fs.writeFileSync("grafikon-repozitoriji.svg", svg);

console.log("Grafikon je uspjesno izraden!");
console.log("Datoteka: grafikon-repozitoriji.svg");
console.table(podaci);

//drugi 

const sirina = 700;
const visina = 400;

let svgPostotci = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="${sirina}" height="${visina}"
     viewBox="0 0 ${sirina} ${visina}">

<rect width="100%" height="100%" fill="white"/>

<text x="350" y="40"
      text-anchor="middle" font-family="Arial"
      font-size="21" font-weight="bold">
  Udio merge commitova (%)
</text>

<line x1="90" y1="320" x2="620" y2="320"
      stroke="#333" stroke-width="2"/>
`;

podaci.forEach((repo, i) => {
  const postotak = repo.commitovi === 0
    ? 0
    : (repo.merge / repo.commitovi) * 100;

  const visinaStupca = postotak / 35 * 240;
  const x = 130 + i * 190;
  const y = 320 - visinaStupca;

  svgPostotci += `
    <rect x="${x}" y="${y}"
          width="85" height="${visinaStupca}"
          fill="#2563eb"/>

    <text x="${x + 42}" y="${y - 10}"
          text-anchor="middle" font-family="Arial"
          font-size="17">
      ${postotak.toFixed(1)}%
    </text>

    <text x="${x + 42}" y="350"
          text-anchor="middle" font-family="Arial"
          font-size="15">
      ${repo.naziv}
    </text>
  `;
});

svgPostotci += `
  <line x1="90" y1="80" x2="90" y2="320"
        stroke="#333" stroke-width="1"/>

  <text x="75" y="325" text-anchor="end"
        font-family="Arial" font-size="13">0%</text>
  <text x="75" y="256" text-anchor="end"
        font-family="Arial" font-size="13">10%</text>
  <text x="75" y="188" text-anchor="end"
        font-family="Arial" font-size="13">20%</text>
  <text x="75" y="119" text-anchor="end"
        font-family="Arial" font-size="13">30%</text>
  <text x="75" y="85" text-anchor="end"
        font-family="Arial" font-size="13">35%</text>
`;

svgPostotci += "</svg>";

fs.writeFileSync(
  "grafikon-udio-merge.svg",
  svgPostotci
);

console.log("Drugi grafikon je izraden!");
