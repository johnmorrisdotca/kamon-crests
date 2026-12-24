// The wide rectangle with a short line inside each side, from frame 19 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const HALF_WIDTH = 78;
const HALF_HEIGHT = Math.sqrt(R * R - HALF_WIDTH * HALF_WIDTH);
const LINE = 2.4;

export const taishiKakuBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const corners: V[] = [[HALF_WIDTH, HALF_HEIGHT], [-HALF_WIDTH, HALF_HEIGHT], [-HALF_WIDTH, -HALF_HEIGHT], [HALF_WIDTH, -HALF_HEIGHT]];
  const block: Region = corners.map((corner, i) => seg(corner, corners[(i + 1) % 4]));
  const lines = [-1, 1].flatMap((side) => [thickSeg([-39, 32 * side], [39, 32 * side], LINE), thickSeg([50 * side, -19], [50 * side, 19], LINE)]);
  c.fill("square-frame", toPath(carve([block], lines), { k: 1 }), "evenodd");
};
