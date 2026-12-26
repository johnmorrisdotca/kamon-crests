import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carve, disc, lineCircle, mirrored, nearest, reversedRun, rotated, seg, toPath, type Region, type V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const yotsuKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const lobe: V = [25, 62];
  const radius = 32;
  const foot: V = [0, 1.2];
  const side = nearest(lineCircle(foot, [50, 51.2], lobe, radius), [48, 49]);
  const half: Region = [
    arcTo({ c: lobe, r: radius }, [0, lobe[1] + Math.sqrt(radius ** 2 - lobe[0] ** 2)], side, false),
    seg(side, foot),
  ];
  const leaf = [...reversedRun(half.map(mirrored)), ...half];
  const sepal: Region = [
    seg([0, 37], [9, 30]), seg([9, 30], [2.5, 12]), seg([2.5, 12], [-2.5, 12]),
    seg([-2.5, 12], [-9, 30]), seg([-9, 30], [0, 37]),
  ];
  const gap = bowedArc([0, 14], [0, 40], 4);
  const opening = [gap, ...reversedRun([mirrored(gap)])];
  const slots = [-1, 1].map((sign) => opening.map((edge) => rotated(edge, sign * Math.PI / 4)));
  const cut = carve([leaf], [disc([0, 0], 16), sepal, ...slots]);
  const k = 96 / (Math.hypot(...lobe) + radius);
  c.guideCircle(C0, 96);
  for (const turn of [0, 90, 180, 270]) c.fill("wood-sorrel", toPath(cut.map(clockwiseOutline), { k, turn }));
  c.fill("wood-sorrel", toPath([clockwiseOutline(disc([0, 0], 14))], { k }));
};
