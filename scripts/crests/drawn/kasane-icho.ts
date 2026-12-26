import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, disc, onCircle, reversedRun, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";

export const kasaneIchoBuild = (c: Builder): void => {
  const white = 2;
  const start = 96 * DEG;
  const seam = [
    [...onCircle([0, 0], R, start), 1], [-12, 82, 1], [-19, 77], [-21, 67, 1], [-27, 59], [-28, 50, 1],
    [-32, 42], [-31, 32], [-26, 25, 1], [-26, 12], [-22, 0, 1], [-14, 6], [-5, 9], [0, 9, 1],
  ] as const;
  const left = smoothRun(seam, false);
  const turn = (loop: Region): Region => loop.map((p) => rotated(p, -120 * DEG));
  const shape = [
    ...left, seg([0, 9], [0, 0]), seg([0, 0], onCircle([0, 0], 9, -30 * DEG)),
    ...reversedRun(turn(left)), arcA([0, 0], R, start - 120 * DEG, start),
  ];
  const cut = [...line(seam, white), disc([-12, 82], 1.1)];
  const leaf = carve([shape], [
    ...cut, ...cut.map(turn), ...line([[0, 9, 1], [0, -2, 1]], white), ...line([[0, 9, 1], [0, -2, 1]], white).map(turn),
    ...line([[7, 85, 1], [37, 77], [63, 56], [81, 26], [85, -4], [79, -32, 1]], white),
    ...line([[-12, 44, 1], [15, 46], [42, 34], [61, 12], [66, -24, 1]], white),
    disc([-16, 61], 3.8), ...line([[-16, 61, 1], [-29, 61, 1]], white),
    ...line([[58, -22, 1], [68, -24], [79, -30, 1]], white),
    ...line([[5, 0, 1], [18, 0, 1]], white),
  ]);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const angle of [0, 120, 240]) c.fill("ginkgo", toPath(leaf, { k: 1, turn: angle }), "evenodd");
};
