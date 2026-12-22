// Kontroll av belaningstaket. Kors med: node test-belaning.mjs

import { strict as assert } from 'node:assert';
import { lagstaRanta, maxLan, talBorsfall } from './belaning.js';
import { BELANING, BELANINGSVARDE } from './data.js';

let fel = 0;
function provar(namn, fn) {
  try { fn(); console.log(`  ok   ${namn}`); }
  catch (e) { fel++; console.log(`  FEL  ${namn}\n       ${e.message.split('\n')[0]}`); }
}

provar('grans mot totalen: 450 000 eget och 10 % ger 50 000 i lan', () => {
  assert.equal(Math.round(maxLan(450000, { grans: 0.10, motTotal: true })), 50000);
});

provar('grans mot totalen haller: lan / (eget + lan) blir exakt gransen', () => {
  const lan = maxLan(300000, { grans: 0.34, motTotal: true });
  assert.ok(Math.abs(lan / (300000 + lan) - 0.34) < 1e-12);
});

provar('grans mot eget kapital: 100 000 och 5 % ger 5 000', () => {
  assert.equal(maxLan(100000, { grans: 0.05, motTotal: false }), 5000);
});

provar('taket i kronor begransar lanet', () => {
  assert.equal(maxLan(90000000, { grans: 0.10, motTotal: true, tak: 3000000 }), 3000000);
});

provar('varje plattform i data.js har en giltig basta niva', () => {
  for (const p of BELANING) {
    assert.ok(p.basta.ranta > 0 && p.basta.ranta < 0.2, `${p.namn}: ranta ${p.basta.ranta}`);
    assert.doesNotThrow(() => maxLan(100000, p.basta), `${p.namn}`);
  }
});

provar('lagsta rantan hos Montrose foljer kapitalet: 0,99, 0,74 och 0,49 %', () => {
  const { basta } = BELANING.find(p => p.id === 'montrose');
  const facit = [[NaN, 0.0099], [0, 0.0099], [999999, 0.0099], [1000000, 0.0074], [4999999, 0.0074], [5000000, 0.0049], [30000000, 0.0049]];
  for (const [kapital, ranta] of facit) assert.equal(lagstaRanta(kapital, basta), ranta, `${kapital} kr`);
  assert.equal(maxLan(1000000, basta) * lagstaRanta(1000000, basta), 370, 'rantan per ar foljer med');
  assert.equal(maxLan(100000000, basta), 2000000, 'over 2 miljoner i kredit galler en annan lista');
  for (const p of BELANING.filter(p => p.id !== 'montrose')) assert.equal(lagstaRanta(5000000, p.basta), p.basta.ranta);
});

provar('noll kapital och noll grans ger noll i lan, inget fel', () => {
  assert.equal(maxLan(0, { grans: 0.10, motTotal: true }), 0);
  assert.equal(maxLan(100000, { grans: 0, motTotal: true }), 0);
});

provar('ogiltiga varden kastar RangeError', () => {
  assert.throws(() => maxLan(NaN, { grans: 0.1, motTotal: true }), RangeError);
  assert.throws(() => maxLan(1000, { grans: -0.1, motTotal: true }), RangeError);
  assert.throws(() => maxLan(-1, { grans: 0.1, motTotal: true }), RangeError);
  assert.throws(() => maxLan(1000, { grans: 1, motTotal: true }), RangeError);
});

provar('tal borsfall: maxlan i global indexfond tal 87,5 % hos Avanza och 60 % hos Nordnet', () => {
  const fond = BELANINGSVARDE[0];
  const fall = id => { const p = BELANING.find(b => b.id === id); return talBorsfall(500000, maxLan(500000, p.basta), fond[id]); };
  assert.ok(Math.abs(fall('avanza') - 0.875) < 1e-12, `Avanza ${fall('avanza')}`);
  assert.ok(Math.abs(fall('nordnet') - 0.60) < 1e-12, `Nordnet ${fall('nordnet')}`);
  assert.equal(fond.montrose, undefined, 'Montrose visar belaningsvarden bara i appen: streck');
});

provar('tal borsfall: efter just det fallet ar lanet lika med belaningsvardet', () => {
  const [eget, lan, varde] = [300000, 100000, 0.8];
  const fall = talBorsfall(eget, lan, varde);
  assert.ok(Math.abs((eget + lan) * (1 - fall) * varde - lan) < 1e-6);
  assert.equal(talBorsfall(100000, 0, 0.8), 1, 'utan lan finns inget att bli overbelanad pa');
  assert.equal(talBorsfall(100, 900, 0.8), 0, 'redan over gransen');
  assert.equal(talBorsfall(500, 500, 1), 0.5, 'belaningsvarde 100 % ar giltigt');
  assert.throws(() => talBorsfall(0, 0, 0.8), RangeError);
  assert.throws(() => talBorsfall(NaN, 100, 0.8), RangeError);
  assert.throws(() => talBorsfall(1000, -1, 0.8), RangeError);
  assert.throws(() => talBorsfall(1000, 100, 0), RangeError);
  assert.throws(() => talBorsfall(1000, 100, 1.1), RangeError);
  assert.throws(() => talBorsfall(1000, 100, undefined), RangeError);
});

console.log(fel === 0 ? '\nAlla kontroller gick igenom.' : `\n${fel} kontroll(er) misslyckades.`);
process.exit(fel === 0 ? 0 : 1);
