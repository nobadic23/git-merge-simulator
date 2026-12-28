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

