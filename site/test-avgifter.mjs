// Kontroll av ranta-pa-ranta-rakningen. Kors med: node test-avgifter.mjs

import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { rantaPaRanta, kronor, procent, kostnadAttVanta, manadsbeloppForMal, vardePerAr, arTillMal, iskSkatt, efterSkattOchInflation } from './avgifter.js';
import { ISK_2026, INFLATION } from './data.js';
import { startvarden, skrivAdress, startaTema, foljFokus } from './gemensamt.js';
import { numberOf, cellValue, orderedRows } from './sortera.js';
import { startaFalt } from './gemensamt.js';
import { arTillRantanStorst, etapper, skillnader, borsfall, sparstopp, arTillBelopp } from './avgifter.js';
// Hart mellanslag: "720 000 kr" brot annars mellan 720 och 000 i resultatrutorna vid 200 % text.
const nb = s => s.replaceAll(' ', ' ');

let fel = 0;
function provar(namn, fn) {
  try { fn(); console.log(`  ok   ${namn}`); }
  catch (e) { fel++; console.log(`  FEL  ${namn}\n       ${e.message.split('\n')[0]}`); }
}

provar('arsvis engangsinsattning foljer 100 000 x 1,05^20', () => {
  const r = rantaPaRanta({ engangsinsattning: 100000, manadssparande: 0, ar: 20, raknesats: 0.05, perioderPerAr: 1 });
  assert.equal(Math.round(r.slutvarde), Math.round(100000 * 1.05 ** 20), `fick ${Math.round(r.slutvarde)}`);
  assert.equal(r.insatt, 100000);
});

provar('manadssparande foljer annuitetsformeln (insattning i borjan av manaden)', () => {
  const m = 1.07 ** (1 / 12) - 1, n = 120;
  const facit = 2000 * ((1 + m) ** n - 1) / m * (1 + m);
  const r = rantaPaRanta({ engangsinsattning: 0, manadssparande: 2000, ar: 10, raknesats: 0.07 });
  assert.ok(Math.abs(r.slutvarde - facit) < 0.01, `fick ${r.slutvarde}, facit ${facit}`);
  assert.equal(r.insatt, 240000);
});

provar('avkastning ar slutvarde minus insatt', () => {
  const r = rantaPaRanta({ engangsinsattning: 50000, manadssparande: 1000, ar: 30, raknesats: 0.07 });
  assert.ok(Math.abs(r.avkastning - (r.slutvarde - r.insatt)) < 1e-6);
  assert.ok(r.avkastning > r.insatt, 'efter 30 ar vid 7 % ska rantan overstiga insatsen');
});

provar('noll procent ger noll avkastning', () => {
  const r = rantaPaRanta({ engangsinsattning: 10000, manadssparande: 500, ar: 5, raknesats: 0 });
  assert.equal(Math.round(r.avkastning), 0);
});

provar('ogiltiga varden kastar RangeError', () => {
  assert.throws(() => rantaPaRanta({ engangsinsattning: 0, manadssparande: 0, ar: 0, raknesats: 0.07 }), RangeError);
  assert.throws(() => rantaPaRanta({ engangsinsattning: -1, manadssparande: 0, ar: 5, raknesats: 0.07 }), RangeError);
});

provar('negativt manadssparande och raknesats pa -100 % eller lagre kastar', () => {
  assert.throws(() => rantaPaRanta({ engangsinsattning: 0, manadssparande: -1, ar: 5, raknesats: 0.07 }), RangeError);
  assert.throws(() => rantaPaRanta({ engangsinsattning: 1000, manadssparande: 0, ar: 5, raknesats: -1 }), RangeError);
  assert.throws(() => rantaPaRanta({ engangsinsattning: 1000, manadssparande: 0, ar: 5, raknesats: NaN }), RangeError);
});

provar('negativ raknesats over -100 % raknas: 1 000 x 0,5^2', () => {
  const r = rantaPaRanta({ engangsinsattning: 1000, manadssparande: 0, ar: 2, raknesats: -0.5, perioderPerAr: 1 });
  assert.ok(Math.abs(r.slutvarde - 250) < 1e-9, `fick ${r.slutvarde}`);
});

provar('formatering foljer svenska konventioner', () => {
  assert.equal(kronor(18400), nb('18 400 kr'));
  assert.equal(kronor(531664), nb('531 664 kr'));
  assert.equal(procent(0.002), nb('0,20 %'));
  assert.equal(kronor(1234567), nb('1 234 567 kr'));
  assert.equal(kronor(999.6), nb('1 000 kr'));
  assert.equal(procent(0.07, 0), nb('7 %'));
});

provar('orimligt manga ar raknas direkt, utan att lasa sidan', () => {
  // En loop per manad tog 3 s vid 100 miljoner ar och lasta fliken for varje tangent.
  const t = performance.now();
  const r = rantaPaRanta({ engangsinsattning: 0, manadssparande: 2000, ar: 1e8, raknesats: 0.07 });
  assert.ok(performance.now() - t < 50, `tog ${Math.round(performance.now() - t)} ms`);
  assert.equal(r.insatt, 2000 * 12 * 1e8);
});

