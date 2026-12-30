# Investeringar

## Syfte och omfattning

Publik svensk sajt på `buildapp.se/investeringar/` för den som inte vet vad ränta på ränta kan ge. Poängen är att visa det, först och tydligt, och sedan peka mot billiga globala indexfonder och forskningen bakom. Svenska privatpersoner, SEK och ISK. Budget: 0 kr i extra löpande kostnader.

**Omläggning 2026-09-24 (Patrik):** för mycket text, det man vill se kom efter brus. Avgiftseffekt, "utebliven tillväxt", brytpunkt ETF mot fond, courtage per köp, belåningskalkylator, statusmärkning ("Ej verifierat", "Utses inte") och brasklappstext är borttagna. Tidigare beslut om "ingen prognossiffra för slutkapital" och "kostnadsjämförelsen är motorn" är upphävda: räknaren visar slutvärdet.

Stil: kort, rakt, inga "å ena sidan"-formuleringar. Saknad uppgift visas som "–", utan förklarande text. Rubriker på forskningen i formen "Därför kan du inte tajma marknaden".

## Sidorna

- **Ränta på ränta (index.html):** inforuta om att det inte är finansiell rådgivning, sedan räknaren (kr/mån, engångsbelopp, år, % per år och eget sparmål, förvalt 1 000 000 kr). I samma ruta svaret på målet: när det nås och ungefär vad som räcker i månaden på den valda tiden, före skatt och inflation. Svaret gäller alltid det egna scenariot och är dolt när målet är tomt eller noll. Sedan fyra rutor: Du sätter in, Ränta på ränta ger, Du har efter X år, samt länk till "Därför ska du inte handla enskilda aktier" på forskningssidan. Under rutorna en kurva i två färger, grått för det du satt in och grönt för räntan, med en prick där värdet passerar det egna målet (ingen prick när det inte nås inom det som ritas). Dra, peka eller använd piltangenterna för att läsa ett år: värde, insatt och ränta står ovanför, slutåret från början, och ett ändrat fält går tillbaka dit. Bildtexten säger när räntan sammanlagt gett mer än du själv satt in (dold när det inte sker). Valt år sparas inte och ändrar aldrig scenariot. Beloppen och kurvan ligger fast under menyn medan knapparna under rullar, och från 992 px står de till vänster om dem, så varje tryck syns; i fönster lägre än 608 px (464 px när de står bredvid) rullar de med som vanligt. I samma ruta, direkt under kurvan, "Om du slutar spara": tre knappar (efter en sjättedel, en tredjedel och två tredjedelar av tiden) med vad man har vid spartidens slut om månadssparandet upphör då och pengarna får ligga kvar, och hur stor del av slutsumman de första åren ger; ett tryck ritar det, med sparandet utan stopp streckat. Räkneexempel, inget råd, och dolt vid högst fyra år, utan månadssparande och när avkastningen inte är över 0 %. Därunder "Om börsen halveras": tre knappar (efter en sjättedel av tiden, halva tiden och sista året) med vad man har vid spartidens slut om värdet halveras då. Ett tryck ritar fallet lodrätt i kurvan, med sparandet utan fallet streckat, och raden under säger vad fallet kostar och hur lång tid det tar att komma tillbaka. Räkneexempel utan historisk data, källa för 57 % i docs/research/borsfall.md; dolt vid högst två år och vid negativ avkastning. Bara en av de nio knapparna i rutan kan vara vald, och valet sparas inte. Därunder "Vad gör skillnad för dig?": tre knappar i fast ordning (500 kr mer i månaden, 50 000 kr mer nu, 5 år till) med vad ändringen ger, delat på eget och ränta i en stapel med gemensam skala. Ett tryck ritar ändringen i kurvan mot en streckad linje för det egna scenariot, ett till tar bort den; ett år man dragit till står kvar. Valet sparas inte och rör inget annat på sidan; knapparna är dolda vid negativ avkastning. Därunder "Det går fortare och fortare": en stapel per lika stort steg av ökningen (3 till 7 steg om 1, 2 eller 5 gånger en tiopotens, från engångsbeloppet) med tiden steget tar. Bara hela steg visas, och rutan är dold när sista steget tar mer än hälften så lång tid som det första. Sedan två rader: vad fem års väntan kostar (dold vid 5 år eller kortare) och värdet efter ISK-skatt och 2 % inflation i dagens pengar (2026 års regler antagna alla år, se docs/research/isk-skatt.md). Procentfältet är avkastning efter fondavgift. Scenariot står i adressen (`?manad=&engang=&ar=&sats=&mal=`) och sparas lokalt, så en kopierad länk visar samma räkning; tomt fält ger "–" (tomt mål döljer bara svaret på målet). Under det tre ingångar (Slippa välja och sköta: fondrobot; Köpa egna fonder; ETF:er och belåning), sedan fondtabellen och fondrobotarna, alltid synliga. Inget "avancerad vy", ingenting att klicka fram (Patrik 2026-09-24: "varför ska den ens vara klickbar"). Därefter länkar (RikaTillsammans, Bogleheads, Småspararguiden, justETF, FI) och kort slutsats och metod.
- **Tabellerna** sorteras med klick på rubriken (`site/sortera.js`, ett klick till vänder ordningen, streck sist); ETF-tabellens grupper sorteras var för sig. Räntetrapporna per plattform sorteras inte.
- **Fondtabellen:** fond, antal innehav i antal länder (FI:s register), fondavgift, och årlig kostnad per plattform (Avanza, Nordnet, Montrose, SAVR) = fondavgift plus plattformens avgift. Montrose och SAVR betalar tillbaka fondprovisionen och publicerar inte nettot per fond, så där visas "högst X %". Fondo är struken.
- **ETF och belåning (etf-belaning.html):** en tabell med 17 breda ETF:er grupperade (hela världen, utvecklade, tillväxt, småbolag och faktorer): ticker, avgift, innehav, länder, index, replikering, hemvist, storlek, start. Fonder med inbyggd belåning (Nordnet Global Index 125, Montrose Global Leverage 125). Belåning: fyll i eget kapital (i adressen som `?kapital=` och sparat lokalt) och se per plattform lägsta ränta, största lån till den räntan, räntekostnad, hur stort börsfall lånet tål (räknat på en global indexfonds belåningsvärde, "–" för Montrose) och hur portföljen ska byggas. Under det räntetrappa och villkor per plattform samt belåningsvärde per värdepapper.
- **Forskning (forskning.html):** bara rubrik plus länk och en rad källa. Underlaget med kontrollerat fynd per källa ligger i docs/research/forskningslankar.md.

