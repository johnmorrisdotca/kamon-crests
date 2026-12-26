import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const top: V = [0, 46];
const left: V = [-45.5, -18];
const right: V = [45.5, -18];
const outer = 50;
const inner = 43;
const gap = 1.5;

const band = (centre: V, from: number, to: number): Region =>
  thickArc(centre, (outer + inner) / 2, outer - inner + 2 * gap, from * DEG, to * DEG);

export const itowachigaiKanawaBuild = (c: Builder): void => {
  const ring = (centre: V, cuts: Region[]): Region[] =>
    carve([disc(centre, outer)], [disc(centre, inner), ...cuts]);
  const upper = ring(top, [band(left, 0, 55), band(right, 62, 110)]);
  const lowerLeft = ring(left, [band(top, 165, 226)]);
  const lowerRight = ring(right, [band(top, 253, 310), disc(left, outer + gap)]);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const pieces of [upper, lowerRight, lowerLeft]) {
    c.fill("linked-rings", toPath(pieces, { k: 1 }), "evenodd");
  }
};
