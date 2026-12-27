import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carveWhere, disc, inside, seg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { tomoeRimBuild } from "./tomoe-rim.ts";

export const tsuruTomoeBuild = (c: Builder): void => {
  const outside = disc([0, 0], R);
  const edge = disc([0, 0], 80);
  const middle = disc([0, 0], 64);
  const bridges = [-9, 9].map((x) => seg([x, -R], [x, R]));
  const rim = carveWhere([...outside, ...edge, ...middle, ...bridges],
    (p) => inside(outside, p) && !inside(middle, p) && (!inside(edge, p) || Math.abs(p[0]) < 9));

  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 80);
  c.guideCircle(C0, 64);
  c.guideSpokes(4);
  c.fill("tomoe", toPath(rim.map(clockwiseOutline), { k: 1 }), "evenodd");
  tomoeRimBuild(c, {
    count: 3, rimAngle: 10, head: { c: [0, 43], r: 36.5 }, tailRadius: 68, paperTip: -10,
  }, true, 62, undefined, true);
};
