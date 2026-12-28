import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, carveWhere, disc, inside, onCircle, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";

export function migiFutatsuChojiTomoeBuild(c: Builder): void {
  const tip = onCircle([0, 0], R, 103 * DEG);
  const half = smoothRun([
    [...tip, 1], [-46, 69], [-58, 30], [-53, -6], [-37, -34, 1],
    [-20, -22], [0, -20], [16, -25], [27, -34], [31, -52], [29, -72], [25, -86],
    [-tip[0], -tip[1], 1],
  ], false);
  const channel = [...half, ...half.map((p) => rotated(p, Math.PI))];
  const seam = channel.map((p) => p.t === "A"
    ? thickArc(p.c, p.r, 3.6, p.a0, p.a1) : thickSeg(p.a, p.b, 3.6));
  const petals: [V, number, V, V][] = [
    [[0, 14], 13, [0, 25], [0, 11]],
    [[-24, 20], 12.5, [-21, 34], [-25, 17]],
    [[24, 20], 12.5, [20, 34], [24, 17]],
  ];
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("tomoe", toPath([disc([0, 0], R), channel].map(clockwiseOutline), { k: 1 }), "evenodd");
  for (const turn of [0, 180]) c.group(() => {
    for (const [i, [centre, r, from, to]] of petals.entries()) {
      const lobe = disc(centre, r);
      const window = carveWhere([...lobe, ...channel], (p) => inside(lobe, p) && inside(channel, p));
      const neighbour = i === 0 ? disc([0, -14], 15) : disc([0, 14], 15);
      const ink = carve(window, [...seam, neighbour, thickSeg(from, to, 4), disc(to, 2)]);
      c.fill("clove", toPath(ink.map(clockwiseOutline), { k: 1, turn }), "evenodd");
    }
  });
}
