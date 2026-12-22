// 五つ剣葵, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, second row, first column
// from the right: 五ッけん葵) and drawn with compass and ruler. Units are the cell's: the leaf tips stand 97.5 from the middle.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, circleThrough, disc, mirrored, reversedRun, rotated, seg, shortArc, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf, lobeDiscs } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

// The leaf, tip out, about the point between its curls: its tip 39 beyond them, a round lobe of 16 about a point 12 to the side and
// 5 out, a curl of 4.5 about a point 7 to the side, a bud from 4 to 34 out and 3.5 either side, and six pointed blades a side.
const LEAF: BookLeaf = { tip: 39, lobe: { c: [12, 5], r: 16 }, curl: { c: [7, 0], r: 4.5 }, bud: { low: 4, high: 34, half: 3.5 }, veins: [15, 35, 55, 75, 95, 120], blade: { share: 0.22, from: 5 } };
/** The point between a leaf's curls stands this far from the middle. */
const OUT = 58.5;
const K = R / (OUT + LEAF.tip);
const HUB = 10.5;
/** A leaf's stalk, upright from the middle: one edge, from under the round middle to the line across the leaf's curls. */
const STALK: [V, V] = [[2.1, 8], [12.5, OUT]];
/** A sword's shoulder and its point, upright from the middle; its neck starts under the round middle. */
const NECK: V = [1.5, 8];
const SHOULDER: V = [16.8, 79.7];
const POINT: V = [0, 92.5];
/** The leaves either side of a sword, in degrees from it. */
const BESIDE = [-36, 36];

const arc = (from: V, to: V, radius: number, near: V) => shortArc(circleThrough(from, to, radius, near), from, to);
const aoiStand = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

export function itsutsuKenAoiBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(10, 0, R);
  const hair = WEIGHT.hair / K;
  const parts = bookLeaf(LEAF, hair);
  // One stalk widens from the round middle to each leaf, between the cell's two lines, and ends on the leaf's lobes' circles.
  const left = (p: V): V => [-p[0], p[1]];
  const stalk = carve([[seg(STALK[0], STALK[1]), seg(STALK[1], left(STALK[1])), seg(left(STALK[1]), left(STALK[0])), seg(left(STALK[0]), STALK[0])]], lobeDiscs(parts, OUT, 1, 0));
  // A sword flares from its neck to its shoulders and is ruled from them to its point; it stops a white line short of the leaves either side of it.
  const half = [arc(NECK, SHOULDER, 200, [200, 30]), seg(SHOULDER, POINT)];
  const sword = [...half, ...reversedRun(half.map(mirrored)), seg([-NECK[0], NECK[1]], NECK)];
  const lobes = BESIDE.flatMap((turn) => lobeDiscs(parts, OUT, 1, hair).map((region) => region.map((piece) => rotated(piece, -turn * DEG))));
  const cutSword = carve([sword], lobes);
  for (const turn of [0, 72, 144, 216, 288]) {
    c.fill("hollyhock", toPath(stalk, { k: K, turn }));
    fillBookLeaf(c, parts, { k: K, at: aoiStand(turn, OUT * K), turn });
    c.fill("sword", toPath(cutSword, { k: K, turn: turn + 36 }));
  }
  c.fill("hollyhock", toPath([disc([0, 0], HUB)], { k: K }));
}
