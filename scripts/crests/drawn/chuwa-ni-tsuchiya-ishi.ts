import type { Builder } from "../../construct/builder.ts";
import { CX, CY, R, ngon } from "../../construct/geo.ts";

const ring = 10.8;
const side = 47;
const joint = CY - 10.5;

export const chuwaNiTsuchiyaIshiBuild = (c: Builder): void => {
  c.ring("ring-medium", R, ring);
  c.guideLine([CX - side * 1.5, joint], [CX + side * 1.5, joint]);
  for (const x of [CX - side / 2, CX + side / 2]) c.guideLine([x, joint - side], [x, joint + side]);
  const middles = [[CX, joint - side / 2], [CX - side, joint + side / 2], [CX + side, joint + side / 2]] as const;
  for (const [x, y] of middles) c.fill("paving-square", ngon(4, side / Math.SQRT2, 45, [x, y]));
};
