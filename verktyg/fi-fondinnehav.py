"""Laser FI:s fondinnehavsregister och skriver ut avgift, index och bredd per ISIN.

FI publicerar en zip per kvartal med en XML per svensk vardepappersfond. Det finns
inget API; nedladdningen ar hela granssnittet. Se docs/research/fi-fondinnehav.md.

Kor:  uv run verktyg/fi-fondinnehav.py
      uv run verktyg/fi-fondinnehav.py --test
      uv run verktyg/fi-fondinnehav.py --uppdatera site/data.js

--uppdatera skriver registrets antal innehav och lander till FONDER i data.js.
.github/workflows/fi-kontroll.yml kor det varje vecka och oppnar en pull request
nar filen andrats. Inget publiceras utan Merge.

Bara standardbiblioteket. Ingen nyckel, ingen kostnad.

# ponytail: xml.etree utan defusedxml. Indata ar en zip vi hamtar sjalva fran
# fi.se over https och kor lokalt, alltsa ingen fientlig uppladdare. Byt till
# defusedxml den dag samma parser far lasa filer nagon annan valjer.
"""

import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from collections import Counter
from pathlib import Path

LISTSIDA = "https://www.fi.se/sv/vara-register/fondinnehav-per-kvartal/"
NS = "{http://schemas.fi.se/publika/vardepappersfonder/20200331}"

# Fonderna i urvalet som ar svenska vardepappersfonder. DNB Global Indeks S ar
# norsk och ETF:erna ar irlandska, sa de finns inte i registret.
URVAL = {
    "SE0005188836": "Länsförsäkringar Global Index",
    "SE0011527613": "Avanza Global",
    "SE0000671919": "Storebrand Global All Countries",
    "SE0007074059": "Swedbank Robur Access Global",
}


class FatalError(Exception):
    """Gar inte att atgarda genom att forsoka igen."""


def senaste_zip_url():
    """Hamtar URL:en till det senast publicerade kvartalet.

    :raises FatalError: om listsidan inte innehaller nagon nedladdningslank.
    """
    with urllib.request.urlopen(LISTSIDA) as svar:
        html = svar.read().decode("utf-8", "replace")
    traffar = re.findall(r'href="(/FondInnehavLista/download\?filnamn=[^"]+)"', html)
    if not traffar:
        raise FatalError("Hittade ingen nedladdningslank pa FI:s listsida")
    # Sidan listar nyast forst. Filnamnen innehaller mellanslag i klartext,
    # som urllib vagrar skicka, sa fragan maste kodas om.
    sokvag, _, fraga = traffar[0].replace("&amp;", "&").partition("?")
    return "https://www.fi.se" + sokvag + "?" + urllib.parse.quote(fraga, safe="=&")


def hamta(url, mal):
    """Laddar ner url till mal om filen inte redan finns. Returnerar sokvagen."""
    mal = Path(mal)
    if not mal.exists():
        mal.parent.mkdir(parents=True, exist_ok=True)
        # fi.se svarar 302 till /sv/404/ pa "Accept-Encoding: identity", som urllib
        # skickar sjalvmant (provat 2026-12-03). Med "*" kommer zipfilen okomprimerad.
        fraga = urllib.request.Request(url, headers={"Accept-Encoding": "*"})
        with urllib.request.urlopen(fraga) as svar:
            data = svar.read()
        # En felsida med status 200 far inte ligga kvar i cachen som om den vore registret.
        if not data.startswith(b"PK"):
            raise FatalError(f"Svaret fran {url} ar ingen zipfil")
        mal.write_bytes(data)
    return mal


def las_fond(xml_bytes):
    """Plockar ut de falt vi jamfor pa ur en fondrapport.

    Returnerar avgift per andelsklass, index, antal innehav och antal
    emittentlander. Bredden raknas ur innehaven, inte ur marknadsforingstext.
    """
    rot = ET.fromstring(xml_bytes)
    fond = rot.find(NS + "Fondinformation")
    if fond is None:
        raise FatalError("Rapporten saknar Fondinformation")

    avgifter = {}
    utan = fond.findtext(f"{NS}Förvaltningsavgift/{NS}UtanAndelsklasser/{NS}Förvaltningsavgift_fast")
    if utan:
        avgifter[""] = float(utan)
    for post in fond.iter(NS + "Förvaltningsavgift"):
        namn = post.findtext(NS + "Andelsklass_namn")
        fast = post.findtext(f"{NS}Förvaltningsavgift_Typ/{NS}Förvaltningsavgift_fast")
        if namn and fast:
            avgifter[namn.strip()] = float(fast)

    # Storebrand delar upp samma aktie pa flera rader (131 av 1 559 i 2026Q3): rakna varje
    # ISIN en gang. Rader utan ISIN (terminer) raknas var for sig.
    rader = list(fond.iter(NS + "FinansielltInstrument"))
    innehav = list({(e.findtext(NS + "ISIN-kod_instrument") or "").strip() or i: e for i, e in enumerate(rader)}.values())
    if not innehav:
        raise FatalError("Rapporten saknar innehav")
    lander = Counter((e.findtext(NS + "Landkod_Emittent") or "?") for e in innehav)

    return {
        "namn": (fond.findtext(NS + "Fond_namn") or "").strip(),
        "isin": (fond.findtext(NS + "Fond_ISIN-kod") or "").strip(),
        "kvartal": rot.findtext(f"{NS}Rapportinformation/{NS}Kvartalsslut"),
        "avgifter": avgifter,
        "index": [t.strip() for t in (e.text or "" for e in fond.iter(NS + "Jämförelseindex")) if t.strip()],
        "formogenhet": float(fond.findtext(NS + "Fondförmögenhet") or 0),
        "std24": fond.findtext(NS + "Standardavvikelse_24_månader"),
        "innehav": len(innehav),
        "lander": len(lander),
        "topplander": lander.most_common(5),
    }


