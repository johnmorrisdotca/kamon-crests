import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, disc, inside, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

const W = 2;

export const futatsuMukaiNoshiBuild = (c: Builder): void => {
  const outer: Mark[] = [[0, 97, 1], [9, 81], [14, 67, 1], [42, 55], [61, 38], [71, 13], [72, -14], [64, -41], [47, -63], [23, -76], [0, -81]];
  const middle: Mark[] = [[0, 67, 1], [10, 49], [14, 35, 1], [33, 24], [48, 7], [54, -14], [52, -36], [40, -53], [21, -64], [0, -70]];
  const inner = both([[0, 34, 1], [6, 26], [10, 10, 1], [26, -1], [37, -18], [38, -33], [32, -48], [17, -57], [0, -61]]);
  const rim = disc([0, 0], R);
  const band = { ink: carve([rim], [
    inner,
    ...pair(line(outer, W)),
    ...pair(line(middle, W)),
  ]) };
  const strap = smoothRun([[36, -32, 1], [63, -43], [85, -48, 1], [80, -57, 1], [56, -50], [31, -40, 1]]);
  const tie = solid(strap, line([[34, -36, 1], [61, -46], [85, -53, 1]], W));
  tie.ink = carveWhere([...tie.ink.flat(), ...rim], (p) => inside(rim, p) && tie.ink.some((loop) => inside(loop, p)));
  const bottom = both([[0, -61, 1], [3.5, -70], [3.5, -85], [0, -94, 1]]);
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    for (const loops of stacked([band, tie, ...mirroredParts([tie]), solid(bottom)], W)) {
      c.fill("noshi", toPath(loops.map(clockwiseOutline), { k: 1 }), "evenodd");
    }
  });
};
