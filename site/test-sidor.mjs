// Kor sidornas egna skript mot en minimal latsas-DOM: ett bytt id, en trasig import eller en
// felkopplad ruta gav forut grona tester och en publicerad sida med bara streck.
// Inga siffror star har: facit raknas ur data.js. Kors med: node test-sidor.mjs

import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { rantaPaRanta, kronor, procent, efterSkattOchInflation, etapper, skillnader } from './avgifter.js';
import { maxLan } from './belaning.js';
import { BELANING, BELANINGSVARDE, ETFER, FONDER, ROBOTAR, INFLATION } from './data.js';
import * as data from './data.js';
import { initSortable, sortable } from './sortera.js';

// Namnet bar arets siffror (ISK_2026) och byts varje ar: testet ska folja med.
const [ISK_NAMN, ISK] = Object.entries(data).find(([namn]) => namn.startsWith('ISK_'));

let fel = 0;
function provar(namn, fn) {
  try { fn(); console.log(`  ok   ${namn}`); }
  catch (e) { fel++; console.log(`  FEL  ${namn}\n       ${e.message.split('\n')[0]}`); }
}

const FACIT = readFileSync(new URL('grind.js', import.meta.url), 'utf8').match(/FACIT = '(\w+)'/)[1];

/** Kor sidans modul. Kastar om skriptet fragar efter ett id som inte finns i sidan. */
async function oppna(sida, sok = '', sparat = {}) {
  const html = readFileSync(new URL(sida, import.meta.url), 'utf8');
  const ider = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
  const element = {}, lager = new Map(Object.entries({ 'grind-oppen': FACIT, ...sparat }));
  const nytt = () => ({ textContent: '', innerHTML: '', value: '', hidden: true, style: {}, lyssnare: {}, attr: {}, setAttribute(n, v) { this.attr[n] = v; }, addEventListener(typ, fn) { this.lyssnare[typ] = fn; },
    getBoundingClientRect: () => ({ left: 0, width: 300 }), setPointerCapture(id) { this.fangad = id; }, focus() {} });
  const id = i => { assert.ok(ider.has(i), `${sida} saknar id="${i}"`); return element[i] ??= nytt(); };
  globalThis.localStorage = { getItem: k => lager.get(k) ?? null, setItem: (k, v) => lager.set(k, v) };
  globalThis.location = { search: sok, hash: '' };
  globalThis.history = { replaceState() {} };
  globalThis.addEventListener = () => {};
  globalThis.scrollBy = () => {};
  globalThis.document = {
    documentElement: { dataset: {}, classList: { remove() {} } },
    getElementById: id, querySelector: () => null, querySelectorAll: () => [], addEventListener() {},
  };
  let klar = false;
  globalThis.sidanKlar = () => { klar = true; };
  const skript = html.match(/<script type="module"[^>]*>([\s\S]*?)<\/script>/)[1]
    .replace(/from '\.\/([^']+)'/g, (_, f) => `from '${new URL(f, import.meta.url)}'`);
  // Texten sist gor varje oppning till en egen modul, annars kors skriptet bara en gang.
  await import(`data:text/javascript,${encodeURIComponent(`${skript}\n// ${Math.random()}`)}`);
  assert.ok(klar, `${sida}: sidanKlar() kordes aldrig`);
  return { text: i => id(i).textContent, html: i => id(i).innerHTML, dold: i => id(i).hidden, attr: (i, n) => id(i).attr[n], fangad: i => id(i).fangad, lager,
    pekare: (i, typ, clientX) => id(i).lyssnare[typ]({ clientX, pointerId: 7 }),
    klicka: i => id(i).lyssnare.click(),
    skriv: (i, v) => { id(i).value = v; id(i).lyssnare.input(); } };
}
const rader = (html, markor = '<tr') => html.split(markor).length - 1;

for (const sida of ['index.html', 'etf-belaning.html', 'forskning.html']) {
  let kastat = null;
  try { await oppna(sida); } catch (e) { kastat = e; }
  provar(`${sida}: skriptet kor klart`, () => { if (kastat) throw kastat; });
}

