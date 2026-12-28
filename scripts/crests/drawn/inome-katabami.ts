import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { arcTo, carve, disc, mirrored, reversedRun, seg, toPath, type Region, type V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

// The round lobes and their tangents follow the plain sorrel of frame 15 (1892).
export const inomeKatabamiBuild = (c: Builder): void => {
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  const k = reach / (Math.hypot(24, 52) + 29);
  const lobe: V = [24, 52];
  const angle = Math.atan2(24, 52) + Math.asin(29 / Math.hypot(...lobe));
  const length = Math.sqrt(24 ** 2 + 52 ** 2 - 29 ** 2);
  const touch: V = [length * Math.sin(angle), length * Math.cos(angle)];
  const half: Region = [
    arcTo({ c: lobe, r: 29 }, [0, 52 + Math.sqrt(29 ** 2 - 24 ** 2)], touch, false),
    seg(touch, [0, 0]),
  ];
  const leaf = [...reversedRun(half.map(mirrored)), ...half];
  const sepal: Region = [
    seg([-1, 12], [-6, 43]),
    arcTo({ c: [0, 43], r: 6 }, [-6, 43], [6, 43], false),
    seg([6, 43], [1, 12]),
    seg([1, 12], [-1, 12]),
  ];
  const cut = carve([leaf], [disc([0, 0], 16), sepal]);
  c.guideCircle(C0, reach);
  for (const turn of [0, 120, 240]) c.fill("wood-sorrel", toPath(cut.map(clockwiseOutline), { k, turn }));
  c.fill("wood-sorrel", toPath([clockwiseOutline(disc([0, 0], 14))], { k }));
};
