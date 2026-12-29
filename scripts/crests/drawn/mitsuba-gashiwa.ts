// 三ッ葉かしは, frame 16, left page.
import type { Builder } from "../../construct/builder.ts";
import {
  bowedArc, carve, disc, mirrored, onCircle, reversedRun, seg,
  thickArc, thickSeg, toPath,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

type Arc = Extract<Piece, { t: "A" }>;
type Vein = [number, V, number];

const upright: V[] = [[0, -35], [-6.5, -37.5], [-18, -7], [-23, 26], [-13, 56], [0, 84]];
const uprightBows = [-0.625, 2, 4, 3.5, 1.25];

const spreading: V[] = [
  [-96, 6], [-73, 6], [-46, -1], [-31, -22], [-18, -44],
  [-23, -51], [-54, -46], [-73, -37], [-84, -26], [-90, -10], [-96, 6],
];
const spreadingBows = [2, 4.5, 3.5, 3.7, 1.2, 4, 3.4, 2.2, 2, 1.4];

const stalk: V[] = [
  [0, -37.5], [-5.5, -43], [-5.5, -51], [-17, -49.2],
  [-19.6, -54.4], [-9, -83], [0, -83],
];
const stalkBows = [-1.61, 0, 0.9, -1.7, 4.6, 0];

const uprightVeins: Vein[] = [
  [27, [-8, 54], 2.3], [6, [-13, 39], 2.1], [-11, [-16, 21], 2],
  [-25, [-18, 7], 2], [-32, [-12, -20], 1.4],
];
const spreadingVeins: Vein[] = [
  [0.10, [-27, -30], -1], [0.23, [-38, -14], -1.2], [0.38, [-50, -7], -1.15],
  [0.53, [-63, -2], -1.3], [0.68, [-76, 1.5], -1.25],
  [0.12, [-51, -45], 1.6], [0.25, [-64, -36], 2.1], [0.41, [-74, -25], 2.1],
  [0.56, [-80, -14], 1.8], [0.71, [-84, -5], 1.1],
];
const ribFoot: V = [-22, -46];
const ribTip: V = [-89, 5];

function outline(points: V[], bows: number[]): Region {
  return bows.map((bow, i) => bow === 0
    ? seg(points[i], points[i + 1])
    : bowedArc(points[i], points[i + 1], bow));
}

function symmetric(half: Region): Region {
  return [...half, ...reversedRun(half.map(mirrored))];
}

function stroke(arc: Arc, width: number): Region {
  const { c, r, a0, a1 } = arc;
  return thickArc(c, r, width, Math.min(a0, a1), Math.max(a0, a1));
}

function vein(from: V, to: V, bow: number): Region[] {
  const arc = bowedArc(from, to, bow) as Arc;
  return [stroke(arc, 1.6), disc(to, 0.8)];
}

export function mitsubaGashiwaBuild(c: Builder): void {
  const left = outline(spreading, spreadingBows);
  const ink = [
    symmetric(outline(upright, uprightBows)),
    left, left.map(mirrored),
    symmetric(outline(stalk, stalkBows)),
  ];

  const bottom: V = [0, -32];
  const top: V = [0, 79.5];
  const cuts: Region[] = [thickSeg(bottom, top, 2), disc(bottom, 1), disc(top, 1)];
  const branches = uprightVeins.flatMap(([y, end, bow]) => vein([0, y], end, bow));
  const rib = bowedArc(ribFoot, ribTip, -4.5) as Arc;
  const sideCuts = [stroke(rib, 2), disc(ribFoot, 1), disc(ribTip, 1)];
  for (const [fraction, end, bow] of spreadingVeins) {
    const angle = rib.a0 + fraction * (rib.a1 - rib.a0);
    sideCuts.push(...vein(onCircle(rib.c, rib.r, angle), end, bow));
  }
  const leftCuts = [...branches, ...sideCuts];
  cuts.push(...leftCuts, ...leftCuts.map(region => region.map(mirrored)));

  c.precision(3);
  c.fill("oak", toPath(carve(ink, cuts), { k: 1 }), "evenodd");
}
