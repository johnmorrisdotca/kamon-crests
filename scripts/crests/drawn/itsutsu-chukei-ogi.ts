// Five half-open fans, 五つ中啓扇, struck from their cell in the 1892 crest book (frame 35, right page, row 4, fourth column from
// the right): five fans turned round a round pivot, each a long lens of closed guards over a fan of ribs and paper that ends in a
// toothed edge, every printed line a white line.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units; angles clockwise from the top. One fan is drawn
// with its lens upright: the lens is the space between two circles of LENS through the centre and a point SPAN out on its axis, its
// inner line a circle of INNER through two points on the axis. Its ribs and paper lie clockwise of it, up to the next lens, a
// fifth of a turn on. The paper's edge has seven teeth in each fifth, their valleys on the circle of VALLEY and their points on the
// circle of PEAK; the ribs end in four smaller teeth between the circles of RIB_VALLEY and RIB_PEAK. The fan is drawn with its lens
// a tenth of a turn left of the top, then stepped round five times, clockwise; the pivot is inked last.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, rotated, seg, toPath, vadd, vdist, vmul } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
/** A white line is this wide, the printed line's middle down its middle. */
const GAP = 2.5;
const H = GAP / 2;

/** The pivot, and the white line round it. */
const PIVOT = 9;
const PIVOT_OUT = PIVOT + GAP;
/** The lens: two circles of LENS through the centre and a point SPAN out on its axis. */
const LENS = 142;
const SPAN = 104;
const LENS_X = Math.sqrt(LENS * LENS - (SPAN / 2) ** 2);
/** The lens's inner line, on its left: a circle of INNER through the points INNER_FROM and INNER_TO out on the axis. */
const INNER = 146;
const INNER_FROM = 7.5;
const INNER_TO = 90.5;
const INNER_X = Math.sqrt(INNER * INNER - ((INNER_TO - INNER_FROM) / 2) ** 2);
/** The paper's edge: seven teeth in each fifth, a valley under each lens. */
const VALLEY = 90.5;
const PEAK = 96;
const TOOTH = 72 / 7;
/** The ribs' ends: teeth of 18 degrees, a point 8 degrees clockwise of the lens. */
const RIB_VALLEY = 47.5;
const RIB_PEAK = 53;
const RIB_FIRST = 8;
const RIB_TOOTH = 18;
/** The five ribs between the lenses, every 8 degrees from 16. */
const RIBS = [16, 24, 32, 40, 48];

const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const angle = (p: V): number => ((Math.atan2(p[0], p[1]) / DEG) % 360 + 360) % 360;
/** A point turned clockwise by `deg`. */
const turnedBy = (p: V, deg: number): V => {
  const [s, c] = [Math.sin(deg * DEG), Math.cos(deg * DEG)];

  return [p[0] * c + p[1] * s, -p[0] * s + p[1] * c];
};
const signed = (p: V, a: V, b: V): number => {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];

  return (dx * (p[1] - a[1]) - dy * (p[0] - a[0])) / Math.hypot(dx, dy);
};
const lineThrough = (a: V, b: V): Piece => {
  const d = vmul([b[0] - a[0], b[1] - a[1]], 1 / vdist(a, b));

  return seg(vadd(a, vmul(d, -400)), vadd(a, vmul(d, 400)));
};
const offsetLine = (a: V, b: V, by: number): Piece => {
  const d = vmul([b[0] - a[0], b[1] - a[1]], 1 / vdist(a, b));
  const n: V = [d[1], -d[0]];

  return lineThrough(vadd(a, vmul(n, by)), vadd(b, vmul(n, by)));
};

