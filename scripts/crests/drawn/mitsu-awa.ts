// Three millet heads, 三つ粟, struck from its cell in the 1892 crest book (frame 35, right page, row 4, third column from the
// right): three upright loaves in one band, the middle one tall, the two at the sides lower and wider below, each side one with a
// sharp spur on its outer edge.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. Each loaf is a white inside a band W wide: the
// white of every loaf has a half-round top of radius TOP, and the band's outer edge is the circle W further out. A side loaf's
// white is wider below its spur than above it; the step between is a flare, a circle touching the upper side. The band's spur
// is where two circles cross, each touching one of the band's two outer sides. The middle loaf, the topmost, is built first,
// then the right one, then the right one mirrored to the left.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { carveWhere, disc, mirrored, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Piece, Placing, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };

/** The band's width, and the radius of every white's half-round top. */
const W = 6.5;
const TOP = 15.5;
const OUT = TOP + W;
/** The middle loaf: the centres of its top and its bottom. */
const MID = { top: 56.5, bottom: -8.5 };
/** The left loaf: the centre of its top, its white's right side, its upper and lower left sides, its foot. */
const SIDE = { x: -37.5, top: 6.5, inner: -22, upper: -53, lower: -56.5, foot: -67.5 };
/** The white's bottom corners, and the flare from the upper left side out to the lower one. */
const CORNER = 8;
const CORNERS: V[] = [
  [SIDE.lower + CORNER, SIDE.foot + CORNER],
  [SIDE.inner - CORNER, SIDE.foot + CORNER],
];
const FLARE = { c: [SIDE.upper - 8, -16] as V, r: 8 };
/** The spur: a circle touching the band's upper outer side and one touching its lower outer side. */
const SPUR_UP = { c: [SIDE.upper - W - 35, -0.5] as V, r: 35 };
const SPUR_DOWN = { c: [SIDE.lower - W - 12, -36.5] as V, r: 12 };
/** The middle of the band between the side loaves and the middle one, where the parts meet, each running OVERLAP past it under the next. */
const SEAM = (SIDE.inner - TOP) / 2;
const OVERLAP = 0.75;

const left = (p: V, grow: number): boolean => {
  const [x, y] = p;
  if (y > SIDE.top) return vdist(p, [SIDE.x, SIDE.top]) < TOP + grow;
  if (y < SIDE.foot - grow || x > SIDE.inner + grow) return false;
  if (y < CORNERS[0][1] && x < CORNERS[0][0] && vdist(p, CORNERS[0]) > CORNER + grow) return false;
  if (y < CORNERS[1][1] && x > CORNERS[1][0] && vdist(p, CORNERS[1]) > CORNER + grow) return false;
  if (grow === 0) return x > SIDE.lower && vdist(p, FLARE.c) > FLARE.r && (y < FLARE.c[1] || x > SIDE.upper);

  return x > SPUR_DOWN.c[0] && vdist(p, SPUR_UP.c) > SPUR_UP.r && vdist(p, SPUR_DOWN.c) > SPUR_DOWN.r && (y < SPUR_UP.c[1] || x > SIDE.upper - W) && (y > SPUR_DOWN.c[1] || x > SIDE.lower - W);
};
const middle = (p: V, grow: number): boolean => {
  const [x, y] = p;
  if (y > MID.top) return vdist(p, [0, MID.top]) < TOP + grow;
  if (y < MID.bottom) return vdist(p, [0, MID.bottom]) < TOP + grow;

  return Math.abs(x) < TOP + grow;
};
const flip = (p: V): V => [-p[0], p[1]];
const ink = (p: V): boolean => (left(p, W) || middle(p, W) || left(flip(p), W)) && !left(p, 0) && !middle(p, 0) && !left(flip(p), 0);

const outlines = (): Piece[] => {
  const side: Piece[] = [
    ...disc([SIDE.x, SIDE.top], TOP),
    ...disc([SIDE.x, SIDE.top], OUT),
    ...CORNERS.flatMap((c) => [...disc(c, CORNER), ...disc(c, CORNER + W)]),
    ...disc(FLARE.c, FLARE.r),
    ...disc(SPUR_UP.c, SPUR_UP.r),
    ...disc(SPUR_DOWN.c, SPUR_DOWN.r),
    ...[SIDE.inner, SIDE.inner + W, SIDE.upper, SIDE.lower, SIDE.upper - W, SIDE.lower - W, SPUR_DOWN.c[0]].map((x) => seg([x, -120], [x, 120])),
    ...[SIDE.foot, SIDE.foot - W].map((y) => seg([-120, y], [120, y])),
  ];

  return [
    ...side,
    ...side.map(mirrored),
    ...[MID.top, MID.bottom].flatMap((y) => [...disc([0, y], TOP), ...disc([0, y], OUT)]),
    ...[-OUT, -TOP, TOP, OUT].map((x) => seg([x, -120], [x, 120])),
    ...[SEAM + OVERLAP, -SEAM - OVERLAP, SEAM - OVERLAP, -SEAM + OVERLAP].map((x) => seg([x, -120], [x, 120])),
  ];
};

const all = outlines();
const rightLoaf = carveWhere(all, (p) => p[0] > -SEAM - OVERLAP && ink(p));
const middleLoaf = carveWhere(all, (p) => Math.abs(p[0]) < -SEAM + OVERLAP && ink(p));

/** Strikes the layout, inks the middle loaf, the right one, and the right one mirrored to the left. */
export const mitsuAwaBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.fill("millet", toPath(middleLoaf, PLACING));
  c.fill("millet", toPath(rightLoaf, PLACING));
  c.fill("millet", toPath(rightLoaf.map((loop) => loop.map(mirrored)), PLACING));
};
