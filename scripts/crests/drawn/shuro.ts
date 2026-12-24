import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, circleThrough, DEG, lineCircle, lineLine, mirrored, reversed, seg, shortArc, thickSeg, toPath, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const k = 1.025;
const paper = 2;
const shoulder = 25;
const tipRound = 5;

/** The white lines that part the leaflets of the right half, each from a point near the stalk, `deg` clockwise from upright, starting `from` out. */
const parts = [
  { p: [0, -50.2], deg: 0, from: 12 },
  { p: [8.5, -52.2], deg: 8.8, from: 12 },
  { p: [11.5, -53.2], deg: 19.1, from: 12 },
  { p: [15, -55.2], deg: 31.2, from: 12 },
  { p: [17, -57.2], deg: 45, from: 12 },
  { p: [17.5, -59.2], deg: 63.2, from: 12 },
  { p: [17, -61.7], deg: 86.8, from: 12 },
  { p: [13, -69.2], deg: 101.3, from: 0 },
] as { p: V; deg: number; from: number }[];
const tips: V[] = [[14, 91.5], [43, 83], [67, 67], [85.5, 34], [92.5, -1.5], [87.5, -40.5], [71, -69.5]];
const ribs = [{ from: 17, short: 14 }, { from: 25, short: 16 }, { from: 20, short: 15 }, { from: 22, short: 13 }, { from: 21, short: 13 }, { from: 17, short: 11 }, { from: 14, short: 15 }];

const along = (deg: number): V => [Math.sin(deg * DEG), Math.cos(deg * DEG)];
const right = (deg: number): V => [Math.cos(deg * DEG), -Math.sin(deg * DEG)];
/** A point of white line `i`, `t` from its start near the stalk and `off` to its right. */
const on = (i: number, t: number, off: number): V => vadd(parts[i].p, vadd(vmul(along(parts[i].deg), t), vmul(right(parts[i].deg), off)));

const half = paper / 2;
const last = parts.length - 1;
/** Leaflet `i`: two ruled sides, and a round end struck with three circles that run into one another. */
const leaflets = tips.map((tip, i) => {
  const lower = i + 1 === last ? 0 : -half;
  const [a0, a1] = [on(i, 0, half), on(i, 1, half)];
  const [b0, b1] = [on(i + 1, 0, lower), on(i + 1, 1, lower)];
  const apex = lineLine(a0, a1, b0, b1);
  const axis = vunit(vsub(tip, apex));
  const end = { c: vsub(tip, vmul(axis, tipRound)), r: tipRound };
  const side = (p: V, q: V, deg: number, way: 1 | -1) => {
    const inward = vmul(right(deg), way * shoulder);
    const c = lineCircle(vadd(p, inward), vadd(q, inward), end.c, shoulder - tipRound).sort((m, n) => vdist(m, apex) - vdist(n, apex))[0];
    const circle = { c, r: shoulder };

    return { circle, foot: vsub(c, inward), top: vadd(c, vmul(vunit(vsub(end.c, c)), shoulder)) };
  };
  const [l, r] = [side(a0, a1, parts[i].deg, 1), side(b0, b1, parts[i + 1].deg, -1)];
  const [s, e] = [on(i, parts[i].from, half), on(i + 1, parts[i + 1].from, lower)];
  const blade: Region = [seg(s, l.foot), shortArc(l.circle, l.foot, l.top), shortArc(end, l.top, r.top), shortArc(r.circle, r.top, r.foot), seg(r.foot, e), seg(e, s)];
  const rib = ribs[i];
  const start = vadd(apex, vmul(axis, vdist(apex, s) + rib.from - parts[i].from));

  return { blade, rib: thickSeg(start, vsub(tip, vmul(axis, rib.short)), 2.4) };
});

/** Near the stalk the leaflets run together. */
const rim = parts.flatMap(({ from }, i): V[] => (i === last ? [on(i, from, 0)] : [on(i, from, i === 0 ? 0 : -half), on(i, from, half)]));
const crownLoop: V[] = [...rim, [0, -72], [0, on(0, parts[0].from, 0)[1]]];
const crown: Region = crownLoop.slice(1).map((p, i) => seg(crownLoop[i], p));

const [top, corner, foot] = [[0, -50.7], [15, -60.2], [16, -91.2]] as V[];
const curve = circleThrough(corner, foot, vdist(corner, [29.8, -75.9]), [29.8, -75.9]);
const stalkRight: Region = [seg(top, corner), arcTo(curve, corner, foot, true), seg(foot, [0, foot[1]])];
const stalk: Region = [...stalkRight, ...stalkRight.map(mirrored).map(reversed).reverse()];
const clear: V[] = [[0, -48.2], [18.6, -59.9], [12.6, -70], [0, -90]];
const clearRight = clear.slice(1).map((p, i) => seg(clear[i], p));
const around: Region = [...clearRight, ...clearRight.map(mirrored).map(reversed).reverse()];

const both = (regions: Region[]): Region[] => [...regions, ...regions.map((region) => region.map(mirrored))];
const leaf = carve(both([crown, ...leaflets.map(({ blade }) => blade)]), [...both(leaflets.map(({ rib }) => rib)), around]);

export const shuroBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("palm", toPath(leaf, { k }));
  c.fill("palm", toPath([stalk], { k }));
};
