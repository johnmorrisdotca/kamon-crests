import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "flower-lozenge";
const white = 2;
const heart = 11.8;
const upright = (half: readonly Mark[]): Region => smoothRun([...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()]);

const upperPetal = upright([
  [0, 73.5, 1], [6.8, 67.5], [11.6, 60], [13.6, 53, 1], [33.6, 57, 1], [28.7, 37.7], [13, 13.4, 1], [4, 5, 1],
]);
const sidePetal = upright([
  [0, 96, 1], [6.9, 88.2], [12.1, 78.4], [14.9, 64.1, 1], [27, 71, 1], [26.4, 50], [21.2, 29.9], [11.4, 13.9, 1], [3, 4.9, 1],
]);
const stamen = (top: number, wide: number, foot: number): Region[] => [
  disc([0, top - wide], wide),
  smoothRun([[wide, top - wide, 1], [foot, 6, 1], [-foot, 6, 1], [-wide, top - wide, 1]]),
];

const upper = carve([upperPetal], [disc([0, 0], heart + white), ...stamen(37.8, 4.6, 3.6)]);
const side = carve([sidePetal], [disc([0, 0], heart + white), ...stamen(44.2, 4.6, 3.6)]);

export const oniHanabishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    for (const turn of [0, 180]) {
      c.fill(motif, toPath(upper.map((loop) => loop.map((piece) => rotated(piece, turn * DEG))), { k: 1 }), "evenodd");
      c.fill(motif, toPath(side.map((loop) => loop.map((piece) => rotated(piece, (turn - 90) * DEG))), { k: 1 }), "evenodd");
    }
    c.fill(motif, toPath([disc([0, 0], heart)], { k: 1 }));
  });
};