def bredd_monster(isin):
    """Hittar `bredd: { innehav: N, lander: M }` i fondens post i data.js."""
    # [^}]*? haller sokningen inom fondens egen post: en fond med bredd: null
    # har kop: {...} fore nasta fonds bredd.
    return re.compile(r"(isin: '%s'[^}]*?bredd: \{ innehav: )(\d+)(, lander: )(\d+)" % re.escape(isin))


def ej_jamforda(js, fonder):
    """Fonder i urvalet som saknas i registret eller i data.js. "Inga andringar" galler inte dem."""
    lasta = {f["isin"] for f in fonder}
    return [f"{namn} ({isin})" for isin, namn in URVAL.items() if isin not in lasta or not bredd_monster(isin).search(js)]


def uppdatera_data(js, fonder):
    """Skriver antal innehav och lander fran registret till FONDER i data.js.

    Bara fonder som redan har `bredd: { innehav: N, lander: M }` pa raden efter
    sitt ISIN rors. Returnerar den nya texten och en rad per andrad fond.
    """
    andringar = []
    for f in fonder:
        monster = bredd_monster(f["isin"])
        traff = monster.search(js)
        if not traff:
            continue
        gammal = (int(traff[2]), int(traff[4]))
        ny = (f["innehav"], f["lander"])
        if gammal != ny:
            js = monster.sub(lambda m: f"{m[1]}{ny[0]}{m[3]}{ny[1]}", js)
            andringar.append(
                f"{f['namn']} ({f['isin']}), kvartalsslut {f['kvartal']}: "
                f"innehav {gammal[0]} -> {ny[0]}, lander {gammal[1]} -> {ny[1]}"
            )
    return js, andringar


def kor(zipfil):
    """Skriver ut en rad per fond i urvalet som hittas i zipfilen. Returnerar fonderna."""
    z = zipfile.ZipFile(zipfil)
    hittade = set()
    fonder = []
    for namn in z.namelist():
        if not namn.endswith(".xml"):
            continue
        radata = z.read(namn)
        if not any(isin.encode() in radata[:4000] for isin in URVAL):
            continue
        f = las_fond(radata)
        if f["isin"] not in URVAL:
            continue
        hittade.add(f["isin"])
        fonder.append(f)
        print(f"\n== {f['namn']}  ({f['isin']}, kvartalsslut {f['kvartal']})")
        for klass, avgift in f["avgifter"].items():
            print(f"   avgift {avgift:.2f} %  {klass or '(utan andelsklasser)'}")
        print(f"   index: {', '.join(f['index']) or 'saknas'}")
        print(f"   formogenhet {f['formogenhet'] / 1e9:.1f} mdkr, std.avv 24 man {f['std24']}")
        print(f"   bredd: {f['innehav']} innehav i {f['lander']} lander, topp {f['topplander']}")

    for isin, namn in URVAL.items():
        if isin not in hittade:
            print(f"\n!! {namn} ({isin}) saknas i detta kvartal")
    return fonder


