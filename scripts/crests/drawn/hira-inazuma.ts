import type { Builder } from "../../construct/builder.ts";
import { seg, toPath, type V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

// The print's outer rectangle is 270 pixels across and 254 high. The left end of the bottom run is open.
export const hiraInazumaBuild = (c: Builder): void => {
  const corners: V[] = [
    [-70, 66], [70, 66], [70, -66], [-70, -66], [-70, -44], [46, -44],
    [46, 43], [-46, 43], [-46, -20], [18, -20], [18, 24], [-20, 24],
    [-20, -1], [-1, -1], [-1, 4], [-14, 4], [-14, 19], [13, 19],
    [13, -16], [-41, -16], [-41, 39], [41, 39], [41, -40], [-70, -40],
  ];
  const band = corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("lightning", toPath([band], { k: R / Math.hypot(70, 66) }));
};
