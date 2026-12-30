// Ranta pa ranta for raknaren pa startsidan, och formatering.
//
// Modellen simulerar manad for manad: insattning laggs till, darefter vaxer
// kapitalet med raknesatsen. Raknesatsen ar ett antagande efter fondavgift, aldrig en
// prognos. De fyra rutorna ar fore skatt och inflation; raden under dem raknar av bada.

/** @typedef {{ engangsinsattning: number, manadssparande: number, ar: number, raknesats: number, perioderPerAr?: number }} Scenario */
/** @typedef {{ insatt: number, avkastning: number, slutvarde: number }} Utfall */

/**
 * Vad ett sparande vaxer till med ranta pa ranta.
 * @param {Scenario} scenario raknesats som andel per ar, 0.07 for 7 procent.
 * @returns {Utfall} avkastning ar slutvarde minus insatt, alltsa det rantan gav.
 * @throws {RangeError} vid negativa belopp eller tid <= 0.
 */
export function rantaPaRanta(scenario) {
  if (!(scenario.ar > 0)) throw new RangeError(`Antal ar maste vara storre an noll, fick ${scenario.ar}`);
  if (scenario.engangsinsattning < 0 || scenario.manadssparande < 0) throw new RangeError('Insattningar kan inte vara negativa');
  if (!(scenario.raknesats > -1)) throw new RangeError(`Raknesatsen maste vara over -100 %, fick ${scenario.raknesats}`);

  const perioderPerAr = scenario.perioderPerAr ?? 12;
  const perioder = Math.round(scenario.ar * perioderPerAr);
  const lnTillvaxt = Math.log1p(scenario.raknesats) / perioderPerAr;
  const tillvaxt = Math.expm1(lnTillvaxt);
  const insattningPerPeriod = scenario.manadssparande * 12 / perioderPerAr;

  // Sluten form av "insattning, sedan tillvaxt" varje period. En loop per manad
  // lasade fliken i sekunder nar nagon skrev ett orimligt antal ar.
  const okning = Math.expm1(perioder * lnTillvaxt); // (1 + tillvaxt)^perioder - 1
  const sparat = tillvaxt === 0
    ? insattningPerPeriod * perioder
    : insattningPerPeriod * okning / tillvaxt * (1 + tillvaxt);
  const kapital = scenario.engangsinsattning * (1 + okning) + sparat;
  const insatt = scenario.engangsinsattning + insattningPerPeriod * perioder;
  return { insatt, avkastning: kapital - insatt, slutvarde: kapital };
}

/**
 * Sparandets varde och det du satt in sjalv, ar for ar, for kurvan under rutorna. Forsta punkten ar i dag,
 * sista ar spartidens slut och darmed samma tal som rantaPaRanta(scenario).slutvarde.
 * Egen funktion i stallet for ett falt i Utfall: rantaPaRanta ska svara direkt aven
 * for miljontals ar, och en punkt per ar gor inte det.
 * ponytail: hogst 100 punkter, jamnt spridda. Fler syns inte i en kurva pa 600 px.
 * @param {Scenario} scenario
 * @returns {{ ar: number, varde: number, insatt: number }[]} rantan ar varde minus insatt.
 * @throws {RangeError} som rantaPaRanta.
 */
export function vardePerAr(scenario) {
  rantaPaRanta(scenario);
  const n = Math.min(Math.ceil(scenario.ar), 100);
  const punkter = [{ ar: 0, varde: scenario.engangsinsattning, insatt: scenario.engangsinsattning }];
  for (let i = 1; i <= n; i++) {
    const ar = scenario.ar * i / n;
    const { slutvarde, insatt } = rantaPaRanta({ ...scenario, ar });
    punkter.push({ ar, varde: slutvarde, insatt });
  }
  return punkter;
}

/**
 * Nar kurvan passerar ett mal, rat linje mellan punkterna.
 * @param {{ ar: number, varde: number }[]} punkter fran vardePerAr.
 * @returns {number | null} ar, eller null nar malet aldrig nas eller redan ar natt i dag.
 */
export function arTillMal(punkter, mal) {
  const i = punkter.findIndex(p => p.varde >= mal);
  if (i < 1) return null;
  const [a, b] = [punkter[i - 1], punkter[i]];
  return a.ar + (b.ar - a.ar) * (mal - a.varde) / (b.varde - a.varde);
}