Inga fristående räntefonder. Pengar som behövs inom några år: sparkonto med insättningsgaranti.

## Leverantörer och produkturval

Avanza, Nordnet, Montrose och SAVR för fonder. Fondrobotar: Nordnet One, Lysa, Avanza Auto, Opti. Belåning: Avanza, Nordnet, Montrose (SAVR och Lysa har ingen). Listan är handplockad, inte hela marknaden. Kandidater hittas via RikaTillsammans, Småspararguiden och Bogleheads; forumtrådar används för att hitta produkter, länkas inte från sajten.

Alla siffror läses på bolagens egna publika sidor, utan inloggning. Montrose visar sitt fondutbud och belåningsvärden bara i appen.

## Redaktionellt flöde

Patrik och AI arbetar via projektfiler, ingen adminsida. Inkorgen högst upp i BACKLOG.md tar emot fondnamn, ETF:er, forumlänkar och korta kommentarer. Ofärdiga fynd förblir interna tills uppgifter och källor kontrollerats. Inga konton, bankkopplingar eller egna innehav.

Varje uppgift har källa och datum i docs/research/. På sajten visas bara ett samlat kontrolldatum.

Veckovisa kontroller och manuell körning via AI är målbilden. Automatisk hämtning används där tillförlitliga källor tillåter och gratis drift räcker. Det är inte tekniskt verifierat ännu. Första steget finns sedan 2026-12-03: `.github/workflows/fi-kontroll.yml` kör `verktyg/fi-fondinnehav.py --uppdatera site/data.js` varje måndag och öppnar en pull request från grenen `fi-kontroll` när antal innehav eller länder skiljer sig. Första körningen 2026-12-07 hämtade registret och byggde grenen, men pull requesten nekades av repots inställning (Actions får inte öppna pull requests), se BACKLOG. Alla innehållsändringar, även avgifter, ska inledningsvis godkännas av Patrik före publicering. Samla ändringar i en pull request med vad, varför, källor, påverkan och gärna förhandsvisning. GitHub-mejl med granskningslänk; Patrik gör Merge efter godkända kontroller. Endast ändringar och kontrollfel ska kräva uppmärksamhet.

AI och automation ska inte beskrivas publikt. Utåt visas källor, urvalsmetod, kontrolldatum och redaktionellt ansvar.

## Avsändare, finansiering och kontakt

