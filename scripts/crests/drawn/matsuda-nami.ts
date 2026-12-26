// 松田波: the three crests and the three level bands of frame 28 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { carveWhere, disc, inside, moved, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line } from "./heart-tachibana.ts";

const water = -20;
const width = 2;
const side = smoothRun([
  [-29, water, 1], [-19, -10], [-10, 4], [-6, 15, 1], [-12, 14], [-17, 19], [-18, 26],
  [-13, 36], [-4, 39.5], [6, 35], [11, 25], [12, 15, 1], [20, 7], [23, -4], [16, water, 1],
]);
const sideLines: Mark[][] = [
  [[-14, -23, 1], [-5, -11], [0, 1], [2, 14, 1]],
  [[-2, -23, 1], [5, -11], [9, 7, 1]],
  [[9, -23, 1], [14, -11], [16, 2, 1]],
];
const middle = smoothRun([
  [-27, water, 1], [-19, -6], [-11, 10], [-10, 33, 1], [-21, 37], [-26, 47], [-22, 58], [-12, 68],
  [0, 71], [11, 65], [18, 51], [20, 25, 1], [25, 17], [26, 6], [23, -8], [18, water, 1],
]);
const middleLines: Mark[][] = [
  [[-23, -23, 1], [-14, -6], [-6, 11], [-2, 29, 1]],
  [[-14, -23, 1], [-5, -5], [4, 21, 1]],
  [[-5, -23, 1], [4, -4], [10, 14, 1]],
  [[4, -23, 1], [15, 1], [19, 23, 1]],
];

export const matsudaNamiBuild = (c: Builder): void => {
  c.precision(3);
  const radius = c.ring("ring-medium") - RING_GAP;
  const edge = disc([0, 0], radius);
  const band = (top: number, bottom: number): Region => [seg([-90, top], [90, top]), seg([-90, bottom], [90, bottom])];
  for (const y of [water - 2, water - 12, water - 22]) {
    const ink = carveWhere([...edge, ...band(y, y - 8)], (p) => inside(edge, p) && p[1] < y && p[1] > y - 8);
    c.fill("wave", toPath(ink.map(clockwiseOutline), { k: 1 }));
  }

  const draw = (body: Region, marks: Mark[][], x: number): void => {
    const shift = (loop: Region) => loop.map((piece) => moved(piece, [x, 0]));
    const wave = shift(body);
    const cuts = marks.flatMap((path) => line(path, width)).map(shift);
    const ink = carveWhere([...edge, ...wave, ...cuts.flat()], (p: V) =>
      inside(edge, p) && inside(wave, p) && !cuts.some((cut) => inside(cut, p)));
    c.fill("wave", toPath(ink, { k: 1 }), "evenodd");
  };
  draw(middle, middleLines, 0);
  draw(side, sideLines, -47);
  draw(side, sideLines, 47);
};
