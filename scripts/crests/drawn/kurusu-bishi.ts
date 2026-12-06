import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, carveWhere, circleThrough, disc, mirrored, seg, shortArc, thickSeg, toPath, vadd, vdist, vlen, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { PAPER } from "../library/part.ts";

const outline = (corners: V[]): Region => corners.map((corner, i) => seg(corner, corners[(i + 1) % corners.length]));
const curve = (from: V, to: V, radius: number, centreSide: V) => shortArc(circleThrough(from, to, radius, centreSide), from, to);

const outer = outline([[0, 63], [75, 0], [0, -63], [-75, 0]]);
const inner = outline([[0, 49], [59, 0], [0, -49], [-59, 0]]);

const cap: Region = [
  seg([-10, 57], [-22, 70]),
  curve([-22, 70], [-9, 72], 19, [-15, 54]),
  curve([-9, 72], [0, 82], 12, [0, 72]),
  curve([0, 82], [9, 72], 12, [0, 72]),
  curve([9, 72], [22, 70], 19, [15, 54]),
  seg([22, 70], [10, 57]),
  seg([10, 57], [-10, 57]),
];

// The two lateral caps extend farther than the upper and lower pair.
const sideCap: Region = [
  curve([60, 12], [87, 23], 56, [79, 64]),
  curve([87, 23], [86, 8], 26, [63, 16]),
  curve([86, 8], [96, 0], 18, [82, -6]),
  curve([96, 0], [86, -8], 18, [82, 6]),
  curve([86, -8], [87, -23], 26, [63, -16]),
  curve([87, -23], [60, -12], 56, [79, -64]),
  seg([60, -12], [60, 12]),
];
const petal: Region = [
  curve([8, 8], [12, 19], 24, [31, 2]),
  seg([12, 19], [9, 27]),
  curve([9, 27], [17, 25], 15, [14, 12]),
  seg([17, 25], [24, 29]),
  curve([24, 29], [28, 23], 18, [12, 20]),
  seg([28, 23], [35, 16]),
  curve([35, 16], [25, 12], 18, [23, 27]),
  curve([25, 12], [8, 8], 45, [20, -30]),
];
const petalInk = carve([petal], [thickSeg([13, 11], [24, 20], 1.7)]);
const uprightArm = outline([[-2.7, 9], [-4.8, 43], [0, 49], [4.8, 43], [2.7, 9]]);
const sidewaysArm = outline([[-2.7, 9], [-4.8, 52], [0, 59], [4.8, 52], [2.7, 9]]);

export const kurusuBishiBuild = (c: Builder): void => {
  c.precision(3);
  for (const turn of [0, 90, 180, 270]) {
    const lateral = turn === 90 || turn === 270;
    if (!lateral) c.fill("cross", toPath([cap], { k: 1, turn }));
    c.fill("cross", toPath([lateral ? sidewaysArm : uprightArm], { k: 1, turn }));
    c.fill("cross", toPath(petalInk, { k: 1, turn }));
  }
  c.fill("cross", toPath([sideCap], { k: 1 }));
  c.fill("cross", toPath([sideCap.map(mirrored)], { k: 1 }));
  c.fill("diamond", toPath([outer, inner], { k: 1 }), "evenodd");
  c.fill("cross", toPath([disc([0, 0], 8.5)], { k: 1 }));
};

// クルス and 三つクルス from frame 28: a floral cross in a thin ring, with a crowned cap standing out from the ring on each arm.
interface RingedCross {
  /** The ring's outer radius and its width. */
  ring: number;
  ringWidth: number;
  /** The hub's radius. */
  hub: number;
  /** Each arm flares from the hub to the ring between two arcs: its right edge is the circle about `armCentre` [across, out], of `armRadius`, and its left edge that circle's mirror. */
  armCentre: V;
  armRadius: number;
  /** The white between an arm and the petal beside it: the petal's side is the arm's circle drawn this much smaller. */
  gap: number;
  /** The petal's outer edge, on its own axis: a corner run in from the side through a shoulder and a notch to the tip, each [across, out]. */
  corner: V;
  shoulder: V;
  notch: V;
  tip: number;
  /** The white lens down the petal's middle: from `vein[0]` to `vein[1]` out, `vein[2]` wide at its widest. */
  vein: [number, number, number];
  /** The cap on the ring: its side points, the shoulders the dome stands between, and the dome's top. */
  capPoint: V;
  capFoot: number;
  capShoulder: V;
  capTop: number;
}

