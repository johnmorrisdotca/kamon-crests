import type { Builder } from "../../construct/builder.ts";
import { carve, disc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const maruNiDeFutatsuHikiBuild = (c: Builder): void => {
  const outer = 77;
  const inner = 62;
  const near = 16;
  const far = 44;
  const end = Math.sqrt(R ** 2 - far ** 2);
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, outer);
  c.guideCircle(C0, inner);
  const rim = carve([disc([0, 0], outer)], [disc([0, 0], inner)]);
  c.fill("frame", toPath(rim.map(clockwiseOutline), { k: 1 }), "evenodd");
  for (const y of [(near + far) / 2, -(near + far) / 2]) {
    const bar = thickSeg([-end, y], [end, y], far - near);
    c.fill("line", toPath([bar], { k: 1 }));
  }
};
