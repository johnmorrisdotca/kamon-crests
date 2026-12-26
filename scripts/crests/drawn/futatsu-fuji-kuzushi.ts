// 二つ藤崩し: three flowers turned inwards, each with a pair of leaves along the rim. Frame 35 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, bowedArc, carve, disc, mirrored, onCircle, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { both, line } from "./heart-tachibana.ts";

const rim = { c: [0, 0] as V, r: R };
const at = (angle: number): V => onCircle(rim.c, R, (90 - angle) * DEG);

export const futatsuFujiKuzushiBuild = (c: Builder): void => {
  const cap = disc([0, 96], 16);
  const base = at(11);
  const tip = at(59);
  const edge: Region = [shortArc(rim, base, tip), bowedArc(tip, base, 17)];
  const vein = bowedArc([24, 85], [74, 52], 2);
  if (vein.t !== "A") throw new Error("The leaf vein needs an arc");
  const leaf = carve([edge], [thickArc(vein.c, vein.r, 2, vein.a0, vein.a1), cap]);
  const flower = both([[0, 82, 1], [11, 82, 1], [17, 70], [31, 57], [43, 45], [46, 36], [42, 27], [34, 22], [24, 23, 1], [13, 13], [0, 9]]);
  const bloom = carve([flower], [disc([0, 96], 18), ...line([[0, 84, 1], [0, 60, 1]], 4)]);
  const end = at(2 * Math.asin(8 / R) / DEG);
  const start: V = [-end[0], end[1]];
  const head: Region = [shortArc(rim, start, end), shortArc({ c: [0, 96], r: 16 }, end, start)];
  const unit = [...bloom, ...leaf, ...leaf.map((loop) => loop.map(mirrored)), head];
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("wisteria", toPath(unit.map(clockwiseOutline), { k: 1, turn }), "evenodd");
};
