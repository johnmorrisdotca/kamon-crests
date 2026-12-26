import type { Builder } from "../../construct/builder.ts";
import { arcTo, DEG, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export const manjiKutsuwaBuild = (c: Builder): void => {
  const centre: V = [0, 0];
  const reach = 65;
  const arm = 18;
  const cut = 26;
  const height = (radius: number, x: number): number => Math.sqrt(radius * radius - x * x);
  const start: V = [cut, height(R, cut)];
  const end: V = [height(R, arm), -arm];
  const corner: V = [arm, -arm];
  const foot: V = [arm, -height(reach, arm)];
  const inner: V = [height(reach, cut), -cut];
  const quarter: Region = [
    arcTo({ c: centre, r: R }, start, end, false),
    seg(end, corner), seg(corner, foot),
    arcTo({ c: centre, r: reach }, foot, inner, true),
    seg(inner, [height(R, cut), -cut]),
  ];
  const outline = [0, 90, 180, 270].flatMap((d) => quarter.map((p) => rotated(p, -d * DEG)));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("horse-bit", toPath([outline], { k: 1 }));
};
