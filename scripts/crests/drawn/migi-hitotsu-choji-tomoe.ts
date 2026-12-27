import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, carveWhere, disc, inside, onCircle, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";

export function migiHitotsuChojiTomoeBuild(c: Builder): void {
  const tip = onCircle([0, 0], R, -98 * DEG);
  const horn = smoothRun([
    [...tip, 1], [20, -85], [48, -63], [62, -28], [62, 2], [53, 26], [32, 38],
    [3, 43], [-19, 37], [-30, 20], [-29, 5], [-18, -8, 1], [1, 5], [18, 7],
    [38, -1], [49, -18], [51, -42], [41, -66], [19, -83],
  ]);
  const petals: [V, number, V, V][] = [
    [[13, 20], 16, [13, 5], [13, 19]],
    [[-6, 14], 14, [-2, 2], [-8, 13]],
    [[39, 12], 14, [35, -2], [40, 12]],
  ];
  const seam = horn.map((p) => p.t === "A"
    ? thickArc(p.c, p.r, 3.6, p.a0, p.a1) : thickSeg(p.a, p.b, 3.6));
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("tomoe", toPath([disc([0, 0], R), horn].map(clockwiseOutline), { k: 1 }), "evenodd");
  for (const [i, [centre, r, from, to]] of petals.entries()) {
    const lobe = disc(centre, r);
    const window = carveWhere([...lobe, ...horn], (p) => inside(lobe, p) && inside(horn, p));
    const clearance = i === 0 ? [] : [disc([13, 20], 18)];
    const ink = carve(window, [...seam, ...clearance, thickSeg(from, to, 5), disc(to, 2.5)]);
    c.fill("clove", toPath(ink.map(clockwiseOutline), { k: 1 }), "evenodd");
  }
}
