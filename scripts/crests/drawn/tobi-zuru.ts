import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, onCircle, onPage, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { branchTaper, branchTaperAxis } from "../library/branch-taper.ts";
import { craneBreast } from "../library/crane-breast.ts";
import { craneWingSpread } from "../library/crane-wing-spread.ts";
import { leafLensOutline } from "../library/leaf-lens.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

// 飛鶴, 1892 book frame 22 R3 C2. The spread is centred at (164, 174).
const unit = .56;
const point = ([x, y]: V): V => [(x - 164) * unit, (174 - y) * unit];
const options = { motif: "crane", paper: PAPER };

function span(from: V, to: V) {
  const at = point([(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]);
  const dx = to[0] - from[0];
  const dy = from[1] - to[1];

  return { at, turn: Math.atan2(dx, dy) / DEG, size: Math.hypot(dx, dy) * unit };
}

// The seven pointed feathers fan back from the rump, with their printed widths.
const plumes: readonly (readonly [from: V, to: V, width: number])[] = [
  [[160, 145], [61, 116], .29], [[161, 148], [87, 87], .36],
  [[164, 147], [137, 51], .40], [[165, 142], [170, 51], .23],
  [[170, 147], [194, 52], .40], [[171, 148], [239, 74], .34],
  [[178, 149], [254, 107], .31],
];

function placePlume(c: Builder, from: V, to: V, width: number): void {
  const { at, turn, size } = span(from, to);
  const start: V = [0, -.06];
  const end: V = [0, .24];
  const cut = bowedArc(start, end, .037);
  if (cut.t !== "A") throw new Error("The tail plume cut needs a compass arc");
  const line = PAPER / size;
  const paper = [thickArc(cut.c, cut.r, line, cut.a0, cut.a1), disc(start, line / 2), disc(end, line / 2)];

  fillPart(c, options.motif, carve([leafLensOutline(width)], paper), { at, turn, k: size }, PAPER);
}

interface Leg {
  from: V;
  to: V;
  width: number;
  bend: number;
  toes: readonly (readonly [station: number, tip: V])[];
}

// Both legs start inside the rump, with the shorter toes rooted on their axes.
const legs: readonly Leg[] = [
  { from: [215, 115], to: [304, 61], width: .084, bend: .064, toes: [[.46, [268, 76]], [.70, [288, 64]]] },
  { from: [230, 147], to: [317, 103], width: .082, bend: .103, toes: [[.39, [276, 113]], [.66, [297, 101]]] },
];

function placeLeg(c: Builder, { from, to, width, bend, toes }: Leg): void {
  const { at, turn, size } = span(from, to);
  branchTaper.build(c, at, turn, size, { ...options, width, bend });
  const axis = branchTaperAxis(bend);
  const caps = [disc(branchPoint(axis, { at, turn, k: size }, .98), .72)];
  for (const [station, tip] of toes) {
    const [x, y] = branchPoint(axis, { at, turn, k: size }, station);
    const toe = span([164 + x / unit, 174 - y / unit], tip);
    branchTaper.build(c, toe.at, toe.turn, toe.size, { ...options, width: .25, bend: .075 });
    caps.push(disc(branchPoint(branchTaperAxis(.075), { at: toe.at, turn: toe.turn, k: toe.size }, .96), .62));
  }
  fillPart(c, options.motif, caps, { k: 1 });
}

function branchPoint(axis: ReturnType<typeof branchTaperAxis>, placing: { at: V; turn: number; k: number }, station: number): V {
  const joint = onCircle(axis.c, axis.r, axis.a0 + station * (axis.a1 - axis.a0));
  const [x, y] = onPage(joint, placing);

  return [x - 100, 100 - y];
}

const headProfile: readonly (readonly [x: number, y: number, bow: number])[] = [
  [53, 260, 0], [91, 236, 0], [103, 232, 1.8], [108, 215, 2.4],
  [126, 206, 1.6], [145, 212, 3.0], [162, 218, -.9], [184, 211, 1.6],
  [205, 205, 1.2], [227, 219, -.7], [232, 227, 0], [218, 227, 1.3],
  [204, 241, 1.7], [186, 254, 1.4], [168, 258, 1.2], [144, 252, .8],
  [126, 244, 1.3], [105, 241, -.5], [97, 244, 0],
];
const outline: Region = headProfile.map(([x, y, bow], i) => {
  const [nextX, nextY] = headProfile[(i + 1) % headProfile.length];

  return bowedArc(point([x, y]), point([nextX, nextY]), bow * unit);
});

function paperMark(from: V, to: V, bow: number): Region[] {
  const a = point(from);
  const b = point(to);
  const arc = bowedArc(a, b, bow * unit);
  const strip = arc.t === "A" ? thickArc(arc.c, arc.r, PAPER, arc.a0, arc.a1) : thickSeg(a, b, PAPER);

  return [strip, disc(a, PAPER / 2), disc(b, PAPER / 2)];
}

const eye = point([115.5, 221]);
const eyeRadius = 5.6 * unit;
const face = [
  ...carve([outline], [
    disc(eye, eyeRadius),
    ...paperMark([75, 251], [102, 237], .75),
    ...paperMark([126, 223], [179, 228], -7.3),
    ...paperMark([175, 247], [195, 240], -1.0),
  ]),
  disc(eye, eyeRadius - PAPER),
];

export function tobiZuruBuild(c: Builder): void {
  c.precision(3);
  c.group(() => layerParts(c, () => {
    for (const leg of legs) placeLeg(c, leg);
    const wing = point([185, 158]);
    craneWingSpread.build(c, wing, 0, 126 * unit, options);
    craneWingSpread.build(c, [-wing[0], wing[1]], 0, 126 * unit, { ...options, mirror: true });
    for (const [from, to, width] of plumes) placePlume(c, from, to, width);
    craneBreast.build(c, point([163, 192]), 18, 56, { ...options, keyline: PAPER });
    fillPart(c, options.motif, face, { k: 1 }, PAPER);
  }));
}