provar('belopp som inte ar andliga kastar i stallet for "Infinity kr"', () => {
  assert.throws(() => kronor(Infinity), RangeError);
  assert.throws(() => kronor(NaN), RangeError);
  assert.equal(kronor(-1500), nb('-1 500 kr'));
});

provar('belopp fran 1e21 skrivs med alla siffror, inte "1.0 000e+21 kr"', () => {
  // 700 ar med 7 % ger runt 1e26 kr; toString() gav exponentform som tusentalsregexen sonderdelade.
  assert.equal(kronor(1e21), nb('1 000 000 000 000 000 000 000 kr'));
  assert.equal(kronor(-2.5e21), nb('-2 500 000 000 000 000 000 000 kr'));
});

provar('delad lank vinner over sparat, som vinner over standard', () => {
  const standard = { manad: 2000, engang: 0, ar: 30, sats: 7 };
  const v = startvarden(standard, '?manad=5000&sats=6.5&okand=9', { manad: 1000, ar: 20 });
  assert.deepEqual(v, { manad: 5000, engang: 0, ar: 20, sats: 6.5 });
});

provar('trasiga varden i lank eller sparat hoppas over', () => {
  const standard = { manad: 2000, ar: 30 };
  assert.deepEqual(startvarden(standard, '?manad=abc&ar=', { manad: 'x', ar: null }), standard);
  assert.deepEqual(startvarden(standard, '?ar=1e400', {}), standard);
  assert.deepEqual(startvarden(standard, '', null), standard);
});

// Safari kastar efter 100 replaceState pa 10 s, sa en hallen piltangent gav fel siffror (WebKit, Playwright).
{
  const anrop = [];
  globalThis.location = { hash: '#x' };
  globalThis.history = { replaceState: (a, b, url) => { if (anrop.length >= 1) throw new Error('SecurityError'); anrop.push(url); } };
  for (let i = 1; i <= 150; i++) skrivAdress({ manad: 1000 + i });
  await new Promise(r => setTimeout(r, 400));
  provar('adressen skrivs en gang nar inmatningen stannat, med sista vardet', () => assert.deepEqual(anrop, ['?manad=1150#x']));
  // Lank inom sidan, andrat falt, bakat: adressen gick tillbaka till de gamla vardena och en omladdning aterstallde dem.
  anrop.length = 0;
  globalThis.onpopstate();
  await new Promise(r => setTimeout(r, 400));
  provar('bakat inom sidan skriver tillbaka de varden som visas', () => assert.deepEqual(anrop, ['?manad=1150#x']));
  provar('en vagrad replaceState kastar inte vidare', () => { skrivAdress({ manad: 1 }); });
}

provar('ett falt med bara mellanslag i lanken ger standard, inte 0', () => {
  // Number(' ') ar 0, sa "?ar=%20" hade annars gett "efter 0 ar".
  assert.deepEqual(startvarden({ ar: 30 }, '?ar=%20', { ar: '  ' }), { ar: 30 });
});

// Temavaljaren mot en minimal sida: tre knappar, <html> och localStorage.
function temasida(sparat, trasigtLager = false) {
  let visad;
  const lager = new Map(sparat ? [['tema', sparat]] : []);
  const knappar = ['system', 'ljust', 'morkt'].map(val => ({
    dataset: { temaVal: val }, attr: {}, lyssnare: {},
    setAttribute(n, v) { this.attr[n] = v; },
    addEventListener(typ, fn) { this.lyssnare[typ] = fn; },
  }));
  globalThis.document = {
    documentElement: { dataset: {} },
    querySelectorAll: sel => sel === '[data-tema-val]' ? knappar : [],
  };
  globalThis.localStorage = trasigtLager
    ? { getItem() { throw new Error('SecurityError'); }, setItem() { throw new Error('SecurityError'); } }
    : { getItem: k => lager.get(k) ?? null, setItem: (k, v) => lager.set(k, v) };
  globalThis.addEventListener = (typ, fn) => { if (typ === 'pageshow') visad = fn; };
  startaTema();
  return {
    lager,
    visa: persisted => visad({ persisted }),
    tema: () => document.documentElement.dataset.tema,
    harTema: () => 'tema' in document.documentElement.dataset,
    tryckta: () => knappar.map(b => b.attr['aria-pressed']),
    klicka: val => knappar.find(b => b.dataset.temaVal === val).lyssnare.click(),
  };
}

provar('utan sparat tema galler systemtema och System ar markerad', () => {
  const s = temasida(null);
  assert.equal(s.harTema(), false);
  assert.deepEqual(s.tryckta(), ['true', 'false', 'false']);
  assert.equal(s.lager.get('tema'), 'system');
});

provar('klick pa Morkt satter temat, markerar knappen och sparar valet', () => {
  const s = temasida(null);
  s.klicka('morkt');
  assert.equal(s.tema(), 'morkt');
  assert.deepEqual(s.tryckta(), ['false', 'false', 'true']);
  assert.equal(s.lager.get('tema'), 'morkt');
});

