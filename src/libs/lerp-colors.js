/* eslint-disable no-mixed-operators */
/* eslint-disable no-bitwise */
/**
 * A linear interpolator for hexadecimal colors
 * @param {String} a
 * @param {String} b
 * @param {Number} amount
 * @example
 * // returns #7F7F7F
 * lerpColor('#000000', '#ffffff', 0.5)
 * @returns {String}
 */
export default function lerpColor(a, b, amount) {
  const ah = parseInt(a.replace(/#/g, ''), 16);
  const ar = ah >> 16; const ag = ah >> 8 & 0xff; const ab = ah & 0xff;
  const bh = parseInt(b.replace(/#/g, ''), 16);
  const br = bh >> 16; const bg = bh >> 8 & 0xff; const bb = bh & 0xff;
  const rr = ar + amount * (br - ar);
  const rg = ag + amount * (bg - ag);
  const rb = ab + amount * (bb - ab);

  return `#${((1 << 24) + (rr << 16) + (rg << 8) + rb | 0).toString(16).slice(1)}`;
}
