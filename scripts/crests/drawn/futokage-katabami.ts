import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, DEG, disc, mirrored, reversedRun, rotated, seg, toPath, type Region, type V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const futokageKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const turns = [0, 120, 240];
  const lobe: V = [29, 29 * Math.sqrt(3)];
  const notch: V = [0, lobe[1] + Math.sqrt(38 ** 2 - 29 ** 2)];
  const valley: V = [notch[1] * Math.sqrt(3) / 2, notch[1] / 2];
  const right = arcTo({ c: lobe, r: 38 }, notch, valley, false);
  const sector = [right, ...reversedRun([rotated(mirrored(right), -120 * DEG)])];
  const outer = turns.flatMap((turn) => sector.map((edge) => rotated(edge, -turn * DEG)));
  const inner: V = [13, 24];
  const half: Region = [
    arcTo({ c: inner, r: 14 }, [0, 24 + Math.sqrt(14 ** 2 - 13 ** 2)], [25, 24 - Math.sqrt(14 ** 2 - 12 ** 2)], false),
    seg([25, 24 - Math.sqrt(14 ** 2 - 12 ** 2)], [0, 1.5]),
  ];
  const opening = [...reversedRun(half.map(mirrored)), ...half];
  const sepal: Region = [
    seg([0, 27], [5, 22]), seg([5, 22], [2, 13]), seg([2, 13], [-2, 13]),
    seg([-2, 13], [-5, 22]), seg([-5, 22], [0, 27]),
  ];
  const cut = carve([opening], [disc([0, 0], 16), sepal]);
  const holes = turns.flatMap((turn) => cut.map((loop) => loop.map((edge) => rotated(edge, -turn * DEG))));
  c.guideCircle(C0, 96);
  c.fill("wood-sorrel", toPath([outer, ...holes, disc([0, 0], 14)].map(clockwiseOutline), { k: 1 }), "evenodd");
};
