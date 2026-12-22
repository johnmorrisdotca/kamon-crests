// ゆきワ, frame 41 of the 1892 crest book (right page, row 4, fourth column from the right): a whole disc whose edge rises and falls
// in twelve round bumps, a big one and a small one in turn, with a small white round under the crown of each big bump.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. One unit, a big bump with the halves of the small
// bumps either side of it, is cut between two lines through the centre and stepped round six times. As in 雪輪, the unit is cut a
// little wider than its sixth, so that each overlaps the next by OVERLAP and no seam shows between them.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, bandEdge, carveWhere, disc, rotated, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Piece, Placing, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const TURNS = [0, 60, 120, 180, 240, 300];

/** A big bump: a circle this far out on the unit's line, of this radius, so it reaches the layout circle. */
const BIG = { out: 55, r: 41 };
/** A small bump: a circle this far out on the line halfway to the next unit, of this radius, reaching the layout circle too. */
const SMALL = { out: 71, r: 25 };
/** The white round under the crown of each big bump. */
const EAR = { out: 88, r: 5 };
/** The notches stand at about 89.6, so every point nearer the centre than this is inside the edge. */
const WITHIN = 85;
/** How far, in degrees, each unit runs on under the next. */
const OVERLAP = 4;
const HALF = 30 + OVERLAP / 2;

const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];

const bumps = TURNS.flatMap((turn) => [
  { c: at(BIG.out, turn), r: BIG.r },
  { c: at(SMALL.out, turn + 30), r: SMALL.r },
]);
const ears = TURNS.map((turn) => at(EAR.out, turn));

const ink = (p: V): boolean => {
  const inUnit = Math.abs(Math.atan2(p[0], p[1]) / DEG) < HALF;
  const inside = Math.hypot(p[0], p[1]) < WITHIN || bumps.some((b) => vdist(b.c, p) < b.r);

  return inUnit && inside && ears.every((e) => vdist(e, p) > EAR.r);
};

/** The unit that stands at the top: the disc out to its bumps, less the white round of its ear. Its two straight sides lie under its neighbours, and are left out of the trace. */
const unit = ((): Piece[][] => {
  const outlines: Piece[] = [...bumps.flatMap((b) => disc(b.c, b.r)), ...disc(at(EAR.out, 0), EAR.r), ...[-HALF, HALF].map((deg) => bandEdge(seg([0, 0], at(130, deg)), seg([0, 0], at(130, deg)), 0, -Math.sign(deg)))];

  return carveWhere(outlines, ink);
})();

/** Strikes the layout, then inks the unit at the top and steps it round, clockwise. */
export const maruYukiwaBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  c.guideCircle(C0, EAR.out);
  c.guideCircle(C0, SMALL.out);
  c.guideCircle(C0, BIG.out);
  c.guideSpokes(6, 0, R);
  c.guideSpokes(6, 30, R);
  for (const turn of TURNS) c.fill("snow-ring", toPath(unit.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))), PLACING));
};
