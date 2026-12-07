import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, circleThrough, disc, inside, lineCircle, mirrored, nearest, reversedRun, rotated, seg, shortArc, toPath, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { outline } from "./eiraku.ts";
import { HANABISHI_SIDE } from "./hanabishi.ts";

const part = "flower-lozenge";
const atTurn = (loop: Region, turn: number): Region => loop.map((piece) => rotated(piece, turn * DEG));
const symmetric = (half: Region): Region => [...half, ...reversedRun(half.map(mirrored))];

export const hanabishiKuzushiBuild = (c: Builder): void => {
  const tip: V = [0, 81];
  const side: V = [R, 0];
  const nearTip: V = [18, 57];
  const nearSide: V = [68, 13];
  const shoulder: V = [50, 43];
  const inner: V = [28, 21];
  const upper = circleThrough(shoulder, inner, 20, [30, 41]);
  const lateral = circleThrough(shoulder, inner, 21, [49, 22]);
  const neck = nearest(lineCircle(nearTip, [0, nearTip[1]], upper.c, upper.r), nearTip);
  const flank = nearest(lineCircle(nearSide, [nearSide[0], 0], lateral.c, lateral.r), nearSide);
  const tipCircle = circleThrough(tip, neck, 25, [-7, 57]);
  const sideCircle = circleThrough(flank, side, 27, [73, -13]);
  const quarter = [
    shortArc(tipCircle, tip, neck),
    shortArc(upper, neck, shoulder),
    shortArc(lateral, shoulder, flank),
    shortArc(sideCircle, flank, side),
  ];

  const first = [...quarter, ...reversedRun(quarter.map((piece) => rotated(mirrored(piece), Math.PI)))];
  const perimeter = [...first, ...first.map((piece) => rotated(piece, Math.PI))];
  // The same two circles turn into the eye at the point where the shoulders meet.
  const eye = [shortArc(upper, shoulder, inner), shortArc(lateral, inner, shoulder)];
  const eyes = [eye, reversedRun(eye.map(mirrored))];
  const openings = [...eyes, ...eyes.map((loop) => loop.map((piece) => rotated(piece, Math.PI)))];
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideLine([100, 4], [100, 196]);
  c.guideLine([4, 100], [196, 100]);
  c.fill(part, toPath([perimeter, ...openings], { k: 1 }), "evenodd");
};

const outerTie = symmetric(outline([
  "0,56 16,66 7,63",
  "16,66 37,56 29,64",
  "37,56 40,39 41,48",
  "40,39 24,24 34,31",
  "24,24 0,9 11,16",
]));
const innerTie = symmetric(outline([
  "0,50 11,42 1,44",
  "11,42 16,48 15,44",
  "16,48 13,52 13,49",
  "13,52 27,57 20,58",
  "27,57 34,44 34,53",
  "34,44 21,30 29,36",
  "21,30 0,16 11,25",
]));

/** The plain side petal is kept, with the other pair replaced by open tied loops. */
export const musubiHanabishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(4);
  const lobes = [{ c: [0, 0] as const, r: 67 }, ...HANABISHI_SIDE.lobes];
  const circles = lobes.flatMap((circle) => disc([...circle.c], circle.r));
  const slots = symmetric(outline(["0,17 0,40 2.4,31"]));
  const eye = atTurn(slots, -90);
  const seams = [seg([14, -200], [14, 200]), seg([-6, -2], [103, 75]), seg([-6, 2], [103, -75])];
  const petal = carveWhere([...circles, ...eye, ...seams], (p) => p[0] > 14 && Math.abs(p[1]) < (p[0] + 6) * (77 / 109) - 2 && lobes.some((one) => vdist(p, [...one.c]) < one.r) && !inside(eye, p));
  for (const turn of [0, 180]) {
    c.fill(part, toPath(petal, { k: .96, turn }), "evenodd");
    c.fill(part, toPath([outerTie, innerTie], { k: .96, turn }), "evenodd");
  }
  c.fill(part, toPath([disc([0, 0], 10.8), disc([0, 0], 1.8)], { k: 1 }), "evenodd");
};