provar('klick pa System tar bort det tvingade temat igen', () => {
  const s = temasida('ljust');
  assert.equal(s.tema(), 'ljust');
  s.klicka('system');
  assert.equal(s.harTema(), false);
  assert.deepEqual(s.tryckta(), ['true', 'false', 'false']);
  assert.equal(s.lager.get('tema'), 'system');
});

provar('sparat tema aterstalls vid nasta besok', () => {
  const s = temasida('morkt');
  assert.equal(s.tema(), 'morkt');
  assert.deepEqual(s.tryckta(), ['false', 'false', 'true']);
});

provar('okant sparat tema ger systemtema med System markerad', () => {
  const s = temasida('dark');
  assert.equal(s.harTema(), false);
  assert.deepEqual(s.tryckta(), ['true', 'false', 'false']);
});

provar('tillbaka ur webblasarens sidcache: temat som valts pa en annan sida galler', () => {
  const s = temasida(null);
  s.lager.set('tema', 'morkt');
  s.visa(false);
  assert.equal(s.harTema(), false, 'en vanlig laddning har redan last valet');
  s.visa(true);
  assert.equal(s.tema(), 'morkt');
  assert.deepEqual(s.tryckta(), ['false', 'false', 'true']);
});

provar('sparrat localStorage: systemtema vid start, och knapparna byter anda tema', () => {
  const s = temasida(null, true);
  assert.equal(s.harTema(), false);
  assert.deepEqual(s.tryckta(), ['true', 'false', 'false']);
  s.klicka('ljust');
  assert.equal(s.tema(), 'ljust');
});

provar('tangentbordsfokus i en scrollrad eller under kurvan rullar fram elementet, annat fokus ror inget', () => {
  let lyssnare;
  globalThis.document = { addEventListener: (typ, f) => { assert.equal(typ, 'focusin'); lyssnare = f; } };
  foljFokus();
  const rullat = [];
  const mal = traff => ({ matches: q => { assert.equal(q, ':is(nav, thead, #kurva > div) :focus-visible'); return traff; }, scrollIntoView: o => rullat.push(o) });
  lyssnare({ target: mal(false) });
  assert.deepEqual(rullat, []);
  lyssnare({ target: mal(true) });
  assert.deepEqual(rullat, [{ block: 'nearest', inline: 'nearest' }]);
});

// Klick till vanster om "0" i engangsfaltet och "50000" gav 500 000 kr, och hjulet andrade talet i Chromium.
{
  const lyssnare = {}, handelser = [];
  const falt = {
    value: '0', select: () => handelser.push('markerat'), blur: () => handelser.push('slappt'),
    addEventListener: (typ, fn) => { lyssnare[typ] = fn; },
  };
  globalThis.document = { activeElement: null, querySelectorAll: sel => sel === '.mening input' ? [falt] : [] };
  startaFalt();
  /** Antal markeringar efter ett klick: fokus fore klicket, var knappen slapptes, vad som hunnit skrivas. */
  const klick = async (fokus, slappt = 10, skrivet) => {
    handelser.length = 0;
    document.activeElement = fokus;
    lyssnare.mousedown({ clientX: 10 });
    document.activeElement = falt;
    lyssnare.focus?.();
    lyssnare.click({ clientX: slappt });
    if (skrivet) falt.value = skrivet;
    await new Promise(r => setTimeout(r, 5));
    return handelser.length;
  };
  const [forsta, inne, dragning, hunnit] = [await klick(null), await klick(falt), await klick(null, 40), await klick(null, 10, '5')];
  lyssnare.wheel();
  provar('sifferfalten: klicket in i faltet markerar talet, men inte over nagot som hunnit skrivas', () => assert.deepEqual([forsta, hunnit], [1, 0]));
  provar('sifferfalten: klick i ett falt man redan star i, och en dragning, behaller markoren', () => assert.deepEqual([inne, dragning], [0, 0]));
  provar('sifferfalten: aterfatt fokus (fonsterbyte) markerar inget', () => assert.equal(lyssnare.focus, undefined));
  provar('sifferfalten: hjulet slapper fokus i stallet for att andra talet', () => assert.equal(handelser.at(-1), 'slappt'));
}

provar('att vanta 5 ar kostar slutvardet minus slutvardet for 5 ar kortare tid', () => {
  const s = { engangsinsattning: 10000, manadssparande: 2000, ar: 30, raknesats: 0.07 };
  const facit = rantaPaRanta(s).slutvarde - rantaPaRanta({ ...s, ar: 25 }).slutvarde;
  assert.equal(kostnadAttVanta(s), facit);
  assert.ok(facit > 700000 && facit < 900000, `fick ${facit}`);
  assert.equal(kostnadAttVanta({ ...s, ar: 10 }, 3), rantaPaRanta({ ...s, ar: 10 }).slutvarde - rantaPaRanta({ ...s, ar: 7 }).slutvarde);
  // Raden doljs nar spartiden ar 5 ar eller kortare: da finns inget att jamfora med.
  assert.throws(() => kostnadAttVanta({ ...s, ar: 5 }), RangeError);
  assert.throws(() => kostnadAttVanta({ ...s, ar: 3 }), RangeError);
});

