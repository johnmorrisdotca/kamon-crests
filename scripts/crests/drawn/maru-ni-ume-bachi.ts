// The plum bowl in a ring, 丸に梅鉢, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 24, left page, fourth
// row, first column from the right: 丸にむめばち) and drawn with compass and ruler. Units are the motif's, the centre at (0, 0), y up,
// the discs reaching 100. Unlike the plain 梅鉢 cell, this one has a small middle circle and a small pentagon, point outwards, between
// each pair of discs.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, disc, onCircle, onPage, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

/** The five discs stand on this circle, the first straight up. */
const RING = 65;
const DISC = 35;
/** The middle circle: the middle of its printed line. */
const MIDDLE = 17;
/** Each pentagon is regular, point outwards, its corners on a circle of this radius struck about a point this far out. */
const HEAD_AT = 24;
const HEAD = 7.5;

const turned = (region: Region, deg: number): Region => region.map((piece) => rotated(piece, deg * DEG));

/** The pentagon between the top disc and the one clockwise from it, drawn pointing straight up and then turned into place. */
const head = ((): Region => {
  const corners: V[] = [0, 1, 2, 3, 4].map((i) => onCircle([0, HEAD_AT], HEAD, (90 + 72 * i) * DEG));

  return turned(corners.map((corner, i) => seg(corner, corners[(i + 1) % 5])), -36);
})();

/** 丸に梅鉢's plum bowl: `reach` is where the discs reach, on the page. The book sets each pentagon's base on the middle circle's printed
 * line; here the middle disc is that circle less half a white line, which leaves about one white line between it and each base. */
export const maruNiUmeBachiBuild = (c: Builder, reach: number): void => {
  const placing: Placing = { k: reach / 100 };
  const hair = WEIGHT.hair / placing.k;
  c.fill("plum", toPath([disc([0, 0], MIDDLE - hair / 2)], placing));
  for (const turn of [0, -72, -144, -216, -288]) {
    c.group(() => {
      c.fill("plum", toPath([turned(disc([0, RING], DISC), turn)], placing));
      c.guideCircle(onPage(onCircle([0, 0], HEAD_AT, (54 + turn) * DEG), placing), HEAD * placing.k);
      c.fill("plum", toPath([turned(head, turn)], placing));
    });
  }
};
