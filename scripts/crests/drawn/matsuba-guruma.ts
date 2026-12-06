// The pine-needle wheel, 松葉車, struck from its cell in the 1892 crest book (frame 31, right page, row 2, third column from the
// right): six pairs of pine needles round a six-lobed flower, every printed line inside the crest a white line.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units; angles clockwise from the top. A pair stands
// on each notch of the flower: a straight needle on the radius, out to the layout circle, and a bent needle that leaves the
// flower to its left, turns at a knee and crosses the straight one to end in a point. Each needle's sides are ruled lines; the
// paper between the two needles is left white. The flower is six lobes, each a circle of LOBE, with a petal in each: the space
// between two circles of PETAL. One pair and the lobe clockwise of it are drawn, then stepped round six times, clockwise.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, rotated, seg, toPath, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
/** A white line is this wide; a needle's ink reaches the outer edge of its printed lines. */
const GAP = 2.5;
const H = GAP / 2;

/** The flower: six lobes, circles of LOBE about points LOBE_AT out on the sixths between the needles, and a small disc in the middle. */
const LOBE = 13;
const LOBE_AT = 14.5;
const MIDDLE = 4;
/** A petal in each lobe: the space between two circles of PETAL through points PETAL_FROM and PETAL_TO out on the lobe's axis. */
const PETAL = 19;
const PETAL_FROM = 1;
const PETAL_TO = 23.5;
/** The straight needle: its sides ruled from points STRAIGHT either side of the radius, at the flower's notch, to the layout circle. */
const STRAIGHT = 4.25;
const NOTCH = 26;
/** The bent needle, by the middles of its printed lines: the outer line's knee, its lower side's lean left of upright, its tip, its width, and the height of the inner line's knee. */
const KNEE: V = [-22, 54.5];
const LEAN = 30;
const TIP = { r: 91, deg: 7 };
const WIDTH = 4.75;
const INNER_KNEE_Y = 53.75;

const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const angle = (p: V): number => Math.atan2(p[0], p[1]) / DEG;
const unit = (v: V): V => vmul(v, 1 / Math.hypot(v[0], v[1]));
/** A line through `a` along `d`, moved `by` to its right. */
const line = (a: V, d: V, by = 0): { a: V; d: V } => {
  const u = unit(d);

  return { a: vadd(a, vmul([u[1], -u[0]], by)), d: u };
};
const rightOf = (l: { a: V; d: V }, p: V): number => (p[0] - l.a[0]) * l.d[1] - (p[1] - l.a[1]) * l.d[0];
const meet = (l: { a: V; d: V }, m: { a: V; d: V }): V => {
  const den = l.d[0] * m.d[1] - l.d[1] * m.d[0];
  const t = ((m.a[0] - l.a[0]) * m.d[1] - (m.a[1] - l.a[1]) * m.d[0]) / den;

  return vadd(l.a, vmul(l.d, t));
};
const ruled = (l: { a: V; d: V }): Piece => seg(vadd(l.a, vmul(l.d, -400)), vadd(l.a, vmul(l.d, 400)));

/** The bent needle's printed lines, by their middles, and the edges of its ink: the outer edge a half line out, the inner a half line in. */
const tip = at(TIP.r, TIP.deg);
const up = at(1, -LEAN);
const lowerIn = line(KNEE, up, WIDTH);
const innerKnee = meet(lowerIn, { a: [0, INNER_KNEE_Y], d: [1, 0] });
const edges = {
  lowerOut: line(KNEE, up, -H),
  upperOut: line(KNEE, vsub(tip, KNEE), -H),
  lowerIn: line(KNEE, up, WIDTH + H),
  upperIn: line(innerKnee, vsub(tip, innerKnee), H),
  /** Near the tip the needle narrows to its outer line alone: the inner edge of that line. */
  upperLine: line(KNEE, vsub(tip, KNEE), H),
};
const straightLeft = line([-STRAIGHT, NOTCH], vsub([0, R], [-STRAIGHT, NOTCH]));
const straightRight = line([STRAIGHT, NOTCH], vsub([0, R], [STRAIGHT, NOTCH]));

const lobes = Array.from({ length: 6 }, (_, i) => at(LOBE_AT, 30 + 60 * i));
const inFlower = (p: V): boolean => Math.hypot(p[0], p[1]) < MIDDLE || lobes.some((c) => vdist(c, p) < LOBE);
/** A petal on the axis at `deg`: the middles of its printed outline are two circles of PETAL; `by` grows or shrinks it. */
const petalCircles = (deg: number): V[] => {
  const half = (PETAL_TO - PETAL_FROM) / 2;
  const off = Math.sqrt(PETAL * PETAL - half * half);
  const mid = PETAL_FROM + half;

  return [at(Math.hypot(off, mid), deg + angle([off, mid])), at(Math.hypot(off, mid), deg - angle([off, mid]))];
};
const inPetal = (deg: number, p: V, by: number): boolean => petalCircles(deg).every((c) => vdist(c, p) < PETAL + by);

/** The straight needle: between its two sides, or within a half line of the radius where it has narrowed to one line. */
const inStraight = (p: V): boolean => (rightOf(straightLeft, p) > 0 && rightOf(straightRight, p) < 0) || Math.abs(p[0]) < H;
const inBent = (p: V): boolean => {
  const outside = rightOf(edges.lowerOut, p) > 0 && rightOf(edges.upperOut, p) > 0;
  const inside = rightOf(edges.lowerIn, p) > 0 && rightOf(edges.upperIn, p) > 0 && rightOf(edges.upperLine, p) > 0;

  return outside && !inside && Math.hypot(p[0], p[1]) < TIP.r;
};

const inked = (p: V): boolean => {
  const r = Math.hypot(p[0], p[1]);
  if (r >= R) return false;
  if (inFlower(p)) {
    const a = angle(p);
    // The share is cut 2 degrees wider each side than its sixth, so neighbouring fills overlap and no seam shows.
    if (r > 0.01 && (a < -2 || a > 62)) return false;

    return [-30, 30, 90].every((deg) => !inPetal(deg, p, H) || inPetal(deg, p, -H));
  }

  return p[1] > 0 && (inStraight(p) || inBent(p));
};

const outlines: Piece[] = [
  ...lobes.flatMap((c) => disc(c, LOBE)),
  ...disc([0, 0], MIDDLE),
  ...[-30, 30, 90].flatMap((deg) => petalCircles(deg).flatMap((c) => [...disc(c, PETAL - H), ...disc(c, PETAL + H)])),
  ruled(line([0, 0], at(1, -2))),
  ruled(line([0, 0], at(1, 62))),
  ...disc([0, 0], R),
  ...disc([0, 0], TIP.r),
  ...[straightLeft, straightRight, edges.lowerOut, edges.upperOut, edges.lowerIn, edges.upperIn, edges.upperLine].map(ruled),
  ruled(line([-H, 0], [0, 1])),
  ruled(line([H, 0], [0, 1])),
];
/** One pair of needles, upright, and the lobe clockwise of it. */
const pair = carveWhere(outlines, inked);
const turned = (regions: Region[], turn: number): Region[] => regions.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG)));

/** Strikes the layout, inks the upright pair of needles and the lobe beside it, then steps them round six times, clockwise. */
export const matsubaGurumaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, TIP.r);
  c.guideCircle(C0, LOBE_AT);
  c.guideCircle(C0, MIDDLE);
  for (const turn of [0, 60, 120, 180, 240, 300]) c.fill("pine", toPath(turned(pair, turn), PLACING));
};
