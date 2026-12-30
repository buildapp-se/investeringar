# Backlog

## Inkorg

Lägg nya forumtrådar, fondnamn, ETF:er och korta kommentarer här. Fynd bearbetas via AI i projektet innan de tas med i den publika jämförelsen.

## P1 · Före publicering

- [x] **[P1] Faktakontrollera Antigravitys researchunderlag.** Klart 2026-12-23 (`29a830b`): alla fem dokumenten har en faktakontrolltabell överst med utfall, källa och datum, okontrollerat är märkt. Flest fel i fondavgifter (VWCE 0,22 i stället för 0,14 %, Swedbank Robur 0,22 i stället för 0,24 %), WEBN:s index, forumets brytpunkt på 15–20 år och Avanzas och Nordnets låneräntor. Ursprunglig text: Gå igenom dokumenten i [researchöversikten](docs/research/README.md) före användning i tabeller, kalkyler eller rekommendationer. Kontrollera produktnamn, ISIN, andelsklass, index, exponering, köpbarhet, avgifter, plattformsvillkor och belåningsregler mot aktuella förstahandskällor. Granska även skattepåståenden, beräkningar och påstådd forumkonsensus. Ersätt obelagda formuleringar om exempelvis ”billigast”, ”överlägsen” och säker belåning med styrkta, avgränsade slutsatser. Godkänt när uppgifterna har precisa källor och kontrolldatum och kvarvarande osäkerheter är markerade; ofullständigt underlag får inte utse billigaste alternativet. Delvis klart 2026-11-24: `lagsta-avgifter-och-kostnadsoptimering.md` har en faktakontrolltabell överst (14 påståenden mot faktablad, Amundis och Avanzas API:er och lagtext; bland felen Avanza Zeros index, Amundi Prime Globals gamla ISIN, Avanza Global 0,09 i stället för 0,10 %, fel lagreferens för 871(m) och Invescos meravkastning som är 0,31–0,67 procentenheter, inte 0,15–0,25). Kvar: de fyra andra Gemini-dokumenten (RikaTillsammans, Bogleheads, belåning, jämförelsetjänster).
- [x] **[P1] Slutför verifieringen av kandidaterna.** Klart 2026-10-06: total årlig avgift och replikering för Avanza Global, Swedbank Robur Access Global och Storebrand Global All Countries är lästa i fondbolagens egna faktablad, och siffrorna på sajten (0,10 %, 0,24 %, 0,32 %) stämmer. Se punkt 4 och 11 sist i [kandidater-verifierade.md](docs/research/kandidater-verifierade.md). Det enda som återstod, fondavgiften hos SAVR och Montrose per fond, är en egen punkt nedan.
- [x] **[P1] Kontrollera köpbarhet per fond och leverantör.** Klart för Avanza och Nordnet 2026-09-09 genom sökning på ISIN i deras egna fondlistor: alla fem finns hos Avanza, fyra hos Nordnet, och Avanza Global saknas där, vilket är ett belagt nej. Montrose har ingen publik fondlista och SAVR:s fulla utbud kräver inloggning, så de står kvar som okända och kan därför inte vinna en jämförelse. Se [kopvagar.md](docs/research/kopvagar.md).
- [ ] **[P1] Ta reda på vad fonderna kostar hos SAVR och Montrose.** Utloggat går det inte (kontrollerat 2026-09-24, se [avgifter-plattformar-robotar.md](docs/research/avgifter-plattformar-robotar.md)). Sajten visar "högst X %" tills någon läser dem inloggad. Patriks att göra.
- [x] **[P1] Kontrollera Fondos prismodell mot deras egen prislista.** Klart 2026-09-09, och svaret var ett annat än frågan väntade sig: Fondo säljer inte längre till privatpersoner. Bolaget levererar fondsparande till andra företag via API och tar 0,15 % årlig avgift ur slutkundens depå, alltså ovanpå fondavgiften. Båda researchdokumentens påståenden faller. Fondo står kvar som rad i tabellen med förklaring, eftersom svenska guider fortfarande listar den. Se [kopvagar.md](docs/research/kopvagar.md). Tabellen har separata fält för fondavgift och plattformsavgift, vilket var den andra halvan av punkten.
- [x] **[P1] AVWS ISIN.** Klart 2026-09-24: rätt är `IE0003R87OG3` enligt Avantis faktablad, rättat i bogleheads-dokumentet. Se [etf-kandidater.md](docs/research/etf-kandidater.md).
- [x] **[P1] Verifiera datakällor och gratis drift.** Klart 2026-12-23 (`3553849`): villkoren lästa för varje källa, citat i [villkor-datakallor.md](docs/research/villkor-datakallor.md). Bara FI säger tydligt ja till automatisk hämtning. Avanza och Nordnet förbjuder robotar och maskinell inhämtning, ETF-utgivarna säger nej eller kräver tillstånd, Montrose, SAVR och justETF är oklara. FI-jobbet är alltså det enda som ska gå automatiskt. Tidigare: Delvis klart 2026-09-09: FI:s fondinnehavsregister är kontrollerat och fungerar som gratis primärkälla för de svenska fonderna, hämtas med `verktyg/fi-fondinnehav.py`, se [fi-fondinnehav.md](docs/research/fi-fondinnehav.md). Det finns inget API, men en zip per kvartal räcker eftersom det bara publiceras fyra gånger om året. Kvar: motsvarande källa för ETF:erna och för leverantörernas priser, som i dag bara går att läsa manuellt, samt användningsvillkor. Ingen betaldata eller extra AI-kostnad utan separat beslut. Delvis klart 2026-11-24: fullständiga innehavsfiler utan inloggning finns för 8 av 17 ETF:er (Amundi JSON-API, State Street och DWS xlsx), testade med curl; iShares, Vanguard, Invesco och Avantis gav ingen fil. Se avsnittet Data sources i [etf-kandidater.md](docs/research/etf-kandidater.md). Kvar: användningsvillkoren och plattformarnas priser, som saknar maskinläsbar källa.
- [ ] **[P1] Granska forskningskällornas fulltext inför publicering.** Knyt varje faktiskt forskningspåstående till relevant originalartikel och begränsningar. Delvis klart 2026-11-24: alla 13 källor på forskningssidan har fynd och begränsning i [forskningslankar.md](docs/research/forskningslankar.md), avsnittet Fulltextgranskning; 8 i fulltext, 5 bara som abstract (7, 9, 11, 15, 16, förlagen spärrar). Ett fel rättat i underlaget (SPIVA-siffran om nedlagda fonder kom från Nya Zeeland). Rubrik 10 (tajming) och 12 (vinnarfonder) är starkare än källorna, Patriks beslut.
- [x] **[P1] Ta fram designförslag och välj riktning.** Klart 2026-09-08: sex riktningar från Claude Design och fem Stitch-förslag. Vald grund är Stitch Förslag E som ytskikt på riktning 07:s produktlogik, byggd som körbar prototyp i `design/prototyp/`.
- [ ] **[P1] Slutför materiella öppna beslut och få samlad kravbekräftelse.**
- [x] **[P1] Implementera och verifiera tjänsten efter samlad bekräftelse.** Avbockad 2026-12-23: överspelad av omläggningen 2026-09-24, som tog bort informationsrutor och kostnadsjämförelse. Resten finns i koden: räknare och tabeller i `site/index.html`, belåning i `site/etf-belaning.html` och `belaning.js`, delbar länk och lokala val i `gemensamt.js` (`startvarden`, `skrivAdress`, `startaTema`), test i `test-avgifter.mjs` och `test-belaning.mjs`, axe 0 fel 2026-11-25 (CONTEXT, Audits). Ursprunglig text: Tabell, scenarier, kostnadsberäkning, belåningsjämförelse, informationsrutor, delning, lokala val och tillgänglighet enligt CONTEXT.md. Meningsfulla beräkningstester och verklig mobil-/desktopkontroll krävs.
- [x] **[P1] Utred affiliateprogram samt reklam- och informationskrav.** Klart 2026-12-23 (`c58d436`), se [affiliate-och-informationskrav.md](docs/research/affiliate-och-informationskrav.md): Lysa och Nordnet har program, hos Opti, Avanza och SAVR hittades inget, Montrose har bara kundvärvning. Krav per lag och textutkast märkta som ej granskade. Ingen ansökan skickad. Beslut och granskning av texterna är Patriks. Ursprunglig text: Verifiera LYSA/Opti och övriga relevanta partners, redaktionella kopplingar, friskrivning och integritetstext mot aktuella förstahandskällor.
- [ ] **[P1] Konfigurera och verifiera kontaktadressen.** Mål och mottagare finns i CONTEXT.md. Granska befintlig mejlhantering innan DNS ändras; vidarebefordran är ännu inte verifierad för buildapp.se. `[needs-info]` 2026-11-18: DNS stämmer (MX route1-3.mx.cloudflare.net, SPF `include:_spf.mx.cloudflare.net`, läst med nslookup mot 1.1.1.1). Kvar: ett provmejl till kontakt@buildapp.se som Patrik ser landa i sin inkorg; regelns status gick inte att läsa, zonen syns inte för Cloudflare-kopplingen i sessionen.
- [ ] **[P1] Sätt upp godkännandeflödet i GitHub.** Samlade pull requests med källor, kontroller och granskningsmejl, publicering efter Patriks Merge. Verifiera flödet i den faktiska repo-/hostingmiljön.
- [ ] **[P1] Publiceringsförberedelser och mätning.** Hosting är vald och verifierad 2026-09-09: GitHub Pages från `buildapp-se/investeringar`, live på buildapp.se/investeringar, deploy vid push till `master` efter att testerna gått igenom. Sidan ligger bakom en klientsidesgrind, är märkt som prototyp och har `noindex` på alla tre sidorna. Kvar: ta bort grinden och `noindex` när uppgifterna är klara, och först därefter Search Console, Cloudflare Web Analytics och teknisk SEO. Att indexera en prototyp skadar den riktiga lanseringen.

- [x] **[P2] Kontrollera Opti och Avanza Auto.** Klart 2026-10-06. Avanza Auto: aktieexponering per fond läst i faktabladen (normalt 20, 40, 60, 80 och 100 % för Auto 1–5, Auto 6 85–120 %) och införd på sajten. Opti: 0,50 % är inklusive moms enligt opti.se/portfolj. Optis aktieandel per nivå 1–9 står inte på någon publik sida, bara i appen, så sajten visar fortsatt "Nivå 1–9 eller 100 %". Se [avgifter-plattformar-robotar.md](docs/research/avgifter-plattformar-robotar.md).
- [x] **[P3] Länderantal för FTSE- och Solactive-ETF:erna.** Klart 2026-10-06 för åtta av tio: VGLA, VWCE, FWIA (49), SPYI (47), VFEA, IS3N (24), IUSN (23), ZPRX (15), antal länder i indexet enligt FTSE Russells och MSCI:s egna faktablad. VFEA:s 24 är härledd, se [etf-kandidater.md](docs/research/etf-kandidater.md).
- [ ] **[P3] Länderantal för WEBN och AVWS.** Solactives faktablad visar länderna bara som diagram och Avantis bara de fem största. Kräver fondens fullständiga innehavslista. Visas som "–" på sajten. WEBN klart 2026-11-24: 46 länder i fondens innehav per 2026-11-20 (Amundis API), och VFEA rättad från 24 till 23 (Grekland flyttat till FTSE Developed); båda väntar i PR #4 (grenen `sweep/2026-11-24-lander`) eftersom sajtens siffror går via Patriks Merge. Kvar: AVWS, ingen innehavsfil hittad.

