// 太輪に陰矢筈: one hollow nock inside a broad band, from frame 33 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";

const nock = (tip: V, notch: number, heel: V, point: number): Region => {
  const corners: V[] = [[0, notch], tip, heel, [0, point], [-heel[0], heel[1]], [-tip[0], tip[1]]];
  return corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]));
};

export const futowaNiKageYahazuBuild = (c: Builder): void => {
  const reach = c.ring("ring-thick", R, 32) - RING_GAP;
  const outer = nock([36, 48], 36, [26, -46], -60);
  const inner = nock([24, 34], 25, [17, -39], -48);
  c.fill("arrow-nock", toPath([outer, inner], { k: reach / 60 }), "evenodd");
};
