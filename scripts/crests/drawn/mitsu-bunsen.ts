// The three bunsen coins from frame 44 of the 1891 crest book, the character 文 read from the coin at the lower left, where it is clearest.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, onCircle, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { brushOutline } from "./brush-outline.ts";
import type { BrushCorner } from "./brush-outline.ts";

const COIN = 44;
const APART = 90;
const HOLE = 8.5;
/** 文 clockwise from the head of its dot, from the middle of the coin. */
const BUN: BrushCorner[] = [
  [-4.6, 41, 1.5], [3.8, 41, 1.8], [4.6, 36.8, 1],
  [8.6, 37.8, 6], [14.4, 37.6, 1.7], [15.6, 33.8, 1.7], [5, 32.8, 0.8],
  [8.6, 29.6, 1.8], [1, 21.8, 1],
  [8, 17.8, 20], [20.4, 13.4, 1.4], [19.6, 10.8, 1.4], [12.4, 9.6, 6], [-2.2, 18.8, 1.4],
  [-9.2, 12.4, 14], [-13.6, 11.6, 1.3], [-13.6, 13.6, 1.3], [-5, 21.6, 1.8],
  [-8.8, 25.4, 1.4], [-7.8, 28.2, 1.4], [-2, 25.2, 0.8],
  [1.4, 30.4, 1.6], [0, 31.6, 1.2], [-9.4, 29.8, 1.5], [-11.2, 33.8, 1.5], [-1.4, 35, 0.8], [-1.8, 37.8, 2],
];
const placed = BUN.map(([x, y, r]): BrushCorner => [x * 0.92, y * 0.92 + 2.2, r]);

export const mitsuBunsenBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const coin = carve([disc([0, 0], COIN)], [
    brushOutline([[-HOLE, HOLE, 0.4], [HOLE, HOLE, 0.4], [HOLE, -HOLE, 0.4], [-HOLE, -HOLE, 0.4]]),
    brushOutline(placed),
  ]);
  for (const angle of [90, -30, 210]) {
    const at: V = onCircle([0, 0], APART / Math.sqrt(3), angle * DEG);
    c.fill("coin", toPath(coin, { k: 1, at }), "evenodd");
  }
};
