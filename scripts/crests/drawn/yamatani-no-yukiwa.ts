// 山谷のゆきわ (山谷の雪輪), frame 41 of the 1892 crest book: a star of six lozenges, and in each of its notches a jagged leaf of
// ruled lines that stands out to the layout circle, three teeth to a side.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. The leaf at the top is written as its right half,
// from its foot in the star's notch out to its end, and mirrored; the other five are the same leaf turned.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bandEdge, lineLine, mirrored, reversedRun, rotated, seg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/**
 * The star's notches, where its six lozenges meet their neighbours; the white line; and the leaf's right side, across and out from
 * the centre: the corner above its foot, the hollows between its teeth, the two side teeth after the first, the end tooth's place
 * across, and the notch in its end. The first tooth meets the next leaf's on the line between them, `meet` out; the end teeth stand
 * on the layout circle.
 */
export const YAMATANI = { notch: 26, white: 2, corner: [13, 50], meet: 64.5, hollows: [[15, 66], [12, 80.5]], second: [34, 76], end: 25, dip: 87 } as const;

const PLACING: Placing = { k: 1 };
const TURNS = [0, 60, 120, 180, 240, 300];

const s = YAMATANI;
const half = s.white / 2;
const at = (r: number, clock: number): V => [r * Math.sin(clock * DEG), r * Math.cos(clock * DEG)];
const closed = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));
const point = s.notch * Math.sqrt(3);

/**
 * The lozenge between the top notch and the next, clockwise: its corners drawn in about its middle, so that half the white line is
 * left on every side. Each side is the edge of a white line whose centreline is the star's own line; the lozenge carries the line
 * on three sides, and leaves the fourth to the next lozenge.
 */
const lozenge = ((): Region => {
  const middle = at(point / 2, 30);
  const keep = 1 - half / ((s.notch * Math.sin(60 * DEG)) / 2);
  const corners: V[] = [[0, 0], at(s.notch, 0), at(point, 30), at(s.notch, 60)];

  return closed(corners.map((corner) => vadd(middle, vmul(vsub(corner, middle), keep)))).map((edge, i) => bandEdge(edge, seg(corners[i], corners[(i + 1) % 4]), i < 3 ? s.white : 0, 1, true));
})();

/** The leaf at the top: its foot fills the notch, half the white line off the star, and narrows from the star's points to the corner. */
const leaf = ((): Region => {
  const foot: V = [0, s.notch + half / Math.sin(60 * DEG)];
  const corner: V = [s.corner[0], s.corner[1]];
  const heel = lineLine(foot, vadd(foot, at(1, 60)), at(point, 30), corner);
  const [first, second] = s.hollows.map(([x, y]): V => [x, y]);
  const side: V[] = [heel, corner, at(s.meet, 30), first, [s.second[0], s.second[1]], second, [s.end, Math.sqrt(R * R - s.end * s.end)]];
  const right: Piece[] = [foot, ...side, [0, s.dip] as V].map((from, i, all) => seg(from, all[i + 1] ?? from)).slice(0, -1);
  // The foot's side is the other edge of the white line the lozenge beside it carries.
  bandEdge(right[0], seg(at(s.notch, 0), at(point, 30)), 0, -1, true);

  return [...right, ...reversedRun(right.map(mirrored))];
})();

/** Strikes the layout, steps the compass round the circle of the star's notches, rules the six lines from the centre, then inks the six lozenges and the six leaves, clockwise from the top. */
export const yamataniNoYukiwaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.stepRound(s.notch);
  c.guideSpokes(6, 0, R);
  for (const unit of [lozenge, leaf]) for (const turn of TURNS) c.fill("snow-ring", toPath([unit.map((piece) => rotated(piece, -turn * DEG))], PLACING));
};
