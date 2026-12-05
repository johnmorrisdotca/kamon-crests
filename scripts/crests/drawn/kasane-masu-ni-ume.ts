// A plum blossom in two stacked measuring boxes, 重ね枡に梅, struck from its cell in the 1892 crest book (frame 31, left page,
// row 2, second column from the right): a square band standing upright and the same band turned an eighth of a turn, woven over
// and under where they cross, and inside them a plum blossom of five round petals with its calyx and stalk left white.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. Both squares' corners stand on the same two
// circles: the upright square's on the diagonals, the turned one's on the upright and level lines. Where they cross, the band
// beneath stops a white gap short of the band on top; going round clockwise from the top, the upright band is on top at the
// first crossing, the turned band at the next, and so on.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carve, carveWhere, circleThrough, disc, seg, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };

/** The circles the squares' corners stand on. */
const OUTER = 96;
const INNER = 78;
/** The white between a band and the band over it. */
const GAP = 2;

/** The plum: five petals of this radius, their centres on a circle of this radius. */
const PETAL = 22.5;
const PETAL_OUT = 29.5;
/** The calyx: a star whose points reach this far and whose hollows this far, its sides arcs of this radius. */
const STAR_POINT = 23;
const STAR_HOLLOW = 12;
const STAR_SIDE = 18;
/** The stalk: a white band this wide on an arc of this circle, from the middle round to its end. */
const STALK = 3;
const STALK_CIRCLE: V = [25, 0];
const STALK_R = 25;
const STALK_TO = 255;

const H = OUTER / Math.SQRT2;
const h = INNER / Math.SQRT2;
const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];

const inSquare = (p: V, half: number): boolean => Math.abs(p[0]) < half && Math.abs(p[1]) < half;
const inLozenge = (p: V, half: number): boolean => Math.abs(p[0] + p[1]) / Math.SQRT2 < half && Math.abs(p[0] - p[1]) / Math.SQRT2 < half;
/** Whether the turned band is on top here: in every other eighth of a turn, counted clockwise from the top. */
const lozengeOnTop = (p: V): boolean => {
  const clock = ((Math.atan2(p[0], p[1]) / DEG) % 360 + 360) % 360;

  return Math.floor(clock / 45) % 2 === 1;
};

/** The lines of an upright square and of a turned one, each long enough to cross the page. */
const squareLines = (half: number): Piece[] => [seg([-100, half], [100, half]), seg([-100, -half], [100, -half]), seg([half, -100], [half, 100]), seg([-half, -100], [-half, 100])];
const lozengeLines = (half: number): Piece[] => {
  const c = half * Math.SQRT2;

  return [seg([c - 100, 100], [c + 100, -100]), seg([-c - 100, 100], [-c + 100, -100]), seg([-100, c - 100], [100, c + 100]), seg([-100, -c - 100], [100, -c + 100])];
};

const upright = carveWhere([...squareLines(H), ...squareLines(h), ...lozengeLines(H + GAP), ...lozengeLines(h - GAP)], (p) =>
  inSquare(p, H) && !inSquare(p, h) && !(inLozenge(p, H + GAP) && !inLozenge(p, h - GAP) && lozengeOnTop(p)),
);
const turned = carveWhere([...lozengeLines(H), ...lozengeLines(h), ...squareLines(H + GAP), ...squareLines(h - GAP)], (p) =>
  inLozenge(p, H) && !inLozenge(p, h) && !(inSquare(p, H + GAP) && !inSquare(p, h - GAP) && !lozengeOnTop(p)),
);

/** The calyx: five points, the hollows between them, each side an arc of a circle standing outside the star. */
const calyx = ((): Region => {
  const sides: Piece[] = [];
  for (let i = 0; i < 5; i += 1) {
    const point = at(STAR_POINT, 72 * i);
    const hollow = at(STAR_HOLLOW, 72 * i + 36);
    const next = at(STAR_POINT, 72 * (i + 1));
    sides.push(shortArc(circleThrough(point, hollow, STAR_SIDE, at(40, 72 * i + 18)), point, hollow));
    sides.push(shortArc(circleThrough(hollow, next, STAR_SIDE, at(40, 72 * i + 54)), hollow, next));
  }

  return sides;
})();

const stalk = thickArc(STALK_CIRCLE, STALK_R, STALK, 180 * DEG, STALK_TO * DEG);

const plum = carve([disc([0, 0], PETAL_OUT), ...[0, 72, 144, 216, 288].map((turn) => disc(at(PETAL_OUT, turn), PETAL))], [calyx, stalk]);

/** Strikes the layout, inks the turned band and the upright one, then the plum with its calyx and stalk cut white. */
export const kasaneMasuNiUmeBuild = (c: Builder): void => {
  c.guideCircle(C0, OUTER);
  c.guideCircle(C0, INNER);
  c.guideCircle(C0, PETAL_OUT);
  c.guideSpokes(8, 0, 96);
  c.fill("measuring-box", toPath(turned, PLACING), "evenodd");
  c.fill("measuring-box", toPath(upright, PLACING), "evenodd");
  c.fill("plum", toPath(plum, PLACING), "evenodd");
};