/**
 * Hur lang tid det tar att na ett belopp, oberoende av spartiden i scenariot. Samma manadsmodell som rantaPaRanta,
 * lost for tiden som i etapper, men aven for noll och negativ avkastning. Bara for 12 perioder per ar.
 * @param {number} mal kronor.
 * @param {Scenario} scenario
 * @returns {number | null} ar, 0 nar engangsbeloppet racker, null nar beloppet aldrig nas.
 * @throws {RangeError} som rantaPaRanta, och nar malet inte ar ett andligt tal over noll.
 */
export function arTillBelopp(mal, scenario) {
  rantaPaRanta(scenario);
  if (!(mal > 0 && mal < Infinity)) throw new RangeError(`Malet maste vara over noll, fick ${mal}`);
  const { engangsinsattning, manadssparande, raknesats } = scenario;
  if (mal <= engangsinsattning) return 0;
  const lnTillvaxt = Math.log1p(raknesats), tillvaxt = Math.expm1(lnTillvaxt / 12);
  const motsvarar = manadssparande * (1 + tillvaxt) / tillvaxt; // Se etapper. Negativt vid negativ avkastning: taket som aldrig passeras.
  const ar = tillvaxt === 0
    ? (mal - engangsinsattning) / (12 * manadssparande)
    : Math.log1p((mal - engangsinsattning) / (engangsinsattning + motsvarar)) / lnTillvaxt;
  return ar > 0 && ar < Infinity ? ar : null;
}

/**
 * Nar rantan sammanlagt gett mer an du sjalv satt in: vardet ar dubbelt sa stort som det insatta.
 * Kvoten, inte varde - 2 x insatt: skillnaden ar noll redan i dag nar inget engangsbelopp finns.
 * @param {{ ar: number, varde: number, insatt: number }[]} punkter fran vardePerAr.
 * @returns {number | null} ar, eller null nar det inte sker under spartiden.
 */
export function arTillRantanStorst(punkter) {
  return arTillMal(punkter.map(p => ({ ar: p.ar, varde: p.insatt ? p.varde / p.insatt : 1 })), 2);
}

/**
 * Hur lang tid varje lika stort steg av okningen tar, for staplarna under kurvan. Stegen ar 1, 2 eller 5 ganger
 * en tiopotens och borjar vid engangsbeloppet. Bara hela steg som nas under spartiden, 3 till 7 stycken.
 * Samma manadsmodell som rantaPaRanta, lost for tiden, men bara for 12 perioder per ar.
 * @param {Scenario} scenario
 * @returns {{ fran: number, till: number, ar: number }[] | null} ar ar tiden for just det steget, alltid kortare
 *   an forra stegets. null nar okningen ar under 1 000 kr eller oandlig, eller avkastningen inte ar over 0 %.
 * @throws {RangeError} som rantaPaRanta.
 */
export function etapper(scenario) {
  const { engangsinsattning, manadssparande, raknesats } = scenario;
  const okning = rantaPaRanta(scenario).slutvarde - engangsinsattning;
  if (!(okning >= 1000 && okning < Infinity && raknesats > 0)) return null;
  const tiopotens = 10 ** Math.floor(Math.log10(okning / 7));
  const steg = [1, 2, 5, 10].map(n => n * tiopotens).find(n => Math.floor(okning / n) <= 7);
  // Manadssparandet motsvarar ett kapital vars ranta ar lika stor som insattningen: (varde + motsvarar) vaxer da rent exponentiellt.
  const lnTillvaxt = Math.log1p(raknesats), tillvaxt = Math.expm1(lnTillvaxt / 12);
  const motsvarar = manadssparande * (1 + tillvaxt) / tillvaxt;
  return Array.from({ length: Math.floor(okning / steg) }, (_, i) => {
    const fran = engangsinsattning + i * steg;
    return { fran, till: fran + steg, ar: Math.log1p(steg / (fran + motsvarar)) / lnTillvaxt };
  });
}

/**
 * Vad tre andringar ger utover scenariot vid spartidens slut: 500 kr mer i manaden, 50 000 kr mer nu eller 5 ar till.
 * Fast ordning, inte sorterad: andringarna kostar olika mycket, sa den storsta ar inget rad.
 * @param {Scenario} scenario
 * @returns {{ id: string, scenario: Scenario, mer: number, insatt: number, ranta: number }[]} mer = insatt + ranta.
 * @throws {RangeError} som rantaPaRanta.
 */
