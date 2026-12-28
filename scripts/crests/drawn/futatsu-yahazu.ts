// 二つ矢筈: the twin nocks of frame 33 of the 1891 book, with the two inner prongs nearly meeting.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { mirrored, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export const futatsuYahazuBuild = (c: Builder): void => {
  const corners: V[] = [[1, 63], [36.5, 43], [72, 63], [60, -51], [36.5, -63], [13, -51]];
  const nock: Region = corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));
  const k = R / Math.hypot(72, 63);
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("arrow-nock", toPath([nock].map(clockwiseOutline), { k }));
  c.fill("arrow-nock", toPath([nock.map(mirrored)].map(clockwiseOutline), { k }));
};
