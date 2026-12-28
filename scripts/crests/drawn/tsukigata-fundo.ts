// 月形分銅: the two crescents of frame 35 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carveWhere, disc, inside, mirrored, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const tsukigataFundoBuild = (c: Builder): void => {
  const rim = disc([0, 0], R);
  const notches = [...disc([65, 0], 34), ...disc([75, 0], 22)];
  const ink = carveWhere([...rim, ...notches, ...notches.map(mirrored)], (point) =>
    inside(rim, point) && !inside(notches, [Math.abs(point[0]), point[1]]));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("weight", toPath(ink.map(clockwiseOutline), { k: 1 }), "evenodd");
};
