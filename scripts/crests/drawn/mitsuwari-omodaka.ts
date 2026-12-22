// 三つ割り沢瀉, frame 14 L r2c1. Three split arrowhead leaves chase round a circle, two stalks along the rim between them and a sprig in each.
// The frame: x to the right, y up, in the page's own units. The upper leaf is struck with its stalks and sprig, then stepped round by thirds.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, bowedArc, carve, disc, onCircle, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const GAP = 2.2;
const CENTRE: V = [0, 0];
const RIM: Circle = { c: CENTRE, r: 96 };
const at = (radius: number, angle: number): V => onCircle(CENTRE, radius, angle * DEG);
/** Where the leaf leaves the rim, its tip inside the round, the notch between its lobes, and its other tip on the rim. */
const LEAVES = at(96, 80);
const INNER = at(44, 27);
const NOTCH = at(65, 101);
const OUTER = at(96, 148);
const JOINT = at(88.5, 95.5);
const JOINT_R = 4;

const bent = (from: V, to: V, bow: number, width: number): Region => {
  const arc = bowedArc(from, to, bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1) : thickSeg(from, to, width);
};
const turned = (regions: Region[], turn: number): Region[] => regions.map((region) => region.map((piece) => rotated(piece, turn * DEG)));

const back = bowedArc(LEAVES, INNER, 7);
const front = bowedArc(NOTCH, OUTER, 5);
const leaf: Region = [arcTo(RIM, OUTER, LEAVES, false), back, bowedArc(INNER, NOTCH, 8.5), front];
const ribs: Region[] = [thickArc(CENTRE, 88.5, GAP, 95.5 * DEG, 143 * DEG), bent(JOINT, [35.2, 27], -4, GAP), disc(JOINT, JOINT_R)];

/** The two stalks run along the rim from this leaf to the next one clockwise, which lies over their ends. */
const next = turned([leaf, bent(NOTCH, OUTER, 5, GAP * 2)], -120);
const cover = [leaf, bent(LEAVES, INNER, 7, GAP * 2), ...next];
const stalks = [[96, 89.6], [85, 78.4]].map(([out, inside]) => carve([thickArc(CENTRE, (out + inside) / 2, out - inside, 10 * DEG, 86 * DEG)], cover));

/** The sprig: a stem with two forks and five flowers, each three equal circles. */
const ROOT: V = [5, 41];
const [LOW, HIGH]: V[] = [[1.5, 36.5], [-10, 26]];
const END: V = [-24.5, 11.5];
const FLOWERS: [from: V, centre: V][] = [[HIGH, END], [LOW, [5.5, 21.5]], [LOW, [-13, 42]], [HIGH, [-8.5, 12]], [HIGH, [-25, 30]]];
const sprig = [
  thickSeg(ROOT, LOW, 3), thickSeg(LOW, HIGH, 3), thickSeg(HIGH, END, 3),
  ...FLOWERS.slice(1).map(([from, centre]) => thickSeg(from, centre, 2.4)),
  ...FLOWERS.flatMap(([from, centre]) => [0, 120, 240].map((turn) => disc(onCircle(centre, 3.1, Math.atan2(centre[1] - from[1], centre[0] - from[0]) + turn * DEG), 3.6))),
];

export function mitsuwariOmodakaBuild(c: Builder): void {
  const ink = (loops: Region[]): void => c.fill("sword-leaf", toPath(loops, { k: 1 }), "evenodd");
  c.guideCircle(C0, R);
  const face = carve([leaf, ...sprig], ribs);
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      for (const part of [face, ...stalks]) ink(turned(part, -turn));
    });
  }
}
