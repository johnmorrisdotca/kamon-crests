// 氷雪輪 (こほりゆきワ), frame 41 of the 1892 crest book: two rounds of six pointed petals round a six-pointed star, in a toothed
// outline, parted by white lines.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. Every piece of ink stands alone between white
// lines. The pieces of one sixth are built once at the top and stepped round the other five places together, clockwise.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bandEdge, carveWhere, circleThrough, disc, rotated, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/**
 * The rounds: the outer petals' tips, the middle petals' tips and the star's tips, each round's petals meeting on the next circle
 * in; the star's notches; the compass width of each round's petal sides; where a tooth's two sides leave the outline, across and up
 * from the tooth's own line; and the white line.
 */
export const KORI_YUKIWA = { tips: [88, 50, 29], notch: 12, sweeps: [60, 34, 50], tooth: [12.5, 83], white: 2 } as const;

const PLACING: Placing = { k: 1 };
const TURNS = [0, 60, 120, 180, 240, 300];
const O: V = [0, 0];

const at = (r: number, clock: number): V => [r * Math.sin(clock * DEG), r * Math.cos(clock * DEG)];
const clockOf = (p: V): number => Math.atan2(p[0], p[1]) / DEG;
const spun = (p: V, clock: number): V => [p[0] * Math.cos(clock * DEG) + p[1] * Math.sin(clock * DEG), p[1] * Math.cos(clock * DEG) - p[0] * Math.sin(clock * DEG)];
const within = (circle: Circle, grow: number, p: V): boolean => vdist(circle.c, p) < circle.r + grow;
/**
 * The edge of a white line: the circle `grow` off the line's own circle, marked with that circle as its centreline. The petal's
 * edge carries the line's width, so the line is ruled once; the ground's edge of the same line carries none and is left to it.
 */
const grown = (circle: Circle, grow: number, width: number = 0): Region => disc(circle.c, circle.r + grow).map((edge) => bandEdge(edge, disc(circle.c, circle.r)[0], width, grow < 0 ? -1 : 1));
/** The edge of the white line round a circle about the centre: outside it under a petal, which carries the line, and inside it over the next round's ground. */
const round = (r: number, grow: number, width: number = 0): Region => disc(O, r + grow).map((edge) => bandEdge(edge, disc(O, r)[0], width, grow < 0 ? -1 : 1));

const s = KORI_YUKIWA;
const half = s.white / 2;
const joins = [s.tips[1], s.tips[2], s.notch];

/** The right side of the petal at the top of each round, and the left side of the next petal clockwise, which it meets a twelfth of a turn on. */
const right = s.tips.map((tip, i): Circle => circleThrough(at(tip, 0), at(joins[i], 30), s.sweeps[i], [-s.sweeps[i], 0]));
const left = right.map((side): Circle => ({ c: [-side.c[0], side.c[1]], r: side.r }));
const next = left.map((side): Circle => ({ c: spun(side.c, 60), r: side.r }));

/** The outline between the top petal's tip and the next: a straight shoulder, a tooth on the line halfway, and a shoulder again. */
const tooth = at(R, 30);
const shoulders = [-1, 1].map((k): V => spun([k * s.tooth[0], s.tooth[1]], 30));
const outline: Piece[] = [seg(at(s.tips[0], 0), shoulders[0]), seg(shoulders[0], tooth), seg(tooth, shoulders[1]), seg(shoulders[1], at(s.tips[0], 60))];
const under = (a: V, b: V, p: V): boolean => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) < 0;
const inOutline = (p: V): boolean => outline.slice(...(clockOf(p) < 30 ? [0, 2] : [2, 4])).some((edge) => edge.t === "L" && under(edge.a, edge.b, p));

const between = (p: V): boolean => clockOf(p) > 0 && clockOf(p) < 60;

/** A petal: the lens between its two sides, each taken in by half the white line, down to the white line round the next circle in. */
const petal = (i: number): Region[] =>
  carveWhere([...grown(right[i], -half, s.white), ...grown(left[i], -half, s.white), ...round(joins[i], half, s.white)], (p) => p[1] > 0 && within(right[i], -half, p) && within(left[i], -half, p) && vdist(O, p) > joins[i] + half);

/** The ground between two petals of a round, out to the round's own edge. */
const ground = (i: number, edge: Piece[], inEdge: (p: V) => boolean): Region[] =>
  carveWhere([...grown(right[i], half), ...grown(next[i], half), ...edge], (p) => between(p) && inEdge(p) && vdist(O, p) > joins[i] && !within(right[i], half, p) && !within(next[i], half, p));

/** An arm of the star: the lens between its two sides, cut off along the lines of the arms either side of it, where the arms run into one another. */
const arm = carveWhere(
  [...grown(right[2], -half, s.white), ...grown(left[2], -half, s.white), ...[60, -60].map((clock) => bandEdge(seg(O, at(s.tips[2], clock)), seg(O, at(s.tips[2], clock)), 0, -Math.sign(clock)))],
  (p) => Math.abs(clockOf(p)) < 60 && within(right[2], -half, p) && within(left[2], -half, p),
);

const units: Region[][] = [
  ground(0, outline, inOutline),
  petal(0),
  ground(1, round(s.tips[1], -half), (p) => vdist(O, p) < s.tips[1] - half),
  petal(1),
  ground(2, round(s.tips[2], -half), (p) => vdist(O, p) < s.tips[2] - half),
  arm,
];

/**
 * Strikes the layout, then inks the pieces of the sixth at the top and steps them round together, clockwise. Written to two
 * decimals: at three, the star's top point stands exactly on the middle line of a row of a quarter-unit grid, where a count of
 * crossings along the row pairs the pieces of the one shape wrongly and inks across a white line.
 */
export const koriYukiwaBuild = (c: Builder): void => {
  c.precision(2);
  c.guideCircle(C0, R);
  for (const r of [...s.tips, s.notch]) c.guideCircle(C0, r);
  c.guideSpokes(6, 0, R);
  c.guideSpokes(6, 30, R);
  for (const turn of TURNS) c.fill("snow-ring", toPath(units.flat().map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))), PLACING));
};