## P2 · Senare utbyggnad

- [ ] **[P2] Tabellerna scrollar i sidled på mobil.** ETF-tabellen (9 kolumner) och fondtabellen scrollar i sin egen behållare på 390 px; sidan själv står still. Avgör om kolumner ska döljas på liten skärm.
- [ ] **[P2] Engelsk version** på `/en/investments/`. Separat beslut krävs för andra länders sparförutsättningar.
- [ ] **[P2] Besökarkonton och egna sparade samlingar.** Första versionen använder redaktionellt urval och lokalt sparade inställningar utan konto.
- [ ] **[P2] Golden Butterfly och liknande portföljmodeller.** Fokus på innehåll, kostnader och forskningsunderlag.

## P3 · Senare innehåll

- [ ] **[P3] Löpande blogg.** Första versionen prioriterar jämförelsetjänsten och forskningsguiderna.

## Granskning 2026-09-16

Fynd från cockpitens granskningskolumner (Lighthouse mobil, W3C, UX-skript, headers, TLS, OWASP). Mätvärdena står under `## Audits` i CONTEXT.md.

- [x] `[P2]` (rättad 2026-09-16, `thead` fylls av skriptet med hela raden, h3 i popovers; W3C 0 fel live) W3C: `<thead>` med en tom rad (`rubrikrad`) och `<h4>Räkneantaganden` direkt efter h2. Byt till h3 och ge thead riktiga celler eller ta bort raden.
- [x] `[P2]` (rättad 2026-09-16, `--ink-3` #8f8f88 till #6f6f68 i ljust läge; a11y 100 live) Lighthouse: färgkontrast under 4,5:1 (a11y 97).
- [x] `[P3]` (rättad 2026-09-16: 44 px på nav, tema, knappar, flikar, infoknappar, fält och sidfot; kvar två kryssrutor på 13 px där etiketten är ytan. Postel ej körd) UX, Fitts: temaknapparna System, Ljust, Mörkt är 27 px, plus 13 tryckytor under 44 px. Postel: fyra sifferfält ej testade med `--interact`.
- [x] `[P3]` (rättad 2026-09-16, alla tre sidor; SEO 60 kvar av noindex) Meta description saknas (SEO 50 ihop med noindex, som är avsiktlig).

## Granskning 2026-10-06

Fynd från den automatiska sviten (aifabriken `tools/audit-suite.ts`: headers, npm audit, secrets, Actions, markup, axe). Mätvärdena står som `(automated)`-rader under `## Audits` i CONTEXT.md.

- [x] `[P3]` (rättad 2026-10-06: `site/package-lock.json` incheckad, `npm audit` kör och ger 0 sårbarheter, projektet har inga beroenden) npm audit kan inte köras: `site/` saknar `package-lock.json`. Checka in en låsfil.
- [ ] `[P3]` WCAG: bara inloggningsskärmen mäts (axe 0 fel, 6 element med oavgjord kontrast). Sidorna bakom lösenordet kräver ett inloggat tillstånd i svitens inventarie.

## Granskning 2026-11-24

Djuppass: mutationstest, UX-granskning (`ux-audit`, lokalt förbi grinden) och deployflödet.

- [x] `[P2]` (rättad 2026-11-24, `f65f42c`: sluten form i `rantaPaRanta`, `kronor()` kastar på Infinity och NaN, test först) Räknaren låste fliken: en loop per månad tog 330 ms vid 10 000 000 år och 3 s vid 100 000 000, för varje tangent, och visade "Infinity kr". Nu 1–3 ms och "–". Belåningsfältet på `etf-belaning.html` räknar med 0 kr vid "1e400" i stället för att kasta.
- [x] `[P2]` (rättad 2026-11-24, `85358bc`: deploy i eget jobb som i GitHubs mall, `upload-pages-artifact@v4`) Deploy föll i 3 av 4 körningar 2026-11-24 med "No artifacts named github-pages".
- [ ] `[P3]` UX, `index.html`, `etf-belaning.html`, `forskning.html` på 390 px: headerns navigering är en scrollrad med dold scrollbar, så "Forskning" och temaknapparna ligger utanför skärmen utan tecken på att det finns mer. Forskningssidan nås också via rutan "Forskningen" på startsidan. Smak: radbrytning, fade i kanten eller kortare etiketter. Patriks beslut.

## OWASP review, 2026-11-24

Gemini 4 Neon High, kodgranskning; varje fynd prövat av Claude mot `origin/master`. Sju fynd: ett rättat (`server.mjs` lyssnade på alla gränssnitt, nu 127.0.0.1), ett kvar nedan, fem avvisade (räknarloopen redan rättad i `f65f42c`; grinden är medvetet klientsidig; Google Fonts utan SRI och Actions på majortaggar litar bara på Google och GitHub, som redan serverar sidan; FI-skriptet hämtar bara från fi.se över https och körs lokalt).

- [ ] `[P3]` CSP saknas i repot och zonens CSP på buildapp.se saknar `script-src` (var medium 2026-10-30, nu låg: ingen osäker data når `innerHTML`, allt kommer från `data.js`). En strikt `script-src 'self'` kräver att de tre inline-modulerna flyttas till egna filer och att `style`-attributen blir klasser. Regeln på zonen delas av alla appar på buildapp.se, så valet mellan meta-CSP i sidorna och en sökvägsregel på zonen är Patriks.

## Funktionspass 2026-11-24

- [x] `[P1]` (klart 2026-11-24, `35bdb55`; del av "delning, lokala val" i implementationspunkten) Delbar länk: startsidans scenario står i adressen och `etf-belaning.html` minns kapitalet (`?kapital=`, localStorage). Länk går före sparat, som går före standard; trasiga värden (`?ar=abc`, `1e400`) faller tillbaka. Test i `test-avgifter.mjs`, kontrollerat i Chrome lokalt: länken `?manad=5000&ar=20&sats=6.5` gav 2 410 748 kr, samma som `rantaPaRanta` i node.
- [x] `[P2]` (rättad 2026-11-24, `9c7eef2`) Tomt procentfält räknade med 0 % och visade "Ränta på ränta ger 0 kr"; tomt år gav "Du har efter 0 år". Nu "–" i alla rutor, och ett ofullständigt scenario sparas inte. Kontrollerat i Chrome lokalt.

## Buggjakt 2026-11-24

Playwright headless mot `node server.mjs` lokalt, 390 och 1440 px, sv-SE: alla fält med tomt, decimalkomma, noll, negativt, mycket stort och `1e400`, omladdning, bakåt, tangentbord, grinden med fel ord.

- [x] `[P2]` (rättad 2026-11-24, `f7cd683`) Startsidan visade "Du har efter 2.5 år" med punkt, och "efter -3 år" eller "efter 0 år" bredvid streck. Nu "2,5" och "–". Kontrollerat i Chromium lokalt.
- [x] `[P2]` (rättad 2026-11-24, `f7cd683`) Belåningssidan räknade tomt eller negativt kapital som 0 kr, sparade 0, och en omladdning visade "0" i fältet. Nu "–" i lån och ränta, och bara giltigt kapital sparas, som på startsidan. Kontrollerat i Chromium lokalt.

## Buggjakt 2, 2026-11-24

Natten mot 2026-11-25. Alla 53 externa länkar i `site/` hämtade med curl (GET, följer omdirigeringar), sidorna i headless Chromium vid 390 och 1440 px: titlar, trasiga bilder, konsolfel, döda ankarlänkar, punkt som decimaltecken, sidled-scroll, tema och värden kvar efter navigering och bakåt, Google Fonts blockerade.

- [x] `[P2]` (rättad 2026-11-25) IUSQ:s faktabladslänk på `etf-belaning.html` gick till BlackRocks felsida: fonden heter nu iShares MSCI All Country World och PDF:en har ny adress. Ny länk ger PDF med samma ISIN. Siffrorna på raden är inte omlästa.
- [x] `[P3]` (rättad 2026-11-25) En felskriven adress under `/investeringar/` gav GitHubs engelska "Page not found". Nu `site/404.html` på svenska med länk till startsidan.
- [ ] `[P3]` Inte kontrollerbara utifrån: SPIVA-länkarna (spglobal.com svarar 403 på hela sajten mot både curl och headless Chromium i natt), OUP-DOI:n och Bogleheads (Cloudflare-kontroll). Svepet 2026-11-24 läste spglobal-sidorna via headless Chrome enligt HANDOFF; i natt inte testat.

## Fartpass 2026-11-25

Live på buildapp.se/investeringar, headless Chromium (Playwright 1.64), förbi grinden: 390 px med 4x CPU och Slow 4G (150 ms, 1,6 Mbit/s ned), 1440 px utan strypning. axe-core 4.14 på alla tre sidor i båda bredderna och på grinden: 0 överträdelser före och efter. Metadata: unik titel och beskrivning, `lang="sv"`, og-bild och favicon på alla tre sidor; ingen canonical (sajten har ingen och är `noindex`) och inget manifest (ingen PWA). Inga `<img>` på sidorna.

- [x] `[P2]` (rättad 2026-11-25, `b3963cb`) `etf-belaning.html` hoppade när sidan laddades: sidan ritades innan skriptet fyllt ETF-tabellen, så allt under den knuffades ned. CLS 0,60 till 0,66 vid 1440 px och 0,56 vid 390 px utan strypning, även efter `modulepreload`; nu 0,0077 och 0,0062 (tre och två körningar). Skriptet ligger i head med `blocking="render"` på alla tre sidor, så sparat tema och grinden finns också från första ritningen. Pris: LCP på `etf-belaning.html` vid 390 px med strypning 0,74 s före (en körning), 0,92 till 0,94 s efter (tre körningar); vid 1440 px oförändrat runt 0,2 s.
- [x] `[P2]` (rättad 2026-11-25, `b69673b`) Newsreader laddades med vikterna 300 till 600 på alla sidor, en fil på 132 KB, men startsidan och forskningssidan använder bara 400. Där nu bara 400: 57 KB. Överföring live 194 → 118 KB på startsidan och 184 → 109 KB på forskningssidan; samma typsnitt och vikter renderas (kontrollerat per textnod före och efter). `etf-belaning.html` behåller 600 för de fetstilta tickerna. Manrope 500, som ingen text använder, borttagen ur adressen. `modulepreload` för modulerna i head.
- [ ] `[P3]` Newsreader utan optisk storlek (`opsz`) med vikterna 400 och 600 är 58 KB i stället för 132 KB på `etf-belaning.html` (sedan 2026-11-25 två egna filer, 400 och 600, 57 + 61 KB), men rubrikerna ritas då med brödtextens glyfer. Smak, Patriks beslut.
- [x] `[P3]` (rättad 2026-11-25, `3481626`: typsnitten i `stil.css`, `.knapp` med `font: inherit`; live laddar 404-sidan Manrope och Newsreader 400, grindknappen är Manrope) 404-sidan laddar inte Google Fonts och visas i Times New Roman, och grindens knapp `.knapp` ärver inte typsnittet och visas i Arial. Utseende, inte rättat i fartpasset.
- [ ] `[P3]` Cachehuvuden går inte att styra härifrån: GitHub Pages ger `max-age=600` på html och `max-age=14400` på moduler och stilmall, inget `immutable` trots `?v=<sha>`. Cloudflare lägger dessutom in `email-decode.min.js` (e-postskyddet på zonen) och analysbeaconen (10 KB). Zoninställningar som delas med andra appar på buildapp.se.

## Scenariojakt 2026-11-25

Headless Playwright mot `node server.mjs` lokalt, skripten i `%TEMP%\aifabriken-lanes\scen-investeringar\`: samma flöde i Chromium, Firefox och WebKit med breddbyte mitt i (decimalkomma tas emot i alla tre), en vecka i en webbläsare (spara, gå mellan sidorna, ångra, tomt fält, omladdning, kompisens länk), två flikar, gårdagens sparade värden i gamla format, grinden som går ut mellan två sidor, 500 extra fonder och ETF:er (FCP under 0,31 s, CLS under 0,011, ingen sidled-scroll), länk ut och in igen på båda sidorna.

- [x] `[P3]` (rättad 2026-11-25, `80625bb`, test först i `test-avgifter.mjs`) `kronor()` skrev belopp från 1e21 som "1.0 000 000 000 000 007e+21 kr", till exempel vid 700 år. Nu alla siffror. Live: 700 år ger "131 751 646 701 092 723 708 919 808 kr".
- [x] `[P3]` (rättad 2026-11-25, `80625bb`) Belåningssidans länk satte ihop `?kapital=` för hand, så "1e+21" lästes som "1e 21" och länken öppnade med 500 000. Nu `URLSearchParams` som på startsidan. Live: `?kapital=1e%2B21` ger fältet 1e+21.
- [x] `[P3]` (klart 2026-11-25, `3481626` och `f424ead`) Typsnitten ligger i `site/fonter/` (Googles egna woff2, latin och latin-ext, OFL bredvid) i stället för hos Google Fonts. Ingen CSP-ändring behövdes: zonens CSP är bara `frame-ancestors`, `base-uri` och `object-src`. Samma bredd på alla 64 uppmätta textelement före och efter. Live, 390 px med 4x CPU och Slow 4G, LCP före (två körningar) och efter (tre): startsidan 1,00 och 1,02 → 0,89 till 1,03 s, `etf-belaning.html` 1,20 och 1,35 → 0,93 till 0,99 s, forskning 0,66 och 0,73 → 0,68 till 0,71 s; 1440 px brusigt runt 0,2 s. Två färre anrop, en render-blockerande resurs i stället för två, `etf-belaning.html` 193 → 180 KB. `preload` av typsnitten prövades först och gjorde 390 px sämre (startsidan 1,15 och 1,18 s), så den togs bort.
- [ ] `[P3]` Öppnar man någon annans delade länk skriver den över ens eget sparade scenario, så startsidan via menyn visar kompisens siffror efteråt. Två flikar skriver också hela scenariot, så den senaste fliken vinner även för fält den inte rört. Följer av "länk går före sparat" från 2026-11-24; att låta en länk visa utan att spara är ett produktval. Patriks beslut.
- [x] `[P3]` (rättad 2026-12-23, `01c5644`, test först) Ett okänt sparat tema (t.ex. "dark") ger systemtema men ingen knapp markerad. Ingen annan app på buildapp.se skriver nyckeln `tema` (kontrollerat i `buildapp-se.github.io`), så det går inte att nå i dag. Inte rättat.

## P3-funktionspass 2026-11-25

Alla öppna P3-punkter och opriorterade fynd genomgångna; ingen är en användarsynlig funktion som går att bygga utan Patrik. Smak eller produktval som redan står som Patriks: headerns scrollrad på 390 px, CSP-valet, Newsreader utan `opsz`, delad länk som skriver över sparat scenario. Research eller data via Patriks Merge: AVWS-länder (WEBN och VFEA i PR #4, fortfarande öppen), blogg. Utanför repot: cachehuvuden och e-postskyddet (zonen), WCAG bakom grinden (aifabrikens svit), SPIVA/OUP/Bogleheads-länkarna (403 och Cloudflare-kontroll). Okänt sparat tema (`gemensamt.js` rad 14) går inte att nå i dag, så ingen användare märker en rättning. Ingen kod ändrad.

## Webbläsarpass 2026-11-25

Headless Playwright 1.64.1 (`playwright-core` i aifabriken; Chromium 1248, Firefox 1555, WebKit 2370), skripten i `%TEMP%\aifabriken-lanes\xb-investeringar\`. Samma flöden i Chromium 1440 px, Firefox 1440 px och WebKit (Playwright) med iPhone 13-profilen (390 px, touch, mobil UA), sv-SE: alla fyra sidor, räknaren med decimalkomma inskrivet ("6,5", "2,5"), belåningsfältet, 150 snabba inmatningar per fält, omladdning, tema, ankarlänk under sticky header, grinden med fel ord, en modul som inte laddas, och när första ritningen sker jämfört med när skriptet kört (lokalt och live, med och utan 1,5 s fördröjd `data.js`). WebKit på Windows är inte en riktig iPhone; iOS är inte provat.

- [x] `[P2]` (rättad 2026-11-25, `f20957d`, test i `test-avgifter.mjs`) WebKit kastar efter 100 `history.replaceState` på 10 s. 150 snabba inmatningar (en hållen piltangent) gav 63 SecurityError, och rutorna visade 35 410 kr för ett fält som stod på 1150 i stället för 37 462 kr. Adressen skrivs nu när inmatningen stannat (`skrivAdress` i `gemensamt.js`); 0 fel och rätt belopp i alla tre motorer, båda sidorna.
- [x] `[P2]` (rättad 2026-11-25, `c295e69`) Räknarfälten var 12,58 px och lösenordsfältet 15,5 px vid 390 px. Safari på iPhone zoomar in sidan när ett fält under 16 px får fokus (känt iOS-beteende, inte reproducerbart i Playwright). Nu minst 16 px; på datorbredd oförändrat (16,28 px). Kontrollerat: computed 16 px i WebKit (Playwright), ingen sidled-scroll vid 390 px. Inte provat på en riktig iPhone.
- [x] `[P3]` (rättad 2026-11-25, `2357c0e`) Firefox stöder inte `blocking="render"` (WebKit och Chromium gör det). Live ritade Firefox `etf-belaning.html` vid 54 ms och fyllde tabellerna vid 94 ms, och med grinden syntes sidan 40–55 ms innan grinden kom. Med `data.js` fördröjd 1,5 s lokalt syntes sidan bakom grinden i 1,5 s. Nu döljs sidan i webbläsare utan `blocking` tills `startaGrind()` kört, högst 3 s om en modul inte laddas (då syns sidan med streck efter 3 s). Lokalt i Firefox: första ritningen efter tabellerna och grinden i alla fall, grindfältet får fokus.
- Utan skillnad mellan motorerna: decimalkomma tas emot och räknas lika, "2,5 år" med komma, sparat scenario efter omladdning, sticky header, ankare 90 px under headern, mörkt tema, `crypto.subtle` i grinden, `inert`, `color-mix` och `backdrop-filter`, ingen sidled-scroll. Sidorna använder inte `:has`, containerfrågor, `dvh`, `subgrid`, `Date`-tolkning, lookbehind, `structuredClone`, urklipp, delning, service worker eller IndexedDB.
- [ ] `[P3]` Inte provbart utan riktig iPhone: vilket tangentbord `type="number"` utan `inputmode` ger, och om decimalkomma tas emot där. WebKit på Windows visar pilknappar i fälten som iPhone inte har.

## Inställningspass 2026-11-25

Svensk text: alla användarsynliga strängar i `site/` lästa (sidor, `data.js`, grinden, 404, aria-etiketter, titlar, beskrivningar): inga stavfel, särskrivningar, engelska rester, punkt som decimaltecken eller tankstreck hittade; datum står som ÅÅÅÅ-MM-DD. Headless Playwright 1.64.1 (Chromium) mot `node server.mjs` lokalt, skripten i `%TEMP%\aifabriken-lanes\prefs-investeringar\`: mörkt systemtema (kontrast per textnod, bakgrund vid första ritningen), `reducedMotion: reduce`, 200 % text (alla teckenstorlekar dubblerade, sidan använder px) vid 1280 och 390 px, `forcedColors: active`. Utan fynd: mörkt tema (ingen text under 4,5:1, ingen vit blixt, grinden läsbar), rörelse (`scroll-behavior: auto`, inga övergångar eller animationer, ankarhopp direkt), fokusringen syns i tvingade färger.

- [x] `[P2]` (rättad 2026-11-25) Headern fick inte plats mellan 701 och cirka 1000 px: 21 px sidled-scroll vid 701 px, och vid 200 % text på 1280 px låg "Mörkt" utanför skärmen (sidan 1329 px bred). Över 700 px bryter navigeringen nu till en egen rad; under 700 px är scrollraden oförändrad. Kontrollerat: ingen sidled-scroll vid 701 till 1100 px eller vid 200 % text.
- [x] `[P2]` (rättad 2026-11-25, test först i `test-avgifter.mjs`) Vid 200 % text på 390 px bröts beloppen mitt i: "720" på en rad och "000 kr" på nästa. `kronor()` skriver nu hårt mellanslag, och resultatrutorna går till en kolumn när texten är stor (minsta bredd i em). Vid normal text oförändrat, två kolumner på 390 px.
- [x] `[P3]` (rättad 2026-11-25) Tvingade färger (Windows kontrastteman): valt tema och aktuell sida syntes bara som fetstil, och temaknapparna saknade kant. Nu systemfärgen Highlight och en kant.
- [x] `[P3]` (rättad 2026-12-23, `afddf6a`: `server.mjs` tar bort `/investeringar/` ur adressen och svarar med `404.html` och status 404; kontrollerat i Chromium, mörkt vid 393 och 1280 px, ljust vid 393 px) 404-sidan går inte att prova lokalt med mörkt tema: den länkar stilmallen absolut (`/investeringar/stil.css`), som `server.mjs` inte serverar. Kontrollerad live i stället.

## Funktionspass 2026-12-02

Ingen kod ändrad. Förslagen i elwyn-dash `docs/proposals.json`: 11 för det här repot, inget besvarat, så inget byggt. Öppna punkter genomgångna igen: samma läge som P3-funktionspasset 2026-11-25 (Patriks beslut eller smak, research via Patriks Merge, zoninställningar, inloggning). De två punkterna från Inställningspasset och Scenariojakten som kom till efteråt märks inte av en besökare: 404-sidan i mörkt tema gäller bara den lokala servern, och ett okänt sparat tema går inte att nå. PR #4 är fortfarande öppen. `npm test` grönt på `69ba915`.

## Mutationspass 2026-12-02

CONTEXT.md har inget avsnitt `## Compute`, så passet gick direkt till mutationstest. Stryker 9 i `site/` med `--concurrency 2`, bara testfilen `test-avgifter.mjs` ändrad, ingen serverad logik.

- [x] `[P3]` (klart 2026-12-02) `gemensamt.js` hade aldrig muterats (`stryker.config.json` listar bara `avgifter.js` och `belaning.js`): 51,85 %, 26 av 54 mutanter överlevde. Temaväljaren `startaTema` saknade test helt, så att ta bort hela funktionen gav gröna tester. Sex nya kontroller mot en minimal låtsassida i node (tre knappar, `<html>`, localStorage): systemtema utan sparat val, klick sätter tema, markerar knappen och sparar, System tar bort det tvingade temat, sparat tema återställs, spärrat localStorage; samt att `?ar=%20` ger standardvärdet och inte 0. Efter: 98,15 %, 1 överlevare (titelargumentet till `replaceState`, som webbläsare struntar i). Ingen bugg hittad.
- [x] `[P3]` (mätt 2026-12-02) `avgifter.js` och `belaning.js`: 92,55 %, 87 av 94 dödade (93,62 % 2026-11-24). Sex överlevare är felmeddelanden i `RangeError`, som förut. Den sjunde är ny sedan `kronor()` fick `BigInt` 2026-11-25: utan kontrollen `Number.isFinite` kastar `BigInt(Infinity)` ändå `RangeError`, så sidan visar samma streck. Likvärdig, inget test skrivet.
- [x] `[P3]` (rättad 2026-12-08, `fca4dc1`: `gemensamt.js` i `mutate`, torrkörningen instrumenterar tre filer) `site/stryker.config.json` muterade inte `gemensamt.js`, så `npx stryker run` utan `--mutate` mätte bara två av tre logikfiler.

## Godkända förslag 2026-12-03

Sex förslag ur elwyn-dash som Patrik godkände 2026-12-02, ett per commit, pushade till `master` och deployade (`8e66313` live). `npm test` 37 kontroller gröna, `python verktyg/fi-fondinnehav.py --test` grönt. Headless Playwright lokalt och live förbi grinden vid 1280 och 390 px: standard, 5 år, 6 år, tomt år, 2 miljoner i engångsbelopp, 100 miljoner år; inga konsolfel, ingen sidled-scroll.

- [x] `[P2]` (klart 2026-12-03, `7bb7a0b`, förslag cd1969eea03ae939) Rad under rutorna: "Börjar du om 5 år i stället har du ungefär X kr mindre vid samma tidpunkt." `kostnadAttVanta` i `avgifter.js`. Live: 777 000 kr med standardvärdena, raden dold vid 5 år och synlig vid 6 år.
- [x] `[P2]` (klart 2026-12-03, `dd2d5b9`, förslag 070b9580876b376f) Rad: "För att ha 1 miljon kr efter X år behöver du spara ungefär Y kr/mån." `manadsbeloppForMal` löser beloppet ur samma formel; testet stoppar tillbaka det och får 1 miljon kr. Live: 850 kr/mån vid 30 år, dold när engångsbeloppet räcker.
- [x] `[P2]` (klart 2026-12-03, `0c88428`, förslag 0ac61b5753f893e0) Kurva under rutorna, SVG utan bibliotek, prick där värdet passerar 1 miljon kr. `vardePerAr` och `arTillMal`; testet kräver att sista punkten är slutvärdet. Live: "Vid pricken passerar det 1 miljon kr, efter 19,8 år."
- [x] `[P2]` (klart 2026-12-03, `b74c38e`, förslag a61cb7e936112011) Raden "före skatt, avgifter och inflation" ersatt med "Efter ISK-skatt och 2 % inflation är det ungefär X kr i dagens pengar." `ISK_2026` i `data.js` (1,065 % över 300 000 kr, Handelsbanken läst 2026-12-03, `docs/research/isk-skatt.md`), `iskSkatt` och `efterSkattOchInflation` i `avgifter.js`, bankens räkneexempel som test. Live: 1 160 000 kr med standardvärdena.
- [x] `[P2]` (klart 2026-12-03, `277b7a7`, förslag 20696bc4e956c98e) Kolumnen "Tål börsfall" i belåningstabellen, `talBorsfall` i `belaning.js`, notis under tabellen. Live med 500 000 kr: Avanza 87,5 %, Nordnet 60 %, Montrose "–".
- [x] `[P2]` (byggt 2026-12-03, `8e66313`, förslag 8f1b1f6b7be0da75) `.github/workflows/fi-kontroll.yml`: måndagar 05.17 UTC (06.17 svensk vintertid) körs `fi-fondinnehav.py --uppdatera site/data.js`, och när filen ändrats öppnas en pull request från grenen `fi-kontroll`. Lokalt mot en kopia av `data.js`: registret för 2026Q3 ger nya antal innehav för alla fyra fonderna (Länsförsäkringar 1 168 → 1 130, Avanza Global 979 → 977, Swedbank Robur 826 → 817, Storebrand 1 748 → 1 559), länderna oförändrade; en andra körning ger inga ändringar. Rättat på vägen: verktyget gick inte längre att köra, fi.se svarar 302 till `/sv/404/` på `Accept-Encoding: identity`, som Pythons urllib skickar; nu `*`.
- [ ] `[P2]` `[needs-Patrik]` Läst 2026-12-08: första schemalagda körningen gick måndag 2026-12-07 kl. 18.00 svensk tid, inte 06.17 (GitHub köade den nästan 12 timmar), körning 47873365262. fi.se svarade, registret 2026Q3 lästes, grenen `fi-kontroll` byggdes och pushades (`e45ac9f`, samma fyra antal som provkörningen 2026-12-03), men steget föll på "GitHub Actions is not permitted to create or approve pull requests". PR:en öppnad för hand som #5. Kvar för Patrik: slå på inställningen nedan, annars faller jobbet varje vecka när något skiljer sig. Ursprunglig text: FI-jobbet har inte körts på GitHub: om fi.se svarar därifrån och om jobbet får öppna en pull request är oprovat. `gh workflow run` gav 403 (det aktiva gh-kontot `fackligastudier-ui` har bara läsrätt i repot) och att köra som `Elwyndaz` stoppades av auto-läget. Första schemalagda körningen är måndag 2026-12-07 06.17. Faller steget "Öppna pull request" med "GitHub Actions is not permitted to create or approve pull requests": slå på det under Settings, Actions, General, Workflow permissions. Patriks.
- [x] `[P3]` (rättad 2026-12-08, `b84c81f`: alla actions på commit-sha med versionen som kommentar, `pages: write` och `id-token: write` bara på jobbet `deploy`, oanvända `configure-pages` borttagen; zizmor 1.32.0 0 fynd) zizmor (version via `uvx` 2026-12-03) gav 10 höga fynd på arbetsflödena: 8 `unpinned-uses` (actions på majortagg, 6 i `deploy.yml`, 2 i `fi-kontroll.yml`) och 2 `excessive-permissions` i `deploy.yml` rad 10 och 11 (`pages: write` och `id-token: write` på hela arbetsflödet i stället för på jobbet `deploy`). Raden Actions i CONTEXT (pass, 2026-09-24) är äldre än de reglerna. Inte rättat: utanför förslagen.

## Nattpass 2026-12-08

Headless Playwright (`playwright-core` i aifabriken, Chromium, 390 px, sv-SE) mot `node server.mjs` lokalt, skriptet `%TEMP%\aifabriken-lanes\natt-investeringar\jakt.mjs`: 18 kantfall i räknaren (0 %, negativ och mycket hög avkastning, 0,01 till 201 år, engångsbelopp runt 1 miljon, inget sparande). Inga sidfel; rutorna, väntan-raden och ISK-raden rimliga i alla fall.

- [x] `[P3]` (rättad 2026-12-08, `c5cf4df`) Engångsbelopp 999 999 kr gav "Vid pricken passerar det 1 miljon kr, efter 0 år." Nu "efter mindre än en månad" när det sker inom en månad. Före och efter kontrollerat med skriptet.
- [x] `[P3]` (rättad 2026-12-08, `c5cf4df`) Målraden visade "behöver du spara ungefär 0 kr/mån" vid 200 år eller 100 % om året (utanför fältens max, 60 år och 15 %). Nu dold under 0,5 kr/mån, som när engångsbeloppet räcker.
- [x] `[P3]` (rättad 2026-12-08, `0a5fc1d`, test först) Under en månad räknar räknaren med noll insättningar: 0,01 år ger "Du har 0 kr" och ISK-raden "0 kr", eftersom `rantaPaRanta` avrundar till hela månader. Fältets min är 1 år, så bara inskrivet. Rutorna var konsekventa (engångsbeloppet, inget sparande på under en halv månad), men ISK-raden visade 0 kr även med engångsbelopp. Nu samma belopp: `?engang=100000&ar=0.01` ger 100 000 kr i både rutan och raden.

## Nattpass 4, 2026-12-08

Headless Playwright (`playwright-core` i aifabriken, Chromium, 390 och 1280 px, sv-SE) mot `node server.mjs` lokalt, skripten i `%TEMP%\aifabriken-lanes\natt4-investeringar\` (`sort.mjs`, `lan.mjs`, `kort.mjs`, `axe.mjs`, alla med `<bas-url>`).

- [x] `[P2]` (byggt 2026-12-08, `607fc1c`) Ingen tabell gick att sortera: fondtabellen, robotarna och ETF-tabellen med 17 rader stod i fast ordning, så den som letar billigaste ETF:n eller flest innehav fick läsa varje rad. Nu klickbara rubriker i alla tabeller utom räntetrapporna (där ordningen är innehållet): ett klick sorterar, ett till vänder, streck och "säljs ej" sist åt båda hållen, pil och `aria-sort` på vald kolumn. ETF-tabellens grupper (hela världen, utvecklade, tillväxt, småbolag) står kvar och sorteras var för sig. Belåningstabellen behåller sorteringen när kapitalet ändras. `site/sortera.js` är en kopia av elwyn-dash `public/sortable.js` där "kr" räknas som tal och "–" som tomt; test i `test-avgifter.mjs`, sett falla mot okopierad fil (3 miljoner kr sorterades före 55 556 kr). `sort.mjs` gröna vid båda bredderna, ingen sidled-scroll, axe 0 överträdelser i ljust och mörkt. Storlek sorteras på talet och bortser från valutan (EUR eller USD).
- [x] (live sedan 2026-12-26, `453b559`) `[P2]` Byggt 2026-12-23 på grenen `kvot/2026-12-23-belaningsrantor` (`eb254d3`), väntar på Patriks Merge. Montrose har dessutom höjt sedan punkten skrevs: 0,99, 0,74 och 0,49 %. Se Kvotpass 2026-12-23. Ursprunglig text: Belåningstabellen visar Montroses lägsta ränta 0,79 % även när kapitalet är 1 miljon kr eller mer, fast villkoren under säger att Premium (1 miljon kr) ger 0,54 % och Platinum (5 miljoner) 0,29 %. Räntan per år räknas också på 0,79 %. Om nivåerna kräver mer än kapitalet står inte i `data.js`, så det är research och en siffra via Patriks Merge. `lan.mjs` med 1 000 000 och 30 000 000 kr.

## Nattpass 7, 2026-12-09

Headless Playwright (`playwright-core` i aifabriken, Chromium och WebKit, 360, 390 och 1440 px, sv-SE) mot `node server.mjs` lokalt, skripten i `%TEMP%\aifabriken-lanes\natt7-investeringar\` (`jakt.mjs` sidled-scroll, utstickande element, konsolfel och punkt som decimaltecken på alla fyra sidor; `sortkoll.mjs` klickar varje sorterbar rubrik; `falt.mjs` jämför `scrollWidth` och `clientWidth` i sifferfälten). Utan fynd: ingen sidled-scroll eller utstickande element på någon sida i någon bredd eller motor, inga konsolfel (utom 404-sidans stilmall lokalt, känd), sorteringen rätt i alla kolumner.

- [x] `[P2]` (rättad 2026-12-09) Sifferfälten på startsidan klippte inmatade värden inom fältens egna gränser: engångsbelopp 1 500 000 kr (100 px innehåll i ett 86 px fält, så man såg "150000"), 12,5 % (62 i 58 px, WebKit 68) och 100 000 kr/mån (91 i 86 px). Gällde båda motorerna vid alla tre bredderna. Nu är engångsfältet lika brett som kapitalfältet på belåningssidan, år och procent 4,4 em och månadsfältet 6 em. `falt.mjs` 54 av 54 gröna, även vid fältens max (100 000 kr/mån, 10 000 000 kr, 60 år, 14,5 %); meningen ryms vid 360 px utan sidled-scroll.

## Nattpass 10, 2026-12-09

Headless Playwright (`playwright-core` i aifabriken) mot `node server.mjs` lokalt, skripten i `%TEMP%\aifabriken-lanes\natt10-investeringar\` (alla med `<bas-url> <facit>`): Firefox vid 360, 390 och 1440 px (sidled-scroll, utstickande element, konsolfel, klippta sifferfält; tidigare pass körde bara Chromium och WebKit där), kurvan i mörkt tema och tvingade färger, 200 % text på kurvan och raderna under rutorna (byggda efter inställningspasset), sortering med bara tangentbord (Tab till rubriken, Enter och mellanslag), Slow 3G (400 ms, 400 kbit/s). Utan fynd: Firefox som de andra motorerna, kurvan och pricken syns i alla teman, sorteringsknapparna nås med Tab och har fokusring, Slow 3G ritar efter 1,5 till 2,2 s med ifyllda tabeller och inga fel.

- [x] `[P3]` (rättad 2026-12-09) Tal och enhet bröts över två rader, fast `kronor()` fick hårt mellanslag 2026-11-25: "överstiger 300 | 000 kr" och "passerar det 1 | miljon kr" vid 390 px med vanlig text, "125 | %", "0,54 | %" och "5 | miljoner" på belåningssidan, "19,8 | år" vid 200 % text; 16 brott i Chromium över 360, 390 och 1440 px, normal och 200 % text. Nu hårt mellanslag i `procent()` (test först), `antal()`, år- och ländermallarna och i texterna i sidorna och `data.js` (bara mellanslaget, inga värden). `brott.mjs` 0 brott i Chromium, WebKit och Firefox; sorteringen räknar fortfarande procent som tal.

## Nattpass 13, 2026-12-09

Tomma lägen och fellägen. Headless Playwright (`playwright-core` i aifabriken) mot `node server.mjs` lokalt, skripten i `%TEMP%\aifabriken-lanes\natt13-investeringar\` (`fel.mjs <bas-url> <facit> [motor] [abort|hang|slow]`): varje modul på alla tre sidor avbruten, hängande (svarar aldrig) och fördröjd 4 s, med och utan passerad grind, i Chromium, Firefox och WebKit vid 390 px. Första besöket med tom localStorage ger grinden på alla tre sidor.

- [x] `[P2]` (rättad 2026-12-09, `981b5e8`) Kom en modul inte fram (nätet bröts, filen gav fel) stod räknarens rutor på "–", fälten svarade inte och tabellerna var tomma, utan något besked. Hängde en fil var sidan helt tom i Chromium och WebKit, eftersom `blocking="render"` väntar på modulen (ingen första ritning efter 6 s). Nu visar ett klassiskt skript i head, efter 3 s eller när laddningen gett upp, sidan och rutan "Sidan laddades inte klart. Kontrollera anslutningen och ladda om sidan." (tar bort `blocking` och `vantar`); modulen tar bort rutan när den kört klart, så en långsam men lyckad laddning slutar utan meddelande. `fel.mjs` före: 16 av 22 fall fel i Chromium (abort och hang); efter: 22 av 22 i alla tre motorer och alla tre lägen. Som förut syns ingen grind när `grind.js` inte kommer fram.

## Kvotpass 2026-12-23

- [x] (live sedan 2026-12-26, `453b559`) `[P1]` Låneräntorna på `etf-belaning.html` är för låga: alla tre plattformar har höjt sedan 2026-09-24. Lägsta ränta live mot läst 2026-12-23: Avanza 1,29 mot 1,49 %, Nordnet 2,24 mot 2,39 %, Montrose 0,79 mot 0,99 %. Rättat på grenen `kvot/2026-12-23-belaningsrantor` (`eb254d3`), med Montroses nivåer vid 1 och 5 miljoner kr och tak på 2 miljoner kr i lån (över det gäller en annan lista). `npm test` grönt, headless Chromium vid 393 och 1280 px. Ingen PR öppnad: det aktiva gh-kontot får inte skapa PR i repot.
- [x] (ersatt av raden om 1 januari 2027) `[P1]` ISK-skatten blir 1,164 % den 1 januari 2027 (1,065 % för 2026), gränsen 300 000 kr för 2026 enligt Skatteverket. Startsidan säger "2026 års regler". Rättat på grenen `kvot/2026-12-23-isk-2027` (`a576500`): standardscenariot går från 1 160 000 till 1 148 000 kr. Merge den 1 januari eller strax efter. Ingen PR öppnad, samma skäl.
- [ ] `[P2]` `[needs-Patrik]` Avanzas och Nordnets villkor förbjuder automatisk inhämtning, men HANDOFF:s arbetsmetod bygger på deras interna API:er. Tills Patrik bestämt: läs där för hand. Se [villkor-datakallor.md](docs/research/villkor-datakallor.md).

## Kvotpass omgång 2, 2026-12-23

De sex godkända förslagen i listan (0ac61b5753f893e0, cd1969eea03ae939, a61cb7e936112011, 20696bc4e956c98e, 070b9580876b376f, 8f1b1f6b7be0da75) var redan byggda 2026-12-03, se Godkända förslag 2026-12-03; kontrollerat i koden, inget nytt byggt. Auditraderna i CONTEXT mätta om mot live. Headless Playwright, skripten i `%TEMP%\aifabriken-lanes\kvot2-investeringar\` (alla med `<bas-url>`).

- [x] `[P2]` (rättad 2026-12-23, `bd1ddd9`, test i `test-avgifter.mjs`) Med tangentbord i Chromium vid 320 och 390 px (320 px är också 1280 px med 400 % zoom) hamnade fokus på länkar och tabellrubriker som stod nästan helt utanför scrollraden, till exempel "Forskning" med 8 av 82 px synliga. Chromium rullar inte fram det som redan syns med en strimma; Firefox och WebKit gör det. Nu rullas hela elementet fram (`foljFokus` i `gemensamt.js`), och fokusringen i mobilens navigering klipps inte. `prov.mjs`: 4 till 9 delvis dolda per flöde före, 0 i alla åtta flöden efter, lokalt och live.
- [x] `[P3]` (rättad 2026-12-23, `bd1ddd9`) Sorteringsrubrikerna från 2026-12-08 var 41 px höga på mobil, under UX-ribban 44 px. Nu 45 px, UX-skriptet 7 av 7.
- [x] `[P3]` (klart 2026-12-23, `bd1ddd9`) Mutationstest efter förslagen från december: 92,25 %, bland annat var skatten för ett påbörjat år i ISK-raden otestad. Nya kontroller, 95,22 %. Ingen bugg i räkningen.
- [x] `[P2]` `[needs-Patrik]` Repot är publikt och Patriks privata mejladress ligger i äldre commits (CONTEXT.md, och som avsändare i 33 commits). Borttagen ur CONTEXT.md i dag, men historiken kräver att publicerad historik skrivs om. **Avslutad 2026-12-28 enligt Claudes rekommendation, Patrik kan ändra:** historiken skrivs inte om, eftersom det inte går att ångra och adressen redan kan vara kopierad.
- [ ] `[P3]` internet.nl: 73 % för webben och 81 % för mejlen på buildapp.se. DNSSEC, längre HSTS och chiffersviter är inställningar på zonen, som delas av alla appar där. Patriks.
- [ ] `[P3]` W3C-valideringen gick inte att köra: validator.w3.org svarade "System intrusion" och validator.nu 502. html-validate ger 0 fel. Kör om när tjänsten är tillbaka.

## Kvotpass omgång 3, 2026-12-23

Hela källkoden läst efter fel ingen skrivit ned. Headless Playwright mot `node server.mjs` lokalt, skripten i `%TEMP%\aifabriken-lanes\kvot3-investeringar\` (`jakt.mjs`, `bf.mjs`, `form.mjs`, alla med `<bas-url>`).

- [x] `[P2]` (rättad 2026-12-23, `d3f49d2`, test i `test-avgifter.mjs`) Bytte man tema på en sida och gick bakåt visade den förra sidan det gamla temat och fel markerad knapp: webbläsaren tar fram sidan ur sin sidcache utan att köra skriptet. Tidigare pass såg det inte, eftersom Playwright stänger av sidcachen. Kontrollerat i Chromium med sidcachen på, före och efter.
- [x] `[P2]` (rättad 2026-12-23, `7780a52`, test i `test-avgifter.mjs`) Klick på "Fondrobotar", ändrat fält och sedan bakåt: fältet visade 5000 men adressen `manad=2000`, så en kopierad länk var fel och en omladdning skrev över det sparade scenariot. Lika i Chromium, Firefox och WebKit; nu följer adressen fälten i alla tre.
- [x] `[P2]` (rättad 2026-12-23, `912c658`, test i `test-avgifter.mjs`) Chromium fyllde i fälten efter att skriptet räknat när man gick bakåt: tomt kapitalfält bredvid lån räknade på 500 000 kr. Nu `autocomplete="off"`, så fält och resultat stämmer.
- [x] `[P3]` (rättad 2026-12-23, `912c658`) "säljs ej" hamnade överst när belåningsvärdena sorterades fallande på Nordnet. Nu sist åt båda hållen, som i fondtabellen.
- [x] (live sedan 2026-12-26, `7c383a5`) `[P1]` Storebrand Global All Countries visas med 1 748 innehav, men det är rader i FI:s register: samma aktie står på flera rader. Rätt är 1 519 för 2026Q2 och 1 428 för 2026Q3. PR #5 har samma fel (1 559). Verktyget rättat (`d867ed0`, självtest sett falla). Siffrorna för alla fyra fonderna ligger på grenen `kvot3/2026-12-23-innehav`: Merge den i stället för PR #5. Mergas inget rättar måndagens FI-jobb grenen bakom PR #5 självt.
- [ ] `[P3]` FI-jobbet skrev inte om texten i en redan öppen pull request, så den visade gamla antal när grenen fått nya. Rättat 2026-12-23 (`8144095`), provat lokalt med låtsas-gh men inte på GitHub; bocka av när jobbet kört (nästa körning måndag 2026-12-28).
- [x] (ersatt av raden om 1 januari 2027) `[P1]` Grenen `kvot/2026-12-23-isk-2027` krockar med `master` i `test-avgifter.mjs` sedan omgång 2. Samma ändring ombyggd på `kvot3/2026-12-23-isk-2027`, `npm test` grönt: använd den runt 1 januari.
- [ ] `[P3]` Obekräftat: WebKit (Playwright på Windows) med engelskt språk läser "6,5" som 65 i procentfältet; med svenska, och i Chromium och Firefox med båda språken, blir det 6,5. Inte provat i riktig Safari.

## Kvotpass omgång 4, 2026-12-23

Sajten använd som en besökare: headless Playwright mot `node server.mjs` lokalt, skripten i `%TEMP%\aifabriken-lanes\kvot4-investeringar\` (`jakt.mjs`, `falt.mjs`, `flode.mjs`, `mer.mjs`, `bilder.mjs`, alla med `<bas-url>`), i Chromium, Firefox och WebKit med mus och pektryck, 393 till 1280 px, 640 px (200 % zoom) och liggande telefon.

- [x] `[P2]` (rättad 2026-12-23, `startaFalt` i `gemensamt.js`, test i `test-avgifter.mjs`) Klickade man i vänstra eller mittersta delen av fältet för engångsbelopp och skrev 50000 blev det 500 000 kr: markören hamnade före nollan. Lika med mus i alla tre motorerna och med pektryck i Chromium och WebKit, och i kapitalfältet på belåningssidan. Nu markeras talet när fältet får fokus, så det man skriver ersätter det; ett andra klick sätter markören som vanligt. Inte provat på en riktig iPhone.
- [x] `[P2]` (rättad 2026-12-23, samma commit) I Chromium ändrade mushjulet talet i stället för att rulla sidan när man skrivit klart och pekaren stod kvar över fältet: 5000 blev 4500 och sidan stod still. Nu rullar sidan och talet står kvar.
- [x] `[P2]` (rättad 2026-12-23) `fi-kontroll.yml` valde pull request bara på grennamn, så en fork med grenen `fi-kontroll` hade fått jobbets rapport i sin text. Nu bara repots egen mot `master`. Filtret provat mot riktiga listor med `gh`, inte i ett körande jobb. `deploy.yml` väljer ingen pull request.
- [x] `[P2]` (klart 2026-12-23, `site/test-sidor.mjs`) Sidornas egna skript hade inget test: ett bytt id eller en trasig import gav gröna tester och hade publicerats som en sida med bara streck. Nu körs alla tre sidornas skript mot en låtsas-DOM, med facit räknat ur `data.js`, och sorteringens klick. Nio avsiktliga fel, alla fångade. Går ihop med de väntande siffergrenarna (provat med `git merge-tree`), utom den överspelade `kvot/2026-12-23-isk-2027`.
- [x] `[P3]` (klart 2026-12-23, `deploy.yml`) Versionsmärkningen (`?v=<sha>`) kunde missa en ny modul utan att något föll, och besökare hade fått gamla siffror i upp till fyra timmar. Nu stoppas publiceringen om en modul saknar märkning eller importerar en annan modul.
- [ ] `[P3]` Belopp från 10 miljarder kr bryts mitt i talet i rutorna vid 393 px ("81 692 114 29 | 8 kr"), bara vid fältens max (100 000 kr/mån, 10 miljoner kr, 60 år, 15 %). Inte rättat: ingen rimlig inmatning når dit.
- Utan fynd: tomma, negativa och mycket stora värden, omladdning, bakåt, menyn mellan sidorna, offline efter laddning, Slow 3G, 43 tabbstopp framåt och bakåt utan att fokus döljs av headern, ankarlänkar i sex storlekar, ingen sidled-scroll.

## Kvotpass omgång 5, 2026-12-23

Granskning av dagens ändringar mot versionen före dem (`01c5644^`), båda körda sida vid sida i headless Chromium, Firefox och WebKit. Skripten i `%TEMP%\aifabriken-lanes\kvot5-investeringar\` (`prov.mjs`, `mal.mjs`, `bak.mjs`).

- [x] `[P2]` (rättad 2026-12-23, `startaFalt` i `gemensamt.js`, test i `test-avgifter.mjs`) Omgång 4 markerade hela talet varje gång ett sifferfält fick fokus. Tabbade man in, skrev 15 och klickade för att lägga till en 9:a blev det 9 i stället för 159, i alla tre motorerna. En dragmarkering av några siffror ersattes av hela talet i Chromium och WebKit, och i WebKit markerades talet när fokus kom tillbaka till sidan (provat med iframe, inte med ett riktigt fönsterbyte). Nu markerar bara klicket som går in i fältet. Kvar från omgång 4: klick bredvid nollan och 50000 ger 50 000, även med pektryck i Chromium och WebKit, och hjulet rullar sidan.
- [ ] `[P3]` Med Tab till menyn när sidan är nedrullad hoppar sidan uppåt i Chromium och WebKit, fast menyn redan syns (från 900 px till 528, 156 och 0 i Chromium). Fanns före i dag, men `foljFokus` gör hoppen större (449, sedan 0). Firefox står still. Inte rättat.
- Utan fynd: temat och fälten vid bakåt, adressen vid bakåt inom sidan, tomt fält och omladdning, tabellrubrikerna, sorteringen av "säljs ej", FI-verktygets räkning (registret för 2026Q2 och 2026Q3: inga platshållare som ISIN, samma land på alla dubbletter), arbetsflödena. De tre väntande siffergrenarna och PR #4 går ihop med `master` utan krock och alla tester är gröna på resultatet; siffrorna i dem är inte omlästa mot källorna.

## Kvotpass 2026-12-26

Avsiktliga fel i kopior av repot: 14 fel i siffror och texter (alla tester körda på varje), fyra fel i FI:s register och `data.js` (riktiga registret för 2026Q3, ändrat).

- [x] `[P2]` (rättad 2026-12-26, `a3eb322`, självtest) FI-jobbet blev grönt med "Inga ändringar" när en fond saknades i registret, när alla fyra saknades och när raden i `data.js` inte kändes igen. En rapport utan innehav skrev 0 innehav. Nu blir jobbet rött, och saknas en fond namnges den medan de andra fondernas siffror ändå kommer fram. En felsida från fi.se sparas inte längre som zipfil (inte provat mot fi.se). Arbetsflödets steg provat lokalt, zizmor 0 fynd.
- [x] `[P3]` Bekräfta att FI-jobbets ändrade steg fungerar på GitHub (nästa körning måndag 2026-12-28). (2026-12-28: körning 52276418021 startad för hand, grön, "Inget skiljer sig". Att texten i en öppen PR skrivs om är fortfarande inte provat, eftersom inget skilde.)
- [x] `[P2]` (klart 2026-12-26, `0f6e7b2`, `test-sidor.mjs`) 11 av 14 fel gick igenom alla tester och hade publicerats: en fondavgift tio eller hundra gånger för hög, belåningsvärde 800 %, 0 innehav, lägsta räntan ändrad på bara ett av två ställen, och ISK-satsen i texten skild från den räknaren använder. Nu stoppas alla 14. De väntande siffergrenarna klarar de nya testerna.
- [x] `[P2]` (rättad 2026-12-26, `8e22c23`) Belåningstabellen hade rader på upp till 291 px på mobil, nästan helt tomma: spalten "Så bygger du portföljen" trycktes ihop utanför skärmen. Nu högst 95 px vid 320 och 393 px, och sidan är 476 px kortare. Mätt i Chromium, Firefox och WebKit; 1280 px oförändrat.
- De väntande siffrorna mot källa 2026-12-26: ISK 1,164 % och 300 000 kr för 2027 stämmer (Skatteverket, statslåneräntan 2,88 % hos Riksgälden). Antal innehav 977, 1 130, 817 och 1 428 stämmer (FI:s register 2026Q3). VFEA 23 länder stämmer (FTSE Russell 2026-11-30, Grekland ligger i Developed). Montrose 0,49 till 5,53 %, samma räntetabell som när grenen byggdes. Avanza, Nordnet och WEBN är inte omlästa.

- [ ] `[P2]` **Den 1 januari 2027, inte före:** slå ihop `kvot3/2026-12-23-isk-2027` till `master` (Patriks ja 2026-12-26) och kontrollera att ISK-siffrorna för 2027 är live.

## Kurvan 2026-12-29

Vald efter jämförelse med åtta andra räknare. Headless Playwright mot `node server.mjs` lokalt, skriptet `%TEMP%\aifabriken-lanes\forska-investeringar\prov.mjs <bas-url>`.

- [x] `[P2]` (byggt 2026-12-29, `f6a121c`, test i `test-avgifter.mjs` och `test-sidor.mjs`) Kurvan visade bara summan, och fördelningen mellan eget sparande och ränta stod bara för slutåret. Nu två färger, avläsning per år och meningen "Efter ungefär 18,5 år har räntan gett mer än du själv satt in." Standard: år 10 ger 344 038 kr (240 000 + 104 038), år 20 ger 1 020 812 kr (480 000 + 540 812). Mus och tangenter provade i Chromium, Firefox och WebKit, tryck i Chromium och WebKit, fingerdrag och lodrätt svep som rullar sidan bara i Chromium. Negativ avkastning, 0 %, 2,5, 1, 60 och 150 år, bara engångsbelopp: rätt slutvärde, ingen sidled-scroll vid 320, 393 och 1280 px. axe 0 i ljust och mörkt, tvingade färger och 200 % text sedda.
- [ ] `[P3]` Dra i kurvan är inte provat på en riktig iPhone. Vid 320 px hoppar kurvan en rad när beloppet passerar cirka 1 miljard kr.
- [ ] `[P3]` `[needs-triage]` Två scenarier ovanpå varandra i kurvan. Kräver en andra uppsättning fält och mer text, tvärt emot förenklingen 2026-09-24.
- [ ] `[P3]` `[needs-triage]` Tabell med en rad per år. Samma uppgifter som kurvan nu ger, men lång på mobil.
- [ ] `[P3]` `[needs-triage]` Växla hela kurvan till dagens pengar efter ISK-skatt. Slutvärdet finns redan som egen rad; tidigast efter ISK-bytet den 1 januari 2027.

## Kurvan provad 2026-12-29

En annan agent använde kurvan som besökare i Chromium och WebKit, 393 och 1280 px: mus, tryck, tangenter, omladdning, gamla och trasiga sparade värden, udda tal. Alla 31 åren i standardscenariot stämmer med en egen uträkning månad för månad. Skriptet `%TEMP%\aifabriken-lanes\forska-prov-investeringar\prov.mjs <bas-url>`.

- [x] `[P2]` (rättad 2026-12-29, `239734e`, test i `test-sidor.mjs` sett falla) Rullade man sidan med tummen på kurvan bytte den år, från 30 till 12, och beloppen ovanför hoppade. Nu står valt år kvar. Provat i Chromium med fingersvep, inte i WebKit.
- [x] `[P2]` (rättad 2026-12-29, `239734e`, samma test) Drog man snabbt med musen förbi kanten stannade kurvan på till exempel år 17 i stället för slutåret eller "I dag". Lika i Chromium och WebKit, nu rätt i båda.
- [x] `[P3]` (rättad 2026-12-29, `239734e`) Det gick inte att zooma sidan med två fingrar på kurvan. Provat i Chromium före och efter.
- [ ] `[P3]` Skriver man ett antal år med decimaler, eller över 100, visar kurvan inte hela år: 2,5 år ger 0,8, 1,7 och 2,5. Beloppen stämmer med åren som står. Inte rättat, fältet stegar i hela år.

## Staplarna 2026-12-29

Vald efter jämförelse med sex andra räknare och en app: ingen av dem som öppnades visade detta för besökarens egna tal. Headless Playwright mot `node server.mjs` lokalt, skriptet `%TEMP%\aifabriken-lanes\forska4-investeringar\prov.mjs <bas-url>`.

- [x] `[P2]` (byggt 2026-12-29, test i `test-avgifter.mjs` och `test-sidor.mjs`, fem avsiktliga fel alla fångade) Kurvan visar att sparandet växer, men inte hur mycket fortare det går. Nu en ruta under den med en stapel per lika stort steg: standard 13, 6,8, 4,6 och 3,5 år per 500 000 kr. Varje gräns kontrollerad mot `rantaPaRanta` månaden före och efter, över 320 scenarier. Chromium, Firefox och WebKit vid 320, 393, 701 och 1280 px, vanlig och 200 % text, fältens max: inget sticker ut. axe 0 i ljust och mörkt, tvingade färger sedda, kurvans eget provskript grönt.
- [ ] `[P3]` 200 % text ger sidled-scroll på startsidan vid 320 px (18 px) och 701 px (96 px), lika mycket utan den nya rutan. Orsaken inte utredd. Bara vid förstorad text på de bredderna, inte vid 393 eller 1280 px.
- [x] `[P3]` (byggt 2026-12-29, se Eget sparmål 2026-12-29) Eget målbelopp i raden om 1 miljon kr, i stället för det fasta. Litet, men ett femte fält.
- [ ] `[P3]` `[needs-triage]` Jämföra med samma sparande på ett sparkonto. Kräver en ränta med källa som hålls aktuell för hand.
- Också föreslaget, men står redan som `needs-triage` under Kurvan 2026-12-29: hela kurvan i dagens pengar efter skatt, och en tabell med en rad per år.

## Staplarna provade 2026-12-29

En annan agent använde rutan som besökare, lokalt och live, i Chromium och WebKit vid 393 och 1280 px. Skriptet `%TEMP%\aifabriken-lanes\forska4-prov-investeringar\prov.mjs <bas-url>`. Inget fel i rutan, ingen kod ändrad.

- Utan fynd: 3 150 scenarier per motor och bredd med noll, negativa och orimliga tal. Hela kronor upp till 60 år stämmer med en egen uträkning månad för månad. Tangentbord, omladdning, gamla och trasiga sparade värden fungerar som förut, rutan ger inget tabbstopp och ingen sidled-scroll. Byggarens eget skript grönt live i tre motorer.
- [ ] `[P3]` Laddar man om sidan inom en kvarts sekund efter sista tangenten kommer det förra talet tillbaka (40 år blev 30), eftersom adressen skrivs med 250 ms fördröjning och går före det sparade. Sett i Chromium, fanns före rutan. Med 0,4 s väntan är det rätt. Inte rättat.
- [x] `[P3]` (rättad 2026-12-29, se Skillnaden 2026-12-29: rutan döljs när sista steget tar mer än hälften så lång tid som det första) Vid kort spartid säger rutan nästan inget: 2 000 kr/mån i 3 år med 7 % ger 0,8, 0,8, 0,7 och 0,7 år under rubriken "Det går fortare och fortare". Sant, men svagt. Ska rutan döljas när skillnaden är liten? Smak.

## Skillnaden 2026-12-29

Vald efter jämförelse med sex andra räknare och två appar: ingen av de svenska som öppnades visade vad en ändring ger för besökarens egna tal. Headless Playwright mot `node server.mjs` lokalt, skriptet `%TEMP%\aifabriken-lanes\forska6-investeringar\prov.mjs <bas-url>`.

- [x] `[P2]` (byggt 2026-12-29, test i `test-avgifter.mjs` och `test-sidor.mjs`, fem avsiktliga fel alla fångade) Sidan sa inte vilken ändring som betyder något för den egna räkningen. Nu tre knappar under kurvan: standard ger +588 032 kr för 500 kr mer i månaden, +380 613 kr för 50 000 kr mer nu och +1 090 051 kr för 5 år till. Ett tryck ritar ändringen mot en streckad linje för det egna scenariot. Som 25 (2 000 kr/mån, 40 år, 7 %) och 55 år (5 000 kr/mån, 400 000 kr, 10 år, 5 %) vid 393 och 1280 px i ljust och mörkt, Chromium, Firefox och WebKit: tryck, drag i kurvan, tomt och ändrat fält med vald knapp, oförändrad adress, rutor och sparat. Kurvan och alla tre knapparna ryms på 393 x 850. 320 till 1280 px med vanlig och 200 % text: inget sticker ut. axe 0, tvingade färger sedda, lodrätt fingersvep rullar sidan (Chromium).
- [x] `[P3]` (klart 2026-12-29) Rutan "Det går fortare och fortare" döljs när staplarna är nästan lika långa: 2 000 kr/mån med 7 % visar den vid 15 år men inte vid 10.
- [ ] `[P3]` Knapparna är inte provade på en riktig iPhone eller med skärmläsare, och tangentbordet bara i Chromium och Firefox.
- [ ] `[P3]` `[needs-triage]` Jämföra startålder, till exempel 25, 35 och 45, med egna tal. Tydligt för unga, men ligger nära raden om att vänta 5 år.
- Också föreslaget, men står redan som `needs-triage` under Staplarna 2026-12-29: eget målbelopp i stället för 1 miljon kr, och sparkonto bredvid fond vid kort tid (kräver en ränta med källa som hålls aktuell).

## Skillnaden provad 2026-12-29

En annan agent använde rutan som besökare i Chromium och WebKit vid 393 och 1280 px. Skripten `prov.mjs` och `ar.mjs <bas-url>` i `%TEMP%\aifabriken-lanes\forska6-prov-investeringar\`.

- [x] `[P2]` (rättad 2026-12-29, `5c32aa5`, test i `test-sidor.mjs` sett falla) Hade man dragit till år 20 och tryckte på "500 kr mer i månaden" hoppade kurvan till år 30, så det gick inte att jämföra samma år med och utan ändringen. Nu står valt år kvar, och slutåret följer med till det nya. Ett ändrat fält går till slutåret som förut. Kontrollerat i båda motorerna och bredderna.
- [x] `[P3]` (Löst 2026-12-30: kurvan ligger fast medan man trycker, se Kurvan ligger fast 2026-12-30. Vid 393 x 660 ligger hela kurvan på 186 till 356 px och knappen helt synlig under.) På en telefon där bara 660 px av sidan syns ligger största delen av kurvan och beloppet ovanför utanför skärmen när "5 år till" är längst ned i bild och man trycker. Kurvan ritas, men man måste rulla upp för att se den. Beloppet står på knappen. Hela rutan ryms inte ihop med menyraden på den höjden, så det kräver kortare text eller annan ordning.
- Utan fynd: 24 ändringar i 8 scenarier per motor och bredd stämmer med en egen uträkning månad för månad. Rutor, sparat, adress och knappens läge på skärmen rörs inte av ett tryck. Tomt, noll, negativt och orimliga tal, omladdning med vald knapp, gamla och trasiga sparade värden. Tabb, mellanslag och Enter fungerar även i WebKit. Inga externa anrop.

## Eget sparmål 2026-12-29

Vald efter jämförelse med åtta andra räknare: de som har ett målbelopp lägger det i ett eget verktyg, bakom ett lägesval eller bakom inloggning. Headless Playwright mot `node server.mjs` lokalt, skriptet `%TEMP%\aifabriken-lanes\forska8-investeringar\prov.mjs <bas-url> [motor]`.

- [x] `[P2]` (byggt 2026-12-29, test i `test-avgifter.mjs` och `test-sidor.mjs`, 16 avsiktliga fel alla fångade) Sidan svarade bara på när man når 1 miljon kr, långt ned på sidan. Nu skriver besökaren sitt eget mål i räknaren och får båda svaren direkt under: standard "Med 7 % om året når du 1 000 000 kr efter 19,8 år" och 850 kr/mån, 5 000 000 kr "först efter 40,1 år" och 4 250 kr/mån. Pricken i kurvan följer målet, och raden om 1 miljon kr är borta. Tiden kontrollerad mot `rantaPaRanta` månaden före och efter i alla fall av 240 där målet nås, månadsbeloppen mot en egen loop månad för månad. Chromium, Firefox och WebKit: målet och svaret syns utan att rulla vid 393 x 852, svaret och rutorna vid 1280 x 800, omladdning, bakåt, delad länk och gammal länk utan mål. Ingen sidled-scroll vid 320, 393, 701 och 1280 px, axe 0 i ljust och mörkt. 200 % text rullar i sidled lika mycket som förut (18 px vid 320, 96 px vid 701).
- [ ] `[P3]` `[needs-triage]` Visa vad varje fond kostar per år i kronor för besökarens eget belopp. Ligger nära avgiftseffekten som togs bort 2026-09-24, och för Montrose och SAVR finns bara ett tak.
- [ ] `[P3]` `[needs-triage]` Kortare väg till fondtabellen på mobil, den börjar långt ned på startsidan. Hänger på vad Patrik vill ta bort eller flytta efter ISK-bytet.
- Också föreslaget, men står redan som `needs-triage` ovan: hela kurvan i dagens pengar efter skatt (Kurvan 2026-12-29) och samma sparande på ett sparkonto (Staplarna 2026-12-29).

## Eget sparmål provat 2026-12-29

En annan agent använde målet som besökare i Chromium och WebKit vid 393 och 1280 px. Skriptet `%TEMP%\aifabriken-lanes\forska8-prov-investeringar\prov.mjs <bas-url>`.

- [x] `[P2]` (rättad 2026-12-29, `6a99ced`, test i `test-sidor.mjs` sett falla) Tömde man målet och ändrade ett annat fält sparades ingenting: 5 000 kr/mån blev 2 000 igen efter omladdning, och en kopierad länk visade de gamla talen. Nu sparas de andra fälten, och det senast skrivna målet kommer tillbaka vid omladdning. Lika i båda motorerna och bredderna, före och efter.
- Utan fynd: 144 scenarier per motor och bredd stämmer med en egen uträkning månad för månad, både tiden och månadsbeloppet. Klick och skriv, piltangent, mellanslag och decimalkomma i målet, noll, negativt och orimligt stora mål utan sidled-scroll, gamla och trasiga sparade värden, trasig länk, pricken med vald ändring. Inga externa anrop.

## Om börsen halveras 2026-12-29

Vald efter jämförelse med sju andra räknare: ingen av dem visade på de lästa sidorna ett börsfall i besökarens eget månadssparande. Headless Playwright mot `node server.mjs` lokalt, skriptet `%TEMP%\aifabriken-lanes\forska10-investeringar\prov.mjs <bas-url>`.

- [x] `[P2]` (byggt 2026-12-29, test i `test-avgifter.mjs` och `test-sidor.mjs`, 15 avsiktliga fel alla fångade) Kurvan var helt jämn, och bara finstilt sa att verkligheten går upp och ner. Nu tre knappar direkt under den: standard ger 1 963 534 kr om börsen halveras efter 5 år, 1 488 929 kr efter 15 och 1 176 065 kr efter 30, mot 2 352 130 kr utan fall. Ett tryck ritar fallet, med tiden tillbaka: 2,3, 5,7 och 8,4 år. Beloppen och ett drag till år före, på och efter fallet stämmer med en egen loop månad för månad i Chromium, Firefox och WebKit vid 320, 393 och 1280 px. Kurvan och de tre knapparna syns ihop vid 393 x 852, knappen ligger kvar under fingret, Tab, Enter och mellanslag fungerar, adress, sparat, rutor och målsvar rörs inte. Fältens max, 0 %, 7,5 år och 200 % text: inget sticker ut ur rutan. axe 0 i ljust och mörkt, tvingade färger sedda.
- [x] `[P2]` (Löst 2026-12-30: kurvan ligger fast medan man trycker, se Kurvan ligger fast 2026-12-30. Ordningen mellan rutorna är kvar som fråga där.) Rutan är 209 px hög vid 393 px och flyttar ned "Vad gör skillnad för dig?": från kurvans överkant till underkanten på "5 år till" är det nu 910 px, förut 683. Hela kurvan och den knappen ryms alltså inte längre ihop på 393 x 852. Ordningen mellan rutorna är smak.
- [ ] `[P3]` Rutan är inte provad på en riktig iPhone eller med skärmläsare.
- [ ] `[P3]` `[needs-triage]` ETF-tabellen som kort på mobil i stället för en tabell att rulla i sidled. Hör ihop med P2-punkten om tabellerna: vilka uppgifter som ska bort är Patriks val.
- Också föreslaget, men står redan som `needs-triage` ovan: hela kurvan i dagens pengar efter skatt (Kurvan 2026-12-29), samma sparande på ett sparkonto (Staplarna 2026-12-29) och startålder 25, 35 och 45 (Skillnaden 2026-12-29).

## Om börsen halveras provat 2026-12-29

En annan agent använde rutan som besökare i Chromium och WebKit vid 393 och 1280 px. Skriptet `%TEMP%\aifabriken-lanes\forska10-prov-investeringar\prov.mjs <bas-url>`.

- [x] `[P2]` (rättad 2026-12-29, test i `test-sidor.mjs` sett falla) I en webbläsare utan `toSpliced` (Safari före version 16, alltså äldre iPhone) försvann hela kurvan med alla knappar när man tryckte på ett börsfall. Provat genom att ta bort metoden i Chromium och WebKit, före och efter; inte på en riktig gammal iPhone.
- Utan fynd: 231 börsfall per motor och bredd (belopp, vad fallet kostar, tiden tillbaka) stämmer med en egen uträkning månad för månad. Knappen ligger kvar under fingret, fallåret och året före går att läsa av, mellanslag, Tab och Enter, ändrat fält med valt fall, omladdning, tomma fält, negativ avkastning, gamla och trasiga sparade värden. Inga externa anrop. MSCI-länken ger faktabladet med 57,46 %.
- [ ] `[P3]` 200 år med 100 % om året, långt över fältens max, ger så långa tal att sidan rullar i sidled vid 393 px. Inte rättat, och inte jämfört med hur det var före rutan.

## Om du slutar spara 2026-12-30

Vald efter jämförelse med sju andra räknare: ingen av dem visade på de lästa sidorna vad man har kvar om månadssparandet upphör ett visst år. Headless Playwright mot `node server.mjs` lokalt, skriptet `%TEMP%\aifabriken-lanes\forska13-investeringar\prov.mjs <bas-url>`.

- [x] `[P2]` (byggt 2026-12-30, test i `test-avgifter.mjs` och `test-sidor.mjs`, 20 avsiktliga fel alla fångade) Sidan visade inte hur mycket de första åren gör. Nu tre knappar direkt under kurvan: standard ger 777 191 kr om man slutar efter 5 år, 1 331 318 kr efter 10 och 2 008 092 kr efter 20, mot 2 352 130 kr utan stopp. Utan att trycka står "De första 10 åren ger 57 % av slutsumman." Beloppen och ett drag till år före, på och efter stoppet stämmer med en egen loop månad för månad i Chromium, Firefox och WebKit vid 320, 393 och 1280 px. Avläsningen, kurvan och de tre knapparna syns ihop vid 393 x 852, knappen ligger kvar under fingret, Tab, Enter och mellanslag fungerar, adress, sparat, rutor, målsvar och staplar rörs inte. Fältens max, 7,5 år och 200 % text: inget sticker ut ur rutan. axe 0 i ljust och mörkt, tvingade färger sedda. Börsfallen provade om med sitt eget skript.
- [x] `[P2]` (Löst 2026-12-30: kurvan ligger fast medan man trycker, se Kurvan ligger fast 2026-12-30. Ordningen och rubriken är kvar som fråga där.) Rutan flyttar ned resten med 231 px vid 393 px (176 px vid 1280): från kurvrutans överkant till underkanten på "5 år till" är det nu 1 280 px. Ordningen mellan rutorna, eller om en äldre ruta ska bort, är smak. Likaså rubriken: "Om du slutar spara" kan läsas som en uppmaning, alternativet är "De första åren gör mest".
- [ ] `[P3]` Rutan är inte provad på en riktig iPhone eller med skärmläsare.
- [ ] `[P3]` `[needs-triage]` Låt besökaren gissa slutsumman innan kurvan visas. Minnesvärt, men döljer svaret som ska komma först.
- [ ] `[P3]` `[needs-triage]` Färdiga exempel ovanför meningen, till exempel barnsparande i 18 år. Snabb start, men fler val före svaret, och besökarens sparade tal skrivs över.
- Också föreslaget, men står redan som `needs-triage` ovan: hela kurvan i dagens pengar efter skatt (Kurvan 2026-12-29), samma sparande på ett sparkonto (Staplarna 2026-12-29) och ETF-tabellen som kort på mobil (Om börsen halveras 2026-12-29).

## Om du slutar spara provat 2026-12-30

En annan agent använde rutan som besökare, lokalt och live, i Chromium och WebKit vid 393 och 1280 px. Skripten `prov.mjs` och `axe.mjs <bas-url>` i `%TEMP%\aifabriken-lanes\forska13-prov-investeringar\`. Inget fel i rutan, ingen kod ändrad.

- Utan fynd: 252 scenarier med synlig ruta per motor och bredd (belopp, år och andel) stämmer med en egen uträkning månad för månad, likaså pricken för sex mål med vart och ett av de tre stoppen. Valt år står kvar och knappen ligger kvar under fingret genom byten mellan alla tre rutorna. Rutor, målsvar, staplar och sparat rörs inte. Tab, Enter, piltangent, tomt, noll, negativt och orimligt stora tal, omladdning med valt stopp, sparat utan mål, trasigt sparat, webbläsare utan `toSpliced`. axe 0 i ljust och mörkt vid 320, 393 och 1280 px (Chromium). Beloppet, kurvan och de tre knapparna är 582 px höga vid 393 px. Enda externa anropet live är Cloudflares analysbeacon, som ligger på zonen.
- [ ] `[P3]` Med Chromium på engelska (`--lang` ej satt) blir "6,5" i procentfältet 65, även när sidans språk är svenska. Med `--lang=sv-SE` blir det 6,5. Provat också på ett tomt `<input type="number">` utan sajtens kod, så det är webbläsaren, inte rutan. Samma sak som WebKit-punkten under Kvotpass omgång 3. En lösning är textfält med `inputmode="decimal"`, inte gjort.

## Kurvan ligger fast 2026-12-30

Vald efter jämförelse med fem andra räknare: sajten har redan fler ändringar att trycka på, men kurvan låg utanför skärmen när man tryckte på de nedre. Headless Playwright mot `node server.mjs` lokalt, skripten `prov.mjs`, `mer.mjs` och `bild.mjs <bas-url>` i `%TEMP%\aifabriken-lanes\forska16-investeringar\`.

- [x] `[P2]` (byggt 2026-12-30, `db928c4`, test i `test-sidor.mjs` sett falla på den gamla markupen) På mobil och upp till 991 px stannar beloppen och kurvan under menyn medan de tre rutorna rullar, från 992 px står de bredvid. Vid 320 x 640, 393 x 660, 393 x 852, 701 x 620, 740 x 900, 751 x 620 och 768 x 1024, med vanliga tal och fältens max: för alla nio knapparna, tryckta i skärmens nederkant, syns hela kurvan och hela knappen, och knappen flyttar sig under 1 px. Det fasta blocket är 342 px högt, 364 vid fältens max. Ingen sidled-scroll, inget överlapp med "Det går fortare och fortare". 852 x 393: inte fast. Chromium, och Firefox och WebKit vid fyra av storlekarna. Svep uppåt på kurvan rullar sidan, drag i sidled väljer år (Chromium). axe 0 i ljust och mörkt, tvingade färger sedda. Alla tre rutorna dolda (negativ avkastning): kurvan får hela bredden.
- [x] `[P3]` (rättad 2026-12-30, samma commit, `foljFokus`, test i `test-avgifter.mjs`) I Firefox lämnade Tab och Skift+Tab knapparna delvis utanför skärmen eller delvis bakom den fasta kurvan. Nu rullas hela knappen fram, i alla tre motorerna.
- [ ] `[P3]` Från 992 px och 800 px högt: står knapparna i "Om du slutar spara" precis i skärmens nederkant syns bara övre delen av kurvan bredvid, tills man rullat högst 130 px till. Beloppet syns hela tiden. Kurvan är därför 220 px hög där och inte 280. De sex andra knapparna klarar det. Går inte att undvika helt när kurvan står bredvid i stället för ovanför.
- [ ] `[P2]` `[needs-Patrik]` Smak: är det skönt eller i vägen att kurvan ligger fast på mobilen? Kvar från förut: ordningen mellan de tre rutorna, om någon ska bort, och rubriken "Om du slutar spara" (alternativ: "De första åren gör mest").
- [ ] `[P3]` Inte provat på en riktig iPhone: dra i den fasta kurvan och rulla med fingret på den.
- [ ] `[P3]` `[needs-triage]` De tre rutorna som flikar i en enda ruta. Kortare sida, men gömmer innehåll bakom klick, tvärt emot 2026-09-24.
- [ ] `[P3]` `[needs-triage]` En knapp som delar uträkningen. Adressen bär redan scenariot, så vinsten är liten, och frågan om en delad länk får skriva över mottagarens sparade tal är öppen (Scenariojakt 2026-11-25).
- Också föreslaget, men står redan som `needs-triage` ovan: hela kurvan i dagens pengar efter skatt (Kurvan 2026-12-29) och tabellerna som kort på mobil (Om börsen halveras 2026-12-29).

## Kurvan ligger fast provat 2026-12-30

En annan agent använde den fasta kurvan som besökare i Chromium och WebKit vid 393 och 1280 px och i låga fönster. Skripten `prov.mjs`, `extra.mjs`, `bygg.mjs` och `gammal.mjs <bas-url>` i `%TEMP%\aifabriken-lanes\forska16-prov-investeringar\`.

- [x] `[P2]` (rättad 2026-12-30, `d5fd2a7`, test i `test-sidor.mjs` sett falla) På en dator med lågt fönster, till exempel 1280 x 600 eller 1366 x 580, rullade kurvan bort: tryckte man på någon av knapparna i "Vad gör skillnad för dig?" syntes varken hela kurvan eller beloppet. Gränsen på 608 px gäller mobilen, där kurvan ligger ovanför knapparna. Bredvid dem ryms den från 464 px. Nu ligger den fast där, i båda motorerna vid 1280 x 480, 1280 x 600, 1366 x 580 och 1024 x 560. axe 0 vid 1280 x 600 och 393 x 852, ljust och mörkt.
- Utan fynd: tryck, klick i den fasta kurvan, piltangent, omladdning med valt val, gamla sparade värden utan mål, vridning, tomt fält, 3 år, negativ avkastning, ankarlänkar, utskrift (Chromium). Beloppen stämmer fortfarande med egen uträkning, samma skript som för "Om du slutar spara". Knapparna i den rutan längst ned i ett datorfönster är kvar som P3 ovan, även i de låga fönstren.
