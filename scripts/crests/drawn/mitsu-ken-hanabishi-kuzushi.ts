// 三つ剣花菱崩し, frame 9 of the 1891 book. The swords' points meet the rim between the three flowers.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { bowedArc, carve, circleThrough, shortArc, vadd, vmul, vsub, carveWhere, disc, inside, mirrored, reversedRun, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { both } from "./heart-tachibana.ts";

export function mitsuKenHanabishiKuzushiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const rim = disc([0, 0], R);
  const field = disc([0, 0], R - 2);
  const reach = disc([0, 0], R - 1.8);
  const cap = disc([0, 99], 16);
  const petals = both([
    [0, 95], [16, 87], [29, 79], [39, 68], [41, 56],
    [37, 47], [27, 43], [15, 46, 1], [9, 38], [0, 35],
  ]);
  const flower = carve([petals], [disc([0, 99], 18), thickSeg([0, 94], [0, 57], 2)]);
  const heart = carveWhere([...cap, ...reach], (p) => inside(cap, p) && inside(reach, p));
  const base = circleThrough([6, 66], [31, 60], 69, [0, 0]);
  const outer = { c: base.c, r: base.r + 2 };
  const edge = (p: V): V => vadd(base.c, vmul(vsub(p, base.c), outer.r / base.r));
  const side: Region = [bowedArc([0, 95], edge([6, 66]), 1.4),
    shortArc(outer, edge([6, 66]), edge([31, 60])), seg(edge([31, 60]), [31, 60]), shortArc(base, [31, 60], [6, 66])];
  const sword: Region = [...side, seg([6, 66], [-6, 66]), ...reversedRun(side.map(mirrored))];
  for (const turn of [0, 120, 240]) {
    c.fill("flower-lozenge", toPath([...flower, ...heart].map(clockwiseOutline), { k: 1, turn }), "evenodd");
  }
  for (const turn of [60, 180, 300]) c.fill("sword", toPath([sword], { k: 1, turn }));
  c.fill("flower-lozenge", toPath([rim, field].map(clockwiseOutline), { k: 1 }), "evenodd");
}
