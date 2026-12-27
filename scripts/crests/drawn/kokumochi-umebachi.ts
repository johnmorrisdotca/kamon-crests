// 石持ち梅鉢, frame 29 of the 1891 book. The white marks are openings in the black disc.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, DEG, disc, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export function kokumochiUmebachiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 63);
  c.guideSpokes(10);
  const petal = disc([0, 63], 27);
  const stalk = thickSeg([0, 10], [0, 37], 6);
  const points: V[] = [[-1.5, 10], [-3, 20], [-6, 29], [0, 35], [6, 29], [3, 20], [1.5, 10]];
  const blade = points.map((p, i) => seg(p, points[(i + 1) % points.length]));
  const turn = (loop: Region, angle: number): Region => loop.map((piece) => rotated(piece, -angle * DEG));
  const openings = [disc([0, 0], 12)];
  for (const angle of [0, 72, 144, 216, 288]) {
    openings.push(turn(petal, angle), turn(stalk, angle), turn(blade, angle + 36));
  }
  c.fill("black-disc", toPath(carve([disc([0, 0], R)], openings).map(clockwiseOutline), { k: 1 }), "evenodd");
  c.fill("plum", toPath([clockwiseOutline(disc([0, 0], 2.5))], { k: 1 }));
}