/** A zigzag with vertices every `step` degrees from `first`, alternately on `even` and `odd` (vertex 0 on `even`). */
const zigzag = (first: number, step: number, even: number, odd: number) => {
  const vertex = (i: number): V => at(i % 2 === 0 ? even : odd, first + i * step);
  /** The segment a point's angle falls in, and how far the point stands outside it (negative inside). */
  const outside = (p: V): number => {
    let a = angle(p) - first;
    a = ((a % 360) + 360) % 360;
    if (a > 180) a -= 360;
    const i = Math.floor(a / step);

    return signed(p, vertex(i), vertex(i + 1));
  };

  return { vertex, outside };
};
const edge = zigzag(0, TOOTH / 2, VALLEY, PEAK);
const ribEnds = zigzag(RIB_FIRST, RIB_TOOTH / 2, RIB_PEAK, RIB_VALLEY);

/** The lens on the axis at `deg`: its two circles (each bulges to the side opposite its centre) and its inner line's circle. */
const lens = (deg: number) => ({
  left: turnedBy([LENS_X, SPAN / 2], deg),
  right: turnedBy([-LENS_X, SPAN / 2], deg),
  inner: turnedBy([INNER_X, (INNER_FROM + INNER_TO) / 2], deg),
});
const here = lens(0);
const next = lens(72);
const inLens = (l: { left: V; right: V }, p: V, by: number): boolean => vdist(l.left, p) < LENS + by && vdist(l.right, p) < LENS + by;

const rib = (deg: number, p: V): boolean => {
  const d: V = at(1, deg);
  const along = p[0] * d[0] + p[1] * d[1];
  const across = p[0] * d[1] - p[1] * d[0];

  return along > 0 && Math.abs(across) < H && ribEnds.outside(p) < 0;
};

const inked = (p: V): boolean => {
  if (Math.hypot(p[0], p[1]) <= PIVOT_OUT || edge.outside(p) >= 0) return false;
  if (inLens(here, p, -H)) return Math.abs(vdist(here.inner, p) - INNER) > H;
  const a = angle(p);
  if (a <= 0 || a >= 72 || inLens(here, p, H) || inLens(next, p, H)) return false;

  return Math.abs(ribEnds.outside(p)) > H && !RIBS.some((deg) => rib(deg, p));
};

const outlines: Piece[] = [
  ...disc([0, 0], PIVOT_OUT),
  ...[here.left, here.right].flatMap((c) => [...disc(c, LENS - H), ...disc(c, LENS + H)]),
  ...[next.left, next.right].flatMap((c) => disc(c, LENS + H)),
  ...disc(here.inner, INNER - H),
  ...disc(here.inner, INNER + H),
  ...Array.from({ length: 18 }, (_, i) => lineThrough(edge.vertex(i - 2), edge.vertex(i - 1))),
  ...Array.from({ length: 9 }, (_, i) => [offsetLine(ribEnds.vertex(i - 1), ribEnds.vertex(i), H), offsetLine(ribEnds.vertex(i - 1), ribEnds.vertex(i), -H)]).flat(),
  ...RIBS.flatMap((deg) => [offsetLine([0, 0], at(1, deg), H), offsetLine([0, 0], at(1, deg), -H)]),
];
/** One fan with its lens upright: the lens, then its ribs and paper clockwise up to the next lens. */
const fan = carveWhere(outlines, inked);
const turned = (regions: Region[], turn: number): Region[] => regions.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG)));

/** Strikes the layout, inks the fan whose lens stands a tenth of a turn left of the top, steps it round clockwise, then inks the pivot. */
export const itsutsuChukeiOgiBuild = (c: Builder): void => {
  // The lens's long arcs are cut short between the ribs; a third decimal keeps each short piece on its circle.
  c.precision(3);
  c.guideCircle(C0, PEAK);
  c.guideCircle(C0, VALLEY);
  c.guideCircle(C0, RIB_PEAK);
  c.guideCircle(C0, RIB_VALLEY);
  c.guideCircle(C0, PIVOT_OUT);
  c.guideCircle(C0, PIVOT);
  for (const turn of [0, 72, 144, 216, 288]) c.fill("fan", toPath(turned(fan, turn - 36), PLACING));
  c.fill("fan", toPath([disc([0, 0], PIVOT)], PLACING));
};
