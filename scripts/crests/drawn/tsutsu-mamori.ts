import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, mirrored, reversedRun, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { draftArc } from "./yuiwata.ts";

const motif = "gion-amulet";
const paper = 1.65;
const bend = (from: number, to: number): Region => thickArc([0, 0], 92, 7, from * DEG, to * DEG);
const cord = [bend(-74, 74), bend(106, 254)];
const bead = [
  draftArc([[4, 88], [5, 94], [11, 97]]),
  draftArc([[11, 97], [20, 96], [23, 92]]),
  draftArc([[23, 92], [19, 86], [11, 85]]),
  draftArc([[11, 85], [5, 86], [4, 88]]),
];
const keeper = disc([27, 88.4], 4.2);

const sides: Region = [
  draftArc([[-16, 70], [0, 77], [16, 70]]),
  seg([16, 70], [16, -68]),
  draftArc([[16, -68], [0, -75], [-16, -68]]),
  seg([-16, -68], [-16, 70]),
];
const lip = draftArc([[-16, 69], [0, 64], [16, 69]]);
if (lip.t !== "A") throw new Error("The scroll's lip is an arc");
const spindle = [
  thickSeg([0, 72], [0, 81], 4.8), disc([0, 81], 2.4),
  thickSeg([0, -72], [0, -77], 4.8), disc([0, -77], 2.4),
];
const scrollCuts = [
  thickArc(lip.c, lip.r, paper, lip.a0, lip.a1),
  thickSeg([2, 28], [16, 28], paper),
  thickSeg([2, -30], [16, -30], paper),
  thickSeg([2, 28], [2, -30], paper),
];
const scroll = carve([sides, ...spindle], scrollCuts);
const join = [-2.5, 2.5].map((y) => draftArc([[-17, y + 1], [0, y - 1], [17, y + 1]]));
const tie = join.flatMap((line) => line.t === "A" ? [thickArc(line.c, line.r, paper, line.a0, line.a1)] : []);
const tied = carve([sides, ...spindle], [...scrollCuts, ...tie]);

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
