// 裏桜: the back of the five-petalled blossom, with the calyx and a curved stalk. Frame 38 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, circleThrough, shortArc, mirrored, onCircle, reversedRun, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { line } from "./heart-tachibana.ts";

export const uraZakuraBuild = (c: Builder): void => {
  const valley = onCircle([0, 0], 77, 126 * DEG);
  const notch: V = [0, 84];
  const left = [shortArc(circleThrough(valley, notch, 26.5, [-19, 66]), valley, notch)];
  const side = [...left, ...reversedRun(left.map(mirrored))];
  const flower: Region = [0, 72, 144, 216, 288].flatMap((turn) => side.map((arc) => rotated(arc, -turn * DEG)));
  const calyx = line([
    [-4, -23, 1], [-15, -22], [-24, -25, 1], [-24, -13], [-21, -5, 1], [-35, 0], [-44, 15, 1],
    [-31, 18], [-18, 19, 1], [-7, 26], [0, 35, 1], [7, 26], [18, 19, 1], [31, 18], [44, 15, 1],
    [35, 0], [21, -5, 1], [24, -13], [24, -25, 1], [15, -22], [4, -23, 1],
  ], 2.2);
  const stalk = [
    ...line([[-10, 4, 1], [-6, -6], [-4, -22], [1, -36], [12, -47], [21, -51, 1], [25, -46, 1], [12, -37], [4, -24], [4, -8], [10, 4, 1]], 2.2),
  ];
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("cherry", toPath(carve([flower], [...calyx, ...stalk]).map(clockwiseOutline), { k: 1 }), "evenodd");
};
