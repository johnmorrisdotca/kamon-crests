// 一ッばせを丸, frame 8, right page.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleThrough, disc, onCircle, pieceEnd, pieceStart, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";

const R = 96;
const LINE = 2;
const MIDRIB: Circle & { w: number } = { c: [10, 5], r: 61, w: 5 };
const STALK: Circle & { w: number; from: number; to: number } = { c: [-35, -9.3], r: 109.4, w: 5, from: -50, to: 30 };
/** The stalk narrows toward the foot: where its inner edge starts to close in, how wide it still is at the end, and the circle of that edge. */
const TAPER = { from: 0, end: 1.8, r: 97 };
/** A piece of ink smaller than this, in square units, is a chip between two ribs and is left out. */
const CHIP = 5;
const PITCH = { outer: 6.2, inner: 5.3 };
const OPENING: V[] = [
  [-4, 36.5], [11, 45.5], [26, 48.5], [29, 45.5], [41, 31.5], [47, 15.5], [51, 0.5], [51, -16.5], [48, -24.5], [36, -21.5], [23, -24.5],
  [11, -26.5], [1, -21.5], [-9, -13.5], [-17, -8], [-21, -6.5], [-19, -1.5], [-18, 13.5], [-19, 25.5], [-17, 30.5], [-29, 33.5], [-14, 36.5],
];
/** Seams of the inner blade, each from the opening toward the midrib. */
const TOP_RIGHT: [V, V] = [[28, 45], [40, 58]];
const TOP_LEFT: [V, V] = [[-4, 36], [-17, 58]];
const SHELF: [V, V] = [[-14, 36.5], [-46, 35]];
const SILL: [V, V] = [[-19, 9], [-48, 9]];
const KEEL: [V, V] = [[9, -27], [3, -53]];
const HEEL: [V, V] = [[46, -22], [56, -37.5]];
/** Seams of the outer blade: where on the midrib each starts, and which way it runs. */
const FOLD = { right: { at: 38, way: 38 }, left: { at: 183, way: 132 }, low: { at: 222, way: 190 } };
const STEP: [V, V] = [[-8, -54], [-12, -92]];
/** Which way the ribs run, by where on the midrib they start. */
const UPPER: [number, number][] = [[40, 25], [90, 72], [135, 122], [160, 127], [175, 130]];
const SIDE: [number, number][] = [[187, 165], [222, 188]];
const UNDER: [number, number][] = [[256, -93], [330, -118]];
/** The three ribs under the left fold: how far along the fold each starts, and which way it runs. */
const FAN: [number, number][] = [[0, 157], [5, 149], [10, 141]];
/** The nick in the outline where the left fold ends: how far in along the fold, and how far round the outline. */
const NOTCH = { deep: 5, round: 7 };
/** The same for the ribs that start along the stalk, by the turn about the stalk's centre. */
const BESIDE: [number, number][] = [[-36, -66], [-10, -55], [5, -32]];
const BEHIND = { way: 40, pitch: 5.5 };
const PARALLEL = { right: -32, low: 200, top: -75, shelf: 3, left: -10, lowLeft: 58, lowRight: -20, inRight: 8 };

