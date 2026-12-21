// Shells measured from frame 7 of the 1892 crest book, with the local y axis pointing up.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP, RING_WEIGHT } from "../../construct/builder.ts";
import { arcTo, bowedArc, carve, circleThrough, DEG, disc, mirrored, onPage, reversed, reversedRun, rotated, seg, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";

const curve = (from: V, to: V, radius: number, hint: V) => shortArc(circleThrough(from, to, radius, hint), from, to);

const rib = (from: V, to: V, radius: number, hint: V, width: number): Region => {
  const piece = curve(from, to, radius, hint);
  return piece.t === "A" ? thickArc(piece.c, radius, width, piece.a0, piece.a1) : thickSeg(from, to, width);
};

/** The two valves meet in a low lens; the solid cap carries the marks of growth. */
const clam = (opening: "oblique" | "low", markings: "growth" | "mesh" | "few" | "stipple"): Region[] => {
  const shoulder: V = [-47, 56];
  const side: V = [46, 62];
  const root: V = [-7, 5];
  const other: V = [13, 6];
  const upper = curve(shoulder, side, 68, [2, 0]);
  const right = curve(side, other, 104, [-79, 18]);
  const heel = curve(other, root, 16, [3, 18]);
  const left = curve(root, shoulder, 72, [29, 57]);
  const ground: Region = [upper, right, heel, left];
  const ends: [V, V] = opening === "oblique" ? [[-5, -2], [49, 63]] : [[-40, 48], [17, 7]];
  const [from, to] = ends;
  const mouth = [curve(from, to, opening === "oblique" ? 50 : 36, [-29, 79]), curve(to, from, opening === "oblique" ? 88 : 58, [66, -18])];
  const hinge = rib(from, to, opening === "oblique" ? 80 : 43, [-26, 81], 2.4);
  const stripes = markings === "few"
    ? [rib([-30, 46], [-15, 62], 27, [7, 30], 2.2), rib([-24, 38], [-8, 56], 33, [16, 29], 2.2), rib([-15, 32], [0, 48], 27, [17, 26], 2.2)]
    : [rib([-39, 53], [27, 63], 69, [-5, -16], 2.4), rib([-33, 45], [21, 54], 53, [-2, 0], 2.0), rib([-28, 36], [15, 45], 47, [-5, -7], 2.1), rib([-23, 26], [9, 34], 39, [-7, 1], 2.1), rib([-15, 18], [2, 23], 30, [-3, -6], 1.8)];
  const mesh = markings === "mesh" ? [-26, -12, 2, 16].map((x) => rib([x - 10, 64], [x + 7, 19], 47, [x + 38, 48], 1.8)) : [];
  const dots = markings === "stipple" ? Array.from({ length: 18 }, (_, i) => {
    const row = Math.floor(i / 6);
    const x = (i % 6 - 2.5) * 9 + row * 3;
    return disc([x, 57 - row * 12 + 0.1 * x], 1.1 + (i % 3) * 0.2);
  }) : [];
  return carve([ground, mouth], [...(markings === "stipple" ? [] : stripes), ...mesh, ...dots, hinge]);
};

export const mitsuHamaguriBuild = (c: Builder): void => {
  c.precision(3);
  const shell = clam("oblique", "growth");
  c.guideCircle([100, 100], 96);
  c.guideSpokes(3, 0, 96);
  for (const turn of [0, 120, 240]) {
    const place: V = [3.5 * Math.sin(turn * DEG), 3.5 * Math.cos(turn * DEG)];
    c.fill("shell", toPath(shell, { at: place, k: 1.06, turn }));
  }
};


export const maruNiFutatsuHamaguriBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin");
  const high: Placing = { k: 0.94, at: [-19, -4], turn: -12 };
  const low: Placing = { k: 1.04, at: [16, -68], turn: 8 };
  const stippled = clam("low", "stipple");
  const patterned = clam("low", "mesh");
  for (const shell of [high, low]) c.guideCircle(onPage([0, 40], shell), 36 * shell.k);
  c.fill("shell", toPath(stippled, high));
  c.fill("shell", toPath(patterned, low));
};


