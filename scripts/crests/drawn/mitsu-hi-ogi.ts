// 三ッ檜扇 (三つ檜扇), frame 35 of the 1892 crest book (left page, fourth row, fourth column from the right): three open slat
// fans turned about the centre, filling a fine ring. Each fan's slats spread from a pivot a third of the way out and reach the
// ring, every slat with a binding beside the line on its clockwise side. Over the fan's clockwise end lies its guard, a plain
// tapering blade with the rivet in it, running from the ring past the pivot to a round tip; it also covers the end of the fan
// before. Behind the pivot the ends of five slats spread toward the centre. In the wedge left between each fan's last slat and the
// next fan's guard hangs the cord: a wrapped part crossed by white lines, and a tassel below it.
//
// The frame: the ring's centre at (0, 0), x to the right, y up, in the page's own units. The fan whose pivot stands to the right is
// set out, and the same fan is built at the two places a third of a turn round.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, angleOf, carve, circleThrough, disc, onCircle, rotated, seg, shortArc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { fanHeel } from "../library/fan-heel.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { tasselFan } from "../library/tassel-fan.ts";

const motif = "fan";
const ORIGIN: V = [0, 0];
/** The ring is as wide as the cell's printed circle. */
const RING = 4;
/** Every white line. */
const GAP = 1.5;
/** The pivot the slats spread from: how far from the centre, and at what angle about it. */
const PIVOT_AT = [32.5, -13.9];
const PIVOT: V = onCircle(ORIGIN, PIVOT_AT[0], PIVOT_AT[1] * DEG);
/** Seven equal slats, the first line this many degrees round from the pivot's own direction; the lines start clear of the pivot. */
const SLATS = 7;
const STEP = 21;
const FIRST = PIVOT_AT[1] - 73;
const CLEAR = 7;
/** A binding: how far short of the ring it starts and ends, and how wide it is. */
const BINDING = [21, 3.5, 7.2];
/** The rivet in the guard, the direction the guard runs to the ring, its round tip beyond the rivet and its half width at the ring. */
const RIVET: V = onCircle(ORIGIN, 26.3, -19 * DEG);
const RIVET_R = 2;
const GUARD_TO = 266.3;
const GUARD_TIP = [15.5, 3.5];
const GUARD_FOOT = [95, 11.8];
/** The slat ends behind the pivot. */
const ENDS = 5;
const END_REACH = 19;
const END_SPREAD = 72;
/** The cord in the wedge: the two points of the wrapped part, its bow, the white lines across it and the tassel below. */
const WRAP = [[55, 40.9], [38.4, 26.4]] as V[];
const WRAP_BOW = 15.7;
const WRAP_LINES = [.25, .5, .75];
const TASSEL: V = [36.5, 24.8];
const TASSEL_LENGTH = 20;

/** How far from the pivot a circle about the centre stands along a ray. */
function reach(angle: number, radius: number): number {
  const through = PIVOT[0] * Math.cos(angle * DEG) + PIVOT[1] * Math.sin(angle * DEG);
  return -through + Math.sqrt(through ** 2 + radius ** 2 - PIVOT[0] ** 2 - PIVOT[1] ** 2);
}

/** The slats as one face, from under the guard round to the last slat's edge, with their parting lines and bindings. */
function face(inner: number): Region[] {
  const rim = inner + RING / 2;
  const last = FIRST + SLATS * STEP;
  const under = FIRST - 8;
  const from = onCircle(PIVOT, reach(under, rim), under * DEG);
  const to = onCircle(PIVOT, reach(last, rim), last * DEG);
  const outline: Region = [seg(PIVOT, from), arcA(ORIGIN, rim, angleOf(ORIGIN, from), angleOf(ORIGIN, to)), seg(to, PIVOT)];
  const cuts: Region[] = [];
  const bound: Region[] = [];
  const [start, end, width] = BINDING;
  for (let i = 0; i < SLATS; i += 1) {
    const angle = FIRST + i * STEP;
    const far = reach(angle, inner);
    if (i > 0) cuts.push(thickSeg(onCircle(PIVOT, CLEAR, angle * DEG), onCircle(PIVOT, far + GAP, angle * DEG), GAP));
    const beside = (distance: number): V => onCircle(onCircle(PIVOT, distance, angle * DEG), width / 2, (angle + 90) * DEG);
    cuts.push(thickSeg(beside(far - start - GAP / 2), beside(far - end + GAP / 2), width + GAP));
    bound.push(thickSeg(beside(far - start + GAP / 2), beside(far - end - GAP / 2), width - GAP));
  }
  return [...carve([outline], cuts), ...bound];
}

/** The guard: a blade that widens evenly from its round tip to the ring, with the rivet left white. */
function guard(inner: number): Region[] {
  const along = (distance: number, off: number): V =>
    onCircle(onCircle(RIVET, distance, GUARD_TO * DEG), off, (GUARD_TO + 90) * DEG);
  const [tip, cap] = GUARD_TIP;
  const [foot, half] = GUARD_FOOT;
  const blade: Region = [
    seg(along(-tip, cap), along(foot, half)), seg(along(foot, half), along(foot, -half)),
    seg(along(foot, -half), along(-tip, -cap)), seg(along(-tip, -cap), along(-tip, cap)),
  ];
  const beyond = thickArc(ORIGIN, inner + RING / 2 + 20, 40, 0, 2 * Math.PI);
  return carve([blade, disc(along(-tip, 0), cap)], [beyond, disc(RIVET, RIVET_R)]);
}

/** The wrapped part of the cord: a lens between its two points, crossed by white lines. */
function wrap(): Region[] {
  const [a, b] = WRAP;
  const middle: V = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const across = angleOf(a, b) + Math.PI / 2;
  const sides = [1, -1].map((side) => circleThrough(a, b, WRAP_BOW, onCircle(middle, side * WRAP_BOW, across)));
  const lens: Region = [shortArc(sides[0], a, b), shortArc(sides[1], b, a)];
  const lines = WRAP_LINES.map((t) => {
    const at: V = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    return thickSeg(onCircle(at, WRAP_BOW, across), onCircle(at, -WRAP_BOW, across), GAP);
  });
  return carve([lens], lines);
}

export const mitsuHiOgiBuild = (c: Builder): void => {
  c.precision(3);
  const inner = c.ring("ring-thread", R, RING);
  const turns = [0, 120, 240];
  const placed = (regions: Region[], turn: number): Region[] => regions.map((loop) => loop.map((piece) => rotated(piece, turn * DEG)));
  const moved = (p: V, turn: number): V => onCircle(ORIGIN, Math.hypot(p[0], p[1]), angleOf(ORIGIN, p) + turn * DEG);
  const lean = 270 - angleOf(WRAP[0], WRAP[1]) / DEG;
  const back = 90 - (PIVOT_AT[1] + 180);

  c.group(() => layerParts(c, () => {
    for (const turn of turns) {
      fillPart(c, motif, placed(wrap(), turn), { k: 1 });
      tasselFan.build(c, moved(TASSEL, turn), lean - turn, TASSEL_LENGTH, { motif, finish: "drop", paper: GAP, keyline: GAP });
    }
    for (const turn of turns) {
      fanHeel.build(c, moved(PIVOT, turn), back - turn, END_REACH, { motif, count: ENDS, spread: END_SPREAD, cap: "round", paper: GAP, keyline: GAP });
    }
    for (const turn of turns) fillPart(c, motif, placed(face(inner), turn), { k: 1 }, GAP);
    for (const turn of turns) fillPart(c, motif, placed(guard(inner), turn), { k: 1 }, GAP);
  }));
};
