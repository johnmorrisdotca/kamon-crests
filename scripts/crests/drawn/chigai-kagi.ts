import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, disc, onCircle, seg, shortArc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

const motif = "key";
const k = 0.97;
const cord = 3;
const along = onCircle([0, 0], 1, 130 * DEG);
const across = onCircle([0, 0], 1, 220 * DEG);
const at = (a: number, b: number): V => [a * along[0] + b * across[0], a * along[1] + b * across[1]];

const corners: V[] = [
  at(-78, 4), at(-78, -12.4), at(-21, -12.4), at(-21, -10.9), at(60, -10.9), at(60, 3), at(67.4, 3), at(67.4, 43), at(54.5, 43), at(54.5, 50), at(21.6, 50), at(21.6, 13),
  at(43.6, 13), at(43.6, 27.6), at(36.2, 27.6), at(36.2, 20.4), at(29, 20.4), at(29, 42.6), at(47, 42.6), at(47, 35.6), at(60, 35.6), at(60, 10),
  at(52.6, 10), at(52.6, -3.5), at(-21, -3.5),
];
const shoulder = at(-28.5, 4);
const body: Region = [
  ...corners.slice(1).map((corner, i) => seg(corners[i], corner)),
  shortArc({ c: at(-28.5, -3.5), r: 7.5 }, at(-21, -3.5), shoulder),
  seg(shoulder, corners[0]),
];
const eye = at(-70, -4.2);
const key = carve([body], [disc(eye, 2.5)]);

const sag: V = [0, 72];
const reach = Math.atan2(eye[1] - sag[1], eye[0]);
const loop = (x: number, half: number): Region => [
  seg([x + half, -51.5], [x + half, -41.5]),
  arcA([x, -41.5], half, 0, Math.PI),
  seg([x - half, -41.5], [x - half, -51.5]),
  arcA([x, -51.5], half, Math.PI, 2 * Math.PI),
];

export const maruNiChigaiKagiBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-medium");
  c.group(() => layerParts(c, () => {
    fillPart(c, motif, key, { k });
    fillPart(c, motif, key, { k, mirror: true }, PAPER);
    fillPart(c, motif, [thickArc(sag, 131, cord, -Math.PI - reach, reach)], { k }, PAPER);
    for (const side of [-1, 1]) {
      fillPart(c, motif, [thickSeg([side * 6.6, -50], [side * 6.6, -58.6], cord)], { k });
      fillPart(c, motif, carve([disc([side * 6.6, -35], 3.2), disc([side * 6.6, -44.8], 5.5)], []), { k });
      fillPart(c, motif, [loop(side * 19.5, 5.5), loop(side * 19.5, 2.5)], { k });
    }
  }));
};