/** The smaller opening is to the left of each rounded valve. */
export const maruNiMitsuHamaguriBuild = (c: Builder): void => {
  c.precision(3);
  const left: V = [-43, 51];
  const high: V = [-24, 73];
  const shoulder: V = [27, 67];
  const right: V = [38, 44];
  const low: V = [5, 19];
  const body = [curve(left, high, 35, [-9, 45]), curve(high, shoulder, 53, [3, 27]), curve(shoulder, right, 45, [-3, 35]), curve(right, low, 63, [-9, 75]), curve(low, left, 58, [-13, 64])];
  const opening = rib([-42, 47], [-20, 74], 32, [-1, 39], 3.6);
  const grain = [rib([-31, 46], [-18, 65], 30, [1, 34], 2.2), rib([-22, 42], [-8, 62], 37, [16, 34], 2.2), rib([-14, 46], [1, 63], 42, [27, 32], 2.1)];
  const shell = carve([body], [opening, ...grain]);
  c.ring("ring-thin");
  c.guideSpokes(3, 0, 88);
  for (const turn of [0, 120, 240]) {
    const place: V = [-7.5 * Math.sin(turn * DEG), -7.5 * Math.cos(turn * DEG)];
    c.fill("shell", toPath(shell, { at: place, k: 1.15, turn }));
  }
};


const polar = (r: number, turn: number): V => [r * Math.sin(turn * DEG), r * Math.cos(turn * DEG)];
const reflected = ([x, y]: V): V => [-x, y];

/** A rib widens from the hinge to a rounded tip struck between the radial sides. */
const scallopRib = (reach: number, sector: number, base: number): Region => {
  const half = sector * DEG / 2;
  const mid = (reach + 0.9) / (1 + Math.sin(half));
  const cap = { c: [0, mid] as V, r: mid * Math.sin(half) - 0.9 };
  const top: V = [cap.r * Math.cos(half), mid - cap.r * Math.sin(half)];
  const root = polar(base, sector / 2 - Math.asin(0.9 / base) / DEG);
  return [seg(root, top), arcTo(cap, top, reflected(top), true), seg(reflected(top), reflected(root)), shortArc({ c: [0, 0], r: base }, reflected(root), root)];
};

/** Each rib is distinct. The alternating ribs carry round pits or short, transverse growth seams. */
const scallop = (reaches: number[], sector: number, base = 13): Region[] => {
  return reaches.flatMap((reach, i) => {
    const turn = (i - (reaches.length - 1) / 2) * sector;
    const rib = scallopRib(reach, sector, base);
    const marks = [0.38, 0.57, 0.76].map((fraction) => reach * fraction);
    const openings = i % 2 === 0
      ? marks.map((y, j) => disc([0, y], 1.8 + j * 0.5))
      : [0.37, 0.42, 0.54, 0.59, 0.72, 0.77].map((fraction) => {
        const r = reach * fraction;
        const halfAngle = (sector / 2 - 2) * DEG;
        return thickArc([0, 0], r, 1.8, Math.PI / 2 - halfAngle, Math.PI / 2 + halfAngle);
      });
    return carve([rib], openings).map((loop) => loop.map((piece) => rotated(piece, -turn * DEG)));
  });
};

const shellHinge = (): Region => {
  const left: V = [-13, 7];
  const right: V = [13, 7];
  return [curve(left, right, 18, [0, -8]), curve(right, left, 19, [0, 22])];
};

export const mitsuKumiawaseItayagaiBuild = (c: Builder): void => {
  c.precision(3);
  const fan = scallop([108, 102, 96, 94, 96, 102, 108], 20);
  const hinge = shellHinge();
  c.guideCircle([100, 100], 96);
  c.guideSpokes(3, 0, 82);
  for (const turn of [0, 120, 240]) {
    const placing = { at: polar(82, turn), k: 0.77, turn: turn + 180 };
    c.fill("shell", toPath(fan, placing));
    c.fill("shell", toPath([hinge], { ...placing, at: polar(86, turn) }));
  }
};