provar('manadsbeloppet for 1 miljon ger 1 miljon nar det stoppas tillbaka', () => {
  for (const s of [
    { engangsinsattning: 0, ar: 30, raknesats: 0.07 },
    { engangsinsattning: 50000, ar: 12.5, raknesats: 0.04 },
    { engangsinsattning: 0, ar: 20, raknesats: 0 },
  ]) {
    const manadssparande = manadsbeloppForMal(1e6, s);
    assert.ok(manadssparande > 0);
    assert.ok(Math.abs(rantaPaRanta({ ...s, manadssparande }).slutvarde - 1e6) < 1e-3, JSON.stringify(s));
  }
  assert.equal(Math.round(manadsbeloppForMal(1e6, { engangsinsattning: 0, ar: 20, raknesats: 0 }) * 100), 416667);
  // Engangsbeloppet racker redan: inget att spara, och raden doljs.
  assert.equal(manadsbeloppForMal(1e6, { engangsinsattning: 2e6, ar: 10, raknesats: 0.07 }), 0);
  assert.throws(() => manadsbeloppForMal(1e6, { engangsinsattning: 0, ar: 0, raknesats: 0.07 }), RangeError);
});

provar('kurvans sista punkt ar slutvardet, forsta ar engangsbeloppet i dag', () => {
  const s = { engangsinsattning: 10000, manadssparande: 2000, ar: 30, raknesats: 0.07 };
  const p = vardePerAr(s);
  assert.equal(p.length, 31);
  assert.deepEqual(p[0], { ar: 0, varde: 10000, insatt: 10000 });
  for (const i of [7, 30]) {
    const r = rantaPaRanta({ ...s, ar: i });
    assert.equal(p[i].insatt, 10000 + 2000 * 12 * i);
    assert.equal(p[i].varde - p[i].insatt, r.avkastning);
  }
  assert.equal(p.at(-1).ar, 30);
  assert.equal(p.at(-1).varde, rantaPaRanta(s).slutvarde);
  assert.equal(p[7].varde, rantaPaRanta({ ...s, ar: 7 }).slutvarde);
  // Halva ar och orimligt manga ar: sista punkten ar fortfarande slutvardet, och hogst 100 punkter.
  const halv = vardePerAr({ ...s, ar: 2.5 });
  assert.equal(halv.length, 4);
  assert.equal(halv.at(-1).varde, rantaPaRanta({ ...s, ar: 2.5 }).slutvarde);
  const lang = vardePerAr({ ...s, ar: 1e6 });
  assert.equal(lang.length, 101);
  assert.equal(lang.at(-1).ar, 1e6);
  assert.throws(() => vardePerAr({ ...s, ar: NaN }), RangeError);
});

provar('standardscenariot passerar 1 miljon efter knappt 20 ar', () => {
  const p = vardePerAr({ engangsinsattning: 0, manadssparande: 2000, ar: 30, raknesats: 0.07 });
  const ar = arTillMal(p, 1e6);
  assert.ok(ar > 19 && ar < 20, `fick ${ar}`);
  assert.equal(arTillMal([{ ar: 0, varde: 0 }, { ar: 1, varde: 100 }, { ar: 2, varde: 300 }], 200), 1.5);
  assert.equal(arTillMal([{ ar: 0, varde: 0 }, { ar: 1, varde: 100 }, { ar: 2, varde: 100 }], 100), 1, 'exakt pa malet');
  assert.equal(arTillMal(p, 1e9), null, 'malet nas aldrig');
  assert.equal(arTillMal([{ ar: 0, varde: 2e6 }, { ar: 1, varde: 3e6 }], 1e6), null, 'redan over malet i dag');
});

provar('etapper: standardscenariot tar 12,97, 6,80, 4,64 och 3,53 ar per 500 000 kr', () => {
  const e = etapper({ engangsinsattning: 0, manadssparande: 2000, ar: 30, raknesats: 0.07 });
  assert.deepEqual(e.map(x => [x.fran, x.till]), [[0, 5e5], [5e5, 1e6], [1e6, 1.5e6], [1.5e6, 2e6]]);
  assert.deepEqual(e.map(x => x.ar.toFixed(2)), ['12.97', '6.80', '4.64', '3.53']);
});

