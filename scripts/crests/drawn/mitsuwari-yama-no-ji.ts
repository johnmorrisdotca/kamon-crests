// 三つ割り山の字: a disc shared by three characters for mountain, their feet along the rim and their middle strokes meeting in the middle.
// Measured from frame 33 of the 1891 crest book, 1.65 print pixels to the unit.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carveWhere, disc, inside, reversedRun, mirrored, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const WHITE = 2.6;
/** The opening between two characters, on the upright line below the middle: a notch above and below, and a hollow on each side. */
const right: Region = [seg([0, -41.5], [23.5, -31]), bowedArc([23.5, -31], [20.5, -72.5], -4.8), bowedArc([20.5, -72.5], [0, -62.5], 3.2)];
const between: Region = [...right, ...reversedRun(right.map(mirrored))];
/** The opening in the foot of the character at the top. */
const eye: Region = [bowedArc([-36, 65], [36, 65], 9), bowedArc([36, 65], [-36, 65], 16.5)];

export const mitsuwariYamaNoJiBuild = (c: Builder): void => {
  c.precision(3);
  const rim = disc([0, 0], R);
  const openings = [eye, ...[120, -120].map((turn) => between.map((piece) => rotated(piece, turn * DEG)))];
  const foot = WHITE / 2 / Math.cos(30 * DEG);
  const edges: Region = [[-1, 1], [1, 1]].map(([side]) => seg([0, foot], [side * 100 * Math.cos(30 * DEG), foot + 50] as V));
  const inked = (p: V): boolean => inside(rim, p) && p[1] > foot + Math.abs(p[0]) * Math.tan(30 * DEG) && !openings.some((loop) => inside(loop, p));
  const character = carveWhere([...rim, ...edges, ...openings.flat()], inked);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("yama-no-ji", toPath(character, { k: 1, turn }), "evenodd");
};
