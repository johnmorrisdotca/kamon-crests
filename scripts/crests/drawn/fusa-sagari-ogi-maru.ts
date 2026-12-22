// 房さがり扇丸 (房下がり扇丸), frame 36 of the 1892 crest book (right page, first row, third column from the right): an open
// slat fan whose rim is the ring's own outer circle, over the upper part of a ring. Seven of its eight slats carry a binding beside
// the line that parts them from the next slat; the last slat is plain. Below the pivot the ends of six slats spread downward. From
// the pivot a cord runs out under each shoulder, is tied in a round loop that hangs over the end slat, and falls in an arc to a
// tassel; the two tassels meet below the fan. A knot of two large lobes and two small ones sits on the ring's foot.
//
// The frame: the ring's centre at (0, 0), x to the right, y up, in the page's own units. The print stands about seven degrees
// clockwise; here the fan stands upright and the two sides are each other's mirror image, apart from the bindings.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcA, angleOf, carve, circleThrough, disc, mirrored, onCircle, seg, shortArc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { cordBand } from "../library/cord-band.ts";
import { fanHeel } from "../library/fan-heel.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { tasselFan } from "../library/tassel-fan.ts";

const motif = "fan";
const ORIGIN: V = [0, 0];
/** The ring is as wide as the cell's two printed circles stand apart. */
const RING = 9.2;
/** Every white line. */
const GAP = 1.5;
/** The pivot, and the round hub over it. */
const PIVOT: V = [0, 8.5];
const HUB = 4.5;
/** The fan's end edges, in degrees from the level line through the pivot, and its eight equal slats. */
const EDGE = 24.6;
const SLATS = 8;
const STEP = (180 - 2 * EDGE) / SLATS;
/** A binding: how far from the pivot it starts and ends, and how wide it is. */
const BINDING = [52, 73, 7.2];
/** The slat ends below the pivot. */
const ENDS = 6;
const END_REACH = 21;
const END_SPREAD = 100;
/** The cords: their width, the level run from the pivot, the turn downward and the circle the hanging run follows. */
const CORD = 5;
const TURN = 3;
const HANG = 59;
/** The tassels: how far from the upright axis their knots stand, their length, and the height at which their ends meet. */
const KNOT_X = 27;
const TASSEL = 31.4;
const MEET = -58.5;
/** The loop tied in each cord, and the wrapped part seen through it below the fan's edge. */
const LOOP: V = [56, 30.2];
const LOOP_R = 15;
const WRAP = 9.8;
const WRAP_LINES = [-4.8, 0, 4.8];
/** The knot on the ring's foot. */
const LOBE = { c: [9.6, -82.4] as V, r: 10.4 };
const LENS = [23.5, 37, 9];

const fromPivot = (distance: number, angle: number): V => onCircle(PIVOT, distance, angle * DEG);
const bothSides = (regions: Region[]): Region[] => [...regions, ...regions.map((loop) => loop.map(mirrored))];

/** How far from the pivot the ring's outer circle stands along a ray. */
function toRim(angle: number): number {
  const through = PIVOT[0] * Math.cos(angle * DEG) + PIVOT[1] * Math.sin(angle * DEG);
  return -through + Math.sqrt(through ** 2 + R ** 2 - PIVOT[0] ** 2 - PIVOT[1] ** 2);
}

/** The fan's outline: the sector from the pivot to the ring's outer circle. */
function sector(): Region {
  const right = fromPivot(toRim(EDGE), EDGE);
  const left = fromPivot(toRim(180 - EDGE), 180 - EDGE);
  return [arcA(ORIGIN, R, angleOf(ORIGIN, right), angleOf(ORIGIN, left)), seg(left, PIVOT), seg(PIVOT, right)];
}

/** The ring, stopped a white line short of the fan that lies over it. */
function ring(): Region[] {
  const beside = [EDGE, 180 - EDGE].map((angle) => thickSeg(PIVOT, fromPivot(toRim(angle) + 2 * GAP, angle), 2 * GAP));
  return carve([thickArc(ORIGIN, R - RING / 2, RING, 0, 2 * Math.PI)], [sector(), ...beside]);
}