try {
  const s = await oppna('index.html', '?manad=3000&engang=50000&ar=20&sats=6');
  const scenario = { engangsinsattning: 50000, manadssparande: 3000, ar: 20, raknesats: 0.06 };
  provar('startsidan: varje ruta visar sitt eget tal', () => {
    const r = rantaPaRanta(scenario);
    assert.deepEqual(['res-insatt', 'res-ranta', 'res-slut', 'res-ar'].map(s.text), [kronor(r.insatt), kronor(r.avkastning), kronor(r.slutvarde), '20']);
    assert.equal(s.text('res-netto'), kronor(Math.round(efterSkattOchInflation(scenario, ISK, INFLATION) / 1000) * 1000));
    assert.deepEqual(['kurva', 'rad-vanta', 'mal-ruta', 'rad-netto'].map(s.dold), [false, false, false, false]);
  });
  provar('startsidan: en rad per fond och robot, med plattformens avgift ovanpa fondens', () => {
    assert.equal(rader(s.html('fondrader')), FONDER.length);
    assert.equal(rader(s.html('robotrader')), ROBOTAR.length);
    const f = FONDER.find(f => f.kop.savr?.tak), rad = s.html('fondrader').split('<tr').find(r => r.includes(f.isin));
    assert.ok(rad.includes(`högst</span> ${procent(f.arligAvgift + f.kop.savr.plattform)}`), rad);
  });
  const avlast = ar => { const r = rantaPaRanta({ ...scenario, ar }); return [`Efter ${ar} år`, kronor(r.slutvarde), kronor(r.insatt), kronor(r.avkastning)].map(t => t.replace(/ år$/, '\u00a0år')); };
  const visat = () => ['kurv-ar', 'kurv-varde', 'kurv-du', 'kurv-gav'].map(s.text);
  provar('startsidan: kurvan visar slutaret forst, sedan det ar man valjer', () => {
    assert.deepEqual(visat(), avlast(20));
    assert.deepEqual(['kurv-varde', 'kurv-du', 'kurv-gav'].map(s.text), ['res-slut', 'res-insatt', 'res-ranta'].map(s.text));
    s.skriv('kurv-val', '7');
    assert.deepEqual(visat(), avlast(7));
    assert.ok(avlast(7).every(t => s.attr('kurv-val', 'aria-valuetext').includes(t)));
    s.skriv('kurv-val', '0');
    assert.deepEqual(visat(), ['I dag', kronor(50000), kronor(50000), kronor(0)]);
  });
  provar('startsidan: ett svep som rullar sidan andrar inte valt ar, ett drag foljer med utanfor kanten', () => {
    s.skriv('kurv-val', '7');
    s.pekare('kurv-ram', 'pointerdown', 150);
    s.pekare('kurv-ram', 'pointermove', 150);
    assert.deepEqual(visat(), avlast(10));
    s.pekare('kurv-ram', 'pointercancel', 0);
    assert.deepEqual(visat(), avlast(7));
    assert.equal(s.fangad('kurv-ram'), 7);
    s.pekare('kurv-ram', 'pointermove', 900);
    assert.deepEqual(visat(), avlast(20));
  });
  provar('startsidan: en stapel per steg, fran engangsbeloppet, kortare for varje rad', () => {
    assert.equal(s.dold('etapper'), false);
    const steg = etapper(scenario), html = s.html('etapp-lista'), bredd = [...html.matchAll(/width:([\d.]+)%/g)].map(m => Number(m[1]));
    assert.equal(rader(html, '<li'), steg.length);
    assert.ok(html.startsWith(`<li><span>50\u00a0000 till ${kronor(steg[0].till)}</span>`), html);
    assert.ok(bredd[0] === 100 && bredd.every((b, i) => i === 0 || b < bredd[i - 1]), String(bredd));
    assert.ok(s.text('etapp-text').startsWith(`De första ${kronor(steg[0].till - 50000)} i ökning tar `), s.text('etapp-text'));
  });
  s.skriv('ar', '4');
  provar('startsidan: ett andrat falt gar tillbaka till slutaret i kurvan', () => assert.deepEqual(visat(), avlast(4)));
  provar('startsidan: 4 ar raknas om, sparas, och raden om att vanta 5 ar doljs', () => {
    assert.equal(s.text('res-slut'), kronor(rantaPaRanta({ ...scenario, ar: 4 }).slutvarde));
    assert.equal(s.dold('rad-vanta'), true);
    assert.equal(JSON.parse(s.lager.get('ranta')).ar, 4);
  });
  s.skriv('ar', '');
  provar('startsidan: tomt falt ger streck, doljer kurvan och skriver inte over det sparade', () => {
    assert.deepEqual(['res-insatt', 'res-ranta', 'res-slut', 'res-ar'].map(s.text), ['–', '–', '–', '–']);
    assert.deepEqual(['kurva', 'etapper', 'rad-vanta', 'mal-ruta', 'rad-netto'].map(s.dold), [true, true, true, true, true]);
    assert.equal(JSON.parse(s.lager.get('ranta')).ar, 4);
  });

  const standard = await oppna('index.html');
  provar('startsidan: staplarnas mening, och dolda nar varje steg tar lika lang tid', () => {
    assert.equal(standard.text('etapp-text').replaceAll('\u00a0', ' '), 'De första 500 000 kr tar 13 år, de fjärde bara 3,5 år.');
    standard.skriv('ar', '1');
    assert.deepEqual(['kurva', 'etapper'].map(standard.dold), [false, true]);
    standard.skriv('ar', '30');
    assert.equal(standard.dold('etapper'), false);
    standard.skriv('sats', '0');
    assert.equal(standard.dold('etapper'), true);
  });

  provar('startsidan: staplarna doljs nar sista steget tar mer an halften sa lang tid som det forsta', () => {
    for (const [manad, engang, ar, sats, dold] of [[2000, 0, 30, 7, false], [2000, 0, 15, 7, false], [2000, 0, 10, 7, true], [5000, 400000, 10, 5, true], [5000, 0, 10, 5, true]]) {
      Object.entries({ manad, engang, ar, sats }).forEach(([f, v]) => standard.skriv(f, String(v)));
      assert.equal(standard.dold('etapper'), dold, `${manad}/${engang}/${ar}/${sats}`);
    }
  });

  const malsvar = m => m.dold('mal-ruta') ? null : [['mal-fore', 'mal-tal', 'mal-efter'], ...m.dold('mal-manad') ? [] : [['mal-manad-text', 'mal-manad-tal']]].map(d => d.map(m.text).join('').replaceAll('\u00a0', ' '));
  provar('startsidan: svaret pa det egna malet i varje lage', () => {
    for (const [falt, ...facit] of [
      [{}, 'Med 7 % om året når du 1 000 000 kr efter 19,8 år.', 'På 30 år räcker det med ungefär 850 kr/mån'],
      [{ mal: 5e6 }, 'Med 7 % om året når du 5 000 000 kr först efter 40,1 år.', 'För att nå dit på 30 år behöver du spara ungefär 4 250 kr/mån'],
      [{ mal: 2360000 }, 'Med 7 % om året når du 2 360 000 kr strax efter 30 år.', 'För att nå dit på 30 år behöver du spara ungefär 2 010 kr/mån'],
      [{ manad: 10, sats: 2.5, mal: 1e6 }, 'Med 2,5 % om året tar det mer än 100 år att nå 1 000 000 kr.', 'För att nå dit på 30 år behöver du spara ungefär 1 870 kr/mån'],
      [{ sats: -5 }, 'Med de här talen når du inte 1 000 000 kr.', 'För att nå dit på 30 år behöver du spara ungefär 5 450 kr/mån'],
      [{ manad: 0 }, 'Med de här talen når du inte 1 000 000 kr.', 'För att nå dit på 30 år behöver du spara ungefär 850 kr/mån'],
      [{ engang: 1e6 }, 'Du har redan 1 000 000 kr.'],
      [{ engang: 1e6, manad: 0, sats: -5 }, 'Du har redan 1 000 000 kr.'],
      [{ engang: 999999 }, 'Med 7 % om året når du 1 000 000 kr efter mindre än en månad.'],
      [{ ar: 1e8 }, 'Med 7 % om året når du 1 000 000 kr efter 19,8 år.'],
    ]) {
      Object.entries({ manad: 2000, engang: 0, ar: 30, sats: 7, mal: 1e6, ...falt }).forEach(([f, v]) => standard.skriv(f, String(v)));
      assert.deepEqual(malsvar(standard), facit, JSON.stringify(falt));
    }
  });
  provar('startsidan: slutvardet som mal nas pa slutaret, med pricken langst till hoger', () => {
    Object.entries({ manad: 2000, engang: 0, ar: 30, sats: 7, mal: Math.round(rantaPaRanta({ engangsinsattning: 0, manadssparande: 2000, ar: 30, raknesats: 0.07 }).slutvarde) }).forEach(([f, v]) => standard.skriv(f, String(v)));
    assert.ok(malsvar(standard)[0].endsWith(' kr efter 30 år.'), malsvar(standard)[0]);
    assert.equal(standard.dold('kurv-mal'), false);
  });
  provar('startsidan: tomt, noll och negativt mal doljer bara svaret och pricken', () => {
    const rutor = () => ['res-insatt', 'res-ranta', 'res-slut', 'res-netto', 'kurv-varde'].map(standard.text), fore = rutor(), sparat = standard.lager.get('ranta');
    standard.skriv('mal', '');
    assert.equal(standard.lager.get('ranta'), sparat, 'tomt mal sparas inte');
    for (const mal of ['', '0', '-5']) {
      standard.skriv('mal', mal);
      assert.deepEqual(['mal-ruta', 'kurv-mal', 'kurv-mal-text', 'kurva', 'etapper', 'rad-vanta', 'rad-netto'].map(standard.dold), [true, true, true, false, false, false, false], mal);
      assert.deepEqual(rutor(), fore);
    }
  });
  provar('startsidan: med tomt mal sparas de andra falten, och senaste malet star kvar', () => {
    standard.skriv('mal', '750000');
    standard.skriv('mal', '');
    standard.skriv('manad', '5000');
    assert.deepEqual(JSON.parse(standard.lager.get('ranta')), { manad: 5000, engang: 0, ar: 30, sats: 7, mal: 750000 });
  });
  const lankat = await oppna('index.html', '?manad=2000&engang=0&ar=30&sats=7&mal=2500000', { ranta: '{"mal":500000}' });
  provar('startsidan: malet ur lanken vinner over det sparade, och en andring kan fora pricken in i kurvan', () => {
    assert.equal(JSON.parse(lankat.lager.get('ranta')).mal, 2500000);
    const fore = malsvar(lankat);
    assert.ok(fore[0].startsWith('Med 7 % om året når du 2 500 000 kr först efter 30,'), fore[0]);
    assert.equal(lankat.dold('kurv-mal'), true);
    lankat.klicka('skillnad-ar');
    assert.deepEqual([lankat.dold('kurv-mal'), lankat.text('kurv-mal-belopp')], [false, kronor(2500000)]);
    assert.deepEqual(malsvar(lankat), fore);
  });
  const gammal = await oppna('index.html', '', { ranta: '{"manad":2000,"engang":0,"ar":30,"sats":7}' });
  provar('startsidan: ett sparat scenario utan mal far 1 miljon kr', () => assert.equal(malsvar(gammal)[0], 'Med 7 % om året når du 1 000 000 kr efter 19,8 år.'));

  let adress = 0, skriven = '';
  const t = await oppna('index.html', '?manad=2000&engang=0&ar=30&sats=7');
  const knappar = ['manad', 'engang', 'ar'], tryckta = () => knappar.filter(k => t.attr(`skillnad-${k}`, 'aria-pressed') === 'true');
  const punkter = i => t.attr(i, 'd').split(/[ML]/).slice(1).map(q => q.split(' ').map(Number));
  const bas = { engangsinsattning: 0, manadssparande: 2000, ar: 30, raknesats: 0.07 };
  const opaverkat = () => [...['res-insatt', 'res-ranta', 'res-slut', 'res-ar', 'res-vanta', 'mal-fore', 'mal-tal', 'mal-efter', 'mal-manad-text', 'mal-manad-tal', 'res-netto', 'etapp-text'].map(t.text), t.html('etapp-lista'), t.lager.get('ranta')];
  provar('startsidan: tre andringar med belopp, stapel och uppdelning, ingen vald fran borjan', () => {
    assert.equal(t.dold('skillnad'), false);
    assert.deepEqual(tryckta(), []);
    assert.equal(t.attr('kurv-utan', 'd'), '');
    assert.equal(t.dold('kurv-utan-text'), true);
    skillnader(bas).forEach(({ id, mer, insatt, ranta }) => {
      const html = t.html(`skillnad-${id}`);
      assert.ok(html.includes(`<strong>+${kronor(mer)}</strong>`), html);
      assert.ok(html.includes(`${id === 'ar' ? 'Efter 35\u00a0år. ' : '"hur">'}Du sätter in ${kronor(insatt)} mer, räntan ger ${kronor(ranta)} mer.`), html);
    });
    const bredd = knappar.map(k => [...t.html(`skillnad-${k}`).matchAll(/width:([\d.]+)%/g)].reduce((a, m) => a + Number(m[1]), 0));
    assert.ok(Math.abs(bredd[2] - 100) < 0.02 && bredd[1] < bredd[0] && bredd[0] < 60, String(bredd));
  });
  provar('startsidan: ett tryck ritar andringen mot en streckad linje, och ror inget annat', () => {
    globalThis.history = { replaceState(a, b, url) { adress++; skriven = url; } };
    const fore = opaverkat(), utan = t.attr('kurv-linje', 'd');
    for (const { id, scenario, mer } of skillnader(bas)) {
      t.klicka(`skillnad-${id}`);
      assert.deepEqual(tryckta(), [id]);
      assert.equal(t.text('kurv-varde'), kronor(rantaPaRanta(scenario).slutvarde));
      assert.ok(t.text('kurv-ar').startsWith(`Efter ${scenario.ar}\u00a0år, med `) && t.attr('kurv-val', 'aria-valuetext').startsWith(t.text('kurv-ar')), t.text('kurv-ar'));
      assert.equal(t.text('kurv-slut'), `${scenario.ar}\u00a0år`);
      assert.equal(t.dold('kurv-utan-text'), false);
      // Den streckade linjen slutar vid ar 30 pa sitt eget slutvarde, i samma skala som kurvan (4 % luft overst).
      const slut = rantaPaRanta(bas).slutvarde, [x, y] = punkter('kurv-utan').at(-1);
      assert.ok(Math.abs(x - 30 / scenario.ar * 100) < 0.01 && Math.abs(y - (100 - slut / (slut + mer) * 96)) < 0.01, `${id}: ${x} ${y}`);
    }
    t.klicka('skillnad-manad');
    assert.equal(t.text('kurv-mal-ar'), '17,4\u00a0år');
    assert.deepEqual(opaverkat(), fore);
    t.klicka('skillnad-manad');
    assert.deepEqual([tryckta(), t.attr('kurv-linje', 'd'), t.attr('kurv-utan', 'd'), t.text('kurv-ar')], [[], utan, '', 'Efter 30\u00a0år']);
  });
  provar('startsidan: ett valt ar star kvar nar en andring slas pa och av, slutaret foljer med till det nya', () => {
    t.skriv('kurv-val', '20');
    for (const { id, scenario } of skillnader(bas)) {
      t.klicka(`skillnad-${id}`);
      assert.equal(t.text('kurv-varde'), kronor(rantaPaRanta({ ...scenario, ar: 20 }).slutvarde), `${id}: ${t.text('kurv-ar')}`);
    }
    t.skriv('kurv-val', '33');
    t.klicka('skillnad-ar');
    assert.equal(t.text('kurv-ar'), 'Efter 30\u00a0år');
    t.klicka('skillnad-ar');
    assert.equal(t.text('kurv-ar'), 'Efter 35\u00a0år, med 5\u00a0år till');
    t.klicka('skillnad-ar');
  });
  provar('startsidan: vald andring raknas om nar ett falt andras, och overlever ett tomt falt', () => {
    t.klicka('skillnad-ar');
    t.skriv('ar', '');
    assert.equal(t.dold('kurva'), true);
    t.skriv('ar', '2.5');
    assert.deepEqual([t.dold('kurva'), t.text('kurv-ar'), t.text('kurv-slut')], [false, 'Efter 7,5\u00a0år, med 5\u00a0år till', '7,5\u00a0år']);
    t.skriv('ar', '60');
    assert.equal(t.text('kurv-varde'), kronor(rantaPaRanta({ ...bas, ar: 65 }).slutvarde));
  });
  provar('startsidan: andringarna utan manadssparande, utan ranta, med negativ ranta, utan pengar och vid oandligt varde', () => {
    t.skriv('ar', '10');
    t.skriv('manad', '0');
    assert.equal(t.dold('kurva'), true, 'inget att rita, fast en andring ar vald');
    t.skriv('engang', '100000');
    assert.ok(/"hur">Efter 15\u00a0år\. Räntan ger [\d\u00a0]+ kr mer\./.test(t.html('skillnad-ar').replaceAll('\u00a0kr', ' kr')) && !t.html('skillnad-ar').includes('class="du"'), t.html('skillnad-ar'));
    t.skriv('sats', '0');
    assert.ok(t.html('skillnad-engang').includes(`räntan ger ${kronor(0)} mer`) && !t.html('skillnad-engang').includes('class="gav"'), t.html('skillnad-engang'));
    t.skriv('sats', '-5');
    assert.deepEqual([t.dold('kurva'), t.dold('skillnad'), t.text('kurv-ar'), t.attr('kurv-utan', 'd')], [false, true, 'Efter 10\u00a0år', '']);
    t.skriv('sats', '7');
    t.skriv('ar', '1e8');
    assert.equal(t.dold('kurva'), true);
  });
  await new Promise(r => setTimeout(r, 300));
  provar('startsidan: adressen skrivs for falten, inte for tryck', () => {
    assert.equal(adress, 1);
    assert.equal(new URLSearchParams(skriven).get('mal'), '1000000');
  });

  const e = await oppna('etf-belaning.html', '', { kapital: '300000' });
  provar('belaningssidan: det sparade kapitalet ger lan och ranta per plattform', () => {
    assert.equal(rader(e.html('bastarader')), BELANING.length);
    for (const p of BELANING) {
      const lan = maxLan(300000, p.basta), rad = e.html('bastarader').split('<tr').find(r => r.includes(p.namn));
      assert.ok(rad.includes(`<td>${kronor(lan)}</td>`) && rad.includes(`<td>${kronor(lan * p.basta.ranta)}</td>`), rad);
    }
  });
  provar('belaningssidan: alla ETF:er star i tabellen, en rubrik per grupp', () => {
    assert.equal(rader(e.html('etfrader')), ETFER.length + new Set(ETFER.map(x => x.grupp)).size);
    assert.ok(ETFER.every(x => e.html('etfrader').includes(x.isin)));
  });
  e.skriv('kapital', '');
  provar('belaningssidan: tomt kapital ger streck och sparas inte', () => {
    assert.ok(!e.html('bastarader').includes(' kr</td>'));
    assert.equal(e.lager.get('kapital'), '300000');
  });
} catch (e) { provar('sidorna gar att oppna', () => { throw e; }); }

