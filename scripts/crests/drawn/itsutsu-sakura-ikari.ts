import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "anchor";
const white = 2;
const count = 5;
const hub = 13.4;
const k = R / 92.9;
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [x * k, y * k, corner]);
const axis = (180 / count) * DEG;
const across = ([x, y, corner]: Mark): Mark => {
  const [c, s] = [Math.cos(2 * axis), Math.sin(2 * axis)];
  return [-c * x + s * y, s * x + c * y, corner];
};

const half: Mark[] = [
  [5.6, 11, 1], [14.6, 29], [20.2, 43], [16.1, 53.8], [8.1, 57.7], [1, 57.4, 1],
  [9.4, 66], [18.2, 66.4], [25.2, 61], [28.4, 52.4, 1],
  [29.3, 64], [25, 76.4], [15.2, 82], [1, 82.4, 1],
  [10, 86.3], [24.1, 89.5], [37.9, 83.4], [45, 73],
];
const crown: Mark = [79.6 * Math.sin(axis), 79.6 * Math.cos(axis), 1];
const anchor = carve([smoothRun(place([...half, crown, ...half.map(across).reverse()]))], [disc([0, 0], hub + white)]);
const [tip, wide, foot] = [39.7 * k, 4.4 * k, 3.6 * k];
const stamen = carve([
  disc([0, tip - wide], wide),
  smoothRun([[wide, tip - wide, 1], [foot, 8, 1], [-foot, 8, 1], [-wide, tip - wide, 1]]),
], [disc([0, 0], hub + white)]);
const turned = (loops: readonly Region[], i: number): Region[] => loops.map((loop) => loop.map((piece) => rotated(piece, (-360 * i * DEG) / count)));

export const itsutsuSakuraIkariBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    for (let i = 0; i < count; i += 1) c.fill(motif, toPath(turned(anchor, i), { k: 1 }), "evenodd");
    for (let i = 0; i < count; i += 1) c.fill(motif, toPath(turned(stamen, i), { k: 1 }));
    c.fill(motif, toPath([disc([0, 0], hub)], { k: 1 }));
  });
};
