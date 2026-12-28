import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, circleThrough, DEG, disc, inside, mirrored, rotated, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const wachigaiKuzushiBuild = (c: Builder): void => {
  const centre: V = [0, 0];
  const inner = 51;
  const top: V = [0, inner];
  const corner: V = [inner, inner];
  const point: V = [R * Math.sin(23 * DEG), R * Math.cos(23 * DEG)];
  const shoulder: V = [inner * Math.sin(34 * DEG), inner * Math.cos(34 * DEG)];
  const rim = disc(centre, inner - 1);
  const hollow = disc(corner, inner - 1);
  const lens = carveWhere([...rim, ...hollow], (p) => inside(rim, p) && inside(hollow, p));
  const side = circleThrough(top, point, 106, [65, 30]);
  const back = circleThrough(shoulder, point, 76, [-50, 60]);
  const seams = [shortArc(side, top, point), shortArc(back, point, shoulder)];
  const cuts = seams.map((edge): Region => {
    if (edge.t !== "A") throw new Error("Expected an arc");
    return thickArc(edge.c, edge.r, 2, Math.min(edge.a0, edge.a1) - 0.04, Math.max(edge.a0, edge.a1) + 0.04);
  });
  const both = [...cuts, ...cuts.map((loop) => loop.map(mirrored))];
  const all = [0, 90, 180, 270].flatMap((turn) =>
    both.map((loop) => loop.map((edge) => rotated(edge, -turn * DEG))));
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, inner);
  c.fill("linked-rings", toPath(carve([disc(centre, R)], [disc(centre, inner + 1), ...all]), { k: 1 }), "evenodd");
  for (const turn of [0, 90, 180, 270]) {
    c.fill("linked-rings", toPath(lens.map(clockwiseOutline), { k: 1, turn }));
  }
};
