function ucitajGitPovijest(tekst) {
  const commits = {};
  const retci = tekst.trim().split(/\r?\n/);

  for (const redak of retci) {
    const dijelovi = redak.trim().split(/\s+/);
    const id = dijelovi[0];
    const parents = dijelovi.slice(1);

    if (commits[id]) {
      throw new Error("Duplicirani commit: " + id);
    }

    commits[id] = { id, parents };
  }

  return commits;
}

module.exports= {ucitajGitPovijest};