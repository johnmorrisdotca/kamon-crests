// 石持ち三つ分銅: the three openings of frame 35 of the 1891 crest book, with the side bites of 分銅.
import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, rotated, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const kokumochiMitsuFundoRyokakeBuild = (c: Builder): void => {
  const weight = carve([disc([0, 51], 41)], [disc([-28, 51], 14), disc([28, 51], 14)]);
  const openings = [0, -120, 120].flatMap((angle) => weight.map((loop) => loop.map((edge) => rotated(edge, angle * DEG))));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("weight", toPath([disc([0, 0], R), ...openings].map(clockwiseOutline), { k: 1 }), "evenodd");
};
