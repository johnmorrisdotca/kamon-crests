import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, DEG, disc, mirrored, moved, rotated, seg, thickArc, thickSeg, type Region, type V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { stacked, type Part } from "../../construct/smooth-run.ts";
import { fillPart, layerParts } from "../library/layers.ts";

function feather(root: number, [x, y]: V, radius: number, rows: number, lowest: boolean): Part {
  const length = Math.hypot(x - root, y + 65);
  const angle = -Math.atan2(x - root, y + 65);
  const cap = length - radius;
  const lean = Math.atan2(4, cap) - Math.asin(radius / Math.hypot(4, cap));
  const end: V = [radius * Math.cos(lean), cap - radius * Math.sin(lean)];
  const left: V = [-end[0], end[1]];
  const outline: Region = [
    seg([-4, 0], left),
    arcTo({ c: [0, cap], r: radius }, left, end, false),
    seg(end, [4, 0]),
    seg([4, 0], [-4, 0]),
  ];
  const cuts: Region[] = [thickSeg([0, 1], [0, length - 3], 3.8)];
  // On the lowest feather the shaft runs under the next feather. Clear its upper side to the cap.
  if (lowest) {
    cuts.push(thickSeg([-radius, 0], [-radius, length - 3], radius * 2));
  }
  for (let row = 0; row < rows; row += 1) {
    const height = length - radius - 18 - row * 0.27 * length;
    for (const shift of [-4, 0, 4]) {
      const y = height + shift;
      const side = thickSeg([0, y], [radius + 3, y + 0.6 * (radius + 3)], 1.6);
      cuts.push(side, side.map(mirrored));
    }
  }
  const place = (loop: Region): Region => loop.map((edge) => moved(rotated(edge, angle), [root, -65]));
  return { edge: place(outline), ink: carve([outline], cuts).map(place) };
}

export const takanohaUchiwaMisujiBuild = (c: Builder): void => {
  c.precision(3);
  const tab: V[] = [[-9, -65], [9, -65], [15, -92], [-15, -92]];
  const handle = tab.map((p, i) => seg(p, tab[(i + 1) % tab.length]));
  const scroll = thickArc([16, -69], 6, 1.8, 160 * DEG, -115 * DEG);
  const hub = carve([disc([0, -57], 17), disc([20, -65], 12), disc([-20, -65], 12), handle], [scroll, scroll.map(mirrored)]);
  const tips: V[] = [[0, 95], [37, 84], [64, 58], [86, 19], [90, -18], [73, -51]];
  const radii = [18, 17, 17, 16, 15, 13];
  const rows = [3, 3, 2, 2, 1, 1];
  const feathers = tips.map((tip, i) => feather(6 * i, tip, radii[i], rows[i], i === tips.length - 1));
  // Use the full outlines for the gaps, including the paper inside each bar and shaft.
  const visible = stacked(feathers.reverse(), 1.8);
  c.guideCircle(C0, 96);
  layerParts(c, () => {
    for (const [i, ink] of visible.entries()) {
      fillPart(c, "round-fan", ink, { k: 1 });
      if (i < visible.length - 1) fillPart(c, "round-fan", ink, { k: 1, mirror: true });
    }
    fillPart(c, "round-fan", hub, { k: 1 }, 2);
  }, true);
};
