
# Početna analiza stvarnih Git repozitorija

## Analizirani repozitoriji

1. nobadic23/git-merge-simulator
2. octocat/Hello-World

## Rezultati

| Pokazatelj | git-merge-simulator | Hello-World |
|---|---:|---:|
| Broj commitova | 10 | 5 |
| Broj roditeljskih veza | 9 | 5 |
| Broj merge commitova | 0 | 1 |
| Udio merge commitova | 0 % | 20 % |
| Acikličnost grafa | Da | Da |

## Interpretacija

Povijest oba repozitorija modelirana je usmjerenim
grafom čiji su vrhovi commitovi, a bridovi
neposredne roditeljske veze.

Za oba grafa Kahnov algoritam vratio je rezultat
aciklican = true, što znači da je uspješno
obrađeno svih |V| vrhova.

U početnom izvozu vlastitog repozitorija nije
pronađen nijedan merge commit, dok je u
repozitoriju Hello-World pronađen jedan.

Udio merge commitova računamo formulom:

p = (broj merge commitova / broj commitova) * 100 %

Za vlastiti repozitorij dobivamo 0 %,
a za Hello-World 20 %.

## Ograničenja

Rezultati se odnose na dostupnu povijest u trenutku
izvoza, a ne nužno na sve commitove koji će
postojati u završnoj verziji projekta.

Ova analiza ne dokazuje da u repozitorijima nema
slučajeva s više merge baza. Njihovu učestalost
potrebno je zasebno ispitati.
