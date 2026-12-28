// 陰陽裏梅, frame 30 of the 1891 book. A single, open-faced flower sits over a second row of petals.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, DEG, disc, onCircle, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export function inyoUraUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const turns = [0, 72, 144, 216, 288];
  const front = (radius: number) => turns.map((turn) => disc(onCircle([0, 0], 56, (90 - turn) * DEG), radius));
  const back = carve([disc([0, 64], 31)], [
    disc(onCircle([0, 0], 56, 54 * DEG), 42),
    disc(onCircle([0, 0], 56, 126 * DEG), 42),
  ]);
  const calyx = smoothRun([
    [1, 29], [10, 24], [18, 12, 1], [34, 8, 1], [29, -2], [23, -7, 1],
    [29, -25, 1], [7, -22, 1], [13, -31], [24, -38, 1], [0, -39, 1], [-3, -18, 1],
    [-16, -23], [-29, -25, 1], [-24, -6, 1], [-31, 0], [-34, 11, 1], [-16, 13, 1], [-7, 23],
  ]);
  const seams = [
    ...line([[-9, 3, 1], [-6, -8], [-4, -18, 1]], 2),
    ...line([[14, 4, 1], [6, -6], [6, -15], [8, -22, 1]], 2),
  ];
  const face = carve(front(40), []);
  const [body, centre] = stacked([{ ink: face }, solid(calyx, seams)], 2);
  for (const turn of turns) c.fill("plum", toPath(back.map(clockwiseOutline), { k: 1, turn: turn + 36 }));
  c.fill("plum", toPath(body.map(clockwiseOutline), { k: 1 }), "evenodd");
  c.fill("plum", toPath(centre, { k: 1 }), "evenodd");
}
