// 葉付き三つ藤: three flowers and three leaves, alternately, from frame 35 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, disc, mirrored, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { both, line } from "./heart-tachibana.ts";

export const hatsukiMitsuFujiBuild = (c: Builder): void => {
  const heart = disc([0, 0], 13);
  const space = disc([0, 0], 15);
  const leaf = both([[0, 10, 1], [11, 16], [19, 31], [22, 49], [20, 67], [12, 84], [0, 92]]);
  const blade = carve([leaf], [space, ...line([[0, 19, 1], [0, 89, 1]], 2.2)]);
  const petal = both([[0, 10, 1], [6, 10, 1], [12, 23], [25, 38], [42, 52], [48, 63], [46, 74], [36, 81], [24, 79, 1], [15, 91], [0, 96]]);
  const gap = both([[0, 9, 1], [12, 14], [21, 30], [24, 49], [22, 68], [14, 86], [0, 94]]);
  const side: Region = gap.map((piece) => rotated(piece, 60 * DEG));
  const bloom = carve([petal], [space, side, side.map(mirrored), ...line([[0, 10, 1], [0, 38, 1]], 5.4)]);
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("wisteria", toPath([heart, disc([0, 0], 2.3)].map(clockwiseOutline), { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) {
    c.fill("wisteria", toPath(blade.map(clockwiseOutline), { k: 1, turn }), "evenodd");
    c.fill("wisteria", toPath(bloom.map(clockwiseOutline), { k: 1, turn: turn + 60 }), "evenodd");
  }
};
