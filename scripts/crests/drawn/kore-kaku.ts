import type { Builder } from "../../construct/builder.ts";
import { C0, CX, CY, R, poly } from "../../construct/geo.ts";

export const koreKakuBuild = (c: Builder): void => {
  const x = R * 3 / Math.sqrt(13);
  const y = R * 2 / Math.sqrt(13);
  const rectangle = (a: number, b: number) => poly([
    [CX - a, CY - b], [CX + a, CY - b], [CX + a, CY + b], [CX - a, CY + b],
  ]);
  c.guideCircle(C0, R);
  c.guideLine([CX - x, CY - y], [CX + x, CY + y]);
  c.guideLine([CX + x, CY - y], [CX - x, CY + y]);
  c.fill("square-frame", rectangle(x, y).join(rectangle(x - 21, y - 21)), "evenodd");
};
