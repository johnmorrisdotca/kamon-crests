// 梅の花, frame 29 of the 1891 book. The front petals use the ruled divisions of 八重梅.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, carveWhere, DEG, disc, seg, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { longLast } from "./leafy.ts";

export function umeNoHanaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(10);
  const crown: V = [0, 55];
  const s = Math.sin(36 * DEG);
  const t = Math.cos(36 * DEG);
  const offset = 1 / s;
  const edge = (x: number): V => [x, offset + Math.abs(x) * t / s];
  const petals = carveWhere([
    ...disc(crown, 41), ...disc([0, 0], 17), seg([0, offset], edge(90)), seg([0, offset], edge(-90)),
  ], ([x, y]) => y * s - Math.abs(x) * t > 1 && vdist(crown, [x, y]) < 41 && Math.hypot(x, y) > 17);
  const petal = longLast(carve(petals, [thickSeg([0, 0], [0, 44], 6.5), disc([0, 44], 3.25)]));
  for (const turn of [0, 72, 144, 216, 288]) c.fill("plum", toPath(petal, { k: 1, turn }));
  c.fill("plum", toPath([clockwiseOutline(disc([0, 0], 15))], { k: 1 }));
}
