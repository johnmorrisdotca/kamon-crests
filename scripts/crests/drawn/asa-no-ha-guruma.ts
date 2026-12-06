// The hemp-leaf wheel, 麻の葉車, struck from its cell in the 1892 crest book (frame 35, right page, row 1, second column from the
// right): a figure of ruled lines only. Three lines cross at the centre, six more make a six-pointed star, and the star's lines
// run on past its points to make, with two more lines each, a kite at the end of every spoke.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. One kite is ruled pointing up and stepped round
// the centre six times. Every line is inked 3 wide, about its own middle.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carve, onCircle, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const TURNS = [0, 60, 120, 180, 240, 300];
const LINE = 3;

/** The star's six points stand on this circle, one straight up; each is the inner corner of a kite. */
const STAR = 47;
/** The star's lines run on to this circle, where they end at the side corners of the kites. */
const SIDES = 73;
/** The kites' outer corners, the ends of the three lines through the centre, stand on this circle. */
const TIPS = 92;

/** The four corners of the kite that points up, anticlockwise from its inner corner. */
const KITE = ((): V[] => {
  const reach = Math.sqrt(SIDES * SIDES - (STAR / 2) ** 2) - (STAR * Math.sqrt(3)) / 2;
  const side: V = [reach / 2, STAR + (reach * Math.sqrt(3)) / 2];

  return [[0, STAR], side, [0, TIPS], [-side[0], side[1]]];
})();

/** Where two lines cross, each given by two points. */
const crossing = (a: V, b: V, c: V, d: V): V => {
  const along: V = [b[0] - a[0], b[1] - a[1]];
  const other: V = [d[0] - c[0], d[1] - c[1]];
  const t = ((c[0] - a[0]) * other[1] - (c[1] - a[1]) * other[0]) / (along[0] * other[1] - along[1] * other[0]);

  return [a[0] + along[0] * t, a[1] + along[1] * t];
};
/** A shape with straight sides (its corners anticlockwise), every side moved outward by a distance, or inward by a negative one. */
const grown = (corners: V[], by: number): V[] => {
  const sides = corners.map((from, i): [V, V] => {
    const to = corners[(i + 1) % corners.length] as V;
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const out: V = [((to[1] - from[1]) / length) * by, (-(to[0] - from[0]) / length) * by];

    return [[from[0] + out[0], from[1] + out[1]], [to[0] + out[0], to[1] + out[1]]];
  });

  return sides.map((side, i) => {
    const before = sides[(i + sides.length - 1) % sides.length] as [V, V];

    return crossing(before[0], before[1], side[0], side[1]);
  });
};
const outline = (corners: V[]): Region => corners.map((from, i) => seg(from, corners[(i + 1) % corners.length] as V));

/** The kite's outline as a band: its outer edge, and the two whites inside it, one each side of the line through the centre. */
const band = grown(KITE, LINE / 2);
const whites = ((): Region[] => {
  const [foot, side, top] = grown(KITE, -LINE / 2) as [V, V, V];
  const edge: [V, V] = [[LINE / 2, 0], [LINE / 2, 1]];
  const right: V[] = [crossing(foot, side, edge[0], edge[1]), side, crossing(side, top, edge[0], edge[1])];

  return [outline(right), outline(right.map((corner): V => [-corner[0], corner[1]]).reverse())];
})();
/** One side of the star, between the point straight up and the next point clockwise. */
const starSide = thickSeg([0, STAR], onCircle([0, 0], STAR, -30 * DEG), LINE);
/** Half of a line through the centre. */
const spoke = thickSeg([0, 0], [0, TIPS], LINE);

const stepped = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

/** Rules one kite with its spoke and one side of the star, steps them round six times, and inks every line. */
export const asaNoHaGurumaBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideCircle(C0, TIPS);
  c.guideCircle(C0, SIDES);
  c.guideCircle(C0, STAR);
  const lines = TURNS.flatMap((turn) => [stepped(outline(band), turn), stepped(starSide, turn), stepped(spoke, turn)]);
  const open = TURNS.flatMap((turn) => whites.map((white) => stepped(white, turn)));
  c.fill("hemp-leaf", toPath(carve(lines, open), PLACING));
};