type Span = [number, number];
type Test = (from: V, way: V) => Span;
const ALL: Span = [-1e6, 1e6];
const NONE: Span = [1, 0];
const cross = (a: V, b: V): number => a[0] * b[1] - a[1] * b[0];
/** The stretch of a line on the left of a → b. */
const leftOf = (a: V, b: V): Test => (from, way) => {
  const along: V = [b[0] - a[0], b[1] - a[1]];
  const here = cross(along, [from[0] - a[0], from[1] - a[1]]);
  const gain = cross(along, way);
  if (Math.abs(gain) < 1e-9) return here >= 0 ? ALL : NONE;

  return gain > 0 ? [-here / gain, ALL[1]] : [ALL[0], -here / gain];
};
const crossings = (circle: Circle, from: V, way: V): Span | undefined => {
  const off: V = [from[0] - circle.c[0], from[1] - circle.c[1]];
  const half = way[0] * off[0] + way[1] * off[1];
  const root = half * half - (off[0] * off[0] + off[1] * off[1] - circle.r * circle.r);

  return root < 0 ? undefined : [-half - Math.sqrt(root), -half + Math.sqrt(root)];
};
/** The stretch of a line inside a circle. */
const within = (circle: Circle): Test => (from, way) => crossings(circle, from, way) ?? NONE;
/** The stretch of a line after it has left a circle. */
const beyond = (circle: Circle): Test => (from, way) => {
  const hit = crossings(circle, from, way);

  return hit ? [hit[1], ALL[1]] : ALL;
};
const onward: Test = () => [0, ALL[1]];
const unit = (turn: number): V => [Math.cos(turn * DEG), Math.sin(turn * DEG)];
/** A white line along the stretch of a line that passes every test. */
const rib = (from: V, turn: number, tests: Test[]): Region[] => {
  const way = unit(turn);
  let [lo, hi] = ALL;
  for (const test of tests) {
    const [a, b] = test(from, way);
    lo = Math.max(lo, a);
    hi = Math.min(hi, b);
  }

  return hi - lo < 1.5 ? [] : [thickSeg([from[0] + lo * way[0], from[1] + lo * way[1]], [from[0] + hi * way[0], from[1] + hi * way[1]], LINE)];
};
/** Parallel white lines a pitch apart. */
const ruled = (through: V, turn: number, pitch: number, tests: Test[]): Region[] => {
  const across = unit(turn + 90);
  const lines: Region[] = [];
  for (let k = -40; k <= 40; k++) lines.push(...rib([through[0] + k * pitch * across[0], through[1] + k * pitch * across[1]], turn, tests));

  return lines;
};
const read = (table: [number, number][], at: number): number => {
  const next = Math.max(1, table.findIndex(([turn]) => turn >= at));
  const [a, b] = [table[next - 1], table[next]];

  // To the whole degree, so that two ribs are either parallel or plainly not.
  return Math.round(a[1] + ((b[1] - a[1]) * (at - a[0])) / (b[0] - a[0]));
};
const turnOf = (a: V, b: V): number => Math.atan2(b[1] - a[1], b[0] - a[0]) / DEG;

const area = (loop: Region): number => Math.abs(loop.reduce((sum, piece) => sum + cross(pieceStart(piece), pieceEnd(piece)), 0)) / 2;

