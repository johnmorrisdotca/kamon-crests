// 丸に切竹笹, frame 37, left page, first row, second cell from the right.
// Measurements are in the cell's pixels, x to the right and y down, about a point 9 right of and 5 below the ring centre; the ring's outer line has a radius of 155.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, seg, thickArc, thickSeg, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { bambooJoint } from "../library/bamboo-joint.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

const OUTER = 155;
const RING = 13;
const K = R / OUTER;
const LINE = PAPER / K;
const point = ([x, y]: V): V => [x + 9, -5 - y];
const bamboo = "bamboo";
const sasa = "bamboo-grass";

/** A white line along a bowed or straight run, between two fractions of its length. */
function cut(a: V, b: V, bow: number, from = 0, to = 1): Region {
  const edge = bowedArc(a, b, bow);
  if (edge.t === "L") return thickSeg(vadd(a, vmul(vsub(b, a), from)), vadd(a, vmul(vsub(b, a), to)), LINE);
  const at = (t: number) => edge.a0 + (edge.a1 - edge.a0) * t;

  return thickArc(edge.c, edge.r, LINE, Math.min(at(from), at(to)), Math.max(at(from), at(to)));
}

// One blade gives all five leaves: its upper edge bows out by 0.13 of its length and its lower edge by 0.09.
const UPPER = .13;
const LOWER = .09;

/** One leaf from its base to its tip, the one blade at this length, with the midrib between its edges. */
function leaf(base: V, tip: V): Region[] {
  const a = point(base);
  const b = point(tip);
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [left, right] = b[0] > a[0] ? [UPPER * length, LOWER * length] : [LOWER * length, UPPER * length];

  return carve([[bowedArc(a, b, left), bowedArc(b, a, right)]], [cut(a, b, (left - right) / 2, .1, .9)]);
}

const AXIS = .5;
const HALF = 54.5;
const FOOT = 61;
const across = (y: number, half: number, sag: number) => bowedArc(point([AXIS - half, y]), point([AXIS + half, y]), sag);

// The cane is cut above and below; its foot widens to the lowest joint.
const cane: Region = [
  across(-133, HALF, -11),
  seg(point([AXIS + HALF, -133]), point([AXIS + HALF, 52])),
  seg(point([AXIS + HALF, 52]), point([AXIS + FOOT, 119])),
  bowedArc(point([AXIS + FOOT, 119]), point([AXIS - FOOT, 119]), 3),
  seg(point([AXIS - FOOT, 119]), point([AXIS - HALF, 52])),
  seg(point([AXIS - HALF, 52]), point([AXIS - HALF, -133])),
];
const upright = (x: number, top: number, bottom: number) => thickSeg(point([AXIS + x, top]), point([AXIS + x, bottom]), LINE);
const flutes = [upright(-41, -94, -40), upright(-26, -82, -40), upright(26, -82, -40), upright(41, -94, -40)];
const slant = (from: V, to: V) => thickSeg(point([AXIS + from[0], from[1]]), point([AXIS + to[0], to[1]]), LINE);
// Two long grooves fork above the rim, and three short marks hook into it.
const foot = [
  upright(-39, 66, 97), slant([-39, 97], [-50, 104]), slant([-39, 97], [-24, 110]),
  upright(-19, 66, 94), slant([-19, 94], [-30, 104.8]), slant([-19, 94], [-5, 110]),
  upright(2, 96, 104), slant([2, 104], [10, 110]),
  upright(21, 96, 104), slant([21, 104], [29, 110]),
  upright(41, 96, 110),
];
const rim = cut(point([AXIS - FOOT - 2, 110]), point([AXIS + FOOT + 2, 110]), -3);

// Two pointed sheaths stand on the lower joint, the first with a twig.
function sheath(left: V, apex: V, right: V): Region {
  return [bowedArc(point(left), point(apex), -1.5), bowedArc(point(apex), point(right), -1.5), seg(point(right), point(left))];
}
const sheaths = [sheath([0, 47], [16, 31], [32, 47]), sheath([32, 47], [46, 31], [62, 47])];
const twig = thickSeg(point([16, 33]), point([16, 13]), LINE);

/** A cut bamboo cane in a ring, with five long leaves falling from its upper joint: three to the left and two to the right. */
export function maruNiKiriTakeZasaBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-thin", R, RING * K);
  layerParts(c, () => {
    fillPart(c, bamboo, carve([cane], [...flutes, ...foot, rim, twig]), { k: K });
    fillPart(c, bamboo, sheaths, { k: K }, PAPER);
    bambooJoint.build(c, vmul(point([AXIS, 53]), K), 0, 124 * K, { motif: bamboo, keyline: PAPER, height: 11 * K });
    fillPart(c, sasa, leaf([2, -38], [121, 9]), { k: K }, PAPER);
    fillPart(c, sasa, leaf([2, -32], [83, 52]), { k: K }, PAPER);
    fillPart(c, sasa, leaf([-2, -46], [-152, -11.6]), { k: K }, PAPER);
    fillPart(c, sasa, leaf([-3, -44], [-140, 34]), { k: K }, PAPER);
    fillPart(c, sasa, leaf([-2, -40], [-93, 49]), { k: K }, PAPER);
  }, true);
}