export const yotsuItayagaiBuild = (c: Builder): void => {
  c.precision(3);
  const fan = scallop([98, 96, 98, 96, 98], 17, 22);
  const hinge = shellHinge();
  c.guideCircle([100, 100], 96);
  c.guideSpokes(4, 0, 96);
  for (const turn of [0, 90, 180, 270]) {
    c.fill("shell", toPath(fan, { k: 0.96, turn }));
    c.fill("shell", toPath([hinge], { at: polar(14, turn), k: 0.75, turn }));
  }
};

/** Two opposing scallops share the hinge. Their broad side panels curl across the horizontal seam. */
export const mukaiItayagaiBuild = (c: Builder): void => {
  c.precision(3);
  const turnover = scallop([94, 96, 97, 98, 97, 96, 94], 20);
  const hinge = shellHinge();
  const root: V = [12, 0];
  const lower: V = [78, -19];
  const upper: V = [79, 20];
  const sidePanel = [curve(root, lower, 111, [54, 95]), curve(lower, upper, 21.2, [69, 0]), curve(upper, root, 105, [53, -90])];
  const ridges = [rib([34, -7], [36, 8], 17, [22, -1], 1.8), rib([42, -9], [44, 10], 23, [23, 0], 1.8), rib([50, -10], [52, 12], 26, [27, -1], 1.8)];
  const panels = carve([sidePanel], ridges);
  c.guideCircle([100, 100], 96);
  for (const turn of [0, 180]) {
    const placing = { k: 0.94, turn };
    c.fill("shell", toPath(turnover, placing));
    c.fill("shell", toPath(panels, placing));
    c.fill("shell", toPath([hinge], { ...placing, at: [0, turn === 0 ? 3 : -3] }));
  }
};

/** The upright scallop's cell, in its own pixels: across from the fan's middle line, and down the cell. The ring's middle is 189 down. */
const SHELL_MIDDLE = 189;
const SHELL_TIP: V = [112.75, 153.25];
const SHELL_EAR_TIP: V = [30.2, 284];
/** The fan's corner tip, its farthest point from the ring's middle, meets the white inside the medium ring. */
const SHELL_UNIT = (96 - RING_WEIGHT["ring-medium"] - RING_GAP) / Math.hypot(SHELL_TIP[0], SHELL_MIDDLE - SHELL_TIP[1]);
const shellAt = ([x, y]: V): V => [x * SHELL_UNIT, (SHELL_MIDDLE - y) * SHELL_UNIT];
const shellArc = (from: V, to: V, bow: number): Piece => bowedArc(shellAt(from), shellAt(to), bow * SHELL_UNIT);
const whiteLine = (piece: Piece): Region => piece.t === "A" ? thickArc(piece.c, piece.r, 1.8, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, 1.8);
const bothSides = (regions: Region[]): Region[] => [...regions, ...regions.map((region) => region.map(mirrored))];

/**
 * The upright scallop is one fan under a wavy edge, its eight ribs parted by seven white lines that run from the edge's
 * hollows down to the hinge. Two frilled ears hang behind the fan, and a round cup closes the hinge. It is drawn at `k` of
 * its size in the medium ring, with the ring's middle at `at`.
 */
