import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, disc, pieceEnd, pieceStart, reversedRun, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";

export const janomeIchoBuild = (c: Builder): void => {
  const white = 2;
  const hub = 24;
  const heart = disc([0, 0], hub + white);
  const edgeMarks = [[17, 14, 1], [25, 35], [37, 49], [55, 57], [69, 65, 1]] as const;
  const seam = line(edgeMarks, white + 1.6);
  const turn = (loop: Region): Region => loop.map((p) => rotated(p, 120 * DEG));
  const side = smoothRun(edgeMarks, false);
  const left = reversedRun(turn(side));
  const rim = smoothRun([
    [69, 65, 1], [63, 73], [53, 77, 1], [45, 84], [32, 85, 1], [20, 91], [10, 92, 1], [0, 96], [-13, 95], [-23, 89, 1],
    [-35, 88], [-43, 83, 1], [-53, 79], [-61, 72, 1], [-71, 66], [-76, 58, 1], [-84, 48], [...pieceStart(left[0]), 1],
  ], false);
  const edge = [...side, ...rim, ...left, seg(pieceEnd(left[left.length - 1]), [17, 14])];
  const neck = smoothRun([[-2, 21, 1], [7, 33], [25, 36, 1], [17, 14, 1]]);
  const fan = carve([edge], [
    heart, ...seam, ...seam.map(turn), neck, ...line([[-2, 21, 1], [7, 33], [25, 36, 1]], 2 * white),
    ...line([[0, 29, 1], [-18, 43], [-30, 51], [-45, 55, 1]], white),
    ...line([[8, 31, 1], [2, 52], [-2, 73, 1]], white),
    ...line([[16, 31, 1], [20, 50], [29, 69, 1]], white),
    disc([-40, 78], 3.6), ...line([[-40, 78, 1], [-45, 88, 1]], white),
  ]);
  const stalk = carve([neck], [heart, ...seam]);
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("ginkgo", toPath([disc([0, 0], hub)].map(clockwiseOutline), { k: 1 }));
  for (const angle of [0, 120, 240]) c.group(() => {
    c.fill("ginkgo", toPath(fan.map(clockwiseOutline), { k: 1, turn: angle }), "evenodd");
    c.fill("ginkgo", toPath(stalk.map(clockwiseOutline), { k: 1, turn: angle }));
  });
};
