// 唐花菱, frame 22 of the 1891 book. Two facing halves leave a narrow, scalloped opening.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, carveWhere, disc, inside, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { both, pair } from "./heart-tachibana.ts";

export function karahanaBishiMukaiBanaBuild(c: Builder): void {
  c.precision(3);
  const height = 84;
  c.guideCircle(C0, R);
  c.guideCircle(C0, height);
  c.guideLine([100, 4], [100, 196]);
  c.guideLine([4, 100], [196, 100]);
  const tips: V[] = [[0, height], [R, 0], [0, -height], [-R, 0]];
  const lozenge = tips.map((p, i) => seg(p, tips[(i + 1) % 4]));
  const petals = both([
    [0, 100, 1], [102, 7, 1], [96, 0, 1], [74, 6], [62, 11, 1],
    [48, 9], [35, 11, 1], [26, 6], [14, 8, 1], [0, 4],
  ]);
  const cap = disc([0, height], 19);
  const trim = (shape: Region): Region[] => carveWhere([...shape, ...lozenge], (p) => inside(lozenge, p) && inside(shape, p));
  const vein = (x: number, y: number): Region[] => [thickSeg([0, height], [x, y], 2), disc([x, y], 1)];
  const cuts = [
    disc([0, height], 21), ...pair([thickSeg([0, height], [40, 1], 2)]),
    ...vein(0, 49), ...pair(vein(27, 50)),
  ];
  const flower = [...carve(trim(petals), cuts), ...trim(cap)];
  for (const turn of [0, 180]) c.fill("flower-lozenge", toPath(flower.map(clockwiseOutline), { k: 1, turn }), "evenodd");
}