// Siffrorna skrivs for hand. Ett decimalfel, eller en ny sats som bara andrats pa ett av tva stallen, gav grona tester.
provar('data.js: avgifter, antal och belaningsvarden ar rimliga', () => {
  for (const f of [...FONDER.map(f => ({ namn: f.namn, avgift: f.arligAvgift, ...f.bredd })), ...ETFER]) {
    assert.ok(f.avgift >= 0.0001 && f.avgift < 0.01, `${f.namn}: avgift ${f.avgift}`);
    for (const n of [f.innehav, f.lander]) assert.ok(n == null || n > 0, `${f.namn}: innehav eller lander ${n}`);
  }
  for (const v of BELANINGSVARDE) for (const n of [v.avanza, v.nordnet]) assert.ok(n === null || (n > 0 && n <= 1), `${v.namn}: belaningsvarde ${n}`);
});
provar('data.js: lagsta rantan och lanetaket ar samma i tabellen som i villkoren', () => {
  for (const p of BELANING) {
    const rantor = p.nivaer.map(([, ranta]) => ranta);
    assert.equal(rantor[0], p.basta.ranta, `${p.namn}: lagsta rantan`);
    assert.deepEqual(rantor, rantor.toSorted((a, b) => a - b), `${p.namn}: rantetrappan stiger inte`);
    if (p.basta.tak) assert.ok(p.krav.some(k => new RegExp(`\\s${p.basta.tak / 1e6}\\smiljoner\\skr`).test(k)), `${p.namn}: taket ${p.basta.tak} star inte i villkoren`);
  }
});
provar('startsidans text om skatten sager samma ar, sats och grans som raknaren', () => {
  const text = readFileSync(new URL('index.html', import.meta.url), 'utf8').replaceAll('&nbsp;', '\u00a0');
  for (const bit of [`${ISK_NAMN.slice(4)} års regler`, `${procent(ISK.skattesats, 3)} på`, `överstiger ${kronor(ISK.skattefritt)}`, `ISK-skatt och ${procent(INFLATION, 0)} inflation`])
    assert.ok(text.includes(bit), `saknas: ${bit}`);
});