Patrik står som namngiven avsändare och ansvarig för urvalet. Affiliate får finansiera tjänsten men inte styra rankning. LYSA ska kunna vara förstahandsval även om partnerprogram saknas; tillgängliga program är inte verifierade. Märk annonslänkar tydligt och redovisa ersättning/kopplingar.

Q56 godkänd: redovisa om Patrik själv äger lyfta produkter eller använder leverantörer, utan belopp, tillsammans med affiliatesamarbeten på ”Om jämförelsen”. Faktiska innehav har inte uppgetts och får inte hittas på.

Kontaktadress: `kontakt@buildapp.se`, vidarebefordras till Patriks privata adress (står i Cloudflares Email Routing-regel) via Cloudflare Email Routing (påslaget 2026-09-25, Strato-MX på apex borttagen; regeln skapad, inget provmejl skickat än).

En begriplig friskrivning och information om risk, ansvar, reklam och integritet behövs. Juridiskt underlag och slutlig text är inte granskade; en friskrivning får inte antas undanröja tillämpliga krav.

## Design och mätning

Stitch Förslag E som ytskikt: serif i rubriker, pappersvit bakgrund, mörkgrön accent. Delningsbilden `site/og.png` (1200x630) ritas från `og.source.html` i repots rot (deployas inte) med samma färger, typsnitt och märket ur `site/ikon.svg`; `site/favicon-32.png` är en PNG-kopia av märket för webbläsare utan SVG-favicon. Systemtema som standard, manuell växlare. Scenariot styrs av en läsbar mening med redigerbara fält, inte reglage.

Google Search Console och Cloudflare Web Analytics är valda för mätning, inom nollbudgeten. Ingen analytics är konfigurerad.

## Architecture

Statisk sajt i `site/` utan byggsteg. Siffrorna skrivs för hand i `site/data.js` med källa och datum i `docs/research/`.

```mermaid
graph LR
  subgraph SITE["site/, statiska sidor"]
    INDEX[index.html, ränta på ränta]
    ETF[etf-belaning.html]
    FORSK[forskning.html]
    DATA[data.js, siffror]
    CALC[avgifter.js och belaning.js]
    COMMON[gemensamt.js och grind.js]
  end

  RESEARCH[docs/research/ källor och datum]
  FI[FI fondinnehavsregister]
  FITOOL[verktyg/fi-fondinnehav.py]
  CI[GitHub Actions, tester och versionsmärkning]
  PAGES[GitHub Pages]

  FI --> FITOOL
  FITOOL -.->|underlag| RESEARCH
  RESEARCH -.->|för hand| DATA
  DATA --> INDEX
  DATA --> ETF
  CALC --> INDEX
  CALC --> ETF
  COMMON --> INDEX
  COMMON --> ETF
  COMMON --> FORSK
  SITE --> CI
  CI -->|push till master| PAGES
```

## Stack

- Frontend: statisk HTML, CSS och ES-moduler utan ramverk eller byggsteg
- Data: `site/data.js`, handskrivna siffror med källor i `docs/research/`
- Verktyg: `verktyg/fi-fondinnehav.py`, Python med bara standardbiblioteket; `--uppdatera site/data.js` skriver registrets antal till `FONDER`
- Tester: `site/test-avgifter.mjs`, `site/test-belaning.mjs`, `site/test-sidor.mjs` (sidornas egna skript mot en låtsas-DOM) och `fi-fondinnehav.py --test`, körs i CI före publicering
- Lokalt: `node site/server.mjs` på port 4173
- Hosting: GitHub Pages via GitHub Actions vid push till `master`

