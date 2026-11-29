import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, circleThrough, disc, onCircle, pieceEnd, pieceStart, reversedRun, seg, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";
import { leafHollyhock } from "../library/leaf-hollyhock.ts";
import { PAPER } from "../library/part.ts";
import { AOI_LEAF } from "./aoi.ts";

const arc = (from: V, to: V, radius: number, near: V): Piece => shortArc(circleThrough(from, to, radius, near), from, to);

function curvedBand(from: V, to: V, radius: number, centre: V, width: number): Region {
  const curve = arc(from, to, radius, centre) as Extract<Piece, { t: "A" }>;

  return thickArc(curve.c, curve.r, width, Math.min(curve.a0, curve.a1), Math.max(curve.a0, curve.a1));
}

const aoiLocation = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

function aoiLeafAt(c: Builder, placing: Placing): void {
  const right = toPath([AOI_LEAF.axis, ...AOI_LEAF.cells], placing);
  const left = toPath(AOI_LEAF.cells, { ...placing, mirror: true });

  c.fill("hollyhock", right.join(left));
}

/** 葵くるま, 36 R2 C4: six inward tips surround a small hub and each curved stalk returns to a curled leaf root. */
export function aoiGurumaBuild(c: Builder): void {
  c.precision(3);
  c.guideSpokes(6, 0, R);
  const scale = .975;
  const width = 5.1;
  const stalkTurns = [[42, -45], [145, 15], [14, 128], [56, 25], [4, 51]];
  const left: Region = [];
  const right: Region = [];
  let station: V = [5, 10];
  let heading = 90;
  // The stalk first bends away from the hub, then folds back. Its next circle starts on the previous tangent.
  for (const [radius, sweep] of stalkTurns) {
    const side = Math.sign(sweep);
    const start = (heading - 90 * side) * DEG;
    const end = start + sweep * DEG;
    const centre = onCircle(station, radius, start + Math.PI);
    left.push(arcA(centre, radius - side * width / 2, start, end));
    right.push(arcA(centre, radius + side * width / 2, start, end));
    station = onCircle(centre, radius, end);
    heading += sweep;
  }
  const vine = [
    ...left,
    seg(pieceEnd(left[left.length - 1]), pieceEnd(right[right.length - 1])),
    ...reversedRun(right),
    seg(pieceStart(right[0]), pieceStart(left[0])),
  ];
  c.zoom(scale);
  for (const turn of [0, 60, 120, 180, 240, 300]) {
    c.group(() => {
      c.fill("hollyhock", toPath([vine], { k: 1, turn }));
      leafHollyhock.build(c, aoiLocation(turn, 71), turn + 180, 57.5, { motif: "hollyhock", profile: "rolled", paper: PAPER / scale });
    });
  }
  c.fill("hollyhock", toPath([disc([0, 0], 12.8)], { k: 1 }));
}

export function mitsuWariAoiBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(3, 0, R);
  const tip: V = [-90.9, -25.9];
  const body = [
    arc(tip, [-49, 47], 139, [32, -54]),
    arc([-49, 47], [-10, 71.8], 93, [-7, -17]),
    arc([-10, 71.8], [-8.5, 90], 17, [0, 81]),
    arc([-8.5, 90], [13, 89.6], 46, [2, 47]),
    arc([13, 89.6], [30.8, 49.2], 42, [-9, 58]),
    arc([30.8, 49.2], [11.8, 20.7], 44, [-11, 56]),
    arc([11.8, 20.7], [-42.7, 8.3], 77, [-34, 84]),
    arc([-42.7, 8.3], tip, 68, [-51, -58]),
  ];
  const cuts = [
    thickArc([-1, 77], 7.8, 2.0, -100 * DEG, 203 * DEG),
    curvedBand([-6.1, 72], [-76.8, -10.1], 107, [22, -36], 2.25),
    curvedBand([-17, 57.1], [-19, 15.5], 62, [-76, 39], 1.7),
    curvedBand([-35, 41.3], [-40, 9.6], 53, [-81, 32], 1.65),
    curvedBand([-50.6, 24], [-58, 0.5], 50, [-95, 25], 1.65),
    curvedBand([-5.3, 65.9], [5.7, 25.5], 69, [-57, 40], 1.75),
    curvedBand([3.2, 69.1], [20.6, 36.7], 57, [-21, 30], 1.7),
  ];
  const ink = carve([body], cuts);
  c.fill("hollyhock", toPath([disc([0, 0], 96), disc([0, 0], 93.1)], { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) c.fill("hollyhock", toPath(ink, { k: 1, turn }), "evenodd");
}

export function mitsuWariTachiAoiBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(3, 0, R);
  const stem = carve([
    curvedBand([23, 31], [54, 40], 33, [46, 10], 5.9),
    curvedBand([54, 40], [90, 20.7], 46, [56, -10], 6.0),
    curvedBand([23, 31], [44.4, 72.6], 44, [5, 66], 5.35),
    disc([54, 40], 3),
  ], []);
  const rim = [disc([0, 0], 96), disc([0, 0], 92.2)];
  c.fill("hollyhock", toPath(rim, { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) {
    const sin = Math.sin(turn * DEG);
    const cos = Math.cos(turn * DEG);
    const leaf = { k: 0.65, turn: turn + 60 };
    const at: V = [-15 * cos + 90 * sin, 15 * sin + 90 * cos];
    c.group(() => {
      aoiLeafAt(c, leaf);
      c.fill("hollyhock", toPath(stem, { k: 1, turn }), "evenodd");
    });
    c.fill("hollyhock", toPath(AOI_LEAF.cells, { k: 0.72, at, turn: turn + 105 }));
  }
}

export function mitsuTsuruAoiMaruBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(3, 0, R);
  const outer = [disc([0, 0], 96), disc([0, 0], 91.1)];
  const vine = carve([
    curvedBand([-7, 52], [52, 65.5], 89, [22, -28], 3.9),
    curvedBand([52, 65.5], [62, 62.2], 15, [54, 52], 3.9),
    thickArc([58.7, 57], 6.4, 3.55, -151 * DEG, 58 * DEG),
  ], []);
  c.fill("hollyhock", toPath(outer, { k: 1 }), "evenodd");
  c.zoom(0.93);
  for (const turn of [0, 120, 240]) {
    const sin = Math.sin(turn * DEG);
    const cos = Math.cos(turn * DEG);
    const at: V = [-86 * cos + 44 * sin, 86 * sin + 44 * cos];
    c.group(() => {
      c.fill("hollyhock", toPath(vine, { k: 1, turn }), "evenodd");
      aoiLeafAt(c, { k: 1.13, at, turn: turn + 101 });
    });
  }
}
