// Shells measured from frame 7 of the 1892 crest book, with the local y axis pointing up.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, circleThrough, DEG, disc, mirrored, onPage, rotated, seg, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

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

/** How the upright scallop's fan stands: its pitch, its corner rib's reach, its size against the rest and how far under the centre its ribs meet. */
const [sector, cornerReach, fanSize, fanDrop] = [15, 97, 0.88, 24];

/** The upright scallop has plain fan ribs and two grooved ears that hang below the fan on either side of its hinge. It is drawn at `k` of its size in the medium ring, with its own centre at `at`. */
const uprightScallop = (c: Builder, k: number, at: V): void => {
  const reaches = [cornerReach, 94, 91, 89, 89, 91, 94, cornerReach];
  const fan = reaches.map((reach, i) => scallopRib(reach, sector, 8).map((edge) => rotated(edge, -(i - 3.5) * sector * DEG)));
  const top: V = [-33, -2];
  const shoulder: V = [-41, -26];
  const lower: V = [-35, -46];
  const tip: V = [-20, -59];
  const join: V = [-16, -30];
  const ear = [curve(top, shoulder, 24, [-17, -19]), curve(shoulder, lower, 25, [-14, -37]), curve(lower, tip, 21, [-20, -43]), curve(tip, join, 39, [18, -54]), curve(join, top, 36, [-58, -6])];
  const grooves = [rib([-36, -20], [-25, -7], 29, [-9, -30], 2), rib([-34, -32], [-23, -17], 31, [-8, -39], 2), rib([-30, -43], [-20, -26], 38, [-2, -51], 2)];
  const panel = carve([ear], grooves);
  c.fill("shell", toPath(panel, { k, at }));
  c.fill("shell", toPath(panel, { k, at, mirror: true }));
  c.fill("shell", toPath(fan, { k: fanSize * k, at: [at[0], at[1] - fanDrop * k] }));

  const left: V = [-12, -31];
  const right: V = [12, -31];
  const foot: V = [0, -54];
  const knob = [seg(left, right), curve(right, foot, 22, [-9, -32]), curve(foot, left, 22, [9, -32])];
  c.fill("shell", toPath([knob], { k, at }));
};

export const chuwaNiHitotsuItayagaiBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-medium");
  uprightScallop(c, 1, [0, 0]);
};

/**
 * The upright scallop of the medium-ring crest with no ring. The point 8.5 over the scallop's own centre stands on the page's
 * centre, and the scallop is enlarged until the round ends of its two corner ribs touch the outer circle.
 */
export const itayagaiBuild = (c: Builder): void => {
  c.precision(3);
  const lift = 8.5;
  const half = sector * DEG / 2;
  const mid = (cornerReach + 0.9) / (1 + Math.sin(half));
  const end = { c: polar(fanSize * mid, 3.5 * sector), r: fanSize * (mid * Math.sin(half) - 0.9) };
  const k = 96 / (Math.hypot(end.c[0], end.c[1] - fanDrop - lift) + end.r);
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
