// The clematis, 鉄線, struck from its cell in the 1892 crest book (frame 34, left page, row 2, the leftmost cell): six pointed
// petals about the centre, a drop-shaped stamen on each, and two creases running in from each tip.
//
// The frame: the flower's centre at (0, 0), x to the right, y up, in the page's own units. One petal is struck, pointing up,
// and stepped round the centre six times. Every compass width is a whole number and every centre a grid point. A white line
// is 2 wide.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, angleOf, arcA, carve, circleCircle, disc, nearest, rotated, seg, thickSeg, toPath, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

const GAP = 2;
const PLACING: Placing = { k: 1 };
const TURNS = [0, 60, 120, 180, 240, 300];

/** A petal is what two circles of one width share: this one gives its right side, and its mirror the left. */
const SIDE: Circle = { c: [-24, 47], r: 54 };
const FAR: Circle = { c: [24, 47], r: 54 };
/** A stamen: a drop with its round end outward and its point toward the centre. */
const STAMEN: Circle = { c: [0, 33], r: 4 };
const STAMEN_POINT: V = [0, 8];
/** A crease: a white line ruled in from near the petal's tip, on each side of its axis. */
const CREASE: [V, V] = [[-2, 91], [-5, 61]];

const [tip, foot] = ((): [V, V] => {
  const crossings = circleCircle(SIDE.c, SIDE.r, FAR.c, FAR.r);

  return [nearest(crossings, [0, 96]), nearest(crossings, [0, 0])];
})();
/** The arc of a circle that runs anticlockwise from one of its points to another. */
const arcBetween = (circle: Circle, from: V, to: V): Piece => {
  const a0 = angleOf(circle.c, from);
  let a1 = angleOf(circle.c, to);
  if (a1 <= a0) a1 += Math.PI * 2;

  return arcA(circle.c, circle.r, a0, a1);
};
const petal: Region = [arcBetween(SIDE, foot, tip), arcBetween(FAR, tip, foot)];

/** The two points where lines ruled from the stamen's point touch its circle. */
const stamenTouches = ((): [V, V] => {
  const d = vdist(STAMEN_POINT, STAMEN.c);
  const u = vmul(vsub(STAMEN_POINT, STAMEN.c), 1 / d);
  const along = (STAMEN.r * STAMEN.r) / d;
  const across = (STAMEN.r * Math.sqrt(d * d - STAMEN.r * STAMEN.r)) / d;

  return [vadd(STAMEN.c, [u[0] * along - u[1] * across, u[1] * along + u[0] * across]), vadd(STAMEN.c, [u[0] * along + u[1] * across, u[1] * along - u[0] * across])];
})();
const stamen: Region[] = [disc(STAMEN.c, STAMEN.r), [seg(STAMEN_POINT, stamenTouches[0]), seg(stamenTouches[0], stamenTouches[1]), seg(stamenTouches[1], STAMEN_POINT)]];
const creases: Region[] = [thickSeg(CREASE[0], CREASE[1], GAP), thickSeg([-CREASE[0][0], CREASE[0][1]], [-CREASE[1][0], CREASE[1][1]], GAP)];

const stepped = (regions: Region[]): Region[] => TURNS.flatMap((turn) => regions.map((region) => region.map((piece) => rotated(piece, -turn * DEG))));

/**
 * Strikes one petal and steps it round six times, then opens the stamens and the creases. The petals overlap about the centre,
 * where a neighbour would ink over the point of a stamen, so the six are inked as one shape and not place by place.
 */
export const tessenBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideSpokes(6, 0, 96);
  c.fill("clematis", toPath(carve(stepped([petal]), stepped([...stamen, ...creases])), PLACING));
};