export function skillnader(scenario) {
  const utan = rantaPaRanta(scenario);
  return [
    { id: 'manad', scenario: { ...scenario, manadssparande: scenario.manadssparande + 500 } },
    { id: 'engang', scenario: { ...scenario, engangsinsattning: scenario.engangsinsattning + 50000 } },
    { id: 'ar', scenario: { ...scenario, ar: scenario.ar + 5 } },
  ].map(andring => {
    const med = rantaPaRanta(andring.scenario);
    return { ...andring, mer: med.slutvarde - utan.slutvarde, insatt: med.insatt - utan.insatt, ranta: med.avkastning - utan.avkastning };
  });
}

/** Hela manader som i rantaPaRanta, annars kan tiden fore och efter en brytpunkt bli en manad for lang. */
const helaManader = ar => Math.round(ar * 12);

/**
 * Samma scenario om borsen halveras en gang: tidigt, halvvags eller sista aret. Ett raknexempel, ingen prognos.
 * Vardet halveras pa en punkt i vardePerAr och vaxer sedan som forut, med samma manadssparande.
 * @param {Scenario} scenario
 * @returns {{ id: string, ar: number, fore: number, efter: number, slut: number, mindre: number, tillbaka: number | null,
 *   sedan: Scenario, punkter: { ar: number, varde: number, insatt: number }[] }[] | null} tillbaka ar ar fran fallet
 *   tills vardet ar uppe i fore igen, null nar det aldrig sker. sedan ar scenariot fran fallet. punkter har en punkt
 *   per ar som vardePerAr, med vardet efter fallet pa fallaret. null under tre punkter: da ar aren inte olika.
 * @throws {RangeError} som rantaPaRanta, och nar det inte finns nagot varde att halvera.
 */
export function borsfall(scenario) {
  const utan = vardePerAr(scenario), n = utan.length - 1;
  if (n < 3) return null;
  return [['tidigt', Math.round(n / 6)], ['mitten', Math.round(n / 2)], ['sist', n]].map(([id, k]) => {
    const { ar, varde: fore } = utan[k], efter = fore / 2, sedan = { ...scenario, engangsinsattning: efter };
    const punkter = utan.map((q, i) => i < k ? q
      : { ...q, varde: i === k ? efter : rantaPaRanta({ ...sedan, ar: (helaManader(q.ar) - helaManader(ar)) / 12 }).slutvarde });
    const slut = punkter[n].varde;
    return { id, ar, fore, efter, slut, mindre: utan[n].varde - slut, tillbaka: arTillBelopp(fore, sedan), sedan, punkter };
  });
}

/**
 * Samma scenario om manadssparandet upphor efter ungefar en sjattedel, en tredjedel eller tva tredjedelar av tiden
 * och pengarna far ligga kvar och vaxa. Ett raknexempel, inget rad.
 * @param {Scenario} scenario
 * @returns {{ id: string, ar: number, fore: number, slut: number, andel: number, insatt: number, sedan: Scenario,
 *   punkter: { ar: number, varde: number, insatt: number }[] }[] | null} andel ar delen av slutvardet utan stopp.
 *   fore, ar och sedan som i borsfall. null under fem punkter (stoppen blir inte tre olika), utan manadssparande,
 *   nar avkastningen inte ar over 0 % och vid oandligt slutvarde.
 * @throws {RangeError} som rantaPaRanta.
 */
export function sparstopp(scenario) {
  const utan = vardePerAr(scenario), n = utan.length - 1;
  if (n < 5 || !(scenario.raknesats > 0 && scenario.manadssparande > 0 && utan[n].varde < Infinity)) return null;
  return [['stopp1', n / 6], ['stopp2', n / 3], ['stopp3', 2 * n / 3]].map(([id, del]) => {
    const k = Math.round(del), { ar, varde: fore, insatt } = utan[k], sedan = { ...scenario, engangsinsattning: fore, manadssparande: 0 };
    const punkter = utan.map((q, i) => i <= k ? q
      : { ...q, insatt, varde: rantaPaRanta({ ...sedan, ar: (helaManader(q.ar) - helaManader(ar)) / 12 }).slutvarde });
    const slut = punkter[n].varde;
    return { id, ar, fore, slut, andel: slut / utan[n].varde, insatt, sedan, punkter };
  });
}

/**
 * Arets skatt pa ett investeringssparkonto. Kapitalunderlaget ar vardet vid ingangen av
 * varje kvartal plus arets insattningar, delat med fyra.
 * @param {number[]} kvartalsvarden vardet 1 januari, 1 april, 1 juli och 1 oktober.
 * @param {number} insattningar arets insattningar i kronor.
 * @param {{ skattefritt: number, skattesats: number }} regler ISK_2026 i data.js.
 * @returns {number} kronor.
 */
