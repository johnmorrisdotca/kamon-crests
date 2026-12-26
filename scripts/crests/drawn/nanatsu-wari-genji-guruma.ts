// 七つ割り源氏車: the seven spokes and the staggered joins of frame 32 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { carve, DEG, disc, onCircle, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const nanatsuWariGenjiGurumaBuild = (c: Builder): void => {
  const centre: V = [0, 0];
  const turns = Array.from({ length: 7 }, (_, i) => (360 * i) / 7);
  const seams = turns.map((turn) => {
    const angle = (90 - turn) * DEG;
    return thickSeg(onCircle(centre, 68, angle), onCircle(centre, 98, angle), WEIGHT.hair);
  });
  const rim = carve([disc(centre, R)], [disc(centre, 69.8), ...seams]).map(clockwiseOutline);
  const sector = (outer: number, inner: number, span: number) =>
    clockwiseOutline(thickArc(centre, (outer + inner) / 2, outer - inner, (90 - span / 2) * DEG, (90 + span / 2) * DEG));
  const felloe = sector(68.2, 53.8, 360 / 7 - 17);
  const spoke = sector(52.2, 13.8, 19);
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("wheel", toPath(rim, { k: 1 }));
  for (const turn of turns) c.fill("wheel", toPath([felloe], { k: 1, turn }));
  for (const turn of turns) c.fill("wheel", toPath([spoke], { k: 1, turn }));
  c.fill("wheel", toPath([clockwiseOutline(disc(centre, 12.2))], { k: 1 }));
};
