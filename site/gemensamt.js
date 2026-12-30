// Delat mellan sidorna: temavaljaren, fokus i scrollrader, startvarden och adressen.

/** Kopplar temaknapparna och aterstaller sparat val. Systemtema ar standard. */
export function startaTema() {
  const knappar = document.querySelectorAll('[data-tema-val]');
  const satt = val => {
    if (val === 'system') delete document.documentElement.dataset.tema;
    else document.documentElement.dataset.tema = val;
    try { localStorage.setItem('tema', val); } catch {}
    knappar.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.temaVal === val)));
  };
  knappar.forEach(b => b.addEventListener('click', () => satt(b.dataset.temaVal)));
  const las = () => {
    let sparat = 'system';
    try { sparat = localStorage.getItem('tema') || 'system'; } catch {}
    satt(['ljust', 'morkt'].includes(sparat) ? sparat : 'system');
  };
  las();
  // Bakat visar sidan ur webblasarens sidcache utan att skriptet kors om: temat kan ha bytts pa en annan sida.
  addEventListener('pageshow', e => { if (e.persisted) las(); });
}

/**
 * Rullar fram hela lanken eller rubrikknappen nar den far tangentbordsfokus i en rad som
 * scrollar i sidled. Chromium later den ligga kvar nar en strimma redan syns, sa vid 390 px
 * eller 400 % zoom hamnade fokus pa nagot som stod utanfor skarmen. Firefox gor likadant uppat och nedat, sa
 * knappar hamnade halvt bakom den fasta kurvan (scroll-margin-top i stil.css haller dem fria).
 */
export function foljFokus() {
  document.addEventListener('focusin', ({ target }) => {
    if (target.matches(':is(nav, thead, #kurva > div) :focus-visible')) target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}

/**
 * Sifferfalten: klicket som gar in i faltet markerar talet, sa det man skriver ersatter det. Ett
 * klick till vanster om nollan gjorde "50000" till 500 000. Bara det klicket: ett klick i ett falt
 * man redan star i, eller en dragning, valjer sjalv var man skriver. Tabb markerar webblasaren.
 * Hjulet slapper fokus: Chromium andrade talet i stallet for att rulla sidan nar pekaren stod kvar.
 */
export function startaFalt() {
  document.querySelectorAll('.mening input').forEach(el => {
    let nedX = null;
    el.addEventListener('mousedown', e => { nedX = document.activeElement === el ? null : e.clientX; });
    el.addEventListener('click', e => {
      if (nedX === null || Math.abs(e.clientX - nedX) > 3) return;
      // Safari avmarkerar igen nar klicket ar klart, darfor setTimeout. Har nagot hunnit skrivas ror vi det inte.
      const fore = el.value;
      setTimeout(() => { if (el.value === fore) el.select(); });
    });
    el.addEventListener('wheel', () => el.blur(), { passive: true });
  });
}

/**
 * Startvarden for en raknare: standard, sedan sparat, sedan lanken (?manad=5000).
 * Bara nycklar som finns i standard och bara andliga tal tas med, sa en trasig
 * lank eller ett gammalt sparat varde ger standardvardet i stallet for ett tomt falt.
 * @param {Record<string, number>} standard
 * @param {string} sok location.search
 * @param {Record<string, unknown> | null} sparat
 */
export function startvarden(standard, sok, sparat) {
  const lank = new URLSearchParams(sok);
  const tal = v => (typeof v === 'number' || (typeof v === 'string' && v.trim() !== '')) && Number.isFinite(Number(v)) ? Number(v) : undefined;
  return Object.fromEntries(Object.entries(standard).map(([k, s]) => [k, tal(lank.get(k)) ?? tal(sparat?.[k]) ?? s]));
}

let adressVantar;
/**
 * Skriver scenariot i adressen nar inmatningen stannat. Safari kastar efter 100
 * replaceState pa 10 s, sa en hallen piltangent avbrot rakningen och visade fel siffror.
 * @param {Record<string, string | number>} varden
 */
export function skrivAdress(varden) {
  // Bakat fran en lank inom sidan tar fram en aldre adress medan falten star kvar: skriv dit det som visas.
  globalThis.onpopstate = () => skrivAdress(varden);
  clearTimeout(adressVantar);
  adressVantar = setTimeout(() => {
    try { history.replaceState(null, '', '?' + new URLSearchParams(varden) + location.hash); } catch {}
  }, 250);
}