provar('etapper: 3 till 7 steg, allt kortare, och rantaPaRanta passerar varje grans i samma manad', () => {
  for (const engangsinsattning of [0, 50000, 1234567, 1e7]) for (const manadssparande of [0, 500, 2000, 100000]) for (const ar of [1, 2.5, 10, 30, 60]) for (const raknesats of [0.005, 0.03, 0.07, 0.15]) {
    const s = { engangsinsattning, manadssparande, ar, raknesats }, e = etapper(s), vid = JSON.stringify(s);
    if (e === null) { assert.ok(rantaPaRanta(s).slutvarde - engangsinsattning < 1000, vid); continue; }
    assert.ok(e.length >= 3 && e.length <= 7, vid);
    assert.equal(e[0].fran, engangsinsattning);
    let tid = 0;
    e.forEach((x, i) => {
      if (i) { assert.ok(x.ar < e[i - 1].ar, vid); assert.equal(x.fran, e[i - 1].till); }
      tid += x.ar;
      const varde = manad => manad < 1 ? engangsinsattning : rantaPaRanta({ ...s, ar: manad / 12 }).slutvarde;
      // En tusendels manad i marginal: gransen kan ligga exakt pa ett manadsskifte.
      assert.ok(varde(Math.floor(tid * 12 - 1e-3)) < x.till && varde(Math.ceil(tid * 12 + 1e-3)) > x.till, vid);
    });
    assert.ok(tid <= ar + 1e-9, vid);
    const kvar = rantaPaRanta(s).slutvarde - e.at(-1).till;
    assert.ok(kvar >= 0 && kvar < e[0].till - e[0].fran, `${vid}: ett helt steg saknas`);
  }
});

provar('etapper: null utan avkastning, utan pengar och vid oandligt varde, och kastar som rantaPaRanta', () => {
  const s = { engangsinsattning: 0, manadssparande: 2000, ar: 30, raknesats: 0.07 };
  for (const andrat of [{ raknesats: 0 }, { raknesats: -0.05, engangsinsattning: 1000 }, { manadssparande: 0 }, { ar: 1e8 }]) assert.equal(etapper({ ...s, ...andrat }), null, JSON.stringify(andrat));
  assert.throws(() => etapper({ ...s, ar: NaN }), RangeError);
});

provar('skillnader: tva scenarier i hela kronor, i fast ordning, och eget plus ranta ar hela skillnaden', () => {
  const tal = (...s) => skillnader(Object.fromEntries(['manadssparande', 'engangsinsattning', 'ar', 'raknesats'].map((k, i) => [k, s[i]])));
  const hela = e => e.map(x => [x.id, ...[x.mer, x.insatt, x.ranta].map(Math.round)]);
  assert.deepEqual(hela(tal(2000, 0, 30, 0.07)), [['manad', 588032, 180000, 408032], ['engang', 380613, 50000, 330613], ['ar', 1090051, 120000, 970051]]);
  assert.deepEqual(hela(tal(5000, 400000, 10, 0.05)), [['manad', 77496, 60000, 17496], ['engang', 81445, 50000, 31445], ['ar', 734571, 300000, 434571]]);
  for (const s of [[2000, 0, 30, 0.07], [0, 100000, 2.5, 0.04], [500, 0, 60, 0.15], [3000, 1000, 1, 0]]) for (const x of tal(...s)) {
    assert.ok(Math.abs(x.insatt + x.ranta - x.mer) < 1e-3, `${s} ${x.id}`);
    assert.ok(s[3] > 0 ? x.ranta > 0 : Math.abs(x.ranta) < 1e-6, `${s} ${x.id}`);
  }
  assert.equal(tal(0, 100000, 10, 0.05)[2].insatt, 0, '5 ar till utan manadssparande: inget eget');
  assert.throws(() => tal(2000, 0, NaN, 0.07), RangeError);
});

provar('borsfall: samma slutvarde, forlust och atertagen tid som en egen loop manad for manad', () => {
  for (const [engangsinsattning, manadssparande, ar, raknesats] of [[0, 2000, 30, 0.07], [50000, 500, 10, 0.05], [100000, 0, 40, 0.07], [0, 1000, 3, 0], [20000, 3000, 7.5, 0.1], [0, 2000, 3.5, 0.07], [0, 2000, 150, 0.03]]) {
    const s = { engangsinsattning, manadssparande, ar, raknesats }, n = Math.min(Math.ceil(ar), 100), t = (1 + raknesats) ** (1 / 12) - 1;
    const loop = fallManad => { let k = engangsinsattning, fore; for (let m = 1; m <= Math.round(ar * 12); m++) { k = (k + manadssparande) * (1 + t); if (m === fallManad) { fore = k; k /= 2; } } return { slut: k, fore }; };
    const fall = borsfall(s), nara = (a, b) => assert.ok(Math.abs(a - b) <= 1e-7 * Math.max(1, b), `${JSON.stringify(s)}: ${a} mot ${b}`);
    assert.deepEqual(fall.map(f => f.ar), [Math.round(n / 6), Math.round(n / 2), n].map(k => ar * k / n));
    for (const f of fall) {
      const facit = loop(Math.round(f.ar * 12));
      nara(f.fore, facit.fore); nara(f.efter, facit.fore / 2); nara(f.slut, facit.slut); nara(f.mindre, loop(0).slut - facit.slut);
      assert.equal(f.punkter.length, n + 1);
      assert.equal(f.punkter.at(-1).varde, f.slut);
      if (f.tillbaka === null) continue;
      const vid = m => rantaPaRanta({ ...f.sedan, ar: m / 12 }).slutvarde, manad = Math.ceil(f.tillbaka * 12 - 1e-6);
      assert.ok(vid(manad) >= f.fore * (1 - 1e-9) && (manad === 1 || vid(manad - 1) < f.fore), `tillbaka ${f.tillbaka}`);
    }
    const [a, b, c] = fall.map(f => f.mindre);
    if (manadssparande) assert.ok(a < b && b < c, `${a} ${b} ${c}`); else { nara(a, b); nara(b, c); }
  }
});