## Audits
Read by the cockpit Audits tab. One `- Label: YYYY-MM-DD, result` per check; conventions in elwyn-dash `docs/security.md`.
- Headers: 2026-12-23, pass, 6 of 6 on all three pages of buildapp.se/investeringar (curl)
- TLS: 2026-12-23, pass, SSL Labs A+ on three of the four Cloudflare endpoints of buildapp.se, the fourth had not finished when read; HSTS present
- Lighthouse: 2026-12-23, pass, live, Lighthouse 13 mobile, median of three on all three pages past the gate: performance 99, accessibility 100, best practices 100, SEO 63 (only is-crawlable, noindex by design)
- Markup: 2026-12-23, pass, html-validate 0 errors on the response and the rendered DOM of all three pages and 404; 0 broken internal links and anchors; unknown path answers 404 in Swedish. W3C Nu not run: validator.w3.org answered with its own "System intrusion" page (last W3C pass 2026-09-16). 40 external links fetched: 5 answer 403 to scripts (Bogleheads, spglobal, two DOIs), 10 Avanza and Nordnet links not fetched, their terms forbid it
- UX: 2026-12-23, warn, 7 of 7 script checks pass (--interact, all three pages past the gate, local) after sort headers went from 41 to 45 px; open: at 390 px Forskning and the theme buttons sit off-screen in the header scroll row with no cue (Patrik's choice)
- npm audit: 2026-10-27, n/a, no package.json
- Secrets: 2026-09-24, pass, gitleaks 0 findings in 31 commits
- Actions: 2026-12-23, pass, zizmor 0 findings; the FI job now only picks this repository's own pull request (was 2026-12-08, 0 findings after pinning every action to a commit sha and moving Pages permissions to the deploy job; 2026-12-03, 10 high)
- WCAG 2.2 AA: 2026-12-23, warn, live: axe 4.14.0 0 violations on the gate and all three pages at 390 and 1280 px, light and dark; scripted keyboard pass with Tab and Shift+Tab at 320, 390 and 1280 px reaches every control with a visible focus ring (fixed today: focus stayed on nav links and table headers scrolled out of sight); no sideways page scroll at 320 px; manual screen reader pass not done
- Speed: 2026-11-25, pass, live, Playwright: 390 px with 4x CPU and Slow 4G (150 ms, 1,6 Mbit/s) LCP 0,68 to 1,07 s, 1440 px 0,11 to 0,31 s; CLS at most 0,012 on every page at both widths (etf-belaning.html was 0,60 to 0,66 at 1440 px); fonts self-hosted since the second pass (etf-belaning.html LCP at 390 px 1,20 and 1,35 s before, 0,93 to 0,99 s after); transfer 117 KB on index, 108 KB on forskning, 180 KB on etf-belaning; biggest asset the Newsreader font
- Headers (automated): 2026-12-23, pass, 6 of 6 on buildapp.se/investeringar, Observatory B+ on buildapp.se
- Secrets (automated): 2026-10-06, pass, 2 targets; 0 failed, 0 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/investeringar.json
- Actions (automated): 2026-10-06, pass, zizmor 0 high, 0 medium, 0 low; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/investeringar.json
- Markup (automated): 2026-12-23, pass, own script with html-validate, same result as the Markup line (the suite only reaches the gate)
- WCAG 2.2 AA (automated): 2026-12-23, pass, own axe script past the gate, 16 of 16 runs without violations; undecided contrast nodes reviewed: arrows, half-scrolled header buttons and gate text, all with colours that pass elsewhere or were computed on an opaque background
- OG image: 2026-11-04, pass, 1200x630 PNG, https://buildapp.se/investeringar/og.png, og and twitter tags on all three pages, rendered from og.source.html; checked locally only, verdict reflects the local check until deployed (the page is still behind the gate and noindex)
- Database: 2026-10-25, none, localStorage
- OWASP Top 10: 2026-12-23, warn, code read in full by Claude (site, tests, FI tool, workflows), no live probe beyond response headers; 0 high, 0 medium; 1 low, unchanged: no CSP in repo, zone CSP lacks script-src (BACKLOG, OWASP review 2026-11-24). Checked: injection (URL and localStorage values are parsed as finite numbers and only reach .value or textContent, innerHTML only gets data.js), access control (n/a, the gate is client-side by design), dependencies (none at runtime), integrity (Actions pinned to commit sha, zizmor 0 findings), SSRF (FI tool fetches fi.se only)
- ZAP baseline: 2026-10-27, n/a, static site on buildapp.se with a client-side gate only, no server, cookies or forms; headers, TLS and markup are covered by their own columns
- Dependabot: 2026-10-29, pass, 0 open alerts
- Mutation: 2026-12-23, pass, Stryker 95,32 % on avgifter.js, belaning.js and gemensamt.js (285 of 299 mutants), measured after round 3; 14 survivors, not reviewed again one by one (the 14 from round 2 were 10 RangeError messages and 4 equivalent)
- internet.nl: 2026-12-23, warn, buildapp.se web 73 %, mail 81 %: DNSSEC missing, HSTS and cipher suites below its bar on the web test, STARTTLS/DANE at the mail server; zone settings shared by every app on buildapp.se
- Git history: 2026-12-23, warn, public repository: Patrik's private email address is in CONTEXT.md in earlier commits and in the author field of 33 commits; no phone numbers, personal numbers, street addresses or household names found by pattern search; gitleaks 0 findings in 121 commits. Removing it means rewriting published history, Patrik's decision
- Search Console: 2026-12-23, n/a, pages are noindex behind the gate until launch
