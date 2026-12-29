# Rezultati analize više merge baza

## Cilj analize

Cilj je provjeriti pojavljuju li se slučajevi s više najboljih zajedničkih predaka u stvarnoj Git povijesti.

Analiziran je javni repozitorij `git/git`.

## Metodologija

Odabrano je 100 merge commitova iz dostupne povijesti. Za svaki commit izdvojena su prva dva roditelja i analizirana pomoću naredbe:

`git merge-base --all X Y`

Početna analiza provedena je na plitkoj kopiji repozitorija. Naknadno je dohvaćena potpuna povijest, a oba pronađena slučaja ponovno su provjerena.

## Rezultati početnog uzorka

| Pokazatelj | Rezultat |
|---|---:|
| Analizirani parovi roditelja | 100 |
| Parovi s jednom merge bazom | 98 |
| Parovi s više merge baza | 2 |
| Parovi bez zajedničke baze | 0 |
| Udio parova s više merge baza | 2,00 % |

## Prvi pronađeni slučaj

Commitovi:

- X: `66322ebc4a4f4199eab94363be266c405ce213c4`
- Y: `7f8e7bed004f56f81e18e7bae54feef86d6f9540`

Pronađene merge baze:

- `dbf0ae4b031f87a2770f0f1c1d9c7db24354236f`
- `26fb6218861439044a5f556207aa923a19b1f059`

Broj merge baza: **2**.

## Drugi pronađeni slučaj

Commitovi:

- X: `008245212acd3013e141ca6de23333144658d946`
- Y: `1406cb925392749d489f3d99a3ab62a626ed4c88`

Pronađene merge baze:

- `744a0c0bee0a62e05d7fe4c262340d114dd9ddfa`
- `eacee88cf8a27cb141c64433465da2542806facf`

Broj merge baza: **2**.

## Provjera na potpunoj povijesti

Nakon naredbe `git fetch --unshallow origin`, Git je za `--is-shallow-repository` vratio `false`.

Ponovljene provjere oba pronađena para naredbom `git merge-base --all` vratile su iste merge baze.

## Ograničenja

Uzorak obuhvaća roditeljske parove 100 odabranih merge commitova, a ne sve moguće parove commitova. Dobivenih 2 % predstavlja udio u odabranom početnom uzorku, a ne učestalost u cijelom repozitoriju.

Rezultati su dobiveni Gitovom naredbom. Usporedba s vlastitim algoritmom za pronalazak merge baza bit će provedena nakon povezivanja dijelova simulatora.