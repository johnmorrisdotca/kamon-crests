import type { Builder } from "../../construct/builder.ts";
import { C0, CX, CY, R, poly } from "../../construct/geo.ts";

const octagon = (half: number, flat: number) => poly([
  [CX - flat, CY - half], [CX + flat, CY - half], [CX + half, CY - flat], [CX + half, CY + flat],
  [CX + flat, CY + half], [CX - flat, CY + half], [CX - half, CY + flat], [CX - half, CY - flat],
]);

export const komochiSumikiriKakuBuild = (c: Builder): void => {
  const flat = Math.sqrt(R ** 2 - 89 ** 2);
  const outer = octagon(89, flat);
  const inner = octagon(64, 26);
  const inset = 2;
  const gap = octagon(64 + inset, 26 + inset * (Math.SQRT2 - 1));
  const opening = octagon(55, 22);
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(4);
  c.fill("cut-corner-square", outer.join(gap), "evenodd");
  c.fill("cut-corner-square", inner.join(opening), "evenodd");
};