const uprightScallop = (c: Builder, k: number, at: V): void => {
  const hollows: V[] = [[0, 104], [31.25, 109], [61.75, 118.75], [85, 134.75], SHELL_TIP];
  const corner: V = [22.4, 239];
  const edge = [6.5, 4.7, 2.7, 3.1].map((bow, i) => shellArc(hollows[i], hollows[i + 1], bow));
  const flank = shellArc(SHELL_TIP, corner, -16.95);
  const foot = shellArc(corner, [-corner[0], corner[1]], -3);
  const side = [...edge, flank];
  const fan: Region = [...side, foot, ...reversedRun(side.map(mirrored))];

  const notch: V = [50.9, 205.5];
  const step: V = [58.2, 229];
  const ear: Region = [
    shellArc([45, 193], notch, 2),
    shellArc(notch, step, 3),
    seg(shellAt(step), shellAt([63.4, 231.5])),
    shellArc([63.4, 231.5], [56.9, 252], 3),
    shellArc([56.9, 252], SHELL_EAR_TIP, 2.9),
    shellArc(SHELL_EAR_TIP, [25.5, 222], -5.6),
    seg(shellAt([25.5, 222]), shellAt([36, 200])),
    seg(shellAt([36, 200]), shellAt([45, 193])),
  ];
  const cupSide = shellArc(corner, [15.4, 264], 2.5);
  const cup: Region = [reversed(foot), cupSide, shellArc([15.4, 264], [-15.4, 264], 7), reversed(mirrored(cupSide))];

  const ribs = [shellArc([31.8, 106.5], [4.2, 237], -4.85), shellArc([63.9, 117.4], [8.7, 237], -9.55), shellArc([86.75, 132.95], [16.5, 237], -11.5)].map(whiteLine);
  const grooves = [shellArc([42, 201.8], [51.3, 205.7], 0), shellArc([38.3, 207.3], [58.6, 229.2], 1.4), shellArc([33.4, 215.7], [48.9, 243], 3.9), shellArc([29.7, 223.1], [42.4, 253], 3.7)].map(whiteLine);
  const behind = flank.t === "A" ? [thickArc(flank.c, flank.r - 0.9, 1.8, flank.a0, flank.a1)] : [];
  const hinge = whiteLine(shellArc([24.5, 239.6], [-24.5, 239.6], -3.2));
  const middle = thickSeg(shellAt([0, 100]), shellAt([0, 237]), 1.8);

  const shell = carve([fan, ...bothSides([ear]), cup], [...bothSides([...ribs, ...grooves, ...behind]), hinge, middle]);
  c.fill("shell", toPath(shell, { k, at }));
};

export const chuwaNiHitotsuItayagaiBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-medium");
  uprightScallop(c, 1, [0, 0]);
};

/**
 * The upright scallop of the medium-ring crest with no ring. The fan's two corner tips and the ears' two lower tips stand on
 * the outer circle: the scallop is enlarged, and set lower, until the circle through the four of them is the outer circle.
 */
export const itayagaiBuild = (c: Builder): void => {
  c.precision(3);
  const tip = shellAt(SHELL_TIP);
  const earTip = shellAt(SHELL_EAR_TIP);
  const lift = (tip[0] ** 2 + tip[1] ** 2 - earTip[0] ** 2 - earTip[1] ** 2) / (2 * (tip[1] - earTip[1]));
  const k = 96 / Math.hypot(tip[0], tip[1] - lift);
  c.guideCircle([100, 100], 96);
  uprightScallop(c, k, [0, -lift * k]);
};

/** A valve facing out. The straight run at the lip is broken by a short curved notch on either side of the hinge. */
const backToBackClam = (): Region[] => {
  const left: V = [-57, 39];
  const right: V = [57, 39];
  const outline = [curve(left, right, 63, [0, 16]), curve(right, left, 84, [0, 109])];
  const marks = [rib([-48, 44], [-9, 72], 59, [0, 14], 2), rib([-45, 42], [-15, 64], 51, [8, 12], 2.3), rib([-39, 41], [-13, 57], 44, [5, 15], 2.2), rib([-30, 40], [-8, 50], 39, [2, 15], 2.4)];
  const lip = [rib(left, [-19, 35], 52, [-39, 86], 2.6), rib([-19, 35], [0, 30], 16, [-4, 48], 2.5), rib([0, 30], [19, 35], 16, [4, 48], 2.5), rib([19, 35], right, 52, [39, 86], 2.6)];
  const hinge = rib([-22, 19], [22, 19], 26, [0, 9], 2.5);
  const opposite = marks.map((mark) => mark.map(mirrored));

  return carve([outline], [...marks, ...opposite, ...lip, hinge]);
};

export const chuwaNiShiriawaseHamaguriBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-medium");
  const clam = backToBackClam();
  for (const turn of [0, 120, 240]) c.fill("shell", toPath(clam, { k: 1, turn }));
};
