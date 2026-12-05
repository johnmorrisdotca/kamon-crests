// The double tachibana seen from the front, 八重向こう橘, struck from its cell in the 1892 crest book (frame 20, left page, row 1,
// third column from the right): six pointed petals round a plain disc, a rib from the disc to the tip of each, and three short
// arcs on the disc for the calyx.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. A petal is the lens two circles of width EDGE
// share; each circle's centre is where the compass, set at EDGE on the petal's tip, cuts the circle of HUB about the centre. Each petal
// lies over the next one clockwise, a white line clear of it, so one petal, cut by the one before it, is stepped round six times.
// A white line is 2.5 wide.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carveWhere, circleCircle, disc, nearest, rotated, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Piece, Placing, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const GAP = 2.5;
const SIXTHS = [0, 60, 120, 180, 240, 300];
const THIRDS = [0, 120, 240];

/** The petals' tips stand on the layout circle. */
const REACH = 96;
/** The compass width of a petal's edge, and the circle about the centre its two centres stand on. */
const EDGE = 82;
const HUB = 52;
/** The disc, and the white line round it. */
const DISC = 43.5;
/** A rib runs from the disc to this circle, short of the tip. */
const RIB_END = 90;
/** A calyx mark: the band between two circles about a centre this far out, cut off by the circle of MARK_ENDS about the centre. */
const MARK = { out: 32.5, r: 20 };
const MARK_ENDS = 23.5;

const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
/** A point turned counter-clockwise by this many degrees. */
const turnedBack = (p: V, deg: number): V => {
  const a = deg * DEG;

  return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
};

/** The two centres of the upright petal's edges: the right edge's centre stands on the left, and the left's on the right. */
const rightCentre = nearest(circleCircle([0, REACH], EDGE, [0, 0], HUB), [-40, 34]);
const leftCentre: V = [-rightCentre[0], rightCentre[1]];
const centresAt = (deg: number): V[] => [rightCentre, leftCentre].map((c) => turnedBack(c, deg));
const inLens = (p: V, deg: number, grow: number): boolean => centresAt(deg).every((c) => vdist(c, p) < EDGE + grow);

/** The upright petal, less the white line along the edge of the petal before it (counter-clockwise), the disc's white and its rib. */
const petal = ((): Piece[][] => {
  const outlines: Piece[] = [
    ...centresAt(0).flatMap((c) => disc(c, EDGE)),
    ...centresAt(60).flatMap((c) => disc(c, EDGE + GAP)),
    ...disc([0, 0], DISC + GAP),
    ...disc([0, 0], RIB_END),
    seg([-GAP / 2, -120], [-GAP / 2, 120]),
    seg([GAP / 2, -120], [GAP / 2, 120]),
  ];

  return carveWhere(outlines, (p) => {
    const r = Math.hypot(p[0], p[1]);
    const rib = Math.abs(p[0]) < GAP / 2 && p[1] > 0 && r < RIB_END;

    return inLens(p, 0, 0) && !inLens(p, 60, GAP) && r > DISC + GAP && !rib;
  });
})();

/** The disc, less its three calyx marks, on exact thirds. */
const markCentres = THIRDS.map((deg) => at(MARK.out, deg));
const plainDisc = ((): Piece[][] => {
  const outlines: Piece[] = [...disc([0, 0], DISC), ...disc([0, 0], MARK_ENDS), ...markCentres.flatMap((c) => [...disc(c, MARK.r), ...disc(c, MARK.r + GAP)])];

  return carveWhere(outlines, (p) => {
    const r = Math.hypot(p[0], p[1]);
    const mark = r < MARK_ENDS && markCentres.some((c) => vdist(c, p) > MARK.r && vdist(c, p) < MARK.r + GAP);

    return r < DISC && !mark;
  });
})();

/** Strikes the layout, inks the disc and its marks, then the upright petal, and steps the petal round, clockwise. */
export const yaeMukoTachibanaBuild = (c: Builder): void => {
  c.guideCircle(C0, REACH);
  c.guideCircle(C0, RIB_END);
  c.guideCircle(C0, HUB);
  c.guideCircle(C0, DISC + GAP);
  c.guideCircle(C0, DISC);
  c.guideCircle(C0, MARK.out);
  c.guideCircle(C0, MARK_ENDS);
  c.guideSpokes(6, 0, REACH);
  c.fill("tachibana", toPath(plainDisc, PLACING));
  for (const turn of SIXTHS) c.fill("tachibana", toPath(petal.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))), PLACING));
};
