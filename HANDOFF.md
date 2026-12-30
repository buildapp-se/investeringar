---
schemaVersion: 1
status: active
currentGoal: Omläggningen 2026-09-24 är byggd och publicerad. Nästa är Patriks genomläsning av sajten.
nextAction: "Den 1 januari 2027, inte före: slå ihop kvot3/2026-12-23-isk-2027 (Patriks ja 2026-12-26) och kontrollera live. Därefter läser Patrik buildapp.se/investeringar och säger vad som ska bort eller flyttas."
blockers: []
reviewedAt: 2026-12-30
---

**2026-11-04, förbättringsrunda (gren `claude/forbattringar-2026-11-04`, PR #1, mergad 2026-11-04).** Bara kod och markup, inga siffror eller fondtexter. (1) Mörkt tema: `--ink-3` `#787873` gav 3,67:1 mot korten, nu `#8f8f8a` (lägst 4,61:1). (2) De sex tabellhållarna har `tabindex="0"`, `role="region"` och etikett, så ETF-tabellen går att rulla med tangentbord på 390 px. (3) Grinden är `role="dialog"` med `aria-modal`, sidan bakom `inert` tills ordet är rätt; förut gick Skift+Tab in i den dolda sidan. (4) `site/og.png` från nya `og.source.html` i roten, og- och twitter-taggar på alla tre sidor, `favicon-32.png` som reserv, `server.mjs` serverar `.png` rätt. **Steg 4 återställt vid merge (revert 02c8405)**: delningsbild utan förhandsbild före lansering är ett inspelat beslut (audit-raden OG står kvar som n/a), så det står kvar tills Patrik säger annat. Reverten tar också bort `favicon-32.png` och png-typen i `server.mjs`, som låg i samma commit. Ångra med `git revert 02c8405`. **2026-11-05: återinfört på Patriks ja** (`git revert 02c8405`), eftersom sajten kan öppnas för fler senare; grinden och `noindex` är orörda. Verifierat lokalt: testerna (6 + 6 + självtest) gröna, axe 0 överträdelser på alla tre sidor vid 390 och 1280 px, ljust och mörkt, grind och sida. Inte mätt live.

**2026-09-24, audits från aifabriken (`tools/audit-run.mjs`).** Actions: `persist-credentials: false` på checkout i deploy.yml (zizmor artipacked). Nya auditrader Secrets och Actions, båda pass.

# Överlämning

## 2026-11-24: OWASP (Gemini 4 Neon High), klar

Gren `owasp/2026-11-24`, worktree `C:\dev\investeringar-owasp-1124`. Sju fynd prövade mot `origin/master`: `site/server.mjs` lyssnade på 0.0.0.0, nu 127.0.0.1 (netstat före och efter, localhost svarar 200). CSP-glappet sänkt från medium till låg och lagt i BACKLOG för Patriks val. Fem avvisade, motivering i BACKLOG under "OWASP review, 2026-11-24". Ingen serverad kod ändrad (server.mjs körs bara lokalt).

## 2026-11-04: mutationstest

Gren `claude/mutation-2026-11-04`, PR #2, mergad 2026-11-04. Stryker 9 med command runner mot `test-avgifter.mjs` och `test-belaning.mjs` på `site/avgifter.js` och `site/belaning.js`, den enda räknelogiken (UI-skripten och `data.js` muteras inte): 85,06 % före, 94,25 % efter (87 mutanter). Nya kontroller: negativt månadssparande, räknesats -100 % och NaN kastar, negativ räknesats över -100 % räknas, noll kapital och noll gräns ger noll lån, NaN och negativ gräns kastar, miljonbelopp och avrundning i `kronor()`. De fem som överlever är felmeddelanden i `RangeError`, som sidan aldrig visar (räknaren skriver ett streck). `npm test` i `site/` kör nu båda testfilerna, som CI redan gjorde. Ingen bugg, ingen produktionskod ändrad, inga siffror, fondtexter eller källor rörda. Kör i `site/`: `npm i --no-save @stryker-mutator/core@9 && npx stryker run`.

## 2026-10-26: OWASP

OWASP-granskning (Gemini 3.8 Flash, granskad av Claude): förhandsservern `site/server.mjs` dog på `/%ff`, svarar nu 400 (`8a07b1b`). Lanens high om grinden avvisad: grinden är medvetet bara klientsidig.

## 2026-09-24: omläggningen

Patrik: för mycket text, det man vill se kom sist, AI-brasklappar överallt, och
avgiftsfokuset sabbade poängen, som är att visa vad ränta på ränta ger. Allt är
omgjort, se CONTEXT.md avsnitt Sidorna. Borttaget: avgiftseffekt, brytpunkt,
courtage per köp, belåningskalkylatorn, statusmärkning, ingångskort, popovers,
prototypbandet och Fondo. Tillagt: räknare med slutvärde, 17 ETF:er, Montrose
Global, fondrobotar med avgift, belåningsregler per plattform med "hur mycket
kan jag låna till bästa räntan", forskningssidan som ren länklista.

Research 2026-09-24 ligger i docs/research: `etf-kandidater.md`,
`belaning-plattformar.md`, `avgifter-plattformar-robotar.md`,
`forskningslankar.md`. Varje siffra på sajten har källa och datum där.

Tester: `node test-avgifter.mjs` (ränta på ränta mot sluten formel) och
`node test-belaning.mjs` (lånetak) i `site/`, plus `python verktyg/fi-fondinnehav.py --test`.

## Val tagna åt Patrik i chunk-läge

- **Montrose och SAVR visas som "högst X %"** (fondavgift plus plattformsavgift). De betalar tillbaka provisionen men publicerar inte nettot per fond, så taket är det enda som är sant utan inloggning. SAVR betalar dessutom ut provisionen kontant per kvartal, fondens kurs är densamma.
- **Ingen "billigast"-kolumn i fondtabellen.** Med tak i stället för exakta tal hos två av fyra går billigast inte att avgöra ärligt.
- **Montrose: lånetaket räknas mot eget kapital** (5 % av det du har), inte mot totalen, eftersom Montrose inte skriver ut definitionen och det ger det lägre taket. Nordnet räknas med 85 % belåningsgrad (fonderna), alltså 34 % av depån.
- **Nordnets belåningsräntor är daterade 2025-10-06 av Nordnet själva**, och det datumet står på sajten.
- **Forskning: 13 av 16 källor.** Carhart, Fama-French och Boys Will Be Boys utelämnade för korthet. Ränta på ränta har ingen egen forskningsrubrik: ingen stark primärkälla hittades, bara fondbolagsmaterial.
- **ETF:er: utdelande varianter (VGLD, VFEM) nämns på raden** i stället för egna rader.
- **Grinden och noindex är kvar.** Omläggningen ändrar inte att sidan är opublicerad.

## Känt och öppet

- Montrose och SAVR: faktisk kostnad per fond kräver inloggning, Patriks att göra om det ska bli exakt.
- Opti: aktieandel per nivå 1–9 står inte på någon publik sida (0,50 % är inklusive moms, avgjort 2026-10-06).
- Länderantal saknas för AVWS. WEBN (46) och VFEA (23, inte 24) väntar i PR #4 sedan 2026-11-24.
- En researchagent skickade Patriks mejladress som kontaktparameter till Unpaywall API (två anrop). Rapporterat till Patrik 2026-09-24.

## Publicering

Repot `buildapp-se/investeringar`, live på buildapp.se/investeringar via GitHub
Pages, deploy vid push till `master` efter testerna. Klientsidesgrind (ingen
säkerhet, hash i `site/grind.js`) och `noindex` på alla sidor.

## Arbetsyta

Arbeta i `C:\dev\investeringar`. Följ global boot i `C:\dev\CLAUDE.md`. `C:\dev` får aldrig bli git-repo. Grinden passeras lokalt genom att sätta `localStorage['grind-oppen']` till hashen i `site/grind.js`.

## Arbetsmetod som fungerat

Tre saker som kostade tid att hitta och som sparar den nästa gång utbud eller
faktablad ska kontrolleras:

- **Avanzas utbudssökning går via POST**, inte GET. `POST /_api/search/filtered-search`
  med `{"query":"<ISIN>","pagination":{"from":0,"size":10}}` svarar med produktnamn,
  ticker, `marketPlaceName`, valuta och `buyable`. Alltså både utbud och handelsplats
  i ett anrop. De gamla GET-vägarna under `/_api/search/global-search/` ger 404.
- **Nordnets API kräver session, men webbsidan gör inte det.** ETF-listan filtrerar
  på `?freeTextSearch=<ISIN>`, och instrumentets URL avslöjar ticker och börs:
  `/etf/lista/i-shares-core-msci-world-eunl-xeta`. Ett anrop till
  `/marknaden/etf-listor/<id>-x` följer redirekten fram till rätt slug.
- **Emittenternas faktablad är PDF:er som WebFetch inte kan läsa.** Verktyget sparar
  dem ändå på disk, och `pdftotext -layout -enc UTF-8` ger läsbar text. Det var så
  WEBN-frågan avgjordes. Amundis månadsrapport ligger på en URL med månadsslut i
  slutet; fel datum ger 404, så använd senaste månadsskifte.

Chrome DevTools-MCP användes i stället för Playwright-MCP, som vägrade starta med
"Browser is already in use" mot en låst profil. Grinden passeras lokalt genom att
sätta `localStorage['grind-oppen']` till hashen i `site/grind.js`, utan att kunna
ordet.

- **Avanzas belåningsvärde per fond** ligger i `/_api/fund-guide/fund-trading-terms/{id}` (`collateralValue`), Nordnets i instrument-API:ts `pawn_percentage`. Fondavgift: `/_api/fund-guide/guide/{id}` (`productFee`).
- Montrose och SAVR går inte att läsa utloggad per fond. Försök inte igen utan konto.
- **Fondbolagets faktablad (PRIIP KID) för vilken fond som helst hos Avanza:** `https://www.avanza.se/_api/fund-reference/reference/{id}/prospectus` ger PDF:en direkt med curl, sedan `pdftotext -layout -enc UTF-8`. Fondbolagens egna dokumentsajter gav 404 på gissade adresser.
- **Länder per index:** FTSE Russells faktablad hämtas med `https://research.ftserussell.com/Analytics/FactSheets/Home/DownloadSingleIssue?issueName=<KOD>&IsManual=false` (AWORLDS All-World, GEISLMS Global All Cap, AWALLE Emerging, AWD Developed) och har en tabell med alla länder. Fel kod ger en HTML-sida med status 200, kontrollera att svaret är en PDF. MSCI:s ligger på `https://www.msci.com/documents/10199/255599/<indexnamn>-net.pdf` och skriver antalet länder i första stycket. Solactives faktablad har bara ett diagram.


## Granskning 2026-09-16

Cross-project audit run from elwyn-dash (session 5 in the daily note). Results written to `## Audits` in CONTEXT.md, findings appended to BACKLOG.md under `## Granskning 2026-09-16`. Headers on buildapp.se and the TLS grade are zone-level and are fixed once in Cloudflare, not here.

## Automated audit batch, 2026-10-06

Cross-project run from elwyn-dash with aifabriken `tools/audit-suite.ts` (headers, npm audit, secrets, Actions, markup, axe at one mobile viewport; TLS and Lighthouse not run). Results are the `(automated)` lines under `## Audits` in CONTEXT.md, findings under `## Granskning 2026-10-06` in BACKLOG.md. Only the login screen is reachable: axe 0 violations with 6 contrast nodes for manual review; markup 0 findings but 14 external links are outside the suite's scope; npm audit blocked (no lockfile in `site/`). Headers fail is the shared buildapp.se CSP without `script-src` (zone Transform Rule, owned by elwyn-dash `docs/security.md` §Open 11), not something this repository can fix. No application code or deployment changed. `reviewedAt` was left alone: the goal and next action above were not reviewed.

## Nattbatch 2026-10-06, grenen `batch/2026-10-06`

Fyra punkter ur BACKLOG.md, arbetade i en separat worktree, committade på grenen. Mergat till `master` och deployat 2026-10-07 på Patriks order.

- Fondbolagens egna faktablad lästa för Avanza Global, Swedbank Robur Access Global och Storebrand Global All Countries: total avgift 0,10 %, 0,24 % och 0,32 %, samma som sajten redan visar. Därmed är kandidatverifieringen klar så när som på SAVR och Montrose.
- Avanza Auto har fått aktieandel i robottabellen. Optis 0,50 % är inklusive moms.
- Åtta ETF:er har fått länderantal. Talet är antal länder i indexet, inte i fondens innehav, samma definition som raderna som redan hade en siffra.
- `site/package-lock.json` incheckad, `npm audit` ger 0.

Val tagna åt Patrik:

- `SENAST_KONTROLLERAD` står kvar på 2026-09-24. Bara några rader lästes om i dag, och ett nytt datum skulle påstå att allt är kontrollerat.
- Avanza Auto visas som "20, 40, 60, 80 eller 100 %. Auto 6: 85–120 %": normalexponeringen för Auto 1–5 och spannet för Auto 6, som saknar normalvärde i faktabladet.
- Punkten om länderantal bockades av och resten (WEBN, AVWS) blev en egen P3-rad.
- Låsfilen ligger i `site/` och följer därför med ut på GitHub Pages, precis som `package.json` redan gör.

Inte kontrollerat: hur den längre Avanza Auto-cellen ser ut i webbläsaren på 390 px. Testerna (`test-avgifter.mjs`, `test-belaning.mjs`) och en kontroll av värdena i `data.js` gick igenom.

Överhoppat eftersom det kräver Patrik: avgifter hos SAVR och Montrose (inloggning), öppna beslut och kravbekräftelse, implementationen som väntar på den, affiliate och informationskrav, kontaktadressen (provmejl), godkännandeflödet i GitHub (repoinställningar), publicering, kolumner på mobil (smak), engelsk version, konton, Golden Butterfly, blogg. Faktakontrollen av de fem breda researchdokumenten, fulltextgranskningen av forskningskällorna och datakällor för automatisk hämtning är granskningsarbete som inte ryms som en avgränsad leverans. WCAG bakom grinden ska lösas i aifabrikens svit, inte här.

## Backlogsvep 2026-11-18

Obevakat svep, gren `claude/sweep-2026-11-18`. Bara BACKLOG och HANDOFF ändrade, ingen kod, inga siffror.

- Kontaktadressen: MX och SPF för buildapp.se pekar på Cloudflare Email Routing. Provmejlet är kvar, markerat `[needs-info]` i BACKLOG.
- Överhoppat: SAVR och Montrose (inloggning), öppna beslut och implementationen efter dem, godkännandeflödet (repoinställningar), publicering (grinden ligger kvar tills uppgifterna är klara). Faktakontrollen av researchunderlaget, fulltextgranskningen, affiliate- och informationskraven och ETF-datakällorna är granskningsarbete utan avgränsad leverans för ett obevakat svep, samma bedömning som 2026-10-06.

## Backlogsvep 2026-11-24

Obevakat svep, worktree `C:\dev\investeringar-sweep-1124`, gren `sweep/2026-11-24` (bara docs, pushad till `master`) och `sweep/2026-11-24-lander` (sajtens siffror, PR #4, väntar på Patriks Merge enligt det redaktionella flödet). Klart:

- **Länderantal (PR #4):** VFEA 24 → 23, eftersom Grekland flyttats till FTSE Developed; WEBN – → 46 ur fondens innehav via Amundis API. MSCI- och övriga FTSE-tal omlästa, oförändrade. Källor i `etf-kandidater.md`.
- **ETF-datakällor:** innehavsfiler utan inloggning för 8 av 17 ETF:er (Amundi, State Street, DWS), med anrop och fallgropar i `etf-kandidater.md`, avsnittet Data sources.
- **Forskningskällorna:** fynd och begränsning per källa för forskningssidans 13 länkar i `forskningslankar.md`. Rättat: "50 % nedlagda över 15 år" kom från SPIVA Nya Zeeland.
- **Faktakontroll:** tabell överst i `lagsta-avgifter-och-kostnadsoptimering.md`, 14 påståenden, flera fel.
- Sajten på 390 px lokalt: ingen sidled-scroll på någon av de tre sidorna.

Patriks att avgöra: PR #4; rubrikerna "Därför kan du inte tajma marknaden" och "Därför säger förra årets vinnarfond ingenting om nästa år", som är starkare än källorna (se Fulltextgranskning i `forskningslankar.md`). Arbetsmetod: spglobal-sidorna och SPIVA-PDF:en går att läsa via headless Chrome (fetch inifrån sidan); OUP och digitalcommons.unl.edu visar Cloudflare-kontroll även där, så abstract hämtas från OpenAlex (`api.openalex.org/works/https://doi.org/<DOI>`) eller Semantic Scholar.

Deploy 2026-11-24: `deploy-pages@v4` svarade "No artifacts named github-pages" fast uppladdningen lyckats, i 3 av 4 körningar (push, omkörning och `gh workflow run deploy.yml`); githubstatus visade inga störningar. En körning gick igenom, så buildapp.se/investeringar serverar 181d8e4; senare commits ändrar inte `site/`. Faller nästa deploy också: prova `upload-pages-artifact@v4` som kontoret kör, eller `deploy-pages@v5`.

## Djuppass 2026-11-24

Worktree `C:\dev\investeringar-deep-1124`, gren `deep/2026-11-24`, pushad till `master`. Klart:

- **Deploy:** eget `deploy`-jobb (`needs: build`, miljön `github-pages`) och `upload-pages-artifact@v4`, som kontoret. Svar på stycket ovan.
- **Räknaren:** `rantaPaRanta` räknar i sluten form (`expm1`/`log1p`) i stället för en loop per månad. Loopen tog 3 s per tangent vid 100 miljoner år och visade "Infinity kr". `kronor()` kastar nu på Infinity och NaN, så sidan visar "–". Samma slutvärden som förut på fem scenarier (fyra decimaler). Test skrivet först och sett falla.
- **Mutation:** 93,62 % (94,25 %), 94 mutanter; de sex som överlever är felmeddelanden i `RangeError`. Kör: `npx stryker run --concurrency 2` i `site/`.
- **UX:** skriptet 7 av 7 lokalt förbi grinden (`addInitScript` som sätter `grind-oppen`, kopia av skriptet som togs bort efteråt). Granskningen: läget är ok (Jakob, Peak-End, Tesler: standardscenariot räknar direkt), utom att "Forskning" och temaknapparna ligger dolda i headerns scrollrad på 390 px. Smak, ligger i BACKLOG under Granskning 2026-11-24.

Överhoppat: faktakontrollen av de fyra återstående Gemini-dokumenten (stor research, inte avgränsad), AVWS-länder (ingen innehavsfil), WCAG bakom grinden (aifabrikens svit).

## Funktionspass 2026-11-24, klar

Worktree `C:\dev\_wt\investeringar-1124f`, gren `feat/2026-11-24`. Två användarsynliga ändringar i `site/`, se BACKLOG under Funktionspass 2026-11-24: scenariot i adressen (delbar länk) och kapitalet på belåningssidan sparat, samt tomt fält som "–" i stället för 0 %. `npm test` grönt, kontrollerat i Chrome lokalt. Övriga öppna punkter kräver Patrik (inloggning, smak, beslut) eller är research.

## Buggjakt 2026-11-24, klar

Worktree `C:\dev\_wt\investeringar-1124h`, gren `hunt/2026-11-24`. Två användarsynliga buggar rättade i `site/`, se BACKLOG under Buggjakt 2026-11-24. Inget nytt test i `npm test`: felen satt i sidornas inline-skript, som testfilerna inte når; kontrollerat med ett Playwright-skript mot den lokala servern. Övrigt utan fynd: tangentbordsordning, grinden (fokus, fel ord, fokus stannar i dialogen), ingen sidled-scroll på någon sida vid 390 px, decimalkomma i fälten tas emot som tal i Chromium med sv-SE. Öppna P3-punkter kräver Patrik eller är research.

## Buggjakt 2, 2026-11-24, klar

Worktree `C:\dev\_wt\investeringar-1124k`, gren `hunt2/2026-11-24`. Täckte det buggjakt 1 inte gick: externa länkar, 404-sidan, återbesök (tema, sparade värden, bakåt), blockerade typsnitt och saknad `data.js`. Två fynd rättade, se BACKLOG under Buggjakt 2. Inget nytt test: en länk och en statisk sida, inget i räknelogiken. Utan fynd: titlar, bilder, ankarlänkar, decimalkomma, konsolfel. Fallet `data.js` når inte fram visar streck och ingen grind; lämnat, eftersom det inte syns något okontrollerat innehåll då.

## Fartpass 2026-11-25, klar

Worktree `C:\dev\_wt\investeringar-1125s`, gren `speed/2026-11-25`, pushad till `master` och deployad (b3963cb live). Fart, tillgänglighet och metadata mätt live med headless Playwright före och efter, se BACKLOG under Fartpass 2026-11-25 och raderna Speed och WCAG i CONTEXT. Ändrat: typsnittsurvalet per sida, `modulepreload` (deploy.yml versionsmärker nu även `href="./x.js"`, annars hämtas modulerna två gånger), sidskriptet flyttat till head med `blocking="render"`. Mätskripten ligger utanför repot, i `%TEMP%\aifabriken-lanes\speed-investeringar\`.

## Scenariojakt 2026-11-25, klar

Worktree `C:\dev\_wt\investeringar-1125c`, gren `scen/2026-11-25`, pushad till `master` och deployad (f424ead live). Fem scenarier i flera steg mot den lokala servern, skripten i `%TEMP%\aifabriken-lanes\scen-investeringar\`; vad de täckte står i BACKLOG under Scenariojakt 2026-11-25. Två små buggar rättade (`kronor()` från 1e21, belåningslänken kodade inte `+`), typsnitten flyttade från Google Fonts till `site/fonter/` utan CSP-ändring, grindknappen ärver typsnittet. `npm test` grönt, fart mätt live före och efter. Patriks att avgöra: om en öppnad delad länk ska få skriva över ens eget sparade scenario.

## P3-funktionspass 2026-11-25, klar

Worktree `C:\dev\_wt\investeringar-1125p`, gren `p3/2026-11-25`. Inga byggbara punkter: varje öppen P3-punkt är Patriks beslut, research, zoninställningar eller går inte att nå. Motivering per punkt i BACKLOG under P3-funktionspass 2026-11-25. Bara BACKLOG och HANDOFF ändrade.

## Webbläsarpass 2026-11-25, klar

Worktree `C:\dev\_wt\investeringar-1125x`, gren `xb/2026-11-25`. Samma flöden i Chromium, Firefox och WebKit (Playwright, iPhone 13-profil), se BACKLOG under Webbläsarpass 2026-11-25. Tre skillnader rättade i `site/`: adressen skrivs när inmatningen stannat (WebKit kastade efter 100 `replaceState`), fälten minst 16 px (iPhone zoomar annars vid fokus; ej provat på riktig iPhone), och Firefox, som saknar `blocking="render"`, ritar inte sidan innan modulen kört. `npm test` grönt. Skripten ligger i `%TEMP%\aifabriken-lanes\xb-investeringar\`.

## Inställningspass 2026-11-25, klar

Worktree `C:\dev\_wt\investeringar-1125t`, gren `prefs/2026-11-25`. Svensk text utan fel. Mörkt tema, minskad rörelse, 200 % text och tvingade färger provade med headless Playwright, se BACKLOG under Inställningspass 2026-11-25. Rättat i `site/`: headern bryter rad över 700 px, belopp med hårt mellanslag och resultatrutor som går till en kolumn vid stor text, synligt val i tvingade färger. `npm test` grönt. Skripten i `%TEMP%\aifabriken-lanes\prefs-investeringar\`.

## Funktionspass 2026-12-02, klar

Worktree `C:dev_wtinvesteringar-1202a`, gren `feat/2026-12-02`. Inget att bygga: inget av de 11 förslagen för repot i elwyn-dash `docs/proposals.json` har fått svar, och ingen öppen BACKLOG-punkt är en funktion eller användarsynlig bugg som går att bygga utan Patrik. Bara BACKLOG och HANDOFF ändrade. Nästa pass har arbete först när Patrik svarat ja på ett förslag eller mergat PR #4.

## Mutationspass 2026-12-02, klar

Worktree `C:\dev\_wt\investeringar-1202b`, gren `compute/2026-12-02`. Inget `## Compute` i CONTEXT.md, så bara mutationstest. `gemensamt.js` (temaväljaren, startvärden ur länk och sparat, adresskrivningen) mättes för första gången: 51,85 % → 98,15 % med sex nya kontroller i `test-avgifter.mjs`. `avgifter.js` och `belaning.js` 92,55 %, inga nya tester (felmeddelanden och en likvärdig mutant). Ingen bugg, ingen serverad logik ändrad; se BACKLOG under Mutationspass 2026-12-02 och raden Mutation i CONTEXT. `npm test` och `python verktyg/fi-fondinnehav.py --test` gröna. Kör: `npm i --no-save @stryker-mutator/core@9 && npx stryker run --mutate avgifter.js,belaning.js,gemensamt.js --concurrency 2` i `site/`.

## Godkända förslag 2026-12-03, klar

Worktree `C:\dev\_wt\investeringar-1203c`, gren `ja/2026-12-03`, pushad till `master` och deployad (`8e66313` live, kontrollerat med headless Playwright förbi grinden). Sex förslag byggda, ett per commit, se BACKLOG under Godkända förslag 2026-12-03 och CONTEXT avsnitt Sidorna. Skripten ligger i `%TEMP%\aifabriken-lanes\ja-investeringar\` (`kolla.mjs <bas-url>`).

Val tagna åt Patrik:

- Väntan-raden säger "vid samma tidpunkt", inte förslagets "efter samma tid", som kan läsas som lika lång spartid.
- Kurvan har en egen funktion `vardePerAr` i stället för ett fält i `rantaPaRanta`, som ska svara direkt även vid 100 miljoner år. Högst 100 punkter. Texten om 1 miljon står under kurvan, inte vid pricken, så den får plats på 390 px.
- "Ungefär": belopp avrundas till hela tusental från 10 000 kr, månadsbeloppet till hela tiotal.
- ISK-raden: skatten dras från kontot vid varje årsslut, hela sparandet antas ligga på ett ISK utan annat som delar på de 300 000 kr, inflationen är 2 %. Över 200 år döljs raden (en loop per månad).
- "Tål börsfall" räknas på belåningsvärdet för första raden i `BELANINGSVARDE` (Länsförsäkringar Global Index: 80 % hos Avanza, 85 % hos Nordnet).
- FI-jobbet ändrar bara antal innehav och länder i `FONDER`. `SENAST_KONTROLLERAD` och `docs/research/fi-fondinnehav.md` rörs inte, och grenen `fi-kontroll` byggs om från `master` vid varje körning.

Öppet: FI-jobbet är inte kört på GitHub (se BACKLOG). Registret för 2026Q3 skiljer sig redan från `data.js`, så första lyckade körningen öppnar en pull request. Arbetsmetod: gh stod på kontot `fackligastudier-ui`, som bara har läsrätt här; `git push` gick ändå, via Git Credential Manager.

## Nattpass 2026-12-08, klar

Worktree `C:\dev\_wt\investeringar-1208n`, gren `natt/2026-12-08`, pushad till `master`. Klart, se BACKLOG (punkterna om FI-jobbet, zizmor och Stryker, och avsnittet Nattpass 2026-12-08):

- **FI-jobbet:** första körningen 2026-12-07 föll på pull request-steget, som väntat. Jobbets gren `fi-kontroll` öppnad för hand som PR #5 (fyra nya antal innehav), Merge är Patriks.
- **Arbetsflödena:** actions på commit-sha, Pages-rättigheterna bara på jobbet `deploy`, `configure-pages` borttagen (utdata användes inte). zizmor 1.32.0 0 fynd.
- **Stryker:** `gemensamt.js` med i `mutate`.
- **Räknaren:** "efter 0 år" vid engångsbelopp strax under 1 miljon och "0 kr/mån" i målraden rättade. Skriptet `%TEMP%\aifabriken-lanes\natt-investeringar\jakt.mjs <bas-url>`.

Patriks: inställningen "Allow GitHub Actions to create and approve pull requests" (Settings, Actions, General), PR #4 och PR #5.

## Nattpass 4, 2026-12-08, klar

Worktree `C:\dev\_wt\investeringar-1208p`, gren `natt4/2026-12-08`. Inga agentbara punkter kvar i BACKLOG utom P3:an om under en månad, så passet letade själv. Klart, se BACKLOG under Nattpass 4, 2026-12-08:

- **Sorterbara tabeller** (`607fc1c`): alla tabeller utom räntetrapporna, enligt regeln att tabeller ska sorteras som i Excel. ETF-grupperna behålls.
- **ISK-raden under en månad** (`0a5fc1d`): visade 0 kr med engångsbelopp.

Val tagna åt Patrik: grupperna i ETF-tabellen står kvar vid sortering (varje grupp sorteras för sig) i stället för en platt lista; storlek sorteras på talet utan valutaomräkning. Patriks: Montroses lägre räntenivåer vid 1 och 5 miljoner kr (BACKLOG).

## Nattpass 7, 2026-12-09, klar

Worktree `C:\dev\_wt\investeringar-1209a`, gren `natt7/2026-12-09`. Inga agentbara punkter i BACKLOG (resten är Patriks beslut, inloggning, research eller zoninställningar), så passet letade själv i Chromium och WebKit vid 360, 390 och 1440 px. Ett fynd rättat: startsidans sifferfält klippte värden som 1 500 000 kr och 12,5 % (se BACKLOG under Nattpass 7). Bara `site/index.html` och `site/stil.css`. `npm test` och `fi-fondinnehav.py --test` gröna. Skripten i `%TEMP%\aifabriken-lanes\natt7-investeringar\` (`falt.mjs <bas-url>`).

## Nattpass 10, 2026-12-09, klar

Worktree `C:\dev\_wt\investeringar-1209d`, gren `natt10/2026-12-09`. Inga agentbara punkter i BACKLOG, så passet letade i flöden tidigare pass inte täckt: Firefox i tre bredder, kurvan i tvingade färger, 200 % text på de nya raderna, sortering med tangentbord, Slow 3G. Ett fynd rättat: tal och enhet bröts över två rader ("300 | 000 kr", "1 | miljon"), se BACKLOG under Nattpass 10. Ändringen i `data.js` byter bara vanligt mellanslag mot hårt i visade texter, inga siffror. `npm test` och `fi-fondinnehav.py --test` gröna. Skripten i `%TEMP%\aifabriken-lanes\natt10-investeringar\` (`brott.mjs <bas-url> <facit> [motor]`).

## Nattpass 13, 2026-12-09, klar

Worktree `C:\dev\_wt\investeringar-1209g`, gren `natt13/2026-12-09`. Inga agentbara punkter i BACKLOG, så passet provade tomma lägen och fellägen: moduler som inte kommer fram, hänger eller är långsamma, i tre motorer. Ett fynd rättat: en modul som inte laddades gav döda rutor utan besked, och en hängande fil en helt tom sida; nu en ruta "Sidan laddades inte klart" efter 3 s, se BACKLOG under Nattpass 13. Bara de tre sidornas head-skript och ett `sidanKlar()` sist i modulerna. `npm test` och `fi-fondinnehav.py --test` gröna. Skripten i `%TEMP%\aifabriken-lanes\natt13-investeringar\` (`fel.mjs <bas-url> <facit> [motor] [abort|hang|slow]`).

## Kvotpass 2026-12-23, klar

Worktree `C:\dev\_wt\investeringar-1223a`, gren `kvot/2026-12-23`, pushad till `master`. Uppgifter ur aifabriken, evidens i BACKLOG.

- **Kod:** okänt sparat tema (`01c5644`), lokala servern visar 404-sidan (`afddf6a`).
- **Research:** faktakontroll av de fyra sista Gemini-dokumenten (`29a830b`), affiliate och informationskrav (`c58d436`), villkor per datakälla (`3553849`).
- **Väntar på Patriks Merge, siffror:** `kvot/2026-12-23-belaningsrantor` (nya låneräntor, Montrose följer kapitalet) och `kvot/2026-12-23-isk-2027` (1,164 % från 1 januari). Grenarna är pushade men PR:erna är inte öppnade: `gh pr create` svarade "must be a collaborator" för kontot `fackligastudier-ui`. Öppna via `github.com/buildapp-se/investeringar/compare/master...<gren>`.
- **Överhoppat:** WCAG bakom grinden, som byggs i aifabrikens `tools/audit-suite.ts`, inte här. Allt som kräver inloggning, provmejl, repoinställning eller smak.

**Ändrad arbetsmetod:** Avanzas villkor förbjuder "robotar, spindlar, scrapers och andra automatiska verktyg" och Nordnets förbjuder maskinell inhämtning, så API-anropen under Arbetsmetod ovan ska inte köras förrän Patrik bestämt. Det här passet läste bolagens räntesidor headless innan villkoren var lästa. Montroses räntetabell är en bild vars adress byts vid varje ändring: hämta adressen ur montrose.io/vardepapperskredit.

## Kvotpass omgång 2, 2026-12-23, klar

reviewedAt: 2026-12-23. Worktree `C:\dev\_wt\investeringar-1223c`, gren `kvot2/2026-12-23`, pushad till `master` och deployad (`bd1ddd9` live). Förslagen i listan var redan byggda 2026-12-03. Rättat: tangentbordsfokus i scrollraderna och höjden på sorteringsrubrikerna, plus tester; inga siffror eller texter ändrade på sajten. Auditraderna mätta om, se CONTEXT och BACKLOG under Kvotpass omgång 2.

- **Mäta bakom grinden:** axe, tangentbord och html-validate sätter `grind-oppen` med `addInitScript`. Lighthouse: starta Chrome med chrome-launcher, öppna `ikon.svg` via CDP, sätt nyckeln där och kör med `disableStorageReset: true`.
- **Tangentbordsskript** behöver `reducedMotion: 'reduce'`, annars mäts elementen medan sidan rullar och ser dolda ut.
- **Patriks:** PR #4 och #5, grenarna med låneräntor och ISK 2027, mejladressen i historiken, DNSSEC på zonen.
- **Inte gjort:** W3C-valideringen (tjänsten nere), skärmläsarpass för hand, ny OWASP-granskning (raden från 2026-11-24 står kvar som warn på CSP-valet).

## Kvotpass omgång 3, 2026-12-23, klar

reviewedAt: 2026-12-23. Worktree `C:\dev\_wt\investeringar-1223f`, gren `kvot3/2026-12-23`, pushad till `master`. Hela källkoden läst: `site/` (utom typsnitt och bilder), testerna, FI-verktyget, arbetsflödena, `og.source.html`. Inte läst: `design/` och större delen av `docs/research/`. Evidens i BACKLOG under Kvotpass omgång 3.

- **Rättat:** temat vid bakåt ur sidcachen, adressen vid bakåt inom sidan, fält och resultat som inte stämde efter bakåt i Chromium, "säljs ej" vid sortering, FI-verktyget räknade Storebrands innehav dubbelt, FI-jobbet uppdaterar texten i en öppen PR (provat med låtsas-gh, inte på GitHub).
- **Väntar på Patriks Merge, siffror:** `kvot3/2026-12-23-innehav` och `kvot3/2026-12-23-isk-2027`. Alla väntande sifferändringar går att slå ihop med varandra utan krock.
- **Prova sidcachen (bfcache):** Playwright stänger av den. Starta med `channel: 'chromium'` och `ignoreDefaultArgs: ['--disable-back-forward-cache']`, använd inte `addInitScript`, och gå bakåt med `history.back()` i sidan (`page.goBack()` hänger).
- **Inte gjort:** granskning av diffen med en ny subagent, verktyget fanns inte i sessionen. Diffen är läst en gång till av samma agent.

## Kvotpass omgång 4, 2026-12-23, klar

reviewedAt: 2026-12-23. Worktree `C:\dev\_wt\investeringar-1223i`, gren `kvot4/2026-12-23`, pushad till `master`. Inga siffror eller texter ändrade på sajten. Evidens i BACKLOG under Kvotpass omgång 4.

- **Rättat:** talet i sifferfälten ersätts när man klickar och skriver, mushjulet ändrar det inte, FI-jobbet väljer bara repots egen pull request.
- **Nya skydd:** `site/test-sidor.mjs` kör sidornas skript i `npm test` och före publicering; `deploy.yml` stoppar omärkta moduler. En modul i `site/` får därför inte importera en annan modul utan att versionsmärkningen byggs ut.
- **WebKit avmarkerar efter `click`:** `select()` vid fokus, mouseup eller click räcker inte där, det krävs `setTimeout`.
- **Väntar på Patrik:** samma grenar som efter omgång 3 (`kvot/2026-12-23-belaningsrantor`, `kvot3/2026-12-23-innehav`, `kvot3/2026-12-23-isk-2027`) och PR #4.
- **Inte gjort:** granskning av diffen med en ny subagent, verktyget fanns inte i sessionen; diffen är läst en gång till av samma agent.

## Kvotpass omgång 5, 2026-12-23, klar

reviewedAt: 2026-12-23. Worktree `C:\dev\_wt\investeringar-1223m`, gren `kvot5/2026-12-23`, pushad till `master`. Granskning av dagens kodändringar, evidens i BACKLOG under Kvotpass omgång 5. Inga siffror eller texter ändrade på sajten.

- **Rättat:** sifferfälten markerar talet bara vid klicket som går in i fältet, inte vid varje fokus.
- **Jämföra med en äldre version:** `git archive <commit> site | tar x -C <mapp>` och kör dess `server.mjs` med egen `PORT` bredvid den nya.
- **Väntar på Patrik:** samma grenar som efter omgång 4.
- **Inte granskat:** researchdokumenten från i dag och siffrorna på de väntande grenarna mot källorna.

## Kvotpass 2026-12-26 (Claude), klar

reviewedAt: 2026-12-26. Worktree `C:\dev\_wt\investeringar-1226c`, gren `kvot/2026-12-26`, pushad till `master`. Avsiktliga fel i FI-jobbet och i siffrorna, evidens i BACKLOG under Kvotpass 2026-12-26. Inga siffror eller texter ändrade på sajten.

- **Rättat:** FI-jobbet sa "Inga ändringar" och blev grönt fast en fond aldrig jämförts. `test-sidor.mjs` stoppar decimalfel i `data.js` och satser som skiljer mellan text och räkning. Belåningstabellens höga tomma rader på mobil är borta.
- **Tas en fond bort från sajten** måste den också bort ur `URVAL` i `fi-fondinnehav.py`, annars blir måndagsjobbet rött.
- **Väntar på Patrik:** `kvot/2026-12-23-belaningsrantor`, `kvot3/2026-12-23-innehav`, `kvot3/2026-12-23-isk-2027` och PR #4. Alla fyra går ihop med `master` och varandra, testerna gröna på resultatet. PR #5 ska stängas, inte mergas.
- **Inte gjort:** Avanzas och Nordnets räntor är inte omlästa (villkoren förbjuder automatisk läsning), inte heller WEBN:s 46 länder. FI-jobbets nya steg är inte kört på GitHub.

## Kurvan 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229a`, gren `forska/2026-12-29`, pushad till `master`. Kurvan på startsidan i två färger med avläsning per år (`f6a121c`), se BACKLOG under Kurvan 2026-12-29 och CONTEXT avsnitt Sidorna.

- **Val:** reglaget (`#kurv-val`) tar bara tangenter och skärmläsare, mus och finger läses av på ytan runt det. Skäl: Safari på iPhone ska enligt känt beteende bara låta en dra i själva knoppen (inte provat). Bildtexten säger "passerar sparandet 1 miljon kr" i stället för "det", eftersom meningen före byttes.
- **ISK 2027:** `kvot3/2026-12-23-isk-2027` går fortfarande ihop utan krock (`git merge-tree`).
- **Väntar på Patrik (smak):** färgerna och meningen om när räntan gett mer.

## Kurvan provad 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229ar`, gren `forska-prov/2026-12-29`, pushad till `master`. Granskning av `f6a121c` av en annan agent än den som byggde: hela diffen läst, inget utanför funktionen. Tre fel i dragandet rättade (`239734e`), se BACKLOG under Kurvan provad 2026-12-29.

- **Prova fingrar:** `Input.dispatchTouchEvent` via CDP i Chromium. `Input.synthesizePinchGesture` zoomade inte ens på rubriken, så den säger inget.
- **Inte provat:** fingerdrag i WebKit och på en riktig iPhone.

## Staplarna 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229g`, gren `forska4/2026-12-29`, pushad till `master`. Rutan "Det går fortare och fortare" under kurvan (`etapper` i `avgifter.js`, `ritaEtapper` i `index.html`), se BACKLOG under Staplarna 2026-12-29 och CONTEXT avsnitt Sidorna.

- **Val:** meningen säger "de fjärde", inte "de sista", eftersom det som blir över efter sista hela steget inte visas. Tiden står före stapeln, så staplarna börjar på samma kant.
- **ISK 2027:** `kvot3/2026-12-23-isk-2027` går fortfarande ihop utan krock (`git merge-tree`).
- **Väntar på Patrik (smak):** rubriken, och om rutan ska ligga under eller över kurvan.

## Staplarna provade 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229gr`, gren `forska4-prov/2026-12-29`, pushad till `master`. Granskning av `63d2c2c` av en annan agent än den som byggde: hela diffen läst, inget utanför funktionen, inget fel i rutan. Bara BACKLOG och HANDOFF ändrade, se BACKLOG under Staplarna provade 2026-12-29.

- **Väntar på Patrik (smak):** om rutan ska döljas vid kort spartid, när staplarna är nästan lika långa.

## Skillnaden 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229i`, gren `forska6/2026-12-29`, pushad till `master`. "Vad gör skillnad för dig?" under kurvan (`skillnader` i `avgifter.js`, `ritaSkillnader` och `ritaKurva` i `index.html`), se BACKLOG under Skillnaden 2026-12-29 och CONTEXT avsnitt Sidorna.

- **Val:** `#kurva` är nu en ruta runt `figure` och knapparna, eftersom `figcaption` måste stå sist i `figure`. När bildtexten får en rad till rullas sidan lika mycket, så knappen ligger kvar under fingret.
- **ISK 2027:** `kvot3/2026-12-23-isk-2027` går fortfarande ihop utan krock (`git merge-tree`).
- **Väntar på Patrik (smak):** om 500 kr, 50 000 kr och 5 år är rätt tre steg, och om rutan "Det går fortare och fortare" ska döljas vid kort tid.

## Skillnaden provad 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229ir`, gren `forska6-prov/2026-12-29`, pushad till `master`. Granskning av `4f7c3ca` av en annan agent än den som byggde: hela diffen läst, inget beroende, externt anrop eller CI-ändring. Ett fel rättat (valt år i kurvan), se BACKLOG under Skillnaden provad 2026-12-29.

- **Med i samma commit, utanför idén:** gränsen för när "Det går fortare och fortare" döljs. Den var antecknad som smak och är kvar.
- **Inte provat:** riktig iPhone och skärmläsare.

## Eget sparmål 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229x`, gren `forska8/2026-12-29`, pushad till `master`. Målet i räknaren och svaret under det (`arTillBelopp` i `avgifter.js`, `ritaMal` och pricken i `ritaKurva` i `index.html`), se BACKLOG under Eget sparmål 2026-12-29 och CONTEXT avsnitt Sidorna.

- **Val:** målet räknas som nått när slutvärdet i hela kronor räcker, så den som skriver av slutvärdet som mål får "efter 30 år". Skiljer det bara dagar står det "strax efter". En gammal länk utan mål behåller besökarens sparade mål, annars 1 000 000 kr.
- **ISK 2027:** `kvot3/2026-12-23-isk-2027` går fortfarande ihop utan krock (`git merge-tree`). Raden `});` före `rad('netto', ...)` står kvar med flit: ändras raden intill blir det en krock.
- **Väntar på Patrik (smak):** om 1 000 000 kr är rätt förvalt mål, och vilka rutor på startsidan som ska bort eller flyttas efter den 1 januari.
- **Inte provat:** riktig iPhone och skärmläsare.

## Eget sparmål provat 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229xr`, gren `forska8-prov/2026-12-29`, pushad till `master`. Granskning av `3eec19d` och `2514cbb` av en annan agent än den som byggde: hela diffen läst, inget beroende, externt anrop eller CI-ändring. Ett fel rättat (tomt mål stoppade sparandet av de andra fälten), se BACKLOG under Eget sparmål provat 2026-12-29.

- **Inte provat:** riktig iPhone och skärmläsare.

## Om börsen halveras 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229n`, gren `forska10/2026-12-29`, pushad till `master`. Rutan "Om börsen halveras" direkt under kurvan (`borsfall` i `avgifter.js`, `ritaFall` och `arMedFall` i `index.html`), se BACKLOG under Om börsen halveras 2026-12-29 och CONTEXT avsnitt Sidorna.

- **Val:** den streckade linjen börjar vid fallet, eftersom linjerna är lika fram till dess. Raden med vad fallet kostar står under knapparna, så de inte flyttar sig när den blir längre. Knapparna står alla tre i bredd eller alla under varandra, styrt av längsta texten (`--tecken`).
- **Inte samma sak som det avvisade förslaget** om historiens sämsta och bästa perioder: ingen historisk serie, bara ett räkneexempel och en källa för hur stort ett fall kan bli.
- **ISK 2027:** `kvot3/2026-12-23-isk-2027` går fortfarande ihop utan krock (`git merge-tree`).
- **Väntar på Patrik (smak):** rubrikens ton, och om rutan ska ligga före eller efter "Vad gör skillnad för dig?".
- **Inte provat:** riktig iPhone och skärmläsare.

## Om börsen halveras provat 2026-12-29 (Claude), klar

reviewedAt: 2026-12-29. Worktree `C:\dev\_wt\investeringar-1229nr`, gren `forska10-prov/2026-12-29`, pushad till `master`. Granskning av `11bb9b7` av en annan agent än den som byggde: hela diffen läst, inget beroende, externt anrop eller CI-ändring. Ett fel rättat (kurvan försvann i Safari före 16), se BACKLOG under Om börsen halveras provat 2026-12-29. Texten i CONTEXT och `borsfall.md` sa "under tre år"; rutan är dold vid högst två år och syns till exempel vid 2,5.

- **Inte provat:** riktig iPhone och skärmläsare. Raden med tiden tillbaka läses troligen inte upp av sig själv när man trycker, eftersom den saknar `role="status"`.

## Om du slutar spara 2026-12-30 (Claude), klar

reviewedAt: 2026-12-30. Worktree `C:\dev\_wt\investeringar-1230d`, gren `forska13/2026-12-30`, pushad till `master`. Rutan "Om du slutar spara" direkt under kurvan (`sparstopp` i `avgifter.js`, `ritaStopp` i `index.html`), se BACKLOG under Om du slutar spara 2026-12-30 och CONTEXT avsnitt Sidorna.

- **Delat med börsfallen:** `fyllTre` (knapparna och `--tecken`), `arMedBrott` (förut `arMedFall`), `helaManader` och klasserna `.tre` och `.tresvar`. Bara börsfallet får den extra lodräta punkten.
- **Skriptet för börsfallen** (`forska10-investeringar\prov.mjs`) räknar med att den rutan ligger direkt under kurvan. Kör det med 1 500 px höga fönster och fokus på `#skillnad-stopp3` före Tab.
- **ISK 2027:** `kvot3/2026-12-23-isk-2027` går fortfarande ihop utan krock (`git merge-tree`), och `npm test` är grönt på resultatet.
- **Väntar på Patrik (smak):** ordningen mellan rutorna under kurvan, och rubriken.
- **Inte provat:** riktig iPhone och skärmläsare.

## Om du slutar spara provat 2026-12-30 (Claude), klar

reviewedAt: 2026-12-30. Worktree `C:\dev\_wt\investeringar-1230dr`, gren `forska13-prov/2026-12-30`, pushad till `master`. Granskning av `a5208ec` av en annan agent än den som byggde: hela diffen läst, inget beroende, externt anrop eller CI-ändring, och inget fel i rutan. Bara BACKLOG och HANDOFF ändrade, se BACKLOG under Om du slutar spara provat 2026-12-30.

- **Prova decimalkomma i Chromium** med `--lang=sv-SE` som startargument: `locale` i Playwright räcker inte, då blir 6,5 till 65.
- **Inte provat:** riktig iPhone och skärmläsare.

## Kurvan ligger fast 2026-12-30 (Claude), klar

reviewedAt: 2026-12-30. Worktree `C:\dev\_wt\investeringar-1230g`, gren `forska16/2026-12-30`, pushad till `master` och live (`db928c4`). Bara layout: `figure` i `#kurva` är sticky och rymmer bara beloppen och kurvan, bildtexten och knapparna ligger i en egen `div` efter den. Se BACKLOG under Kurvan ligger fast 2026-12-30.

- **Sticky går sönder** om `#kurva` eller någon förälder får `overflow`, eller om något läggs mellan `#kurva` och `figure`. Testet fångar det senare, inte `overflow`.
- **Menyns höjd står som tal i `stil.css`** (57 px, 105 px från 701 till 750 px där den bryter till två rader, sedan 67 px). Ändras menyn måste `top` och `scroll-margin-top` följa med.
- **Äldre provskript** (`forska10` och `forska13`) räknar med att kurvan ligger ovanför knapparna och är inte körda mot den nya layouten.
- **ISK 2027:** `kvot3/2026-12-23-isk-2027` går fortfarande ihop utan krock (`git merge-tree`).
- **Inte provat:** riktig iPhone och skärmläsare.

## Kurvan ligger fast provat 2026-12-30 (Claude), klar

reviewedAt: 2026-12-30. Worktree `C:\dev\_wt\investeringar-1230gr`, gren `forska16-prov/2026-12-30`, pushad till `master`. Granskning av `db928c4` av en annan agent än den som byggde: hela diffen läst, inget beroende, externt anrop eller CI-ändring. Ett fel rättat (`d5fd2a7`, kurvan låg inte fast i låga datorfönster), se BACKLOG under Kurvan ligger fast provat 2026-12-30.

- **`gammal.mjs` ger 2 fel i WebKit vid 393 px** ("stopp1 y"): skriptet räknar en knapp bakom den fasta kurvan som synlig och rullar sedan fram den. Fel i skriptet, inte på sidan.
- **Inte provat:** riktig iPhone och skärmläsare.
