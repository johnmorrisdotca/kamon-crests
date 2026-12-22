import type { Builder } from "../../construct/builder.ts";
import {
  angleOf, bowedArc, carve, carveWhere, disc, inside, thickArc, thickSeg, vadd, vdist, vmul, vsub, vunit,
} from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";
import { turtleMantle } from "../library/turtle-mantle.ts";
import { roundTurtleShell } from "../library/turtle-shell-rounded.ts";

type Mark = readonly [x: number, y: number, bow?: number];
const motif = "turtle";
const O: V = [0, 0];
const clear = PAPER + 1.1;

const outline = (marks: readonly Mark[]): Region => marks.map(([x, y, bow], i) => {
  const [u, v] = marks[(i + 1) % marks.length];
  return bowedArc([x, y], [u, v], bow ?? 0);
});

/** The circle through three points. */
const through = (a: V, b: V, c: V): Circle => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const sq = (p: V): number => p[0] ** 2 + p[1] ** 2;
  const centre: V = [
    (sq(a) * (b[1] - c[1]) + sq(b) * (c[1] - a[1]) + sq(c) * (a[1] - b[1])) / d,
    (sq(a) * (c[0] - b[0]) + sq(b) * (a[0] - c[0]) + sq(c) * (b[0] - a[0])) / d,
  ];
  return { c: centre, r: vdist(centre, a) };
};

/** The two points where two circles cross. */
const crossing = (a: Circle, b: Circle): [V, V] => {
  const apart = vdist(a.c, b.c);
  const along = (a.r ** 2 - b.r ** 2 + apart ** 2) / (2 * apart);
  const off = Math.sqrt(a.r ** 2 - along ** 2);
  const [x, y] = vunit(vsub(b.c, a.c));
  const foot = vadd(a.c, vmul([x, y], along));
  return [vadd(foot, vmul([-y, x], off)), vadd(foot, vmul([y, -x], off))];
};

/** White hairs between two circles that cross: each passes through both crossings. The hairs close up towards a crossing, so each stops where it would come within a line of a hair laid before it: the middle hair runs furthest in, then the hairs halfway to it. */
const hairs = (base: Circle, edge: Circle, count: number): Region[] => {
  const ends = crossing(base, edge);
  const out = vunit(vsub(base.c, edge.c));
  const widest = vadd(base.c, vmul(out, base.r));
  const narrow = vadd(edge.c, vmul(out, edge.r));
  const centre = vmul(vadd(ends[0], ends[1]), .5);
  const half = vdist(ends[0], centre);
  const midOf = (i: number): V => vadd(widest, vmul(vsub(narrow, widest), i / (count + 1)));
  const lean = (i: number): number => {
    const [x, y] = vsub(midOf(i), centre);
    return 2 * Math.atan((x * out[0] + y * out[1]) / half);
  };
  const setback: number[] = [];
  const lay = (lo: number, hi: number): void => {
    if (hi - lo < 2) return;
    const i = Math.round((lo + hi) / 2);
    setback[i] = clear / Math.min(Math.abs(lean(i) - lean(lo)), Math.abs(lean(hi) - lean(i)));
    lay(lo, i);
    lay(i, hi);
  };
  lay(0, count + 1);
  return Array.from({ length: count }, (_, i) => {
    const mid = midOf(i + 1);
    const hair = through(ends[0], ends[1], mid);
    const short = 2 * Math.asin(setback[i + 1] / (2 * hair.r));
    const middle = angleOf(hair.c, mid);
    const swing = (to: V): number => {
      let a = angleOf(hair.c, to) - middle;
      while (a > Math.PI) a -= 2 * Math.PI;
      while (a < -Math.PI) a += 2 * Math.PI;
      return a;
    };
    const [from, to] = [swing(ends[0]), swing(ends[1])].sort((p, q) => p - q);
    return thickArc(hair.c, hair.r, PAPER, middle + from + short, middle + to - short);
  });
};

