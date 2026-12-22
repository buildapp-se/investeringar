# Får vi hämta uppgifterna automatiskt?

Villkor lästa 2026-12-23 på varje källas egen sida. Tolkningen är en lekmans, inte juridisk rådgivning. "Nej" betyder att villkoren förbjuder det eller kräver skriftligt tillstånd, inte att det är tekniskt omöjligt. Att en människa läser en avgift och skriver av talet med källa är en annan sak än att hämta sidor med ett skript.

| Källa | Automatisk hämtning | Villkoret, citat | Var |
|---|---|---|---|
| Finansinspektionen | **Ja** | "Textmaterialet på webbplatsen får användas fritt, bara källan anges." Registerfilerna nämns inte särskilt. | fi.se/sv/om-fi/om-webbplatsen |
| Avanza | **Nej** | "det är otillåtet att använda alla former av robotar, spindlar, scrapers och andra automatiska verktyg (med undantag för större sökmotorer)" och att "ändra, återpublicera, kopiera, distribuera" innehåll till allmänheten. | avanza.se/sakerhet-villkor/anvandarvillkor.html |
| Nordnet | **Nej** | "Det är heller inte tillåtet att - maskinellt eller på annat vis, via program eller annorledes - inhämta eller bearbeta material, på andra sätt än vad som uttryckligen medges av Nordnet." | nordnet.se/info/allmanna-villkor |
| Montrose | **Oklart, fråga** | Inget villkor för webbplatsens innehåll hittat. Sidan listar bara kundavtal. | montrose.io/kundinformation |
| SAVR | **Oklart, fråga** | Inget villkor om automatisk hämtning hittat på villkorssidan. robots.txt stänger /sv/fondguide och kalkylatorerna. | savr.com/sv/villkor, savr.com/robots.txt |
| Amundi (WEBN) | **Nej utan tillstånd** | "you may not reproduce (in whole or in part), transmit (by electronic or other means), modify or use this site for public purposes or other commercial purposes, or create links to the site, without the prior written consent of Amundi" | amundietf.co.uk, Terms of use |
| State Street SPDR (SPYI, SPPW, ZPRV, ZPRX) | **Nej utan tillstånd** | "You may not copy, reproduce, duplicate [...] in whole or in part, any of the information contained in this Site", utom utskrift för eget bruk. | ssga.com, Terms and conditions |
| DWS Xtrackers (EXUS, SCWX, XDEM) | **Nej utan tillstånd** | "Any copying, publication, reproduction, distribution, re-transmission, assigning or use of any portion of the Website or of its content requires the prior written consent of DWS." robots.txt stänger dessutom /etfdata/, där innehavsfilerna ligger. | etf.deutsche-am.com, Terms of use; etf.dws.com/robots.txt |
| iShares (EUNL, IUSQ, IS3N, IUSN) | **Nej** | "This website is for your personal and internal use and is not to be used for any commercial purposes" och "you may not sell, copy, publish, distribute" informationen. | ishares.com/uk, Terms and conditions |
| Vanguard (VWCE, VGLA, VFEA) | **Nej** | Förbjuder "using devices or software that provide repeated automated access to this website". Användning bara "personal, informational and non-commercial". | vanguard.co.uk, Terms of use |
| Invesco (FWIA) | **Nej utan tillstånd** | "You may not reproduce (in whole or in part), transmit [...] or use for any public or commercial purpose the site without the prior written permission of the Invesco Group." | invesco.com/uk, Terms and conditions |
| Avantis (AVWS) | **Nej utan tillstånd** | "You may only use the data retrieved from our website for your own personal and non-commercial purposes" | avantisinvestors.com, UCITS Terms and conditions |
| justETF | **Oklart, använd inte** | Det allmänna avtalet (PDF) säger inget om hämtning som gick att hitta. Sekundär källa, och ingen siffra bör bero på den. | justetf.com, General Terms and Conditions |

## Följd

- **FI-jobbet på GitHub kan fortsätta.** Det är den enda källan med ett klart ja.
- **Bygg ingen automatisk hämtning från plattformarna eller ETF-utgivarna.** De testade adresserna i avsnittet Data sources i [etf-kandidater.md](etf-kandidater.md) fungerar tekniskt, men villkoren säger nej eller kräver tillstånd.
- **Avanzas och Nordnets interna API:er**, som HANDOFF har beskrivit som arbetsmetod, omfattas av samma förbud. Kontrollen där görs för hand i webbläsaren tills Patrik bestämt annat eller bolagen gett tillstånd.
- Plattformarnas avgifter och räntor ändras sällan. En handläsning per kvartal räcker inte alltid: belåningsräntorna hade höjts hos alla tre mellan 2026-09-24 och 2026-12-23.
