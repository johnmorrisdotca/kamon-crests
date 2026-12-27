import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, disc, inside, carveWhere, mirrored, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { solid } from "./solid-parts.ts";
import { both, line } from "./heart-tachibana.ts";
import { curledBand } from "./quince-band.ts";

const pair = (shape: Region): Region[] => [shape, shape.map(mirrored)];
const edge: Region = [
  seg([0, 80], [R, 0]), seg([R, 0], [0, -80]), seg([0, -80], [-R, 0]), seg([-R, 0], [0, 80]),
];
const central = both([[0, 21], [13, 23], [22, 29, 1], [30, 20], [29, 10], [23, 3], [14, 1, 1], [0, 1, 1]]);
const side = smoothRun([[24, 32, 1], [33, 28], [47, 31], [54, 39, 1], [R + 4, 1, 1], [70, 1, 1], [44, 8], [32, 18]]);
const petal = both([[0, 34], [6, 36], [9, 40, 1], [15, 42], [17, 49], [13, 60], [6, 70, 1], [0, 72, 1]]);
const wing = smoothRun([[15, 41, 1], [18, 50], [8, 74, 1], [52, 45, 1], [31, 42], [23, 41]]);
const curl = smoothRun([[25, 35], [27, 39], [30, 39], [32, 35], [38, 35], [48, 41, 1], [55, 39, 1], [44, 32], [32, 31], [27, 32]]);

export const kaBishiBuild = (c: Builder): void => {
  const band = curledBand({ c: [0, -53], r: 30 }, { c: [0, -53], r: 25 }, { c: [19, -35], r: 4.5 }, 2, 0)
    .map((loop) => loop.map((piece) => rotated(piece, Math.PI)));
  const stamen = line([[0, 70, 1], [0, 55, 1]], 4);
  const clip = (shapes: Region[]): Region[] =>
    carveWhere([...edge, ...shapes.flat()], (p) => inside(edge, p) && shapes.some((shape) => inside(shape, p)));
  const lobes = stacked([
    solid(central), ...pair(side).map((loop) => solid(loop)), ...pair(curl).map((loop) => solid(loop)), solid(band[0]),
  ], 1.7).flatMap(clip);
  const petals = [
    ...clip(carve([petal], [...stamen, disc([0, 80], 18)])),
    ...clip(pair(wing).flatMap((loop) => {
      const [cut] = stacked([solid(loop), solid(petal), solid(band[0]), ...pair(curl).map((piece) => solid(piece))], 2);
      return carve(cut, [disc([0, 80], 18)]);
    })),
    ...clip([disc([0, 80], 16)]),
  ];

  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 80);
  c.guideSpokes(4);
  // The flower and the quince lobes both meet the four sides of the lozenge.
  for (const turn of [0, 180]) {
    const sign = turn === 0 ? 1 : -1;
    c.guideLine([100, 100 - sign * 80], [100 + sign * R, 100], "karahana");
    c.guideLine([100, 100 - sign * 80], [100 - sign * R, 100], "karahana");
  }
  for (const turn of [0, 180]) c.fill("quince-lobes", toPath(lobes.map(clockwiseOutline), { k: 1, turn }));
  for (const turn of [0, 180]) c.fill("karahana", toPath(petals.map(clockwiseOutline), { k: 1, turn }));
};
