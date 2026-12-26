import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, disc, onCircle, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export const kokumochiMitsuBoshiBuild = (c: Builder): void => {
  const centre = 49;
  const radius = 30;
  const stars = [90, -30, -150].map((angle) => disc(onCircle([0, 0], centre, angle * DEG), radius));
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, centre);
  c.guideSpokes(6);
  c.fill("black-disc", toPath([disc([0, 0], R), disc([0, 0], R - 1)].map(clockwiseOutline), { k: 1 }), "evenodd");
  c.fill("star", toPath([disc([0, 0], R - 0.5), ...stars].map(clockwiseOutline), { k: 1 }), "evenodd");
};