/** One banana leaf curled into a roundel: ribbed blade outside and inside a white midrib that runs once round and out at the foot. */
export function hitotsuOreBashoNoMaruBuild(c: Builder): void {
  c.precision(3);
  const outside = { c: MIDRIB.c, r: MIDRIB.r + MIDRIB.w / 2 - 1 };
  const inside = { c: MIDRIB.c, r: MIDRIB.r - MIDRIB.w / 2 + 1 };
  const page = within({ c: [0, 0], r: R + 2 });
  const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));
  const start = (turn: number): V => onCircle(outside.c, outside.r, turn * DEG);
  const stalkOut = { c: STALK.c, r: STALK.r + STALK.w / 2 - 1 };
  const inner0 = onCircle(STALK.c, STALK.r - STALK.w / 2, TAPER.from * DEG);
  const inner1 = onCircle(STALK.c, STALK.r + STALK.w / 2 - TAPER.end, STALK.from * DEG);
  const closing = circleThrough(inner0, inner1, TAPER.r, STALK.c);
  const stalkIn = { c: closing.c, r: closing.r + 1.6 };
  const reach = (at: number, way: number): [V, V] => [start(at), [start(at)[0] + 10 * unit(way)[0], start(at)[1] + 10 * unit(way)[1]]];
  /** Ribs that start along a circle, a pitch apart where they leave it. */
  const sprung = (table: [number, number][], tests: Test[], from: Circle = outside): Region[] => {
    const lines: Region[] = [];
    for (let at = table[0][0]; at <= table[table.length - 1][0]; ) {
      const way = read(table, at);
      lines.push(...rib(onCircle(from.c, from.r, at * DEG), way, [onward, page, ...tests]));
      at += PITCH.outer / Math.max(0.5, Math.abs(Math.cos((way - at) * DEG))) / from.r / DEG;
    }

    return lines;
  };
  const right = reach(FOLD.right.at, FOLD.right.way);
  const low = reach(FOLD.low.at, FOLD.low.way);
  const along = (from: V, way: number, far: number): V => [from[0] + far * unit(way)[0], from[1] + far * unit(way)[1]];
  const fold = start(FOLD.left.at);
  const rim = (crossings({ c: [0, 0], r: R }, fold, unit(FOLD.left.way)) ?? NONE)[1];
  const corner = along(fold, FOLD.left.way, rim - NOTCH.deep);
  const tucked = unit(turnOf([0, 0], along(fold, FOLD.left.way, rim)) + NOTCH.round);
  const sill = along(start(UNDER[1][0]), BEHIND.way + 90, BEHIND.pitch - LINE / 2);
  const last = onCircle(stalkOut.c, stalkOut.r, BESIDE[BESIDE.length - 1][0] * DEG);
  const outer: Region[] = [
    ...sprung(UPPER, [leftOf(right[0], right[1])]),
    ...ruled(last, PARALLEL.right, PITCH.outer, [leftOf(right[1], right[0]), leftOf(last, [last[0] + unit(PARALLEL.right)[0], last[1] + unit(PARALLEL.right)[1]]), beyond(stalkOut), page]),
    ...sprung(BESIDE, [], stalkOut),
    ...ruled(start(UNDER[1][0]), BEHIND.way, BEHIND.pitch, [leftOf(...reach(UNDER[1][0], UNDER[1][1])), within(stalkIn), page]),
    ...sprung(SIDE, []),
    ...FAN.flatMap(([far, way]) => rib(along(fold, FOLD.left.way, far), way, [onward, page])),
    ...ruled(low[0], PARALLEL.low, PITCH.outer, [leftOf(low[0], low[1]), leftOf(STEP[1], STEP[0]), beyond(outside), page]),
    ...sprung(UNDER, [leftOf(STEP[0], STEP[1]), within(stalkIn)]),
    ...Object.values(FOLD).flatMap(({ at, way }) => rib(start(at), way, [onward, page])),
    ...rib(STEP[0], turnOf(...STEP), [onward, page]),
  ];
  const band = within(inside);
  const seam = ([from, to]: [V, V]): Region[] => rib(from, turnOf(from, to), [onward, band]);
  const inner: Region[] = [
    ...ruled(MIDRIB.c, PARALLEL.top, PITCH.inner, [band, leftOf(...TOP_RIGHT), leftOf(TOP_LEFT[1], TOP_LEFT[0])]),
    ...ruled(MIDRIB.c, PARALLEL.shelf, PITCH.inner, [band, leftOf(...TOP_LEFT), leftOf(SHELF[1], SHELF[0])]),
    ...ruled(MIDRIB.c, PARALLEL.left, PITCH.inner, [band, leftOf(...SHELF), leftOf(SILL[1], SILL[0]), leftOf([0, -100], [0, 100])]),
    ...ruled(MIDRIB.c, PARALLEL.lowLeft, PITCH.inner, [band, leftOf(...SILL), leftOf(KEEL[1], KEEL[0])]),
    ...ruled(MIDRIB.c, PARALLEL.lowRight, PITCH.inner, [band, leftOf(...KEEL), leftOf(HEEL[1], HEEL[0])]),
    ...ruled(MIDRIB.c, PARALLEL.inRight, PITCH.inner, [band, leftOf(...HEEL), leftOf(TOP_RIGHT[1], TOP_RIGHT[0])]),
    ...[TOP_RIGHT, TOP_LEFT, SHELF, SILL, KEEL, HEEL].flatMap(seam),
  ];
  const tip = onCircle(STALK.c, STALK.r + STALK.w / 2, STALK.from * DEG);
  const wide = onCircle(STALK.c, STALK.r + STALK.w / 2, TAPER.from * DEG);
  const cuts: Region[] = [
    thickArc(MIDRIB.c, MIDRIB.r, MIDRIB.w, 0, 2 * Math.PI),
    thickArc(STALK.c, STALK.r, STALK.w, TAPER.from * DEG, STALK.to * DEG),
    [arcTo({ c: STALK.c, r: STALK.r + STALK.w / 2 }, tip, wide, true), seg(wide, inner0), arcTo(closing, inner0, inner1, false), seg(inner1, tip)],
    polygon(OPENING),
    polygon([along(sill, BEHIND.way, 3), along(sill, BEHIND.way, 15), [75, 0], [70, 0]]),
    polygon([corner, along(corner, FOLD.left.way, 2 * NOTCH.deep), [corner[0] + 2 * (R * tucked[0] - corner[0]), corner[1] + 2 * (R * tucked[1] - corner[1])]]),
    polygon([[-9, -79], [-12, -100], [-40, -100], [-34, -85.5]]),
  ];

  c.guideCircle([100, 100], R);
  c.guideCircle([100 + MIDRIB.c[0], 100 - MIDRIB.c[1]], MIDRIB.r);
  c.fill("basho-leaf", toPath(carve([disc([0, 0], R)], [...cuts, ...outer, ...inner]).filter((loop) => area(loop) > CHIP), { k: 1 }), "evenodd");
}
