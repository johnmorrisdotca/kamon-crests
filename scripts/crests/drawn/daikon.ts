// Radishes from the 1892 book. Coordinates are in hundredths of the reach, from the middle, for the radish whose leaves stand on the left.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, bowedArc, carve, mirrored, reversedRun, seg, thickArc, thickSeg, vdist } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafRadish, toothed } from "../library/leaf-radish.ts";
import { radishRoot } from "../library/radish-root.ts";

const radish = "radish";
const LINE = 2;

interface Leaf {
  foot: V;
  tip: V;
  lobes: number;
  teeth: number;
  width: number;
}

const CROWN: V = [-54, 3];
const ROOT_SPAN = Math.hypot(103, 84);
// From back to front: the tall leaf, the two side leaves, then (after the root) the two small leaves that hang over the shoulder.
const STANDING: readonly Leaf[] = [
  { foot: [-53, 0], tip: [-30, 93], lobes: 3, teeth: 4, width: .72 },
  { foot: [-56, 6], tip: [-87, 39], lobes: 2, teeth: 3, width: .7 },
  { foot: [-52, 8], tip: [-14, 24], lobes: 2, teeth: 3, width: .62 },
];
const HANGING: readonly Leaf[] = [
  { foot: [-60, 5], tip: [-88, -23], lobes: 2, teeth: 3, width: .45 },
  { foot: [-47, 5], tip: [-15, -18], lobes: 2, teeth: 3, width: .45 },
];

/** Two radishes cross near the tips of their roots, the one whose leaves stand on the left over the other. */
export function chigaiDaikonBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 100;
  const paper = LINE * k;
  const leaf = ({ foot, tip, lobes, teeth, width }: Leaf, side: 1 | -1): void => {
    const turn = Math.atan2(tip[0] - foot[0], tip[1] - foot[1]) / DEG;
    const size = Math.hypot(tip[0] - foot[0], tip[1] - foot[1]) * k;
    leafRadish.build(c, [(side * (foot[0] + tip[0]) * k) / 2, ((foot[1] + tip[1]) * k) / 2], side * turn, size, { motif: radish, lobes, teeth, width, paper, keyline: paper });
  };

  layerParts(c, () => {
    for (const side of [-1, 1] as const) {
      for (const each of STANDING) leaf(each, side);
      radishRoot.build(c, [side * CROWN[0] * k, CROWN[1] * k], 0, ROOT_SPAN * k, { motif: radish, paper, keyline: paper, mirror: side === -1 });
      for (const each of HANGING) leaf(each, side);
    }
  });
}

/** The circle through three points: its centre is where the bisectors of two chords cross. */
function circleOf(p: V, q: V, s: V): Circle {
  const d = 2 * (p[0] * (q[1] - s[1]) + q[0] * (s[1] - p[1]) + s[0] * (p[1] - q[1]));
  const pp = p[0] * p[0] + p[1] * p[1];
  const qq = q[0] * q[0] + q[1] * q[1];
  const ss = s[0] * s[0] + s[1] * s[1];
  const c: V = [(pp * (q[1] - s[1]) + qq * (s[1] - p[1]) + ss * (p[1] - q[1])) / d, (pp * (s[0] - q[0]) + qq * (p[0] - s[0]) + ss * (q[0] - p[0])) / d];

  return { c, r: vdist(c, p) };
}

const ROUND: Circle = { c: [0, 0], r: 100 };
const FOOT: V = [0, -100];
const TOP: V = [0, 100];
/** The height of the roots' flat tops, and where the flat top meets the round. */
const SHOULDER = 8;
const CORNER: V = [-Math.sqrt(100 * 100 - SHOULDER * SHOULDER), SHOULDER];
const NECK: V = [-82, SHOULDER];
const WAIST: V = [-57, -21];
const FOLDED: readonly Leaf[] = [
  { foot: [-76, 15], tip: [-2, 60], lobes: 3, teeth: 2, width: .3 },
  { foot: [-74, 11], tip: [-2, 34], lobes: 3, teeth: 2, width: .3 },
  { foot: [-72, 7], tip: [-2, 9], lobes: 3, teeth: 2, width: .3 },
  { foot: [-64, -2], tip: [-13, -36], lobes: 2, teeth: 2, width: .34 },
];

/** The root on the left: the round outside, the flat top, and the inner edge that runs down to the foot of the round. */
function foldedRoot(): Region {
  return [
    arcTo(ROUND, FOOT, CORNER, false),
    seg(CORNER, NECK),
    bowedArc(NECK, WAIST, 3),
    arcTo(circleOf(WAIST, [-47.5, -54.5], FOOT), WAIST, FOOT, true),
  ];
}

/** The leaf that follows the round from the root's top to the top of the round: its inner edge is frilled, and a midrib and slanted veins are left white. */
function roundLeaf(paper: number): Region[] {
  const start: V = [-Math.sqrt(100 * 100 - 10 * 10), 10];
  const inner = arcTo(circleOf(TOP, [-42, 63], [-68, 10]), TOP, [-68, 10], true);
  const outline: Region = [arcTo(ROUND, start, TOP, false), ...toothed(inner, 8), seg([-68, 10], start)];
  const veins: Region[] = [thickArc([0, 0], 82, paper, 118 * DEG, 180 * DEG)];
  for (const deg of [128, 138, 148, 158, 168]) {
    const from: V = [82 * Math.cos(deg * DEG), 82 * Math.sin(deg * DEG)];
    const to: V = [97 * Math.cos((deg + 9) * DEG), 97 * Math.sin((deg + 9) * DEG)];
    veins.push(thickSeg(from, to, paper));
  }

  return carve([outline], veins);
}

/** Two radishes folded into a round: the roots are its lower half and meet at its foot, and the leaves fill its upper half. */
export function wariDaikonBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 100;
  const paper = LINE * k;
  const flip = (ink: Region[]): Region[] => ink.map((loop) => reversedRun(loop.map(mirrored)));
  const leaf = ({ foot, tip, lobes, teeth, width }: Leaf, side: 1 | -1): void => {
    const turn = Math.atan2(tip[0] - foot[0], tip[1] - foot[1]) / DEG;
    const size = Math.hypot(tip[0] - foot[0], tip[1] - foot[1]) * k;
    leafRadish.build(c, [(side * (foot[0] + tip[0]) * k) / 2, ((foot[1] + tip[1]) * k) / 2], side * turn, size, { motif: radish, lobes, teeth, width, pointed: true, paper, keyline: paper });
  };

  layerParts(c, () => {
    for (const side of [-1, 1] as const) {
      const band = roundLeaf(LINE);
      fillPart(c, radish, side === 1 ? band : flip(band), { k });
      for (const each of FOLDED) leaf(each, side);
      const root = [foldedRoot()];
      fillPart(c, radish, side === 1 ? root : flip(root), { k }, paper);
    }
  });
}
