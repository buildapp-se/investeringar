# Börsfall

Läst 2026-12-29 med pdftotext. Underlag för rutan "Om börsen halveras" på startsidan (`borsfall` i `site/avgifter.js`).

## Källan

MSCI World Index (USD), faktablad per 30 november 2026, rutan "Maximum drawdown": 2007-10-31 till 2009-03-09.

- Bruttoavkastning: 57,46 %, [msci-world-index.pdf](https://www.msci.com/documents/10199/255599/msci-world-index.pdf). Den länkas från sajten.
- Nettoavkastning: 57,82 %, [msci-world-index-usd-net.pdf](https://www.msci.com/documents/10199/255599/msci-world-index-usd-net.pdf).

Sajten skriver 57 %, vilket stämmer med båda avrundade nedåt. Talet är i dollar; fallet i kronor är inte kontrollerat. Adresserna visar alltid senaste månaden, så talet kan bytas om ett större fall kommer.

## Antaganden i räknaren

- Ett räkneexempel på det egna sparandet, ingen historisk serie och ingen prognos.
- Värdet halveras på en gång efter ungefär en sjättedel av tiden, halva tiden eller sista året. Sedan växer det med samma procent och samma månadssparande som förut. I verkligheten tar ett fall månader eller år.
- Vid högst två år är de tre tidpunkterna inte olika och rutan dold, och vid negativ avkastning är rutan dold.
