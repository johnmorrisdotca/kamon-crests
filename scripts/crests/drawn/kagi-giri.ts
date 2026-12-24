import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, disc, inside, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "key";
const white = 2;
const outer = 43.6;
const inner = 31.6;
const level = -28.2;
const at = (x: number): V => [x, level];
const bows = [at(-52.4), at(0), at(52.4)];

const outline = (corners: readonly V[]): Region => corners.map((corner, i) => seg(corner, corners[(i + 1) % corners.length]));
const shaft = (near: number, far: number, bit: number, top: number, bits: readonly [number, number][]): Region => outline([
  [near, level + 30], [near, top], [far, top],
  ...bits.flatMap(([high, low]): V[] => [[far, high], [bit, high], [bit, low], [far, low]]),
  [far, level + 30],
]);
const shafts = [
  shaft(-43.6, -57.6, -68, 53.6, [[45.2, 36.8], [27.4, 18.8]]),
  shaft(0.2, 13.8, 20.4, 72.4, [[58.6, 46.6], [32.4, 21]]),
  shaft(43.6, 57.6, 68, 53.6, [[45.2, 36.8], [27.4, 18.8]]),
];

// Each ring lies over the next at one crossing and under it at the other: the ring on the right is on top above, the ring on the left below.
const ring = (i: number): Region[] => {
  const over = [i - 1, i + 1].filter((j) => bows[j] !== undefined).map((j) => ({ above: j > i, edge: [disc(bows[j], outer + white), disc(bows[j], inner - white)] }));
  const own = [disc(bows[i], outer), disc(bows[i], inner)];
  return carveWhere([...own.flat(), ...over.flatMap(({ edge }) => edge.flat())], (p) =>
    own.filter((loop) => inside(loop, p)).length === 1 &&
    !over.some(({ above, edge }) => p[1] > level === above && edge.filter((loop) => inside(loop, p)).length === 1));
};

export const kagiGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  bows.forEach((_, i) => c.group(() => {
    c.fill(motif, toPath(ring(i), { k: 1 }), "evenodd");
    c.fill(motif, toPath(carve([shafts[i]], bows.map((bow) => disc(bow, outer + white))), { k: 1 }), "evenodd");
  }));
};
