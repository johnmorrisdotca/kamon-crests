import type { Builder } from "../../construct/builder.ts";
import {
  DEG, bowedArc, carve, circleThrough, disc, mirrored, moved, onCircle, reversedRun, rotated, seg, shortArc,
  thickArc, thickSeg, toPath, vadd, vdist, vmul, vsub,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

type Arc = Extract<Piece, { t: "A" }>;
type Profile = ReadonlyArray<readonly [angle: number, radius: number]>;
const ROUND: Profile = [[0, 91], [4, 95], [7, 94], [9, 90], [12, 94], [15, 93], [17, 89], [21, 92], [23, 88], [24, 84], [28, 86], [30, 81], [32, 83], [36, 74]];
const ANGULAR: Profile = [[0, 95], [4, 89], [7, 86], [9, 90], [12, 87], [15, 82], [18, 87], [21, 83], [23, 78], [26, 83], [29, 79], [31, 74], [33, 76], [36, 67]];

const ray = (angle: number, radius: number): V => [radius * Math.sin(angle * DEG), radius * Math.cos(angle * DEG)];

function curvedVein(from: V, to: V, radius: number, hint: V, width: number): Region {
  const circle = circleThrough(from, to, radius, hint);
  const arc = shortArc(circle, from, to) as Arc;
  return thickArc(circle.c, circle.r, width, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
}

function roundedEdge(from: V, to: V): Piece {
  const d = vdist(from, to);
  return shortArc(circleThrough(from, to, Math.max(12, d * 1.8), [0, 0]), from, to);
}

function flower(c: Builder, profile: Profile, edge: (from: V, to: V) => Piece, heart: number, outerVein: V): void {
  const right = profile.map(([angle, radius]) => ray(angle, radius));
  const teeth = right.slice(1).map((point, i) => edge(right[i], point));
  const rightFoot = right[right.length - 1];
  const leftFoot: V = [-rightFoot[0], rightFoot[1]];
  const petal: Region = [
    ...teeth,
    seg(rightFoot, [0, 0]),
    seg([0, 0], leftFoot),
    ...reversedRun(teeth.map(mirrored)),
  ];
  const oblique = [
    curvedVein([3, heart], outerVein, 105, [104, 26], 2.05),
    curvedVein([7, heart - 1], [20, 37], 48, [56, 16], 1.65),
  ];
  const edgeSlit = thickSeg([0, 0], ray(36, 94), 2.0);
  const cutouts = [
    disc([0, 0], heart + 2.2),
    thickSeg([0, 0], [0, 79], 1.8),
    edgeSlit,
    edgeSlit.map(mirrored),
    ...oblique,
    ...oblique.map((line) => line.map(mirrored)),
  ];
  const ink = carve([petal], cutouts);

  c.guideCircle(C0, R);
  c.guideSpokes(10, 0, R);
  for (let i = 0; i < 5; i++) c.fill("dianthus", toPath(ink, { k: 1, turn: i * 72 }), "evenodd");
  c.fill("dianthus", toPath([disc([0, 0], heart)], { k: 1 }));
}

export function nadeshikoBuild(c: Builder): void {
  flower(c, ROUND, roundedEdge, 10.2, [27, 67]);
}

export function edoNadeshikoBuild(c: Builder): void {
  flower(c, ANGULAR, seg, 11.7, [22, 65]);
}

const lens = (a: V, b: V, left: number, right: number): Region => [bowedArc(a, b, left), bowedArc(b, a, right)];
const twig = (a: V, b: V, bow = 0, w = 2.4): Region => lens(a, b, bow + w / 2, w / 2 - bow);

function band(a: V, b: V, bow: number, w: number): Region {
  const arc = bowedArc(a, b, bow) as Arc;
  return thickArc(arc.c, arc.r, w, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
}

function rib(a: V, b: V, bow: number, from: number, to: number): Region {
  const arc = bowedArc(a, b, bow);
  if (arc.t === "L") return twig(vadd(a, vmul(vsub(b, a), from)), vadd(a, vmul(vsub(b, a), to)), 0, 1.3);
  const p = onCircle(arc.c, arc.r, arc.a0 + (arc.a1 - arc.a0) * from);
  const q = onCircle(arc.c, arc.r, arc.a0 + (arc.a1 - arc.a0) * to);
  return twig(p, q, Math.sign(bow) * (arc.r - Math.sqrt(arc.r ** 2 - vdist(p, q) ** 2 / 4)), 1.3);
}

export function nadeshikoNoMaruBuild(c: Builder): void {
  const inner = c.ring("ring-thread");
  const O: V = [0, 0];
  const ink = (regions: Region[]): void => { c.fill("dianthus", toPath(regions, { k: 1 }), "evenodd"); };
  const gap = 1.3;

  const branch = 89.8;
  c.group(() => {
    ink([thickArc(O, branch, 2.3, 117.6 * DEG, 237.3 * DEG)]);
    ink([twig(onCircle(O, branch, 237.3 * DEG), onCircle(O, inner, 276 * DEG), 4.4, 2.3)]);
  });

  const heart: V = [10.5, -1];
  const stalkFrom: V = [13.5, -9];
  const stalkTo: V = [24.5, -68];
  const crown = [[0, 39], [7, 35.5], [14, 39], [21, 35.5], [28, 38], [36, 32]].map(([angle, radius]) => ray(angle, radius));
  const teeth = crown.slice(1).map((point, i) => seg(crown[i], point));
  const rim = crown[crown.length - 1];
  const petal: Region = [...teeth, seg(rim, O), seg(O, [-rim[0], rim[1]]), ...reversedRun(teeth.map(mirrored))];
  const slit = thickSeg(O, ray(36, 42), 1.4);
  const sideVein = twig(ray(17, 10.5), ray(17, 28), 0, 1.5);
  const cuts = [disc(O, 7.8), slit, slit.map(mirrored), twig([0, 10.5], [0, 31], 0, 1.6), sideVein, sideVein.map(mirrored)];
  const stalkRoom = band(stalkFrom, stalkTo, 2.5, 4.6 + 2 * gap);
  c.group(() => {
    for (let i = 0; i < 5; i += 1) {
      const place = (region: Region): Region => region.map((piece) => moved(rotated(piece, (21 - 72 * i) * DEG), heart));
      ink(carve([place(petal)], [...cuts.map(place), stalkRoom]));
    }
    ink([disc(heart, 5.6)]);
    ink([band(stalkFrom, stalkTo, 2.5, 4.6)]);
  });

  const foot1: V = [-21.6, 41];
  const foot2: V = [-6.4, 41];
  const tipA: V = [31, 82.7];
  const cornerA: V = [-11, 90.5];
  const tipE: V = [22.7, 77.6];
  const tipF: V = [64.6, 62];
  const node: V = [53.5, 57.5];
  const leafA = (g: number): Region => [bowedArc(foot1, cornerA, 4 + g), bowedArc(cornerA, tipA, 3), bowedArc(tipA, foot1, g - 15)];
  const leafE = (g: number): Region => lens(foot1, tipE, 15.5, 3 + g);
  const leafG = (g: number): Region => lens([5, 47], node, 6 + g, 8);
  c.group(() => {
    ink([leafA(0)]);
    ink(carve([leafE(0)], [leafA(gap), rib(foot1, tipE, 7.8, 0.15, 1)]));
    ink(carve([lens(foot2, tipF, 25, -14)], [leafE(gap), leafA(gap), leafG(gap)]));
    ink([leafG(0)]);
    ink(carve([lens([-21, 83], [-31, 40], 5, 12.5)], [leafA(gap), rib([-21, 83], [-31, 40], -3.75, 0.12, 0.88)]));
    ink([twig([-31, 43], [-30.5, 24])]);
    ink([twig([-37, 80], [-19, 88.3], 1.5)]);
    ink([twig(node, [72, 50], 1.8)]);
    ink([[seg([71.5, 50.5], [81, 29.8]), seg([81, 29.8], [67, 36.5]), seg([67, 36.5], [71.5, 50.5])]]);
    ink([twig([66, 35.5], [87, 13.5], 5.3)]);
  });

  const top: V = [-58.2, 23.2];
  const local = ([u, v]: V): V => [top[0] + 0.996 * u + 0.0925 * v, top[1] + 0.0925 * u - 0.996 * v];
  const outline = (points: V[]): Region => points.map((point, i) => seg(local(point), local(points[(i + 1) % points.length])));
  const half: V[] = [[13.3, 0], [24.8, 18], [19, 16], [17.5, 20.8], [12.5, 19.5], [9.5, 25], [5, 22.5]];
  const fan = outline([...half, [0, 28], ...half.map(([u, v]): V => [-u, v]).reverse()]);
  const veins = [[0, 0], [5, 8], [-5, -8], [10, 16.5], [-10, -16.5]].map(([from, to]) => twig(local([from, 4]), local([to, 15]), 0, 1.4));
  c.group(() => {
    ink([band([-36, 82], [-56.5, 35.5], -4, 6.4)]);
    ink([twig([-56, 45.7], [-74, 45], 0, 3.6)]);
    ink([outline([[-14, -1.4], [-2.5, -11.5], [5.5, -11.5], [14, -1.4]])]);
    ink(carve([fan], veins));
  });

  const nodeH: V = [40, -52];
  const tipH: V = [91, 10];
  const tipK: V = [-30.5, -38.5];
  const footK: V = [9.5, -63];
  const tipL: V = [-41, -22];
  const joint: V = [-46.2, -74];
  c.group(() => {
    ink(carve([lens(nodeH, tipH, 11, 8)], [rib(nodeH, tipH, 4, 0.1, 0.92)]));
    ink(carve([lens([20.3, -83.2], [86.5, -9], -3.5, 12.5)], [lens(nodeH, tipH, 11 + gap, 8 + gap)]));
    ink([twig([25.5, -66.5], nodeH)]);
    ink([twig([36.8, -60.2], [56, -58.4], 0, 3.2)]);
    ink(carve([lens(tipK, footK, 12.5, 7)], [rib(tipK, footK, 4, 0.1, 0.9)]));
    ink([twig([-28, -39], [-47, -40.2], 0, 2.6)]);
    ink([[seg([10.5, -62.5], [18.5, -72.5]), seg([18.5, -72.5], [21.8, -64]), seg([21.8, -64], [10.5, -62.5])]]);
    ink([[bowedArc([-87.2, -1], tipL, -4.6), bowedArc(tipL, [-86.6, -9.5], 8.3), seg([-86.6, -9.5], [-87.2, -1])]]);
    ink([twig([-43, -22], [-26, -22.2])]);
    ink([lens([-86.2, -13.4], [-51.2, -70.6], -2.5, 6.7)]);
    ink([twig([-67, -60.5], [-52, -64.5], 0, 3)]);
    ink([[bowedArc(joint, [-36, -64], 2), bowedArc([-36, -64], [0, -83.5], -1.5), bowedArc([0, -83.5], [6, -89.5], -1), bowedArc([6, -89.5], joint, 4.5)]]);
    ink([lens([2.5, -83], [8.5, -65], -7.6, 9.9)]);
  });
}