// Ett klick pa rubriken sorterar, ett till vander, och en omritad tabell behaller valet.
{
  let klick;
  const cell = t => ({ dataset: {}, textContent: t, querySelector: () => null });
  const tabell = varden => {
    const rubrik = { ...cell('Avgift'), querySelector: () => true, attr: {}, setAttribute(n, v) { this.attr[n] = v; } };
    const kropp = { rows: varden.map(v => ({ cells: [cell(v)], hasAttribute: () => false })), append(...r) { this.rows = r; } };
    const t = { dataset: { sortKey: 'prov' }, tHead: { rows: [{ cells: [rubrik] }] }, tBodies: [kropp] };
    rubrik.closest = () => t;
    return { t, rubrik, visar: () => kropp.rows.map(r => r.cells[0].textContent), klicka: () => klick({ target: { closest: () => rubrik } }) };
  };
  initSortable({ addEventListener: (typ, fn) => { klick = fn; } });
  const a = tabell(['0,30 %', '–', '0,07 %']);
  provar('sortering: ett klick sorterar, ett till vander, omritad tabell behaller valet', () => {
    sortable(a.t);
    assert.deepEqual(a.visar(), ['0,30 %', '–', '0,07 %']);
    a.klicka();
    assert.deepEqual(a.visar(), ['0,07 %', '0,30 %', '–']);
    assert.equal(a.rubrik.attr['aria-sort'], 'ascending');
    a.klicka();
    assert.deepEqual(a.visar(), ['0,30 %', '0,07 %', '–']);
    assert.equal(a.rubrik.attr['aria-sort'], 'descending');
    const b = tabell(['0,10 %', '0,20 %']);
    sortable(b.t);
    assert.deepEqual(b.visar(), ['0,20 %', '0,10 %']);
  });
}

console.log(fel === 0 ? '\nAlla kontroller gick igenom.' : `\n${fel} kontroll(er) misslyckades.`);
process.exit(fel === 0 ? 0 : 1);
