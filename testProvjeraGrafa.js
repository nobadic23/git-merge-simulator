const assert = require("node:assert/strict");
const { provjeriGraf } = require("./provjeraGrafa");

const scenarijS5 = {
  R: { id: "R", parents: [] },
  A: { id: "A", parents: ["R"] },
  B: { id: "B", parents: ["R"] },
  M1: { id: "M1", parents: ["A", "B"] },
  M2: { id: "M2", parents: ["A", "B"] }
};

const rezultatS5 = provjeriGraf(scenarijS5);

assert.equal(rezultatS5.aciklican, true);
assert.equal(rezultatS5.redoslijed.length, 5);

for (const [id, commit] of Object.entries(scenarijS5)) {
  for (const roditelj of commit.parents) {
    assert.ok(
      rezultatS5.redoslijed.indexOf(id) <
      rezultatS5.redoslijed.indexOf(roditelj)
    );
  }
}

console.log("TEST 1 PROSAO - Ispravan graf S5");

const grafSCiklusom = {
  X: { id: "X", parents: ["Y"] },
  Y: { id: "Y", parents: ["X"] }
};

const rezultatCiklus = provjeriGraf(grafSCiklusom);

assert.equal(rezultatCiklus.aciklican, false);
assert.deepEqual(rezultatCiklus.redoslijed, []);

console.log("TEST 2 PROSAO - Ciklus je prepoznat");
