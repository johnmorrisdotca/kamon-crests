import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, rotated, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "peony";
const white = 2.4;
const heart = 12.4;
const k = R / 98.6;
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [x * k, y * k, corner]);
const flip = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [-x, y, corner]);

const tooth: Mark[] = [[0, 98.6, 1], [8, 92.7], [13.5, 84.8], [16.5, 77.6, 1], [24.6, 82.2], [35.2, 86, 1], [37.7, 69.5], [62.3 * Math.sin(36 * DEG), 62.3 * Math.cos(36 * DEG), 1]];
const leaf: Region = smoothRun(place([...flip(tooth.slice(1)).reverse(), ...tooth]), false);
const vein: Mark[] = [[20.5, 59.8], [11.3, 45.6], [0, 34.9, 1]];
const cap = (x: number, y: number): Region => disc([x * k, y * k], white / 2);
const veins = [
  ...stripRun(place(vein), white), ...stripRun(place(flip(vein)), white), ...stripRun(place([[0, 34.9, 1], [0, 70, 1]]), white),
  cap(0, 34.9), cap(0, 70), cap(20.5, 59.8), cap(-20.5, 59.8),
];
const turned = (loops: readonly Region[]): Region[] => [0, 1, 2, 3, 4].flatMap((i) => loops.map((loop) => loop.map((piece) => rotated(piece, -i * 72 * DEG))));

export const yoBotanBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = carve([turned([leaf]).flat()], [disc([0, 0], heart + white), ...turned(veins)]);
  c.group(() => {
    c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
    c.fill(motif, toPath([disc([0, 0], heart)], { k: 1 }));
  });
};
