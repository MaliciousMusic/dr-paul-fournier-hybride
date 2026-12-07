// The folders make one gradient down the list, from deep blue (01) to powdery white (08): each one takes its three tones
// (top, middle, bottom) a little further along the same ramp. Pale folders switch to navy ink. Used on the home page and the
// treatments page, so a treatment keeps the same colour everywhere.
const RAMPE: [number, [number, number, number]][] = [[0, [10, 31, 92]], [.3, [29, 69, 166]], [.6, [106, 143, 212]], [.85, [184, 203, 235]], [1, [238, 243, 251]]];
const teinte = (t: number) => {
  const u = Math.min(1, Math.max(0, t));
  let k = 0; while (k < RAMPE.length - 2 && u > RAMPE[k + 1][0]) k++;
  const [a, ca] = RAMPE[k], [b, cb] = RAMPE[k + 1], f = (u - a) / (b - a);
  return ca.map((v, j) => Math.round(v + (cb[j] - v) * f));
};
const hex = (c: number[]) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
export const tons = (i: number, n: number) => {
  const t = (i / (n - 1)) * .9;
  const haut = teinte(t), lum = (.2126 * haut[0] + .7152 * haut[1] + .0722 * haut[2]) / 255;
  return { style: `--haut:${hex(haut)};--milieu:${hex(teinte(t + .06))};--bas:${hex(teinte(t + .13))}`, clair: lum > .55 };
};
