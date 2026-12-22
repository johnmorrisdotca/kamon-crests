// 三ッ末ひろ (三つ末広), frame 35 of the 1892 crest book (left page, fourth row, third column from the right): three open fans
// turned about the centre inside a fine ring. Each fan's pivot stands a little way from the centre. A broad straight stick runs
// from it to the ring, a fine bowed one to the ring a little short of the next fan's broad stick, and between the two the paper reaches out
// to a circle about the centre. Behind the pivot the ends of five sticks spread toward the centre.
//
// The frame: the ring's centre at (0, 0), x to the right, y up, in the page's own units. The fan whose pivot stands straight up is
// set out, and the same fan is built at the two places a third of a turn round.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, angleOf, arcTo, carve, circleCircle, circleThrough, lineCircle, nearest, onCircle, rotated, seg, shortArc, thickArc, thickSeg, vdist } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { fanHeel } from "../library/fan-heel.ts";
import { fanRib } from "../library/fan-rib.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const motif = "fan";
/** The ring is as wide as the cell's printed circle. */
const RING = 4;
/** Every white line: the ribs, the line beside the broad stick and the grooves between the stick ends. */
const GAP = 2;
/** The pivot of the fan set out first. */
const PIVOT: V = [0, 30];
/** The edge of every fan's paper lies on this circle about the centre. */
const PAPER: Circle = { c: [0, 0], r: 60 };
/** The paper is parted into this many folds by white ribs, at equal steps from the broad stick to where the fine one leaves the paper. The ribs start this far from the pivot, so that the sticks run together there. */
const FOLDS = 8;
const RIB_FROM = 14;
/** The broad stick's width at the pivot and at the ring, the fine stick's width, the radius of the circle the fine stick is an arc of, and where on the ring the two sticks end. */
const BROAD = [5, 7.5] as const;
const FINE = 3.5;
const BOW = 130;
const BROAD_END = 30;
const FINE_END = 146;
/** The stick ends behind the pivot: how many, how far their round ends stand from the pivot, and the angle from the first to the last. */
const ENDS = 5;
const END_REACH = 18;
const END_SPREAD = 112;

/** One fan, turned `turn` degrees clockwise from the one whose pivot stands straight up. */
function fan(c: Builder, reach: number, turn: number): void {
  const broadEnd = onCircle([0, 0], reach, BROAD_END * DEG);
  const fineEnd = onCircle([0, 0], reach, FINE_END * DEG);
  const first = angleOf(PIVOT, broadEnd);
  const bow = circleThrough(PIVOT, fineEnd, BOW, [0, -R]);
  const onPaper = nearest(lineCircle(PIVOT, broadEnd, PAPER.c, PAPER.r), broadEnd);
  const bowOnPaper = nearest(circleCircle(bow.c, bow.r, PAPER.c, PAPER.r), fineEnd);
  const last = angleOf(PIVOT, bowOnPaper);
  const paper: Region = [seg(PIVOT, onPaper), arcTo(PAPER, onPaper, bowOnPaper, true), shortArc(bow, bowOnPaper, PIVOT)];
  const ribs = Array.from({ length: FOLDS - 1 }, (_, i) => thickSeg(onCircle(PIVOT, RIB_FROM, first + ((last - first) * (i + 1)) / FOLDS), onCircle(PIVOT, 2 * PAPER.r, first + ((last - first) * (i + 1)) / FOLDS), GAP));
  const fine = thickArc(bow.c, bow.r, FINE, angleOf(bow.c, PIVOT), angleOf(bow.c, fineEnd));
  const placed = (regions: Region[]): Region[] => regions.map((region) => region.map((piece) => rotated(piece, -turn * DEG)));
  const pivot = onCircle([0, 0], vdist(PIVOT, [0, 0]), (90 - turn) * DEG);

  layerParts(c, () => {
    fanHeel.build(c, pivot, 180 + turn, END_REACH, { motif, count: ENDS, spread: END_SPREAD, cap: "round", paper: GAP });
    fillPart(c, motif, placed(carve([...carve([paper], ribs), fine], [])), { k: 1 });
    fanRib.build(c, pivot, 90 - first / DEG + turn, vdist(PIVOT, broadEnd), { motif, rootWidth: BROAD[0], tipWidth: BROAD[1], cap: "square", keyline: GAP });
  });
}

/** Strikes the fine ring and the paper's circle, then builds the fan at its three places, clockwise from the top. */
export const mitsuSuehiroBuild = (c: Builder): void => {
  const inner = c.ring("ring-thread", R, RING);
  c.guideCircle(C0, PAPER.r);
  for (const turn of [0, 120, 240]) fan(c, inner + RING / 2, turn);
};
