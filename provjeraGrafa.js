function provjeriGraf(commits) {
  const ids = Object.keys(commits);
  const ulazniStupanj = {};

  for (const id of ids) {
    ulazniStupanj[id] = 0;
  }

  for (const id of ids) {
    for (const roditelj of commits[id].parents) {
      if (!(roditelj in ulazniStupanj)) {
        throw new Error("Nepostojeci roditelj: " + roditelj);
      }
      ulazniStupanj[roditelj]++;
    }
  }

  const red = ids.filter(
    id => ulazniStupanj[id] === 0
  );

  const redoslijed = [];
  let pozicija = 0;

  while (pozicija < red.length) {
    const trenutni = red[pozicija++];
    redoslijed.push(trenutni);

    for (const roditelj of commits[trenutni].parents) {
      ulazniStupanj[roditelj]--;

      if (ulazniStupanj[roditelj] === 0) {
        red.push(roditelj);
      }
    }
  }

  return {
    aciklican: redoslijed.length === ids.length,
    redoslijed: redoslijed
  };
}

//test
const scenarijS5 = {
  R: { id: "R", parents: [] },
  A: { id: "A", parents: ["R"] },
  B: { id: "B", parents: ["R"] },
  M1: { id: "M1", parents: ["A", "B"] },
  M2: { id: "M2", parents: ["A", "B"] }
};

const rezultat = provjeriGraf(scenarijS5);

console.log("TEST 1 - Ispravan graf S5");
console.log("Je li graf aciklican?", rezultat.aciklican);
console.log("Topoloski redoslijed:", rezultat.redoslijed);

const grafSCiklusom = {
  X: { id: "X", parents: ["Y"] },
  Y: { id: "Y", parents: ["X"] }
};

const rezultatCiklus = provjeriGraf(grafSCiklusom);

console.log("TEST 2 - Graf s ciklusom");
console.log("Je li graf aciklican?", rezultatCiklus.aciklican);
console.log("Topoloski redoslijed:", rezultatCiklus.redoslijed);

module.exports = {provjeriGraf};