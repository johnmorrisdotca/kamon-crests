import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, DEG, disc, lineCircle, mirrored, moved, nearest, onCircle, seg, shortArc, toPath, vadd, vdist, vlen } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const cherry = "cherry";
const line = 1.8;
const gap = 2;
const stalk = 6;
const foot = -91;

/** A flower of five petals with notched ends: ten equal round lobes, two to a petal, and a white line between petals. */
const lobe = { reach: 13.6, r: 6.4 };
const lobes: Circle[] = Array.from({ length: 10 }, (_, i) => ({ c: onCircle([0, 0], lobe.reach, 36 * i * DEG), r: lobe.r }));
const spokes = Array.from({ length: 5 }, (_, i) => (54 + 72 * i) * DEG);
const spokeLines = spokes.flatMap((a) => [-1, 1].map((side) => {
  const off: V = [(-side * Math.sin(a) * line) / 2, (side * Math.cos(a) * line) / 2];

  return seg(off, vadd(onCircle([0, 0], 30, a), off));
}));
const onSpoke = (p: V): boolean => spokes.some((a) => p[0] * Math.cos(a) + p[1] * Math.sin(a) > 0 && Math.abs(p[1] * Math.cos(a) - p[0] * Math.sin(a)) < line / 2);
const petals = carveWhere([...lobes.flatMap(({ c, r }) => disc(c, r)), ...spokeLines], (p) => (vlen(p) < lobe.reach || lobes.some(({ c, r }) => vdist(c, p) < r)) && !onSpoke(p));
const flower = (at: V): Region[] => petals.map((region) => region.map((piece) => moved(piece, at)));
const clear = (at: V): Region[] => [disc(at, lobe.reach), ...lobes.map(({ c, r }) => disc(vadd(c, at), r + gap))];

const heads: V[] = [[45, 60.5], [65, 20.5], [72.5, -22]];
const middle: V = [0, 50.5];

/** A curved stalk struck from one centre through three points, its foot cut level when it stands on the ground. */
const stem = (from: V, through: V, to: V): Region => {
  const [a, b, c] = [from, through, to];
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const s = ([x, y]: V): number => x * x + y * y;
  const centre: V = [(s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d];
  const r = vdist(centre, a);
  const cut = (rr: number): V => nearest(lineCircle([0, from[1]], [1, from[1]], centre, rr), from);
  const end = (rr: number): V => onCircle(centre, rr, Math.atan2(to[1] - centre[1], to[0] - centre[0]));
  const [i, o] = [r - stalk / 2, r + stalk / 2];

  return [shortArc({ c: centre, r: o }, cut(o), end(o)), seg(end(o), end(i)), shortArc({ c: centre, r: i }, end(i), cut(i)), seg(cut(i), cut(o))];
};
const post = (more: number): Region => {
  const [w, top] = [stalk / 2 + more, middle[1]];

  return [seg([-w, foot - more], [w, foot - more]), seg([w, foot - more], [w, top]), seg([w, top], [-w, top]), seg([-w, top], [-w, foot - more])];
};
const stems = [
  carve([stem([-1.5, -44], [13, -2], [45, 60.5])], [...clear(heads[0]), post(gap)]),
  carve([stem([13, foot], [25.5, -24], [65, 20.5])], clear(heads[1])),
  carve([stem([26, foot], [35.5, -50], [72.5, -22])], clear(heads[2])),
];

export const kineyaZakuraBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill(cherry, toPath(carve([post(0)], clear(middle)), { k: 1 }));
  for (const regions of stems) {
    for (const side of [regions, regions.map((region) => region.map(mirrored))]) c.fill(cherry, toPath(side, { k: 1 }));
  }
  for (const [x, y] of [middle, ...heads]) {
    for (const at of x === 0 ? [[x, y] as V] : [[x, y] as V, [-x, y] as V]) c.fill(cherry, toPath(flower(at), { k: 1 }));
  }
};
