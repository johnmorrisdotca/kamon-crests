// A snow ring of five, 五つ雪輪, struck from its cell in the 1892 crest book (frame 15, right page, row 1, fourth column from the
// right): a band whose outer edge rises and falls in ten round bumps, a big one and a small one in turn, about a plain round of
// white, with a small white round in each big bump.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. One unit, a big bump with the halves of the small
// bumps either side of it, is cut between two lines through the centre and stepped round five times. As in 雪輪, the unit is cut
// a little wider than its fifth, so that each overlaps the next by OVERLAP and no seam shows between them.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, rotated, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Piece, Placing, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const TURNS = [0, 72, 144, 216, 288];

/** A big bump: a circle this far out on the unit's line, of this radius, so it reaches the layout circle. */
const BIG = { out: 43, r: 53 };
/** A small bump: a circle this far out on the line halfway to the next unit, of this radius. */
const SMALL = { out: 63.5, r: 31 };
/** The round of white inside the band. */
const INNER = 70.5;
/** The white round in each big bump. */
const EAR = { out: 84, r: 6 };
/** The notches stand at about 89.7, so every point nearer the centre than this is inside the outer edge. */
const WITHIN = 85;
/** How far, in degrees, each unit runs on under the next. */
const OVERLAP = 4;
const HALF = 36 + OVERLAP / 2;

const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];

const bumps = TURNS.flatMap((turn) => [
  { c: at(BIG.out, turn), r: BIG.r },
  { c: at(SMALL.out, turn + 36), r: SMALL.r },
]);
const ears = TURNS.map((turn) => at(EAR.out, turn));

const ink = (p: V): boolean => {
  const r = Math.hypot(p[0], p[1]);
  const inUnit = Math.abs(Math.atan2(p[0], p[1]) / DEG) < HALF;
  const inside = r < WITHIN || bumps.some((b) => vdist(b.c, p) < b.r);

  return inUnit && inside && r > INNER && ears.every((e) => vdist(e, p) > EAR.r);
};

/** The unit that stands at the top: the band between the bumps and the round of white, less the white round of its ear. */
const unit = ((): Piece[][] => {
  const outlines: Piece[] = [...bumps.flatMap((b) => disc(b.c, b.r)), ...disc([0, 0], INNER), ...disc(at(EAR.out, 0), EAR.r), ...[-HALF, HALF].map((deg) => seg([0, 0], at(130, deg)))];

  return carveWhere(outlines, ink);
})();

/** Strikes the layout, then inks the unit at the top and steps it round, clockwise. */
export const itsutsuYukiwaBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideCircle(C0, BIG.out);
  c.guideCircle(C0, SMALL.out);
  c.guideCircle(C0, EAR.out);
  c.guideSpokes(5, 0, 96);
  c.guideSpokes(5, 36, 96);
  for (const turn of TURNS) c.fill("snow-ring", toPath(unit.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))), PLACING));
};
