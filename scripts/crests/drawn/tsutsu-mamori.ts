import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, DEG, disc, mirrored, reversedRun, seg, shortArc, tangentCircle, thickArc, thickSeg, touch } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { draftArc } from "./yuiwata.ts";

const motif = "gion-amulet";
const paper = 1.65;
const bend = (from: number, to: number): Region => thickArc([0, 0], 92, 7, from * DEG, to * DEG);
const cord = [bend(-68, 68), bend(112, 248)];
const keeper = disc([27.5, 87.8], 5);
// The larger bead is one egg: two round ends joined by two arcs of a wider compass.
const fat: Circle = { c: [14.8, 88.6], r: 6 };
const slim: Circle = { c: [7.6, 90.2], r: 4.6 };
const above = tangentCircle(fat, -1, slim, -1, 24, [10, 70]);
const below = tangentCircle(fat, -1, slim, -1, 24, [12, 110]);
const bead: Region = [
  shortArc(above, touch(above, slim), touch(above, fat)),
  arcTo(fat, touch(above, fat), touch(below, fat), false),
  shortArc(below, touch(below, fat), touch(below, slim)),
  arcTo(slim, touch(below, slim), touch(above, slim), false),
];

const sides: Region = [
  draftArc([[-16.5, 73], [0, 80], [16.5, 73]]),
  seg([16.5, 73], [16.5, -72]),
  draftArc([[16.5, -72], [0, -79], [-16.5, -72]]),
  seg([-16.5, -72], [-16.5, 73]),
];
/** A white line along the arc through three points, run a little past both ends so that it leaves no nick at the scroll's edge. */
const across = (from: V, middle: V, to: V): Region => {
  const line = draftArc([from, middle, to]);
  if (line.t !== "A") throw new Error("A line across the scroll is an arc");
  const past = Math.sign(line.a1 - line.a0) * 1.5 / line.r;

  return thickArc(line.c, line.r, paper, line.a0 - past, line.a1 + past);
};
const spindle = [
  thickSeg([0, 75], [0, 84], 4.8), disc([0, 84], 2.4),
  thickSeg([0, -75], [0, -80.5], 4.8), disc([0, -80.5], 2.4),
];
const slipEnds = [28, -30].map((y) => thickSeg([2 - paper / 2, y], [16.5, y], paper));
const lipLine = across([-16.5, 73], [0, 67], [16.5, 73]);
const scroll = carve([sides, ...spindle], [lipLine, ...slipEnds, thickSeg([2, 28], [2, -30], paper)]);
// Three lines make the two stripes of the tie, the lower one wider. The slip runs under it.
const tie = [5, 0, -7].map((y) => across([-16.5, y + 1.2], [0, y - 1.2], [16.5, y + 1.2]));
const tied = carve([sides, ...spindle], [lipLine, ...slipEnds, thickSeg([2, 28], [2, 3.8], paper), thickSeg([2, -8.2], [2, -30], paper), ...tie]);

export function build(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(8);
  layerParts(c, () => {
    for (const angle of [0, 180]) {
      fillPart(c, motif, [bead, reversedRun(bead.map(mirrored)), keeper, keeper.map(mirrored)], { k: 1, turn: angle }, paper);
    }
    fillPart(c, motif, [thickArc([0, 0], 61, 4.3, 0, 2 * Math.PI)], { k: 1 });
    const strings = [-5.7, 0, 5.7].map((y) => {
      const radius = y === 0 ? 95.5 : 90;
      const tip = Math.sqrt(radius * radius - y * y);
      return thickSeg([-tip, y], [tip, y], 2.1);
    });
    fillPart(c, motif, carve([...cord, ...strings], []), { k: 1 }, paper);
    fillPart(c, motif, scroll, { k: 1, turn: 315 }, paper);
    fillPart(c, motif, tied, { k: 1, turn: 45 }, paper);
  }, true);
}
