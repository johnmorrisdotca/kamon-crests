import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, circleThrough, disc, onCircle, rotated, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf, lobeDiscs } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const arc = (from: V, to: V, radius: number, near: V) => shortArc(circleThrough(from, to, radius, near), from, to);

const aoiPosition = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

/**
 * 三ッつるあふひ (frame 36, left page, fourth row, second column from the right), in hundredths of the leaf tips' reach: the leaf's tip
 * 56 above the point between its curls, a lobe of radius 25, five blades a side, and that point 44 from the middle.
 */
const LEAF: BookLeaf = { tip: 56, lobe: { c: [20, 2], r: 25 }, curl: { c: [8.3, 0], r: 6 }, bud: { low: 7, high: 50, half: 6 }, veins: [16, 48, 70, 92, 114], blade: { share: 0.22, from: 6 } };
const OUT = 44;
const K = R / (OUT + LEAF.tip);
/** A stalk runs this far past the foot of the notch, into the leaf's ink. */
const STALK_LAP = 1;
/** The leaves either side of a tendril, in degrees from it. */
const BESIDE = [-60, 60];

const vineBand = (from: V, to: V, radius: number, near: V, width: number) => {
  const line = arc(from, to, radius, near) as Extract<Piece, { t: "A" }>;
  return thickArc(line.c, line.r, width, Math.min(line.a0, line.a1), Math.max(line.a0, line.a1));
};

export function mitsuTsuruAoiBuild(c: Builder): void {
  // Four places: the short arcs between the blades' white lines need them to keep their centres.
  c.precision(4);
  c.guideCircle(C0, R);
  const curl = onCircle([-7, 77], 13, 10 * DEG);
  const curlEnd = onCircle([-7, 77], 13, 310 * DEG);
  const bands = [
    vineBand([0, 8], [-7, 48], 68, [57, 38], 6),
    vineBand([-7, 48], curl, 40, [-35, 74], 6),
    // The curl starts 7 degrees before the band that runs into it ends, so that no gap shows where the two meet.
    thickArc([-7, 77], 13, 6, 3 * DEG, 310 * DEG),
    vineBand(curlEnd, [-8.3, 72.8], 8.2, [-8, 66.3], 5),
  ];
  const parts = bookLeaf(LEAF, WEIGHT.hair / K);
  // The stalk ends at the foot of the notch between the lobes; a tendril stops a white line short of the leaves either side of it.
  const stalk = thickSeg([0, 9], [0, (OUT + parts.notch) * K + STALK_LAP], 4.0);
  const lobes = BESIDE.flatMap((turn) => lobeDiscs(parts, OUT, K, WEIGHT.hair).map((region) => region.map((piece) => rotated(piece, -turn * DEG))));
  const tendril = carve(bands, lobes);
  for (const turn of [0, 120, 240]) {
    c.fill("hollyhock", toPath([stalk], { k: 1, turn }));
    fillBookLeaf(c, parts, { k: K, at: aoiPosition(turn, OUT * K), turn });
    c.fill("hollyhock", toPath(tendril, { k: 1, turn: turn + 60 }), "evenodd");
  }
  c.fill("hollyhock", toPath([disc([0, 0], 13.2)], { k: 1 }));
}
