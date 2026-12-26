import type { Builder } from "../../construct/builder.ts";
import { seg, toPath, type V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

// The print's outer rectangle is 270 pixels across and 254 high. The left end of the bottom run is open.
export const hiraInazumaBuild = (c: Builder): void => {
  const half = 5 / 2;
  const corners: V[] = [
    [-70, 66], [70, 66], [70, -66], [-70, -66],
    [-70, -42 - half], [43.5 + half, -42 - half],
    [43.5 + half, 41 + half], [-43.5 - half, 41 + half],
    [-43.5 - half, -18 - half], [15.5 + half, -18 - half],
    [15.5 + half, 21.5 + half], [-17 - half, 21.5 + half],
    [-17 - half, 1.5 - half], [-1, 1.5 - half],
    [-1, 1.5 + half], [-17 + half, 1.5 + half],
    [-17 + half, 21.5 - half], [15.5 - half, 21.5 - half],
    [15.5 - half, -18 + half], [-43.5 + half, -18 + half],
    [-43.5 + half, 41 - half], [43.5 - half, 41 - half],
    [43.5 - half, -42 + half], [-70, -42 + half],
  ];
  const band = corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("lightning", toPath([band], { k: R / Math.hypot(70, 66) }));
};