provar('borsfall: null under tre ar och nar vardet aldrig kommer tillbaka, kastar som rantaPaRanta', () => {
  const s = { engangsinsattning: 1000, manadssparande: 0, ar: 3, raknesats: 0 };
  assert.deepEqual(borsfall(s).map(f => [f.ar, f.tillbaka]), [[1, null], [2, null], [3, null]]);
  assert.equal(borsfall({ ...s, ar: 2 }), null);
  assert.equal(borsfall({ ...s, ar: 1 }), null);
  assert.throws(() => borsfall({ ...s, ar: 0 }), RangeError);
  assert.throws(() => borsfall({ ...s, engangsinsattning: 0 }), RangeError);
});

provar('sparstopp: standardscenariot och ett med engangsbelopp', () => {
  const s = { engangsinsattning: 0, manadssparande: 2000, ar: 30, raknesats: 0.07 };
  assert.deepEqual(sparstopp(s).map(a => [a.id, a.ar, Math.round(a.slut), Math.round(a.andel * 100), a.insatt]),
    [['stopp1', 5, 777191, 33, 120000], ['stopp2', 10, 1331318, 57, 240000], ['stopp3', 20, 2008092, 85, 480000]]);
  const b = sparstopp({ engangsinsattning: 400000, manadssparande: 5000, ar: 10, raknesats: 0.05 })[1];
  assert.deepEqual([b.ar, Math.round(b.slut), Math.round(b.andel * 100), b.insatt], [3, 924865, 65, 580000]);
  for (const [ar, ...facit] of [[5, 1, 2, 3], [10, 2, 3, 7], [40, 7, 13, 27]]) assert.deepEqual(sparstopp({ ...s, ar }).map(a => a.ar), facit);
});

provar('sparstopp: varje punkt ar samma som en egen loop manad for manad, och insatt ligger still efter stoppet', () => {
  for (const [engangsinsattning, manadssparande, ar, raknesats] of [[0, 2000, 30, 0.07], [50000, 500, 10, 0.05], [400000, 5000, 10, 0.05], [0, 1000, 5, 0.001], [20000, 3000, 7.5, 0.1], [0, 2000, 150, 0.03], [10000000, 100000, 60, 0.15]]) {
    const s = { engangsinsattning, manadssparande, ar, raknesats }, t = (1 + raknesats) ** (1 / 12), fryst = JSON.stringify(s), utan = vardePerAr(s);
    const loop = (tid, stopp) => { let varde = engangsinsattning, insatt = engangsinsattning; for (let m = 1; m <= Math.round(tid * 12); m++) { if (m <= Math.round(stopp * 12)) { varde += manadssparande; insatt += manadssparande; } varde *= t; } return { varde, insatt }; };
    const nara = (a, b) => assert.ok(Math.abs(a - b) <= 1e-7 * Math.max(1, b), `${fryst}: ${a} mot ${b}`);
    let forra = 0;
    for (const a of sparstopp(s)) {
      a.punkter.forEach((q, i) => { const facit = loop(q.ar, a.ar); assert.equal(q.ar, utan[i].ar); nara(q.varde, facit.varde); nara(q.insatt, facit.insatt); });
      nara(a.fore, loop(a.ar, a.ar).varde); nara(a.slut, loop(ar, a.ar).varde); nara(a.andel, loop(ar, a.ar).varde / loop(ar, ar).varde); nara(a.insatt, loop(ar, a.ar).insatt);
      assert.deepEqual(a.sedan, { ...s, engangsinsattning: a.fore, manadssparande: 0 });
      assert.ok(a.andel > forra && a.andel < 1, `${fryst}: ${a.andel}`);
      forra = a.andel;
    }
    assert.equal(JSON.stringify(s), fryst);
  }
});

provar('sparstopp: null utan tre olika ar, utan rantan eller sparandet och vid oandligt varde, kastar som rantaPaRanta', () => {
  const s = { engangsinsattning: 1000, manadssparande: 100, ar: 5, raknesats: 0.05 };
  assert.equal(sparstopp(s).length, 3);
  assert.equal(sparstopp({ ...s, ar: 4.1 }).length, 3);
  for (const falt of [{ ar: 4 }, { ar: 1 }, { raknesats: 0 }, { raknesats: -0.05 }, { manadssparande: 0 }, { ar: 1e8 }]) assert.equal(sparstopp({ ...s, ...falt }), null, JSON.stringify(falt));
  for (const falt of [{ ar: 0 }, { ar: NaN }, { manadssparande: NaN, ar: -1 }, { engangsinsattning: -1 }]) assert.throws(() => sparstopp({ ...s, ...falt }), RangeError, JSON.stringify(falt));
  assert.equal(sparstopp({ ...s, manadssparande: NaN }), null);
});

