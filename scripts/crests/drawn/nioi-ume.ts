// 匂い梅, frame 30 of the 1891 book. A fan of stamens rises between the two lower petals.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, DEG, disc, mirrored, onCircle, thickSeg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both } from "./heart-tachibana.ts";

export function nioiUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const crown = both([
    [0, 84], [21, 79], [37, 66], [44, 48, 1], [67, 48], [87, 37], [95, 20],
    [92, 3], [81, -11], [63, -20, 1], [36, -21], [16, -30], [0, -43, 1],
  ]);
  const foot = smoothRun([
    [1, -46, 1], [15, -32], [37, -23], [64, -22, 1], [68, -38], [64, -57],
    [50, -72], [30, -78], [13, -75], [1, -65, 1],
  ]);
  const base: V = [0, -48];
  const stamenCount = 14;
  const spacing = 112 / (stamenCount - 1);
  const rays = Array.from({ length: stamenCount }, (_, i) => {
    const tip = onCircle(base, 66, (34 + spacing * i) * DEG);
    return [thickSeg(base, tip, 2.2), disc(tip, 3.4)];
  });
  const fan = carve([crown], rays.flat());
  c.fill("plum", toPath(fan, { k: 1 }), "evenodd");
  c.fill("plum", toPath([clockwiseOutline(foot)], { k: 1 }));
  c.fill("plum", toPath([clockwiseOutline(foot.map(mirrored))], { k: 1 }));
}