export function iskSkatt(kvartalsvarden, insattningar, regler) {
  const underlag = (kvartalsvarden.reduce((a, b) => a + b, 0) + insattningar) / 4;
  return Math.max(0, underlag - regler.skattefritt) * regler.skattesats;
}

/**
 * Slutvardet efter ISK-skatt, i dagens penningvarde. Samma manadsmodell som rantaPaRanta
 * (insattning, sedan tillvaxt), men skatten dras vid varje arsslut, sa det kravs en loop.
 * Raknesatsen ar avkastning efter fondavgift. Samma skatteregler och inflation alla ar.
 * ponytail: en loop per manad, darfor hogst 200 ar. Over det kastar funktionen och raden doljs.
 * @param {Scenario} scenario
 * @param {{ skattefritt: number, skattesats: number }} regler
 * @param {number} inflation andel per ar, 0.02 for 2 procent.
 * @returns {number} kronor i dagens pengar.
 * @throws {RangeError} som rantaPaRanta, och over 200 ar.
 */
export function efterSkattOchInflation(scenario, regler, inflation) {
  rantaPaRanta(scenario);
  if (!(scenario.ar <= 200)) throw new RangeError(`Hogst 200 ar, fick ${scenario.ar}`);
  const manader = Math.round(scenario.ar * 12);
  // Under en halv manad: inga manader, som i rantaPaRanta. Loopen gav da 0 kr, aven med engangsbelopp.
  if (manader === 0) return scenario.engangsinsattning / (1 + inflation) ** scenario.ar;
  const tillvaxt = Math.expm1(Math.log1p(scenario.raknesats) / 12);
  let kapital = 0, kvartal = [], insatt = 0;
  for (let m = 0; m < manader; m++) {
    if (m % 3 === 0) kvartal.push(kapital);
    const in_ = scenario.manadssparande + (m === 0 ? scenario.engangsinsattning : 0);
    insatt += in_;
    kapital = (kapital + in_) * (1 + tillvaxt);
    if (m % 12 === 11 || m === manader - 1) {
      kapital -= iskSkatt(kvartal, insatt, regler);
      kvartal = []; insatt = 0;
    }
  }
  return kapital / (1 + inflation) ** scenario.ar;
}

/**
 * Vad det kostar att borja spara senare: slutvardet minus slutvardet med kortare spartid.
 * Samma slutdatum, sa bade manadssparandet och engangsbeloppet kommer in `vantan` ar senare.
 * @param {Scenario} scenario
 * @param {number} vantan ar man vantar med att borja.
 * @returns {number} kronor mindre vid samma tidpunkt.
 * @throws {RangeError} nar spartiden inte ar langre an vantan.
 */
export function kostnadAttVanta(scenario, vantan = 5) {
  return rantaPaRanta(scenario).slutvarde - rantaPaRanta({ ...scenario, ar: scenario.ar - vantan }).slutvarde;
}

/**
 * Manadssparandet som behovs for att na ett mal, givet engangsbelopp, tid och raknesats.
 * Slutvardet ar linjart i manadsbeloppet, sa det loses ur samma formel som rantaPaRanta.
 * @param {number} mal kronor vid spartidens slut.
 * @param {Scenario} scenario manadssparande i scenariot anvands inte.
 * @returns {number} kronor per manad, 0 nar engangsbeloppet racker.
 * @throws {RangeError} som rantaPaRanta.
 */
export function manadsbeloppForMal(mal, scenario) {
  const utan = rantaPaRanta({ ...scenario, manadssparande: 0 }).slutvarde;
  const perKrona = rantaPaRanta({ ...scenario, engangsinsattning: 0, manadssparande: 1 }).slutvarde;
  return Math.max(0, (mal - utan) / perKrona);
}

/**
 * Formaterar kronor med hart mellanslag (U+00A0) som tusentalsavgransare och fore "kr",
 * sa beloppet inte bryts mitt i ("720" pa en rad, "000 kr" pa nasta) vid stor text.
 * @throws {RangeError} om beloppet inte ar ett andligt tal, sa sidan visar ett streck.
 */
export function kronor(varde) {
  if (!Number.isFinite(varde)) throw new RangeError(`Inget belopp: ${varde}`);
  // BigInt: fran 1e21 ger toString() exponentform ("1e+21"), som regexen nedan sonderdelade.
  return BigInt(Math.round(varde)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' kr';
}

/** Formaterar procent med decimalkomma. */
export function procent(andel, decimaler = 2) {
  return (andel * 100).toFixed(decimaler).replace('.', ',') + ' %';
}
