
const scenarijS5 = {
  R: { id: "R", parents: [] },
  A: { id: "A", parents: ["R"] },
  B: { id: "B", parents: ["R"] },
  M1: { id: "M1", parents: ["A", "B"] },
  M2: { id: "M2", parents: ["A", "B"] }
};

const ocekivaneBaze = ["A", "B"];

function usporediBaze(dobiveneBaze, ocekivaneBaze) {
  const dobivene = [...new Set(dobiveneBaze)].sort();
  const ocekivane = [...new Set(ocekivaneBaze)].sort();

  return (
    dobivene.length === ocekivane.length &&
    dobivene.every((baza, i) => baza === ocekivane[i])
  );
}

console.log(
  "Provjera usporedbe:",
  usporediBaze(["B", "A"], ocekivaneBaze)
);

console.log(
  "TEST 1 - Jednake baze:",
  usporediBaze(["B", "A"], ["A", "B"])
);

console.log(
  "TEST 2 - Nedostaje jedna baza:",
  usporediBaze(["A"], ["A", "B"])
);

console.log(
  "TEST 3 - Pogresna baza:",
  usporediBaze(["A", "R"], ["A", "B"])
);
