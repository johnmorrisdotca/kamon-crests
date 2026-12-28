import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, DEG, disc, mirrored, seg, thickArc, type Region, type V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const petal = (length: number, radius: number): Region => {
  const top = length - radius;
  const angle = Math.atan2(3, top) - Math.asin(radius / Math.hypot(3, top));
  const end: V = [radius * Math.cos(angle), top - radius * Math.sin(angle)];
  const left: V = [-end[0], end[1]];
  return [
    seg([-3, 0], left),
    arcTo({ c: [0, top], r: radius }, left, end, false),
    seg(end, [3, 0]),
    seg([3, 0], [-3, 0]),
  ];
};

export const kikuUchiwaBuild = (c: Builder): void => {
  c.precision(3);
  const tab: V[] = [[-7, -64], [7, -64], [9, -89], [-9, -89]];
  const handle = tab.map((p, i) => seg(p, tab[(i + 1) % tab.length]));
  const scroll = thickArc([13, -68], 5, 1.8, 160 * DEG, -112 * DEG);
  const hub = carve([disc([0, -57], 14), disc([14, -66], 11), disc([-14, -66], 11), handle], [scroll, scroll.map(mirrored)]);
  const points: V[] = [[0, 94], [34, 85], [62, 59], [85, 21], [90, -17], [71, -60]];
  const radii = [17, 16, 15, 15, 14, 11];
  c.guideCircle(C0, 96);
  layerParts(c, () => {
    for (let i = points.length - 1; i >= 0; i -= 1) {
      const [x, y] = points[i];
      const root = 5 * i;
      const length = Math.hypot(x - root, y + 65);
      const angle = Math.atan2(x - root, y + 65) / DEG;
      for (const sign of i === 0 ? [1] : [1, -1]) {
        fillPart(c, "round-fan", [petal(length, radii[i])], { k: 1, at: [sign * root, -65], turn: sign * angle }, 1.8);
      }
    }
    fillPart(c, "round-fan", hub, { k: 1 }, 2);
  }, true);
};
