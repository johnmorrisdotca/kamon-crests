// 三つ鞠挟み, as the 1892 crest book draws 三ッまりばさみ (frame 30, right page, fourth row, third column from the right): three
// six-point ball holders, one above two, each holding a ball. Their points meet: each holder's point toward the middle stands on
// the middle, and the facing points of two neighbours are one, so open lenses lie between them. The numbers are the cell's pixels
// from the middle, y up.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carve, circleThrough, disc, moved, rotated, shortArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

/** Each holder's six points 80 from its ball's centre, its sides arcs of radius 57.6; each ball's centre 80 from the middle. */
const REACH = 80;
const SIDE = 57.6;
/** The ball 35 in radius, inside a white line out to 39.5. */
const BALL = 35;
const LINE = 39.5;

const holder = (): Region => [0, 60, 120, 180, 240, 300].map((turn) => {
  const a: V = [0, REACH];
  const b: V = [(REACH * Math.sqrt(3)) / 2, REACH / 2];
  return rotated(shortArc(circleThrough(a, b, SIDE, [REACH, REACH]), a, b), -turn * DEG);
});

export const mitsuMaribasamiBuild = (c: Builder): void => {
  const k = R / (2 * REACH);
  c.guideCircle(C0, R);
  const one = carve([holder()], [disc([0, 0], LINE)]);
  for (const turn of [0, 120, 240]) {
    const at: V = [0, REACH];
    const place = (region: Region): Region => region.map((piece) => rotated(moved(piece, at), -turn * DEG));
    c.group(() => {
      c.fill("ball-holder", toPath(one.map(place), { k }));
      c.fill("ball-holder", toPath([place(disc([0, 0], BALL))], { k }));
    });
  }
};