provar('eget mal: tiden till beloppet, 0 nar det redan finns och null nar det aldrig nas', () => {
  const efter = (mal, manadssparande, engangsinsattning, raknesats) => arTillBelopp(mal, { engangsinsattning, manadssparande, ar: 30, raknesats });
  for (const [facit, ...tal] of [
    ['19.7748', 1e6, 2000, 0, 0.07], ['12.9739', 5e5, 2000, 0, 0.07], ['40.0802', 5e6, 2000, 0, 0.07],
    ['6.4162', 1e6, 5000, 400000, 0.05], ['41.6667', 1e6, 2000, 0, 0], ['4.6990', 1e5, 2000, 0, -0.05],
  ]) assert.equal(efter(...tal).toFixed(4), facit, String(tal));
  assert.equal(efter(4e5, 2000, 400000, 0.07), 0, 'exakt engangsbeloppet');
  assert.equal(efter(1e5, 0, 400000, -0.05), 0, 'mer an malet redan i dag');
  for (const tal of [[1e6, 2000, 0, -0.05], [1e6, 0, 0, 0.07], [1e6, 0, 500000, -0.05], [1e6, 0, 500000, 0], [1e6, 1000, 500000, -0.05]]) assert.equal(efter(...tal), null, String(tal));
  for (const mal of [0, -1, NaN, Infinity]) assert.throws(() => efter(mal, 2000, 0, 0.07), RangeError, String(mal));
  assert.throws(() => arTillBelopp(1e6, { engangsinsattning: 0, manadssparande: 2000, ar: NaN, raknesats: 0.07 }), RangeError);
});

provar('eget mal: rantaPaRanta ar under malet manaden fore och over det manaden efter, eller aldrig dar', () => {
  let nadda = 0;
  for (const engangsinsattning of [0, 50000, 1234567]) for (const manadssparande of [0, 500, 2000, 100000]) for (const raknesats of [-0.05, 0, 0.005, 0.07, 0.15]) for (const mal of [1000, 1e5, 1e6, 1e8]) {
    const s = { engangsinsattning, manadssparande, ar: 30, raknesats }, ar = arTillBelopp(mal, s), vid = `${mal} ${JSON.stringify(s)}`;
    const varde = manad => manad < 1 ? engangsinsattning : rantaPaRanta({ ...s, ar: manad / 12 }).slutvarde;
    if (ar === 0) assert.ok(engangsinsattning >= mal, vid);
    else if (ar === null) for (const tid of [1, 30, 1000]) assert.ok(varde(tid * 12) < mal, vid);
    else {
      nadda++;
      assert.ok(varde(Math.floor(ar * 12 - 1e-3)) < mal && varde(Math.ceil(ar * 12 + 1e-3)) > mal, vid);
    }
  }
  assert.ok(nadda > 100, String(nadda));
});

provar('nar rantan gett mer an det insatta, och null nar det inte sker', () => {
  const efter = (engangsinsattning, manadssparande, ar, raknesats) => arTillRantanStorst(vardePerAr({ engangsinsattning, manadssparande, ar, raknesats }));
  assert.equal(efter(0, 2000, 30, 0.07).toFixed(2), '18.49');
  assert.equal(efter(100000, 0, 30, 0.07).toFixed(2), '10.24');
  assert.equal(efter(0, 2000, 30, 0.15).toFixed(2), '8.92');
  for (const s of [[0, 2000, 15, 0.07], [0, 2000, 30, 0], [0, 2000, 30, -0.05], [0, 0, 30, 0.07]]) assert.equal(efter(...s), null, String(s));
});

provar('ISK-skatt: Handelsbankens rakneexempel for 2026', () => {
  // handelsbanken.se, "Sa beraknas skatt pa ett investeringssparkonto", last 2026-12-03:
  // kvartalsvarden 100 000, 150 000, 200 000, 250 000 och insattningar 50 000 ger kapitalunderlag 187 500 kr och 0 kr i skatt.
  assert.equal(iskSkatt([100000, 150000, 200000, 250000], 50000, ISK_2026), 0);
  // Samma sida: 1,065 % pa kapital over 300 000 kr. Underlag 500 000 kr ger 200 000 x 1,065 % = 2 130 kr.
  assert.ok(Math.abs(iskSkatt([500000, 500000, 500000, 500000], 0, ISK_2026) - 2130) < 1e-6);
  assert.ok(Math.abs(iskSkatt([400000, 400000, 400000, 400000], 400000, ISK_2026) - 2130) < 1e-6, 'insattningar raknas in');
  assert.equal(iskSkatt([300000, 300000, 300000, 300000], 0, ISK_2026), 0, 'exakt pa gransen');
});

provar('efter skatt och inflation: utan skatt och inflation ar det slutvardet', () => {
  const s = { engangsinsattning: 10000, manadssparande: 2000, ar: 30, raknesats: 0.07 };
  const utan = { skattefritt: Infinity, skattesats: 0 };
  const slut = rantaPaRanta(s).slutvarde;
  assert.ok(Math.abs(efterSkattOchInflation(s, utan, 0) - slut) < 1e-3);
  assert.ok(Math.abs(efterSkattOchInflation(s, utan, 0.02) - slut / 1.02 ** 30) < 1e-3, 'bara inflation');
  assert.ok(Math.abs(efterSkattOchInflation({ ...s, ar: 2.5 }, utan, 0) - rantaPaRanta({ ...s, ar: 2.5 }).slutvarde) < 1e-6, 'halva ar');
  // Under 300 000 kr hela tiden: ingen skatt.
  const liten = { engangsinsattning: 0, manadssparande: 500, ar: 10, raknesats: 0.07 };
  assert.ok(Math.abs(efterSkattOchInflation(liten, ISK_2026, 0) - rantaPaRanta(liten).slutvarde) < 1e-6);
});

