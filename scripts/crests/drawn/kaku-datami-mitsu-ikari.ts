import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "anchor";
const white = 2;
const count = 3;
const hub = 13.4;
const k = R / 94.8;
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [x * k, y * k, corner]);
const axis = (180 / count) * DEG;
const across = ([x, y, corner]: Mark): Mark => {
  const [c, s] = [Math.cos(2 * axis), Math.sin(2 * axis)];
  return [-c * x + s * y, s * x + c * y, corner];
};

const half: Mark[] = [
  [5, 9, 1], [16, 17.6], [24.8, 26.5], [27.9, 38.5], [25.4, 50.5], [16.2, 56.3], [1, 57, 1],
  [7.9, 60.6], [18, 62.8], [31, 59.5], [40, 50.3], [43.3, 35, 1],
  [47.6, 50], [43.2, 62.4], [32.4, 73.6], [18.1, 78.4], [1, 74.6, 1],
  [10.1, 82.7], [27, 88.5], [45.2, 83.2], [57, 68.1], [59.9, 50],
];
const crown: Mark = [66 * Math.sin(axis), 66 * Math.cos(axis), 1];
const anchor = carve([smoothRun(place([...half, crown, ...half.map(across).reverse()]))], [disc([0, 0], hub + white)]);
const stamen = carve([smoothRun(place([
  [0, 39.5, 1], [6.2, 35.9], [13.4, 32.8, 1], [7.6, 24.1], [6, 12, 1], [-6, 12, 1], [-7.6, 24.1], [-13.4, 32.8, 1], [-6.2, 35.9],
]))], [disc([0, 0], hub + white)]);
const turned = (loops: readonly Region[], i: number): Region[] => loops.map((loop) => loop.map((piece) => rotated(piece, (-360 * i * DEG) / count)));

export const kakuDatamiMitsuIkariBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    for (let i = 0; i < count; i += 1) c.fill(motif, toPath(turned(anchor, i), { k: 1 }), "evenodd");
    for (let i = 0; i < count; i += 1) c.fill(motif, toPath(turned(stamen, i), { k: 1 }));
    c.fill(motif, toPath([disc([0, 0], hub)], { k: 1 }));
  });
};
