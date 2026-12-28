
const { provjeriGraf } = require("./provjeraGrafa");

const scenarijS5 = {
  R: { id: "R", parents: [] },
  A: { id: "A", parents: ["R"] },
  B: { id: "B", parents: ["R"] },
  M1: { id: "M1", parents: ["A", "B"] },
  M2: { id: "M2", parents: ["A", "B"] }
};

const rezultat = provjeriGraf(scenarijS5);

console.log("TEST 1 - Ispravan graf S5");
console.log("Aciklican:", rezultat.aciklican);
console.log("Redoslijed:", rezultat.redoslijed);

const grafSCiklusom = {
  X: { id: "X", parents: ["Y"] },
  Y: { id: "Y", parents: ["X"] }
};

const rezultatCiklus = provjeriGraf(grafSCiklusom);

console.log("TEST 2 - Graf s ciklusom");
console.log("Aciklican:", rezultatCiklus.aciklican);
console.log("Redoslijed:", rezultatCiklus.redoslijed);