const FAR = 200;
const line = (p: V, q: V): Piece => {
  const d = vunit(vsub(q, p));

  return seg(vsub(p, vmul(d, FAR)), vadd(p, vmul(d, FAR)));
};
// Which side of the endless line through `p` and `q` a point lies: positive to the left, looking from `p` to `q`.
const side = (p: V, q: V, x: V): number => (q[0] - p[0]) * (x[1] - p[1]) - (q[1] - p[1]) * (x[0] - p[0]);
const turnV = ([x, y]: V, deg: number): V => {
  const a = -deg * DEG;

  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

/** The floral cross in its ring, with `count` arms and as many petals and caps, the first arm upright. */
export const ringedKurusuBuild = (c: Builder, s: RingedCross, count: 3 | 4): void => {
  c.precision(3);
  const step = 360 / count;
  const inner = s.ring - s.ringWidth;
  const keep = inner - PAPER;
  const hubGap = s.hub + PAPER;
  c.ring("ring-thin", s.ring, s.ringWidth);
  const flip = ([x, y]: V): V => [-x, y];

  // The arm, upright: outside the two mirrored arcs, from the hub's white to the ring's.
  const armCentres = [s.armCentre, flip(s.armCentre)];
  const arm = carveWhere(
    [...armCentres.flatMap((o) => disc(o, s.armRadius)), ...disc([0, 0], hubGap), ...disc([0, 0], keep)],
    (p) => p[1] > 0 && armCentres.every((o) => vdist(o, p) > s.armRadius) && vlen(p) > hubGap && vlen(p) < keep,
  );

  // The petal between the upright arm and the next, clockwise: its sides are the two arms' circles drawn a gap smaller.
  const half = step / 2;
  const sideR = s.armRadius - s.gap;
  const sideCentres = [s.armCentre, turnV(flip(s.armCentre), step)];
  // The outer edge and the vein are set out on the petal's own axis, turned `half` clockwise from upright.
  const at = (p: V): V => turnV(p, half);
  const run = [s.corner, s.shoulder, s.notch, [0, s.tip] as V];
  const edges = [0, 1, 2].flatMap((i) => [line(at(run[i]), at(run[i + 1])), line(at(flip(run[i])), at(flip(run[i + 1])))]);
  const below = (p: V): boolean => {
    const [u, v] = turnV(p, -half);
    const a = Math.abs(u);
    const i = a < s.notch[0] ? 2 : a < s.shoulder[0] ? 1 : 0;
    const [p0, p1] = [run[i], run[i + 1]];

    return v < p0[1] + (p1[1] - p0[1]) * (a - p0[0]) / (p1[0] - p0[0]);
  };
  const [v0, v1, w] = s.vein;
  const chord = v1 - v0;
  const veinR = chord * chord / (8 * (w / 2)) + w / 4;
  const veinCentres = [-1, 1].map((k): V => at([k * (veinR - w / 2), (v0 + v1) / 2]));
  const inVein = (p: V): boolean => veinCentres.every((o) => vdist(o, p) < veinR) && turnV(p, -half)[1] > v0 && turnV(p, -half)[1] < v1;
  const petal = carveWhere(
    [...sideCentres.flatMap((o) => disc(o, sideR)), ...edges, ...disc([0, 0], hubGap), ...disc([0, 0], keep), ...veinCentres.flatMap((o) => disc(o, veinR))],
    (p) => sideCentres.every((o) => vdist(o, p) < sideR) && vlen(p) > hubGap && vlen(p) < keep && below(p) && !inVein(p),
  );

  // The cap, upright on the ring a paper line clear of it: two side points, two shoulders and a dome between them.
  const rim = s.ring + PAPER;
  const capFoot: V = [s.capFoot, Math.sqrt(rim * rim - s.capFoot * s.capFoot)];
  const dome = circleThrough(s.capShoulder, flip(s.capShoulder), (s.capShoulder[0] ** 2 + (s.capTop - s.capShoulder[1]) ** 2) / (2 * (s.capTop - s.capShoulder[1])), [0, 0]);
  const inCap = (p: V): boolean => {
    const a: V = [Math.abs(p[0]), p[1]];
    if (p[1] < 0 || vlen(p) < rim || a[0] > s.capPoint[0]) return false;
    if (side(capFoot, s.capPoint, a) < 0) return false;
    if (a[0] < s.capShoulder[0]) return vdist(dome.c, p) < dome.r || p[1] < s.capShoulder[1];
    return side(s.capShoulder, s.capPoint, a) < 0;
  };
  const cap = carveWhere(
    [line(capFoot, s.capPoint), line(flip(capFoot), flip(s.capPoint)), line(s.capShoulder, s.capPoint), line(flip(s.capShoulder), flip(s.capPoint)), ...disc(dome.c, dome.r), ...disc([0, 0], rim)],
    inCap,
  );

  for (let i = 0; i < count; i += 1) c.fill("cross", toPath(arm, { k: 1, turn: i * step }));
  for (let i = 0; i < count; i += 1) c.fill("cross", toPath(petal, { k: 1, turn: i * step }));
  for (let i = 0; i < count; i += 1) c.fill("cross", toPath(cap, { k: 1, turn: i * step }));
  c.fill("cross", toPath([disc([0, 0], s.hub)], { k: 1 }));
};

export const KURUSU: RingedCross = {
  ring: 73.4, ringWidth: 7.7, hub: 11, armCentre: [134, 18], armRadius: 131, gap: 5,
  corner: [30, 45.4], shoulder: [24, 52], notch: [13, 46.5], tip: 63, vein: [10.6, 29.5, 3.4],
  capPoint: [27.5, 82], capFoot: 24, capShoulder: [8, 86.5], capTop: 93,
};

// This cell's petal end dips in before it rises: `shoulder` holds the dip and `notch` the rise to the point.
export const MITSU_KURUSU: RingedCross = {
  ...KURUSU, ring: 73.4, ringWidth: 10.2, hub: 13, corner: [43.8, 35.5], shoulder: [21.9, 43.1], notch: [18.5, 50.9], tip: 61, vein: [13, 34, 4],
  capPoint: [32, 83.4], capFoot: 20, capShoulder: [10, 85.5], capTop: 93.6,
};
