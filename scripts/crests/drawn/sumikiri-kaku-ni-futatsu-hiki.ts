import type { Builder } from "../../construct/builder.ts";
import { C0, CX, CY, R, poly } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";

const point = (x: number, y: number): Pt => [CX + x, CY + y];

const octagon = (half: number, flat: number): Pt[] => [
  point(-flat, -half), point(flat, -half), point(half, -flat), point(half, flat),
  point(flat, half), point(-flat, half), point(-half, flat), point(-half, -flat),
];

export const sumikiriKakuNiFutatsuHikiBuild = (c: Builder): void => {
  const outside = 90;
  const inside = 60;
  const flat = 20;
  const near = 17;
  const far = 46;
  // The bars run two units under the frame, so the ink meets without a seam.
  const side = inside + 2;
  const end = side + flat - far;
  c.guideCircle(C0, R);
  c.fill("cut-corner-square", poly(octagon(outside, Math.sqrt(R ** 2 - outside ** 2)))
    .join(poly(octagon(inside, flat))), "evenodd");
  c.fill("line", poly([
    point(-end, -far), point(end, -far), point(side, -flat),
    point(side, -near), point(-side, -near), point(-side, -flat),
  ]));
  c.fill("line", poly([
    point(-side, near), point(side, near), point(side, flat),
    point(end, far), point(-end, far), point(-side, flat),
  ]));
};
