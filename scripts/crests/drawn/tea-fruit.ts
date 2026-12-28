import type { Builder } from "../../construct/builder.ts";
import {
  DEG, arcTo, carve, circleThrough, disc, lineLine, mirrored, reversedRun, seg, shortArc, thickArc, thickSeg, toPath, vdist,
} from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { PAPER } from "../library/part.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { fillPart, layerParts } from "../library/layers.ts";

function roundedRun(points: V[], middle: V, bend = 1.45): Piece[] {
  return points.slice(1).map((point, i) => {
    const from = points[i];
    return shortArc(circleThrough(from, point, Math.max(12, vdist(from, point) * bend), middle), from, point);
  });
}

export function mukoTeaFruitBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const centre: V = [0, 0];
  const tip: V = [0, 94.8];
  const leafFoot: V = [0, 40];
  const edge = roundedRun([tip, [22, 79], [33, 62], [32, 48], leafFoot], [0, 64]);
  const leaf: Region = [...edge, ...reversedRun(edge.map(mirrored))];
  const leafInk = carve([leaf], [disc(centre, 60.2), thickSeg([0, 52], [0, 92], 2.45)]);
  for (let i = 0; i < 3; i++) c.fill("tea-fruit", toPath(leafInk, { k: 1, turn: i * 120 }), "evenodd");

  const veins = Array.from({ length: 6 }, (_, i) => {
    const direction = i * 60 * DEG;
    const ray = (radius: number): V => [radius * Math.sin(direction), radius * Math.cos(direction)];
    return thickSeg(ray(12.6), ray(36), 2.6);
  });
  const fruit = carve([disc(centre, 57)], [disc(centre, 15), ...veins]);
  c.fill("tea-fruit", toPath(fruit, { k: 1 }), "evenodd");
  c.fill("tea-fruit", toPath([disc(centre, 12)], { k: 1 }));
}

type Arc = Extract<Piece, { t: "A" }>;

const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));

function incision(from: V, to: V, radius: number, centreSide: V, width: number): Region {
  const circle = circleThrough(from, to, radius, centreSide);
  const edge = shortArc(circle, from, to) as Arc;
  return thickArc(circle.c, circle.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
}

function paint(c: Builder, loops: Region[], placing: Placing, keyline = 0): void {
  fillPart(c, "tea-fruit", loops, placing, keyline);
}

function head(c: Builder, placing: Placing, keyline = 0): void {
  const base: V = [0, -18];
  const crown = roundedRun([[0, 62], [14, 72], [34, 76], [50, 69], [59, 51], [60, 30], [53, 11], [39, -5], [20, -15], base], [0, 31]);
  const body: Region = [...crown, ...reversedRun(crown.map(mirrored))];
  const curve = incision([0, 58], [11, 21], 33, [-18, 36], 2.6);
  const side = [
    incision([13, 46], [34, 52], 18, [25, 38], 2.4),
    incision([34, 52], [37, 18], 39, [7, 25], 2.4),
    incision([8, -16], [19, -4], 19, [21, -18], 2.35),
  ];
  const capRim = roundedRun([[-22, 69], [-14, 87], [0, 94], [14, 87], [22, 69]], [0, 60]);
  paint(c, carve([[...capRim, seg([22, 69], [-22, 69])]], [body]), placing, keyline);
  const veins = [
    curve, curve.map(mirrored), ...side, ...side.map((vein) => vein.map(mirrored)),
    thickSeg([0, -17], [0, -3], 2.15),
  ];
  paint(c, carve([body], veins), placing, keyline);
}

const leafRight = (() => {
  const points: V[] = [[17, -43], [30, -23], [49, -14], [68, -13], [94, -14], [76, -34], [59, -57], [39, -61], [17, -43]];
  const outline = roundedRun(points, [50, -35], 1.65);
  return carve([outline], [incision([19, -43], [90, -16], 156, [10, 115], 2.5)]);
})();

function drawOne(c: Builder, k: number): void {
  const stem = polygon([
    [-10, -12], [10, -12], [10, -42], [28, -34], [31, -45], [11, -61], [13, -93],
    [-13, -93], [-11, -61], [-31, -45], [-28, -34], [-10, -42],
  ]);
  paint(c, [stem], { k });
  paint(c, leafRight, { k });
  paint(c, leafRight, { k, mirror: true });
  head(c, { k });
}

export function hitotsuTeaFruitBuild(c: Builder): void {
  c.guideCircle(C0, R);
  drawOne(c, 1);
}

export function itowaHitotsuTeaFruitBuild(c: Builder): void {
  const inner = c.ring("ring-thread");
  drawOne(c, (inner - 2.6) / 96);
}

const polar = (turn: number, radius: number): V => [Math.sin(turn * DEG) * radius, Math.cos(turn * DEG) * radius];

function blade(base: V, middleA: V, tip: V, middleB: V, cutSide: V): Region[] {
  const rim = roundedRun([base, middleA, tip, middleB, base], middleA, 1.45);
  const vein = incision(base, tip, Math.max(65, vdist(base, tip) * 1.45), cutSide, 2);
  return carve([rim], [vein]);
}

/** Six ruled sides enclose three bent leaves, three stems and three round fruits. */
export function rokkakuChaNoMiBuild(c: Builder): void {
  c.precision(3);
  const radius = 96;
  const hexagon = (r: number): Region => polygon(Array.from({ length: 6 }, (_, index) => polar(index * 60, r)));
  const border = carve([hexagon(radius)], [hexagon(89)]);
  c.stepRound(radius);
  c.fill("frame", toPath(border, { k: 1 }), "evenodd");

  const upperLeft: V = [-14, 88];
  const upperRight: V = [17, 86];
  const tip: V = [-42, 15];
  const left = shortArc(circleThrough(upperLeft, tip, 114, [89, 32]), upperLeft, tip);
  const right = shortArc(circleThrough(tip, upperRight, 139, [-104, 113]), tip, upperRight);
  const outline = [left, right, seg(upperRight, upperLeft)];
  const vein = incision([-37, 24], [2, 88], 145, [-112, 112], 2.4);
  const leaf = carve([outline], [vein]);
  const stem = thickSeg([0, 25], [0, 77], 4);
  const fruit = disc([0, 12], 9.6);

  const shoulder: V = [76, 47];
  const neck: V = [15, 82];
  const curvedEdge = shortArc(circleThrough(neck, shoulder, 75, [51, 121]), neck, shoulder);
  const band = [curvedEdge, seg(shoulder, [70, 46]), seg([70, 46], neck)];
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      fillPart(c, "shuttlecock", [band], { k: 1, turn });
      fillPart(c, "shuttlecock", [stem], { k: 1, turn });
      fillPart(c, "shuttlecock", leaf, { k: 1, turn });
      fillPart(c, "shuttlecock", [fruit], { k: 1, turn });
    });
  }
}

export function mitsuYaseTeaFruitBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const stem = polygon([[-3, 10], [3, 10], [4, 53], [-4, 53]]);
  const leaf = blade([0, 16], [12, 42], [0, 82], [-12, 42], [-53, 43]);
  for (const turn of [0, 120, 240]) {
    paint(c, [stem], { k: 1, turn });
    paint(c, leaf, { k: 1, turn: turn + 60 });
    head(c, { k: .32, turn, at: polar(turn, 54) });
  }
  paint(c, [disc([0, 0], 12)], { k: 1 });
}

// The plate gives three reflected pairs of lobes. Each lobe and each fold has compass-arc edges.
function foldArc(from: V, middle: V, to: V): Piece {
  const bisector = (a: V, b: V): [V, V] => {
    const midpoint: V = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    return [midpoint, [midpoint[0] + a[1] - b[1], midpoint[1] + b[0] - a[0]]];
  };
  const centre = lineLine(...bisector(from, middle), ...bisector(middle, to));
  const ccw = (middle[0] - from[0]) * (to[1] - from[1]) > (middle[1] - from[1]) * (to[0] - from[0]);
  return arcTo({ c: centre, r: vdist(centre, from) }, from, to, ccw);
}

/** One broad tea fruit and two swept leaves, with the whole unit repeated face to face. */
export function maruNiMukaiChaNoMiBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-medium");

  const point: V = [-75.7, -1.5];
  const heel: V = [-20.5, -70];
  const leaf = [foldArc(point, [-59, -41], heel), foldArc(heel, [-44, -27], point)];
  const stem = polygon([
    [-7.5, -50], [7.5, -50], [8.5, -67], [21, -70], [20, -73],
    [-20, -73], [-21, -70], [-8.5, -67],
  ]);

  const half = [
    foldArc([0, -54], [23, -49], [35, -30]),
    foldArc([35, -30], [34, -16], [25, -8]),
    foldArc([25, -8], [11, -9], [0, -15.5]),
  ];
  const shell = [...half, ...reversedRun(half.map(mirrored))];
  const cuts = [[0, 5.4, -25], [-16.5, 6.3, -26], [16.5, 6.3, -26]].flatMap(([x, radius, crown]) => [
    thickArc([x, crown], radius, PAPER, 0, Math.PI),
    thickSeg([x - radius, crown + PAPER / 4], [x - radius, -39], PAPER),
    thickSeg([x + radius, crown + PAPER / 4], [x + radius, -39], PAPER),
  ]);
  const fruit = carve([shell], cuts);
  const cap = carve([disc([0, -12.5], 10.2)], [shell]);

  for (const turn of [0, 180]) {
    const place = { k: 1, turn };
    c.group(() => {
      paint(c, [leaf], place);
      paint(c, [leaf.map(mirrored)], place);
      paint(c, [stem], place);
      paint(c, cap, place);
      paint(c, fruit, place);
    });
  }
}

export function futowaNiKatamomiChaNoMiBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-thick");
  const lobe: Region = [
    foldArc([7, 9], [28, 16], [40, 37]),
    foldArc([40, 37], [32, 62], [15, 64]),
    foldArc([15, 64], [-4, 54], [-9, 33]),
    foldArc([-9, 33], [-5, 17], [7, 9]),
  ];
  const innerFold: Region = [
    foldArc([8, 14], [22, 25], [29, 41]),
    foldArc([29, 41], [25, 49], [16, 45]),
    foldArc([16, 45], [10, 31], [8, 14]),
  ];
  const seam: Region = [
    foldArc([0, 12], [6.8, 34], [0, 54]),
    foldArc([0, 54], [-6.8, 34], [0, 12]),
  ];
  const mirror = lobe.map(mirrored);
  const cuts = [innerFold, innerFold.map(mirrored), seam, disc([0, 0], 15.8)];
  const pair = carve([lobe, mirror], cuts);
  for (const turn of [0, 120, 240]) paint(c, pair, { k: 1, turn });
  paint(c, [disc([0, 0], 12.9)], { k: 1 });
}

/** Three fruits gathered close to the hub with two pointed leaves in each interval. */
export function mitsuYoseChaNoMiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(3);

  const stem = thickSeg([0, 17.5], [0, 35], 9.5);
  const leafRoot = 17.5;
  const leafTip = 95;
  const leafCentre = (leafRoot + leafTip) / 2;
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      for (const angle of [turn + 47, turn + 73]) {
        leafLens.build(c, polar(angle, leafCentre), angle, leafTip - leafRoot, {
          motif: "tea-fruit", width: .20,
        });
      }
      paint(c, [stem], { k: 1, turn });
      head(c, { k: .58, turn, at: polar(turn, 36) });
    });
  }
  paint(c, [disc([0, 0], 15.8)], { k: 1 });
}

/** Three rounded fruit heads alternate with three pointed blades inside a thread ring. */
export function itowaNiMitsuKenChaNoMiBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-thread");
  c.guideSpokes(6);

  const hub: V = [0, 0];
  const hubRadius = 15.2;
  const root: V = [-4.4, 12];
  const shoulder: V = [-21.8, 70.5];
  const point: V = [0, 88];
  const edge = [foldArc(root, [-7.8, 44], shoulder), seg(shoulder, point)];
  const blade = [...edge, ...reversedRun(edge.map(mirrored)), seg([-root[0], root[1]], root)];
  const clearance = disc(hub, hubRadius + PAPER);
  const sword = carve([blade], [clearance]);
  const stalk = carve([disc([0, 18.7], 7.4)], [clearance]);

  for (const turn of [0, 120, 240]) {
    c.group(() => {
      c.fill("sword", toPath(sword, { k: 1, turn: turn + 60 }), "evenodd");
      paint(c, stalk, { k: 1, turn });
      head(c, { k: .61, turn, at: polar(turn, 30) });
    });
  }
  paint(c, [disc(hub, hubRadius)], { k: 1 });
}

/** Five stalked fruits alternate with veined leaves around a round centre. */
export function itsutsuChaNoMiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(5);

  const stem = thickSeg([0, 14.4], [0, 40], 8.2);
  const root = 17.4;
  const tip = 95;
  const middle = (root + tip) / 2;
  const turns = [0, 72, 144, 216, 288];
  c.group(() => {
    for (const turn of turns) paint(c, [stem], { k: 1, turn });
    layerParts(c, () => {
      for (const turn of turns) head(c, { k: .50, turn, at: polar(turn, 48.5) });
      for (const turn of turns) {
        const between = turn + 36;
        leafLens.build(c, polar(between, middle), between, tip - root, {
          motif: "tea-fruit", width: .32, keyline: PAPER,
        });
      }
    });
  });
  paint(c, [disc([0, 0], 15.8)], { k: 1 });
}

/** Three fruits drawn round the hub with one broad pointed leaf in each interval, the heads lying over the leaves. */
export function mitsuRindoTeaFruitBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(6);

  const root = 17.4;
  const tip = 96;
  const middle = (root + tip) / 2;
  const turns = [0, 120, 240];
  c.group(() => {
    for (const turn of turns) paint(c, [thickSeg([0, 14], [0, 26], 11)], { k: 1, turn });
    layerParts(c, () => {
      for (const turn of turns) {
        const between = turn + 60;
        leafLens.build(c, polar(between, middle), between, tip - root, { motif: "tea-fruit", width: .33 });
      }
      for (const turn of turns) head(c, { k: .76, turn, at: polar(turn, 27) }, PAPER);
    });
  });
  paint(c, [disc([0, 0], 15.8)], { k: 1 });
}
