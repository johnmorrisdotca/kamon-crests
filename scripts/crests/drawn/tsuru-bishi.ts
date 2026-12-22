import type { Builder } from "../../construct/builder.ts";
import {
  arcA, bowedArc, carveWhere, disc, inside, onCircle, rotated, seg, thickArc, thickSeg, vlen, vsub,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { craneWingDiamond } from "../library/crane-wing-diamond.ts";
import { fillPart, layerParts } from "../library/layers.ts";

// 22 R1 C3 鶴びし, 1892. Points are in the cell's pixels from the lozenge's
// centre, x to the right and y up; the lozenge is 315 pixels from point to
// point. They are for the bird whose body fills the upper point; the other
// bird is this one turned half way round.
const span = 2 * R;
const unit = span / 315;
const rise = span * .452;
const paper = span * 4.6 / 307;
const HALF = Math.PI;
const motif = "crane";
const at = ([x, y]: V): V => [x * unit, y * unit];
const onSide = (x: number): V => [x, rise * (1 - Math.abs(x) / R)];
const line = (from: V, to: V, bow = 0): Region => {
  const guide = bowedArc(from, to, bow);

  return guide.t === "L" ? thickSeg(from, to, paper) : thickArc(guide.c, guide.r, paper, guide.a0, guide.a1);
};

// The head and the bill, and the line under them that the two birds share:
// it runs under this bird's head and neck, straight through the centre, and
// on over the other bird's head.
const headCentre = at([-63, 13]);
const head = 17 * unit;
const headTop: V = [headCentre[0], headCentre[1] + head];
const billTop = at([-79, 9]);
const billTip = at([-101, -15]);
const billFoot = at([-76, -3]);
const under = bowedArc(billFoot, [0, 0], -1.8 * unit);
if (under.t !== "A") throw new Error("The line under the head needs a compass arc");
const meet = under.a0 + .71 * (under.a1 - under.a0);
const near = onCircle(under.c, under.r, meet);
const far: V = [-near[0], -near[1]];

// The body stands between the two wings. Its sides are the wings' inner
// edges, and above them it fills the point of the lozenge.
const side: V[] = [[28.6, 20], [23.6, 31.3], [18.6, 41.9], [17.9, 51.9], [17.3, 60.2], onSide(26.2)];
const edge: Piece[] = [
  arcA(under.c, under.r, under.a0, meet),
  seg(far, side[0]),
  ...side.slice(0, -1).map((from, i) => seg(from, side[i + 1])),
  seg(side[side.length - 1], [0, rise]),
  seg([0, rise], [-side[side.length - 1][0], side[side.length - 1][1]]),
  ...side.slice(0, -1).map((_, i) => {
    const [fx, fy] = side[side.length - 1 - i];
    const [tx, ty] = side[side.length - 2 - i];

    return seg([-fx, fy], [-tx, ty]);
  }),
  seg([-side[0][0], side[0][1]], headTop),
  seg(headTop, billTop),
  seg(billTop, billTip),
  seg(billTip, billFoot),
];
const bird: Region = [edge[0], seg(near, far), ...edge.slice(1)];

const eye = at([-64, 18]);
const eyeWhite = 6.5 * unit;
const pupil = 2.5 * unit;

// White lines on the bird: the mouth and the line it runs into along the
// neck, four rows of scales down the body, each row half a scale across from
// the last, and the long feathers that fill the point.
const scale = 12;
const rows: readonly (readonly [y: number, first: number, count: number])[] = [
  [55, -18, 3], [44, -24, 4], [33, -30, 5], [22, -36, 6],
];
const lines: Region[] = [
  line(at([-43.5, 15.5]), at([-38.5, 5.7])),
  line(at([-38.5, 5.7]), at([5, 14]), -3.6 * unit),
  ...rows.flatMap(([y, first, count]) =>
    Array.from({ length: count }, (_, i) => line([first + i * scale, y], [first + (i + 1) * scale, y], -4.5))),
  line([-6, 55], [-6.9, 76.5]), line([6, 55], [6.9, 76.5]),
  line([-12.5, 57], [-17.5, 67.5]), line([12.5, 57], [17.5, 67.5]),
];
const between = thickSeg(near, far, paper);

const turn = ([x, y]: V): V => [-x, -y];
const both = (pieces: Piece[]): Piece[] => [...pieces, ...pieces.map((piece) => rotated(piece, HALF))];

const birds = carveWhere(
  [
    ...between,
    ...both([
      ...edge, ...disc(headCentre, head), ...disc(eye, eyeWhite), ...disc(eye, pupil), ...lines.flat(),
    ]),
  ],
  (p) => {
    const sides = [p, turn(p)];
    if (sides.some((place) => vlen(vsub(place, eye)) < pupil)) return true;
    if (sides.some((place) => vlen(vsub(place, eye)) < eyeWhite)) return false;
    if (inside(between, p)) return false;
    if (sides.some((place) => lines.some((one) => inside(one, place)))) return false;

    return sides.some((place) => inside(bird, place) || vlen(vsub(place, headCentre)) < head);
  },
);

function lozenge(half: number): Region {
  const points: V[] = [[0, half * rise / R], [half, 0], [0, -half * rise / R], [-half, 0]];

  return points.map((p, i) => seg(p, points[(i + 1) % points.length]));
}

// The ruled border, as wide as the white lines, measured square to its sides.
const border = [lozenge(R), lozenge(R - paper * Math.hypot(R, rise) / rise)];

export function tsuruBishiBuild(c: Builder): void {
  c.precision(3);
  c.group(() => layerParts(c, () => {
    for (const half of [0, 180]) {
      for (const mirror of [false, true]) craneWingDiamond.build(c, [0, 0], half, span, { motif, mirror });
    }
    fillPart(c, motif, birds, { k: 1 }, paper);
    fillPart(c, motif, border, { k: 1 });
  }));
}
