# ISK-skatt 2027

Kontrollerat 2026-12-23.
Källa för 2027: [Skatteverket, Investeringssparkonto](https://www.skatteverket.se/investeringssparkonto).
Källa för räkneexemplet, 2026-12-03: [Så beräknas skatt på ett investeringssparkonto (ISK)](https://www.handelsbanken.se/sv/privat/spara/sparformer/investeringssparkonto/sa-beraknas-skatt-pa-isk), Handelsbanken.

Underlag för raden "Efter ISK-skatt och 2 % inflation" på startsidan (`ISK_2027` i `site/data.js`, `iskSkatt` och `efterSkattOchInflation` i `site/avgifter.js`).

## Reglerna

- Statslåneräntan den 30 november 2026 är 2,88 % (året före 2,55 %). Schablonintäkten är statslåneräntan plus en procentenhet, lägst 1,25 %: 3,88 % för 2027.
- Schablonintäkten beskattas med 30 %: 30 % av 3,88 % = 1,164 % (2026: 1,065 %) på kapital över gränsen.
- Från 1 januari 2026 är sparande upp till 300 000 kr skattefritt. Grundbeloppet gäller per person och omfattar även kapitalförsäkringar.
- Kapitalunderlaget är värdet vid ingången av varje kvartal (1 januari, 1 april, 1 juli, 1 oktober) plus årets insättningar och överföringar, delat med fyra.

## Bankens räkneexempel

Kvartalsvärden 100 000, 150 000, 200 000 och 250 000 kr, insättningar 50 000 kr: kapitalunderlag 750 000 / 4 = 187 500 kr, under 300 000 kr, skatt 0 kr. Exemplet är första kontrollen i `site/test-avgifter.mjs`.

## Antaganden i räknaren

- Samma regler alla år. Statslåneräntan sätts om varje år och gränsen kan ändras, så talet är en uppskattning.
- Hela sparandet ligger på ett ISK och personen har inget annat ISK eller kapitalförsäkring som delar på grundbeloppet.
- Skatten dras från kontot vid varje årsslut. I verkligheten betalas den via deklarationen året efter.
- Inflation 2 % per år, Riksbankens mål. Inte en prognos.
- Procentfältet är avkastning efter fondavgift, så fondavgiften räknas inte av en gång till.
