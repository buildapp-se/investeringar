// Hur mycket som gar att lana till en plattforms basta ranta.
// Reglerna och rantorna ligger i data.js (BELANING), las fran bolagens egna sidor.

/**
 * Storsta lan som haller sig inom en belaningsgrans.
 *
 * Grans mot totalen: lan / (eget + lan) <= grans, alltsa det som kops for lanet
 * raknas med i portfoljen. Sa definierar Avanza belaningsgraden, och Nordnets
 * belaningsvarde satts pa hela depan.
 * Grans mot eget kapital: lan / eget <= grans. Anvands dar definitionen inte ar
 * utskriven (Montrose), eftersom den ger det lagre, sakrare taket.
 *
 * @param {number} eget Eget kapital i kronor.
 * @param {{ grans: number, motTotal: boolean, tak?: number }} regel grans som andel, 0.10 for 10 %,
 *   tak som storsta lan i kronor.
 * @returns {number} Storsta lan i kronor.
 * @throws {RangeError} vid negativt kapital eller grans utanfor [0,1).
 */
export function maxLan(eget, { grans, motTotal, tak = Infinity }) {
  if (!(eget >= 0)) throw new RangeError(`Kapitalet kan inte vara negativt, fick ${eget}`);
  if (!(grans >= 0 && grans < 1)) throw new RangeError(`Gransen maste ligga i [0,1), fick ${grans}`);
  return Math.min(tak, motTotal ? eget * grans / (1 - grans) : eget * grans);
}

/**
 * Lagsta rantan for det egna kapitalet. Montrose sanker den vid 1 och 5 miljoner kr.
 * @param {number} eget Eget kapital i kronor. NaN (tomt falt) ger grundrantan.
 * @param {{ ranta: number, nivaer?: { fran: number, ranta: number }[] }} regel nivaer med hogsta gransen forst.
 * @returns {number} rantan som andel.
 */
export function lagstaRanta(eget, { ranta, nivaer = [] }) {
  return nivaer.find(n => eget >= n.fran)?.ranta ?? ranta;
}

/**
 * Hur stort borsfall portfoljen tal innan lanet overstiger belaningsvardet och banken
 * kan salja innehav. Overbelanad nar lan > belaningsvarde x (eget + lan) x (1 - fall).
 * @param {number} eget Eget kapital i kronor.
 * @param {number} lan Lanet i kronor.
 * @param {number} belaningsvarde Andel av vardet som gar att lana mot, 0.80 for 80 %.
 * @returns {number} fallet som andel, 0.875 for 87,5 %. 0 nar lanet redan ar over gransen.
 * @throws {RangeError} utan kapital, vid negativt lan eller belaningsvarde utanfor (0,1].
 */
export function talBorsfall(eget, lan, belaningsvarde) {
  if (!(eget > 0)) throw new RangeError(`Kapitalet maste vara storre an noll, fick ${eget}`);
  if (!(lan >= 0)) throw new RangeError(`Lanet kan inte vara negativt, fick ${lan}`);
  if (!(belaningsvarde > 0 && belaningsvarde <= 1)) throw new RangeError(`Belaningsvardet maste ligga i (0,1], fick ${belaningsvarde}`);
  return Math.max(0, 1 - lan / ((eget + lan) * belaningsvarde));
}