def sjalvtest():
    """Kontrollerar parsningen mot en rapport med kanda varden."""
    prov = f"""<?xml version="1.0" encoding="utf-8"?>
<Värdepappersfondinnehav xmlns="{NS[1:-1]}">
  <Rapportinformation><Kvartalsslut>2026-06-30</Kvartalsslut></Rapportinformation>
  <Fondinformation>
    <Fond_ISIN-kod>SE0000671919</Fond_ISIN-kod>
    <Fond_namn>Testfond</Fond_namn>
    <Förvaltningsavgift>
      <MedAndelsklasser>
        <Förvaltningsavgift>
          <Andelsklass_namn>A SEK</Andelsklass_namn>
          <Förvaltningsavgift_Typ><Förvaltningsavgift_fast>0.30</Förvaltningsavgift_fast></Förvaltningsavgift_Typ>
        </Förvaltningsavgift>
        <Förvaltningsavgift>
          <Andelsklass_namn>C SEK</Andelsklass_namn>
          <Förvaltningsavgift_Typ><Förvaltningsavgift_fast>0.15</Förvaltningsavgift_fast></Förvaltningsavgift_Typ>
        </Förvaltningsavgift>
      </MedAndelsklasser>
    </Förvaltningsavgift>
    <Fondförmögenhet>1000</Fondförmögenhet>
    <Jämförelseindex><Jämförelseindex>MSCI All Countries Net Return USD</Jämförelseindex></Jämförelseindex>
    <FinansiellaInstrument>
      <FinansielltInstrument><Landkod_Emittent>US</Landkod_Emittent></FinansielltInstrument>
      <FinansielltInstrument><Landkod_Emittent>US</Landkod_Emittent></FinansielltInstrument>
      <FinansielltInstrument><ISIN-kod_instrument>JP3198900007</ISIN-kod_instrument><Landkod_Emittent>JP</Landkod_Emittent></FinansielltInstrument>
      <FinansielltInstrument><ISIN-kod_instrument>JP3198900007</ISIN-kod_instrument><Landkod_Emittent>JP</Landkod_Emittent></FinansielltInstrument>
    </FinansiellaInstrument>
  </Fondinformation>
</Värdepappersfondinnehav>"""
    f = las_fond(prov.encode("utf-8"))
    assert f["isin"] == "SE0000671919", f["isin"]
    assert f["avgifter"] == {"A SEK": 0.30, "C SEK": 0.15}, f["avgifter"]
    assert f["index"] == ["MSCI All Countries Net Return USD"], f["index"]
    assert f["innehav"] == 3 and f["lander"] == 2, (f["innehav"], f["lander"])
    assert f["topplander"][0] == ("US", 2), f["topplander"]

    tom = '<?xml version="1.0"?><Tom xmlns="%s"/>' % NS[1:-1]
    utan_innehav = re.sub("<FinansiellaInstrument>.*</FinansiellaInstrument>", "", prov, flags=re.S)
    for rapport, saknar in ((tom, "Fondinformation"), (utan_innehav, "innehav")):
        try:
            las_fond(rapport.encode("utf-8"))
        except FatalError:
            pass
        else:
            raise AssertionError(f"Rapport utan {saknar} skulle ha kastat FatalError")

    js = """
    namn: 'Utan bredd', isin: 'SE0000000001', url: 'x',
    arligAvgift: 0.0009, bredd: null,
    kop: { avanza: KOP(0) },
  },
  {
    namn: 'Testfond', isin: 'SE0000671919', url: 'y',
    arligAvgift: 0.0032, bredd: { innehav: 1748, lander: 49 },
"""
    ny, andringar = uppdatera_data(js, [{**f, "isin": "SE0000000001"}, f])
    assert "bredd: { innehav: 3, lander: 2 }" in ny, ny
    assert "bredd: null" in ny and ny.count("innehav") == 1, ny
    assert andringar == ["Testfond (SE0000671919), kvartalsslut 2026-06-30: innehav 1748 -> 3, lander 49 -> 2"], andringar
    assert uppdatera_data(ny, [f]) == (ny, []), "samma antal ska inte ge nagon andring"
    assert uppdatera_data(js, []) == (js, [])
    # En fond ar jamford bara nar den finns bade i registret och i data.js.
    alla = [{"isin": isin} for isin in URVAL]
    hel = "".join(f"isin: '{isin}', bredd: {{ innehav: 1, lander: 1 }}, }}" for isin in URVAL)
    assert ej_jamforda(hel, alla) == []
    assert ej_jamforda(hel, alla[1:]) == ["Länsförsäkringar Global Index (SE0005188836)"]
    assert ej_jamforda(js, alla) == [f"{namn} ({isin})" for isin, namn in URVAL.items() if isin != f["isin"]]

    print("sjalvtest ok")


if __name__ == "__main__":
    if "--test" in sys.argv:
        sjalvtest()
    else:
        url = senaste_zip_url()
        print(f"Hamtar {url}")
        fonder = kor(hamta(url, Path(__file__).parent / ".cache" / url.rsplit("=", 1)[-1].replace("%20", " ")))
        if "--uppdatera" in sys.argv:
            datafil = Path(sys.argv[sys.argv.index("--uppdatera") + 1])
            # newline="": behall filens radslut, annars andras varje rad pa Windows.
            with open(datafil, encoding="utf-8", newline="") as fil:
                js = fil.read()
            ny, andringar = uppdatera_data(js, fonder)
            if andringar:
                with open(datafil, "w", encoding="utf-8", newline="") as fil:
                    fil.write(ny)
            print(f"\nAndringar mot {datafil.name}:" if andringar else f"\nInga andringar mot {datafil.name}.")
            for rad in andringar:
                print("  " + rad)
            # Sist, sa de andra fondernas siffror anda ar skrivna.
            saknas = ej_jamforda(js, fonder)
            if saknas:
                raise FatalError("Inte jamforda med registret: " + ", ".join(saknas))
