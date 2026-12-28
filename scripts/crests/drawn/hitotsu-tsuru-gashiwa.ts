import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { arcTo, carve, circleCircle, nearest, toPath } from "../../construct/compass.ts";
import type { V, Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

export function hitotsuTsuruGashiwaBuild(c: Builder): void {
  const w = 2;
  const rim = { c: [0, 0] as V, r: R };
  const inner = { c: [0, 0] as V, r: 77 };
  const left = { c: [-18, 78] as V, r: 17 };
  const right = { c: [18, 78] as V, r: 17 };
  const outerLeft = nearest(circleCircle(left.c, left.r, rim.c, R), [-33, 90]);
  const outerRight = nearest(circleCircle(right.c, right.r, rim.c, R), [33, 90]);
  const innerLeft = nearest(circleCircle(left.c, left.r, inner.c, 77), [-32, 70]);
  const innerRight = nearest(circleCircle(right.c, right.r, inner.c, 77), [32, 70]);
  const vine: Region = [
    arcTo(rim, outerLeft, outerRight, true),
    arcTo(right, outerRight, innerRight, true),
    arcTo(inner, innerRight, innerLeft, false),
    arcTo(left, innerLeft, outerLeft, true),
  ];
  const stem = smoothRun([[-29, -72, 1], [-12, -63], [-4, -55, 1], [15, -55, 1], [10, -72, 1], [5, -81, 1], [-25, -81, 1]]);
  const back = smoothRun([
    [-18, -8, 1], [-18, -38], [-9, -48, 1], [-6, -59], [11, -61, 1],
    [27, -48, 1], [41, -39], [46, -29, 1], [57, -16], [53, 12, 1],
    [48, 29], [39, 37, 1], [32, 47], [22, 49, 1], [-3, 39, 1],
  ]);
  const ribs = [
    ...line([[7, -61], [17, -15], [21, 33]], w),
    ...line([[13, -36], [33, -14], [41, 20]], w),
    ...line([[19, 5], [28, 17], [31, 33]], w),
    ...line([[20, 18], [16, 21], [13, 25]], w),
    ...line([[9, -55], [-5, -34], [-11, -7]], w),
    ...line([[16, -23], [6, -6], [4, 9]], w),
  ];
  const fold = smoothRun([
    [-57, -39, 1], [-59, -30], [-58, -20, 1], [-63, -9], [-62, 3, 1],
    [-65, 16], [-58, 31, 1], [-49, 54, 1], [-29, 50], [-6, 50], [27, 54, 1],
    [25, 36], [13, 25, 1], [10, 8], [-2, 2, 1], [-12, -14], [-29, -22, 1],
    [-41, -35],
  ]);
  const veins = [
    ...line([[-51, -30], [-34, 9], [-11, 49]], w),
    ...line([[-10, 49], [-34, 39], [-55, 24]], w),
    ...line([[-16, 41], [-37, 29], [-56, 12]], w),
    ...line([[-29, 18], [-45, 7], [-56, -6]], w),
    ...line([[-39, 0], [-53, -14]], w),
    ...line([[-39, 0], [-37, -23]], w),
    ...line([[-29, 18], [-25, 1], [-27, -15]], w),
    ...line([[-16, 41], [-13, 17], [-13, 1]], w),
    ...line([[-8, 51], [-3, 29], [-1.5, 15]], w),
    ...line([[6, 52], [11, 32]], w),
  ];
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = stacked([{ ink: carve([vine, stem], []) }, solid(back, ribs), solid(fold, veins)], w);
  for (const part of ink) c.fill("oak", toPath(part.map(clockwiseOutline), { k: 1 }), "evenodd");
}
