import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, DEG, disc, mirrored, reversedRun, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

type Station = [point: V, bow: number];

const halfOutline = (stations: Station[]): Region => {
  const half = stations.slice(0, -1).map(([point, bow], i) => bowedArc(point, stations[i + 1][0], bow));
  return [...half, ...reversedRun(half.map(mirrored))];
};

const vein = (root: V, tip: V, bow: number, width: number): Region => {
  const arc = bowedArc(root, tip, bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1) : thickSeg(arc.a, arc.b, width);
};

const slitLeaf = (outline: Region, midrib: Region, side: Region[], joint: number): Region[] =>
  carve([outline], [midrib, ...side, ...side.map((run) => run.map(mirrored)), disc([0, 0], joint)]).map(reversedRun);

/** In frame 17 R r1c2 the three oak tips pass over the inner edge of the ring. */
export function maruNiDemitsuKashiwaBuild(c: Builder): void {
  c.precision(3);
  const k = .613;
  const outline = halfOutline([
    [[0, 147], 10], [[28, 124], 9], [[52, 99], 8], [[60, 57], 7],
    [[48, 34], 7], [[26, 22], 1], [[0, 14], 0],
  ]);
  const veins = slitLeaf(outline, vein([0, 17], [0, 126], 0, 4), [
    vein([0, 88], [19, 118], 4, 3.7),
    vein([0, 63], [31, 112], 8, 3.7),
    vein([0, 42], [43, 92], 8, 3.7),
    vein([0, 22], [52, 72], 11, 3.7),
  ], 20);
  const outlineGap = outline.map((piece) => piece.t === "A" ? thickArc(piece.c, piece.r, 5.6, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, 5.6));
  const aboveRing = [outline, ...outlineGap].flatMap((loop) => [0, 120, 240].map((turn) => loop.map((piece) => rotated(piece, -turn * DEG))));
  const band = carve([disc([0, 0], 96 / k)], [disc([0, 0], 81.9 / k), ...aboveRing]);
  c.fill("frame", toPath(band.map(reversedRun), { k }), "evenodd");
  for (const turn of [0, 120, 240]) c.fill("oak", toPath(veins, { k, turn }), "evenodd");
  c.fill("oak", toPath([disc([0, 0], 17)], { k }));
}

/** The pointed Tosa leaves and thread ring in frame 17 R r1c3. */
export function tsuyoItowaTosaGashiwaBuild(c: Builder): void {
  c.precision(3);
  const k = .64;
  c.ring("ring-thread", 96, 3.2);
  const outline = halfOutline([
    [[0, 137], 3], [[15, 117], 8], [[23, 94], 6], [[30, 72], 4],
    [[29, 50], 6], [[24, 28], 3], [[0, 10], 0],
  ]);
  const veins = slitLeaf(outline, vein([0, 10], [0, 129], 0, 3.5), [
    vein([0, 90], [10, 117], 2, 3.5),
    vein([0, 73], [17, 103], 3, 3.5),
    vein([0, 53], [21, 86], 3, 3.5),
    vein([0, 31], [24, 64], 3, 3.5),
  ], 13);
  for (const turn of [0, 120, 240]) c.fill("oak", toPath(veins, { k, turn }), "evenodd");
  c.fill("oak", toPath([disc([0, 0], 10.5)], { k }));
}