/** The slats as one face, with their parting lines and bindings. */
function face(): Region[] {
  const outline = sector();
  const cuts: Region[] = [];
  const bound: Region[] = [];
  const [from, to, width] = BINDING;
  for (let i = 1; i < SLATS; i += 1) {
    const angle = EDGE + i * STEP;
    cuts.push(thickSeg(fromPivot(HUB, angle), fromPivot(toRim(angle) + GAP, angle), GAP));
    const beside = (distance: number, off = width / 2): V => onCircle(fromPivot(distance, angle), off, (angle + 90) * DEG);
    cuts.push(thickSeg(beside(from - GAP / 2, width / 2 + GAP / 4), beside(to + GAP / 2, width / 2 + GAP / 4), width + GAP / 2));
    bound.push(thickSeg(beside(from + GAP / 2), beside(to - GAP / 2), width - GAP));
  }
  return [...carve([outline], cuts), ...bound];
}

/** The right-hand loop: two strands with the seam between them. */
function loop(): Region[] {
  const strand = (CORD - GAP) / 2;
  return [-1, 1].map((side) => thickArc(LOOP, LOOP_R + side * (strand + GAP) / 2, strand, 0, 2 * Math.PI));
}

/** The wrapped part seen through the right-hand loop, below the fan's edge. */
function wrap(): Region[] {
  const along = (distance: number, off: number): V => onCircle(onCircle(LOOP, distance, EDGE * DEG), off, (EDGE + 90) * DEG);
  const edgeAbove = (distance: number): V => onCircle(fromPivot(distance, EDGE), 20 - GAP, (EDGE + 90) * DEG);
  const lines = WRAP_LINES.map((at) => thickSeg(along(at, -2 * WRAP), along(at, 2 * WRAP), GAP));
  return carve([disc(LOOP, WRAP)], [thickSeg(edgeAbove(20), edgeAbove(100), 40), ...lines]);
}

/** The right half of the knot on the ring's foot: a large lobe beside the axis and a small lens beyond it. */
function footKnot(): Region[] {
  const foot = { c: ORIGIN, r: R - RING - GAP };
  const beyond = thickArc(ORIGIN, foot.r + 20, 40, 0, 2 * Math.PI);
  const lobe = carve([disc(LOBE.c, LOBE.r)], [beyond, thickSeg([0, -50], [0, -R], GAP)]);
  const [near, far, bow] = LENS;
  const a: V = [near, -Math.sqrt(foot.r ** 2 - near ** 2)];
  const b: V = [far, -Math.sqrt(foot.r ** 2 - far ** 2)];
  const top = circleThrough(a, b, bow, [2 * far, -2 * R]);
  return [...lobe, [shortArc(top, a, b), shortArc(foot, b, a)]];
}

export const fusaSagariOgiMaruBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, R - RING);
  c.guideCircle([C0[0] + PIVOT[0], C0[1] - PIVOT[1] + TURN], HANG);

  const drop = Math.acos(KNOT_X / HANG) / DEG;
  const level = HANG - TURN;
  const knotY = PIVOT[1] - TURN - HANG * Math.sin(drop * DEG);
  const lean = Math.atan2(KNOT_X, knotY - MEET) / DEG;

  c.group(() => layerParts(c, () => {
    fillPart(c, motif, bothSides(footKnot()), { k: 1 });
    for (const side of [-1, 1]) {
      const runs = [
        { length: level },
        { length: TURN * 90 * DEG, bend: side * 90 },
        { length: HANG * drop * DEG, bend: side * drop },
      ];
      cordBand.build(c, PIVOT, side * 90, runs.reduce((sum, run) => sum + run.length, 0),
        { motif, width: CORD, seam: true, paper: GAP, runs });
    }
    for (const side of [-1, 1]) {
      tasselFan.build(c, [side * KNOT_X, knotY], side * lean, TASSEL, { motif, finish: "drop", paper: GAP, keyline: GAP });
    }
    fillPart(c, motif, face(), { k: 1 }, GAP);
    fillPart(c, motif, bothSides(loop()), { k: 1 }, GAP);
    fillPart(c, motif, bothSides(wrap()), { k: 1 });
    fanHeel.build(c, PIVOT, 180, END_REACH, { motif, count: ENDS, spread: END_SPREAD, cap: "round", paper: GAP, keyline: GAP });
    fillPart(c, motif, [disc(PIVOT, HUB)], { k: 1 }, GAP);
    fillPart(c, "frame", ring(), { k: 1 });
  }));
};
