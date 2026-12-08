// 平戸梶, from frame 17, left page, first row, second column from the right. The stations below are in the cell's pixels.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { bowedArc, carveWhere, inside, mirrored, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 176, 172 - y];
const SCALE = 0.6;

// One half from the middle tooth around the upper, side and lower lobes to the foot.
// Each station is a tooth or a bay. A bow on the following chord keeps the curved flank of a tooth.
type Station = [x: number, y: number, bow?: number];

const edge: Station[] = [
  [181, 24, -3], [195, 31], [207, 25], [219, 38, -2], [230, 30],
  [235, 46], [251, 42], [256, 61], [273, 57, -6], [251, 98, 1],
  [262, 93, -3], [271, 104, 4], [284, 62, 4], [301, 102, 1], [306, 92, 2],
  [307, 128, 1], [316, 119, 2], [316, 154, 1], [327, 148, 2], [323, 174, 1],
  [330, 168, 4], [321, 220, 1], [326, 213, 5], [289, 251, -2], [305, 249, 6],
  [271, 285, 1], [264, 293, 1], [242, 298, 5], [190, 313],
  [181, 31],
];

const half: Region = edge.map(([x, y, bow], i) => {
  const next = edge[(i + 1) % edge.length];
  return bowedArc(at([x, y]), at([next[0], next[1]]), bow ?? 0);
});

const slit = (a: V, b: V, bow: number, width: number): Region => {
  const p: Piece = bowedArc(at(a), at(b), bow);
  return p.t === "A" ? thickArc(p.c, p.r, width, p.a0, p.a1) : thickSeg(p.a, p.b, width);
};

// The open bays bend back into short hooks. Each major rib is a separate curve, and the short
// veins stop inside their own lobe. The starts extend into the rib to leave a single white join.
const cuts: Region[] = [
  slit([181, 62], [202, 44], -2, 3.5),
  slit([181, 80], [211, 56], -3, 3.5),
  slit([182, 96], [225, 66], -4, 3.5),
  slit([182, 110], [238, 80], -5, 4),
  slit([183, 148], [205, 139], 1, 3.5),
  slit([184, 182], [204, 177], 2, 3.5),
  slit([252, 95], [202, 128], 4, 4),
  slit([202, 128], [223, 126], -1, 4),
  slit([223, 125], [221, 153], -1, 4),
  slit([221, 152], [216, 193], -3, 4),
  [bowedArc(at([216, 191]), at([195, 199]), 5), bowedArc(at([195, 199]), at([216, 191]), 3)],
  slit([222, 151], [205, 153], -2, 3.5),
  slit([205, 153], [214, 160], -3, 3.5),
  slit([184, 233], [289, 89], -34, 4),
  slit([232, 212], [232, 192], 1, 3.5),
  slit([243, 204], [245, 158], 2, 3.5),
  slit([255, 192], [257, 141], 2, 3.5),
  slit([269, 174], [273, 123], 1, 3.5),
  slit([234, 211], [289, 182], -6, 3.5),
  slit([252, 195], [292, 160], -4, 3.5),
  slit([269, 174], [294, 137], -3, 3.5),
  slit([324, 172], [246, 213], 7, 4),
  [bowedArc(at([263, 208]), at([241, 225]), 6), bowedArc(at([241, 225]), at([263, 208]), 2)],
  slit([186, 283], [313, 204], -24, 4),
  slit([204, 283], [231, 240], 5, 3.5),
  slit([217, 281], [254, 234], 4, 3.5),
  slit([235, 277], [278, 221], 4, 3.5),
  slit([250, 271], [294, 237], 3, 3.5),
  slit([205, 283], [232, 293], -2, 3.5),
  slit([218, 281], [252, 280], -2, 3.5),
  slit([239, 275], [280, 262], -3, 3.5),
  slit([264, 263], [289, 251], -2, 3.5),
];

const stemCorners: V[] = [[176, 24], [178, 39], [188, 327], [164, 327], [174, 39]];
const stem = stemCorners.map((p, i) => seg(at(p), at(stemCorners[(i + 1) % stemCorners.length])));

export const hiradoKajiBuild = (c: Builder): void => {
  const right = carveWhere([...half, ...cuts.flat()], (p) => inside(half, p) && !cuts.some((cut) => inside(cut, p)));
  c.guideCircle(C0, 96);
  c.fill("paper-mulberry", toPath(right.map(reversedRun), { k: SCALE }), "evenodd");
  c.fill("paper-mulberry", toPath(right.map((loop) => loop.map(mirrored)), { k: SCALE }), "evenodd");
  c.fill("paper-mulberry", toPath([stem], { k: SCALE }));
};