provar('efter skatt och inflation: ett ar med 1 miljon kr ger 7 455 kr i skatt', () => {
  // Engangsbelopp 1 000 000 kr, 0 % avkastning, 1 ar: kvartal 0 + 3 x 1 000 000, insattning 1 000 000,
  // underlag 1 000 000, skatt (1 000 000 - 300 000) x 1,065 % = 7 455 kr.
  const s = { engangsinsattning: 1e6, manadssparande: 0, ar: 1, raknesats: 0 };
  assert.ok(Math.abs(efterSkattOchInflation(s, ISK_2026, 0) - (1e6 - 7455)) < 1e-6);
  assert.ok(Math.abs(efterSkattOchInflation(s, ISK_2026, INFLATION) - (1e6 - 7455) / 1.02) < 1e-6);
  // Skatten dras varje ar, inte bara det sista.
  assert.ok(efterSkattOchInflation({ ...s, ar: 2 }, ISK_2026, 0) < 1e6 - 2 * 7300);
  // Ett paborjat ar beskattas ocksa: 1,5 ar har tva kvartalsvarden kvar, underlaget blir halva vardet.
  const efterEttAr = 1e6 - 7455;
  assert.ok(Math.abs(efterSkattOchInflation({ ...s, ar: 1.5 }, ISK_2026, 0) - (efterEttAr - (efterEttAr / 2 - 300000) * 0.01065)) < 1e-6);
  assert.ok(efterSkattOchInflation({ ...s, ar: 200 }, ISK_2026, 0) > 0, 'exakt 200 ar raknas');
  assert.throws(() => efterSkattOchInflation({ ...s, ar: 201 }, ISK_2026, 0), RangeError);
  assert.throws(() => efterSkattOchInflation({ ...s, ar: 0 }, ISK_2026, 0), RangeError);
  // Under en halv manad ar det noll manader: forut 0 kr fast rutan visade engangsbeloppet.
  const kort = { engangsinsattning: 100000, manadssparande: 2000, ar: 0.01, raknesats: 0.07 };
  assert.ok(Math.abs(efterSkattOchInflation(kort, ISK_2026, 0) - rantaPaRanta(kort).slutvarde) < 1e-6);
  assert.ok(Math.abs(efterSkattOchInflation(kort, ISK_2026, 0.02) - 100000 / 1.02 ** 0.01) < 1e-6, 'inflation aven under en manad');
});

provar('sortering: kronor som tal, streck sist, ETF-gruppernas rubrikrader star kvar', () => {
  // Utan "kr" i numberOf jamfordes "55 556 kr" med "3 000 000 kr" som text och 3 miljoner hamnade forst.
  assert.equal(numberOf(kronor(3000000)), 3000000);
  assert.equal(numberOf('0,22 %'), 0.22);
  assert.equal(numberOf('33 länder'), null);
  assert.equal(cellValue({ dataset: {}, querySelector: () => null, textContent: ' – ' }), '');
  const rad = (...celler) => ({ cells: celler.map(t => ({ dataset: {}, querySelector: () => null, textContent: t })), hasAttribute: () => false });
  const grupp = { cells: [], hasAttribute: a => a === 'data-sort-divider' };
  const [a, b, c, d] = [rad(kronor(55556)), rad(kronor(3000000)), rad('–'), rad(kronor(1))];
  assert.deepEqual(orderedRows([grupp, a, b, c, grupp, d], 0, 1), [grupp, a, b, c, grupp, d]);
  assert.deepEqual(orderedRows([grupp, a, b, c, grupp, d], 0, -1), [grupp, b, a, c, grupp, d]);
});

provar('sidorna: "säljs ej" sorteras som tomt, och webblasaren fyller inte i falten sjalv', () => {
  for (const [sida, antal] of [['index.html', 6], ['etf-belaning.html', 1]]) {
    const html = readFileSync(new URL(sida, import.meta.url), 'utf8');
    const celler = html.match(/<td[^>]*>[^<]*(<span[^>]*>)?säljs ej/g) ?? [];
    assert.ok(celler.length > 0 && celler.every(c => c.includes('data-sort-value=""')), `${sida}: ${celler}`);
    const falt = html.match(/<input [^>]*>/g);
    assert.equal(falt.length, antal);
    assert.ok(falt.every(f => f.includes('autocomplete="off"')), sida);
  }
});

console.log(fel === 0 ? '\nAlla kontroller gick igenom.' : `\n${fel} kontroll(er) misslyckades.`);
process.exit(fel === 0 ? 0 : 1);
