// The nested squares of frame 14 of the 1892 crest book: each square stands on the middles of the sides round it.
import type { Builder } from "../../construct/builder.ts";
import { carve, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const PARTING = 2.4;
const upright = (half: number): V[] => [[half, half], [-half, half], [-half, -half], [half, -half]];
const turned = (reach: number): V[] => [[reach, 0], [0, reach], [-reach, 0], [0, -reach]];
const next = (corners: V[], i: number): V => corners[(i + 1) % corners.length];

export const orikaeshiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const outer = turned(R);
  const sheet: Region = outer.map((corner, i) => seg(corner, next(outer, i)));
  const folds = [upright(R / 2), turned(R / 2), upright(R / 4)].flatMap((square) => square.map((corner, i) => thickSeg(corner, next(square, i), PARTING)));
  c.fill("square-frame", toPath(carve([sheet], folds), { k: 1 }), "evenodd");
};
