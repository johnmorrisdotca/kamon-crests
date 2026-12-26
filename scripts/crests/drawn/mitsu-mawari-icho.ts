import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, carve, disc, onCircle, reversedRun, rotated, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";

export const mitsuMawariIchoBuild = (c: Builder): void => {
  const white = 2;
  const inner = 70;
  const rim = (radius: number, angle: number): V => onCircle([0, 0], radius, angle * DEG);
  const root = rim(inner, 85);
  const corner = rim(inner, 153);
  const seam = bowedArc([0, R], root, -2);
  const left = bowedArc(corner, rim(R, 150), 1.2);
  const foot = smoothRun([
    [...root, 1], [3, 52], [9, 32], [24, 15, 1], [16, 12], [6, 12, 1], [-7, 11], [-18, 13], [-25, 19, 1],
    [-31, 21], [-36, 25, 1], [-47, 26], [-56, 33, 1], [...corner, 1],
  ], false);
  const edge: Region = [
    arcA([0, 0], R, 150 * DEG, 90 * DEG), seam, ...foot, left,
  ];
  const stalk: Region = [
    arcA([0, 0], R, 90 * DEG, 30 * DEG),
    ...reversedRun([rotated(left, -120 * DEG)]),
    arcA([0, 0], inner, 33 * DEG, 85 * DEG),
    ...reversedRun([seam]),
  ];
  const gap = (p: typeof seam): Region => {
    if (p.t !== "A") throw new Error("Expected an arc");
    return thickArc(p.c, p.r, white, Math.min(p.a0, p.a1) - 3 / p.r, Math.max(p.a0, p.a1) + 3 / p.r);
  };
  const cut = gap(seam);
  const notch = gap(left);
  const fan = carve([edge], [
    cut, notch,
    ...line([[1, 88, 1], [-24, 82], [-47, 70], [-66, 53, 1]], white),
    ...line([[1, 79, 1], [-19, 72], [-36, 58], [-47, 43, 1]], white),
    ...line([[4, 72, 1], [-6, 58], [-10, 43], [-9, 30, 1]], white),
    disc([-36, 31], 3.6), ...line([[-36, 31, 1], [-36, 21, 1]], white),
  ]);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      c.fill("ginkgo", toPath(fan, { k: 1, turn }), "evenodd");
      c.fill("ginkgo", toPath(carve([stalk], [cut, notch.map((p) => rotated(p, -120 * DEG))]), { k: 1, turn }));
    });
  }
};
