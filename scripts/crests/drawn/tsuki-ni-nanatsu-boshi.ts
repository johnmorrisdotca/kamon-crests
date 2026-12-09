import type { Builder } from "../../construct/builder.ts";
import { carve, disc, seg, thickSeg, toPath, type V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { mikazukiBuild } from "./plain.ts";

export const tsukiNiNanatsuBoshiBuild = (c: Builder): void => {
  mikazukiBuild(c, "crescent", R, { cutAngle: 128.7, cutOffset: 12.8, cutRadius: 98 });
  const stars: V[] = [[-15, 75], [40, 65], [-62, 43], [-78, -25], [-8, -6], [-21, -63], [40, -48]];
  const links = [[0, 1], [0, 2], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]];
  const pendant: V[] = [[49, 58], [54, 30], [62, 21], [69, 30]];
  c.fill("star", toPath(carve([
    ...stars.map((at) => disc(at, 12.8)),
    ...links.map(([a, b]) => thickSeg(stars[a], stars[b], 2.7)),
    pendant.map((at, index) => seg(at, pendant[(index + 1) % pendant.length])),
  ], []), { k: R / 100 }));
};
