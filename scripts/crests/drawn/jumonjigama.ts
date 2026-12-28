// 十文字鎌: four triangular openings with one corner on the rim, frame 22 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { disc, rotated, seg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const jumonjigamaBuild = (c: Builder): void => {
  const half = 15.5;
  const corner: V = [half, half];
  const rim: V = [half, Math.sqrt(R ** 2 - half ** 2)];
  const heel: V = [70, half];
  const opening = [seg(rim, corner), seg(corner, heel), seg(heel, rim)];
  const gaps = [0, 1, 2, 3].map((i) => opening.map((edge) => rotated(edge, -i * Math.PI / 2)));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("sickle", toPath([disc([0, 0], R), ...gaps].map(clockwiseOutline), { k: 1 }), "evenodd");
};