const rim: Circle = { c: O, r: 92 };
const apex: V = [0, 92];
const rightEdge = through(apex, [30, 57], [48, 15]);
const leftEdge = through(apex, [-42, 50], [-52, -30]);
const swell = through([5, -47], [-35, -50.5], [-78, -42]);
const within = (circle: Circle, point: V): boolean => vdist(circle.c, point) < circle.r;
const rightHairs = hairs(rim, rightEdge, 9);
const leftHairs = hairs(rim, leftEdge, 8);
const tailHairs = hairs(rim, swell, 10);
const mantleParts = [disc(O, R), disc(rightEdge.c, rightEdge.r), disc(leftEdge.c, leftEdge.r), disc(swell.c, swell.r), ...rightHairs, ...leftHairs, ...tailHairs];
const mantle = carveWhere(mantleParts.flat(), (point) => {
  if (vdist(point, O) > R) return false;
  const inRight = within(rightEdge, point), inLeft = within(leftEdge, point), inSwell = within(swell, point);
  if (inRight && inLeft && inSwell) return false;
  if (!inRight) return !rightHairs.some((hair) => inside(hair, point));
  if (!inSwell) return !tailHairs.some((hair) => inside(hair, point));
  return !leftHairs.some((hair) => inside(hair, point));
});

const head = outline([
  [-33, 29, 1.2], [-28, 34.5, 1], [-20, 38.5, 1.2], [-11.5, 40, 2], [-3, 37, 1.5], [3.5, 30, 1.5], [6.5, 20, .5],
  [10, 6, 0], [12, -6, 0], [-11, -6, 0], [-12, 5, .5], [-16, 12, -.5], [-24, 19, -1], [-28.5, 22.5, 1], [-31.5, 26, .5],
]);
const eye: V = [-11.5, 27.5];
const headWith = (mouth: Region): Region[] => carveWhere([head, mouth, disc(eye, 3.4), disc(eye, 1.6)].flat(), (point) =>
  vdist(point, eye) < 1.6 || (inside(head, point) && vdist(point, eye) > 3.4 && !inside(mouth, point)));
export const turtleHead = headWith(thickSeg([-34, 28], [-24.5, 24.5], PAPER));
const openHead = headWith(outline([[-18.5, 24], [-35, 29.2], [-33, 20.5]]));

const claw = outline([
  [0, 0, 0], [-8, 3, 1], [-15, 8, 1], [-16, 14, 2], [-10, 14, 0], [-13, 19, 2],
  [-6, 22, 1], [-3, 15, 0], [2, 22, 2], [7, 20, 1], [5, 13, 0], [10, 15, 2], [13, 10, 2], [9, 6, 1], [6, 1, 0],
]);
export const turtleClaw = carve([claw], [thickSeg([-4, 8], [-8, 16], PAPER / .64)]);

const beard = [outline([
  [-47, -24, 0], [-26, -33, 1.2], [-16, -37.5, -1], [-29, -38.5, 1.2], [-14, -43, -1], [-30, -44, 1.2], [-17, -48.5, 0], [-36, -47, 1], [-50, -36, 1],
])];

export function oikakeFutatsuKameBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    fillPart(c, motif, mantle, { k: 1 });
    turtleMantle.build(c, [-13, 10], 105.5, 49, { motif, keyline: PAPER, depth: .54, sweep: 90, fibres: 4, mirror: true });
    fillPart(c, motif, beard, { k: 1 }, PAPER);
    fillPart(c, motif, openHead, { k: .55, at: [-39, -27], turn: 48, mirror: true }, PAPER);
    roundTurtleShell.build(c, [-46.5, -3], 155, 46, { motif, paper: PAPER, keyline: PAPER });
    fillPart(c, motif, turtleHead, { k: 1, at: [41, -2] }, PAPER);
    fillPart(c, motif, turtleClaw, { k: .8, at: [10, -9], turn: -80 }, PAPER);
    fillPart(c, motif, turtleClaw, { k: .5, at: [66, -12], turn: 110 }, PAPER);
    roundTurtleShell.build(c, [36.9, -44], 4, 80, { motif, paper: PAPER, keyline: PAPER });
  }));
}
