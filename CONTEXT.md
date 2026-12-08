# Investeringar

## Syfte och omfattning

Publik svensk sajt på `buildapp.se/investeringar/` för den som inte vet vad ränta på ränta kan ge. Poängen är att visa det, först och tydligt, och sedan peka mot billiga globala indexfonder och forskningen bakom. Svenska privatpersoner, SEK och ISK. Budget: 0 kr i extra löpande kostnader.

**Omläggning 2026-09-24 (Patrik):** för mycket text, det man vill se kom efter brus. Avgiftseffekt, "utebliven tillväxt", brytpunkt ETF mot fond, courtage per köp, belåningskalkylator, statusmärkning ("Ej verifierat", "Utses inte") och brasklappstext är borttagna. Tidigare beslut om "ingen prognossiffra för slutkapital" och "kostnadsjämförelsen är motorn" är upphävda: räknaren visar slutvärdet.

Stil: kort, rakt, inga "å ena sidan"-formuleringar. Saknad uppgift visas som "–", utan förklarande text. Rubriker på forskningen i formen "Därför kan du inte tajma marknaden".

## Sidorna

- **Ränta på ränta (index.html):** inforuta om att det inte är finansiell rådgivning, sedan räknaren (kr/mån, engångsbelopp, år, % per år) och fyra rutor: Du sätter in, Ränta på ränta ger, Du har efter X år, samt länk till "Därför ska du inte handla enskilda aktier" på forskningssidan. Under rutorna en kurva över värdet år för år, med en prick där det passerar 1 miljon kr, och tre rader: vad fem års väntan kostar (dold vid 5 år eller kortare), månadsbeloppet som ger 1 miljon kr (dold när engångsbeloppet räcker) och värdet efter ISK-skatt och 2 % inflation i dagens pengar (2026 års regler antagna alla år, se docs/research/isk-skatt.md). Procentfältet är avkastning efter fondavgift. Scenariot står i adressen (`?manad=&engang=&ar=&sats=`) och sparas lokalt, så en kopierad länk visar samma räkning; tomt fält ger "–". Under det tre ingångar (Slippa välja och sköta: fondrobot; Köpa egna fonder; ETF:er och belåning), sedan fondtabellen och fondrobotarna, alltid synliga. Inget "avancerad vy", ingenting att klicka fram (Patrik 2026-09-24: "varför ska den ens vara klickbar"). Därefter länkar (RikaTillsammans, Bogleheads, Småspararguiden, justETF, FI) och kort slutsats och metod.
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

Kontaktadress: `kontakt@buildapp.se`, vidarebefordras till `patz.lofgren@gmail.com` via Cloudflare Email Routing (påslaget 2026-09-25, Strato-MX på apex borttagen; regeln skapad, inget provmejl skickat än).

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
- Tester: `site/test-avgifter.mjs`, `site/test-belaning.mjs` och `fi-fondinnehav.py --test`, körs i CI före publicering
- Lokalt: `node site/server.mjs` på port 4173
- Hosting: GitHub Pages via GitHub Actions vid push till `master`

## Audits
Read by the cockpit Audits tab. One `- Label: YYYY-MM-DD, result` per check; conventions in elwyn-dash `docs/security.md`.
- Headers: 2026-09-16, pass, 6 of 6 on buildapp.se via a host-scoped Transform Rule on the zone, measured after the change
- TLS: 2026-09-16, pass, SSL Labs A+ on buildapp.se, TLS 1.2 minimum and HSTS since today
- Lighthouse: 2026-09-16, pass, a11y 100 after the contrast fix, best practices 100, SEO 60 (noindex by design, meta description added) (mobile, no perf)
- Markup: 2026-09-16, pass, W3C 0 errors after the fix; 0 broken links
- UX: 2026-11-24, warn, 7 of 7 script checks pass (--interact, all three pages past the gate, local); review: at 390 px Forskning and the theme buttons sit off-screen in the header's scroll row with no cue (was 2026-09-16 warn, two 13 px checkboxes)
- npm audit: 2026-10-27, n/a, no package.json
- Secrets: 2026-09-24, pass, gitleaks 0 findings in 31 commits
- Actions: 2026-12-08, pass, zizmor 1.32.0 0 findings after pinning every action to a commit sha and moving Pages permissions to the deploy job (was 2026-12-03, 10 high)
- WCAG 2.2 AA: 2026-11-25, warn, axe 4.14.0 0 violations live on all three pages past the gate at 390 and 1440 px, and on the gate at 390 px (was 2026-09-24, one page); manual screen reader pass not done
- Speed: 2026-11-25, pass, live, Playwright: 390 px with 4x CPU and Slow 4G (150 ms, 1,6 Mbit/s) LCP 0,68 to 1,07 s, 1440 px 0,11 to 0,31 s; CLS at most 0,012 on every page at both widths (etf-belaning.html was 0,60 to 0,66 at 1440 px); fonts self-hosted since the second pass (etf-belaning.html LCP at 390 px 1,20 and 1,35 s before, 0,93 to 0,99 s after); transfer 117 KB on index, 108 KB on forskning, 180 KB on etf-belaning; biggest asset the Newsreader font
- Headers (automated): 2026-10-27, pass, 6 of 6 on buildapp.se/investeringar, Observatory B+ on buildapp.se
- Secrets (automated): 2026-10-06, pass, 2 targets; 0 failed, 0 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/investeringar.json
- Actions (automated): 2026-10-06, pass, zizmor 0 high, 0 medium, 0 low; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/investeringar.json
- Markup (automated): 2026-10-06, blocked, 1 targets; 0 failed, 1 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a2/investeringar.json
- WCAG 2.2 AA (automated): 2026-10-06, blocked, 1 targets; 0 failed, 1 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a2/investeringar.json
- OG image: 2026-11-04, pass, 1200x630 PNG, https://buildapp.se/investeringar/og.png, og and twitter tags on all three pages, rendered from og.source.html; checked locally only, verdict reflects the local check until deployed (the page is still behind the gate and noindex)
- Database: 2026-10-25, none, localStorage
- OWASP Top 10: 2026-11-24, warn, code review (Gemini 4 Neon High, every finding checked by Claude), no live probe; 0 high, 0 medium open; 1 low: no CSP in repo, zone CSP lacks script-src (BACKLOG, OWASP review 2026-11-24) (earlier: 2026-10-30, warn, Mistral Large, 1 medium, the same CSP gap)
- ZAP baseline: 2026-10-27, n/a, static site on buildapp.se with a client-side gate only, no server, cookies or forms; headers, TLS and markup are covered by their own columns
- Dependabot: 2026-10-29, pass, 0 open alerts
- Mutation: 2026-12-02, Stryker 94,59 % on avgifter.js, belaning.js and gemensamt.js (140 of 148 mutants killed, two runs with --mutate): gemensamt.js 98,15 % (was 51,85 %, never measured before; the theme switcher had no test), avgifter.js and belaning.js 92,55 % (93,62 % on 2026-11-24); 8 survivors: 6 RangeError messages the page never shows (it prints a dash), 2 equivalent (kronor() throws RangeError from BigInt even without its guard; replaceState ignores the title argument)
