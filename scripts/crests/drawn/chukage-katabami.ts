import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, circleCircle, disc, mirrored, reversedRun, rotated, seg, shortArc, tangentCircle, touch, toPath, type Region, type V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

const centre: V = [0, 0];
const turns = [0, 120, 240];

// The outer lobes and the hollows between them are shared by the three leaves.
export const chukageKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const outer: Region = [];
  const lobe: V = [30, 30 * Math.sqrt(3)];
  const notch: V = [0, lobe[1] + Math.sqrt(36 ** 2 - 30 ** 2)];
  const valley: V = [notch[1] * Math.sqrt(3) / 2, notch[1] / 2];
  const right = arcTo({ c: lobe, r: 36 }, notch, valley, false);
  const half = [right, ...reversedRun([rotated(mirrored(right), -2 * Math.PI / 3)])];
  for (const turn of turns) outer.push(...half.map((edge) => rotated(edge, -turn * Math.PI / 180)));

  const inner = { c: [21, 48] as V, r: 25 };
  const neck = tangentCircle(inner, 1, { c: centre, r: 10 }, 1, 32, [42, 0]);
  const join = touch(inner, neck);
  const root = circleCircle(centre, 15, neck.c, neck.r).find((p) => p[1] > 0)!;
  const side: Region = [
    arcTo(inner, [0, 48 + Math.sqrt(25 ** 2 - 21 ** 2)], join, false),
    shortArc(neck, join, root),
    seg(root, [0, 0]),
  ];
  const opening = [...reversedRun(side.map(mirrored)), ...side];
  const sepal: Region = [
    seg([0, 37], [9, 30]), seg([9, 30], [3, 12]), seg([3, 12], [-3, 12]),
    seg([-3, 12], [-9, 30]), seg([-9, 30], [0, 37]),
  ];
  const cut = carve([opening], [disc(centre, 15), sepal]);
  const holes = turns.flatMap((turn) => cut.map((loop) => loop.map((edge) => rotated(edge, -turn * Math.PI / 180))));
  c.guideCircle(C0, 96);
  c.fill("wood-sorrel", toPath([outer, ...holes, disc(centre, 12)].map(clockwiseOutline), { k: 1 }), "evenodd");
};
