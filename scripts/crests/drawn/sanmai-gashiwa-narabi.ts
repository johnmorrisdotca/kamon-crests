import type { Builder } from "../../construct/builder.ts";
import { carve, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";

export function sanmaiGashiwaNarabiBuild(c: Builder): void {
  const w = 2.3;
  const leaf = both([
    [0, 89], [10, 84], [14, 71, 1], [21, 60], [23, 39, 1], [28, 27], [28, 13],
    [24, 1, 1], [28, -14], [24, -28], [21, -31, 1], [22, -47], [16, -62],
    [5, -70, 1], [0, -70, 1],
  ]);
  const ribs = pair([
    ...line([[0, 36], [7, 49], [11, 63]], w),
    ...line([[0, 0], [12, 17], [18, 39]], w),
    ...line([[0, -30], [15, -12], [22, 5]], w),
    ...line([[0, -56], [11, -46], [17, -34]], w),
  ]);
  const blade = carve([leaf], [...ribs, ...line([[0, 76], [0, -72]], w)]);
  const stem = smoothRun([[-5, -72, 1], [5, -72, 1], [5, -87, 1], [-5, -87, 1]]);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const x of [0, 60, -60]) {
    const placing = { k: 0.86, at: [x * 0.86, 0] as [number, number] };
    c.fill("oak", toPath(blade, placing), "evenodd");
    c.fill("oak", toPath([stem], placing));
  }
}
