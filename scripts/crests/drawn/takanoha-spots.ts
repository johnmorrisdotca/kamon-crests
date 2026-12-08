import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carveWhere, DEG, inside, moved, reversedRun, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const PART = "hawk-feather";

const gap = (piece: Piece, width: number): Region =>
  piece.t === "A" ? thickArc(piece.c, piece.r, width, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, width);

/** Frame 21 R r3c1, measured from the print's crossing at (167, 159). */
export const geishuTakanohaBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin", 96, 9.2);
  const at = ([x, y]: V): V => [x - 167, 159 - y];
  const outline: [V, number][] = [
    [[53, 111], 10], [[84, 64], 5], [[133, 42], 7], [[174, 59], 5],
    [[266, 199], 10], [[252, 247], 12], [[186, 273], 4], [[163, 257], 4],
  ];
  const feather = outline.map(([point, bow], i) => bowedArc(at(point), at(outline[(i + 1) % outline.length][0]), bow));
  const cuts: Region[] = [thickSeg(at([85, 50]), at([258, 260]), 4.5)];
  for (const [index, crossing] of [[0, [150, 129]], [1, [187, 175]], [2, [225, 222]]] as const) {
    const [x, y] = crossing;
    cuts.push(thickSeg(at([x - 114, y - 9]), at([x, y]), 4));
    cuts.push(thickSeg(at([x, y]), at([x + 10 - index * 2, y - 117]), 4));
  }

  const curl: Region[] = [
    thickArc([0, 0], 5.5, 3, 0, Math.PI),
    thickArc([2.7, 0], 8.2, 3, Math.PI, 2 * Math.PI),
    thickArc([-.1, 0], 11, 3, 0, 0.54 * Math.PI),
    thickArc([1, 0], 17, 3.1, -0.36 * Math.PI, 0.31 * Math.PI),
    thickArc([1, 0], 22, 3.1, -0.29 * Math.PI, 0.27 * Math.PI),
    thickArc([1, 0], 16, 3.1, 0.72 * Math.PI, 1.22 * Math.PI),
  ];
  const mark = (point: V, angle: number): Region[] =>
    curl.map((region) => region.map((piece) => moved(rotated(piece, angle * DEG), at(point))));
  for (let i = 0; i < 4; i += 1) {
    cuts.push(...mark([91 + 36 * i, 95 + 49 * i], -12), ...mark([130 + 40 * i, 72 + 43 * i], -100));
  }
  const tail: V = at([198, 216]);
  for (const radius of [48, 55]) cuts.push(thickArc(tail, radius, 3.5, 240 * DEG, 322 * DEG));

  const rearOutline: [V, number][] = [
    [[43, 200], 11], [[79, 151], 5], [[177, 59], 10], [[229, 41], 9], [[275, 81], 8],
    [[271, 129], 3], [[151, 261], 10], [[92, 268], 13], [[53, 234], 5],
  ];
  const back = rearOutline.map(([point, bow], i) => bowedArc(at(point), at(rearOutline[(i + 1) % rearOutline.length][0]), bow));
  const separation = [feather, ...feather.map((piece) => gap(piece, 5))];
  const backCuts = [
    ...separation,
    thickSeg(at([65, 251]), at([275, 78]), 4.5),
    thickSeg(at([225, 37]), at([227, 119]), 4),
    thickSeg(at([224, 117]), at([284, 122]), 4),
    thickSeg(at([95, 164]), at([96, 226]), 4),
    thickSeg(at([98, 225]), at([155, 232]), 4),
    ...mark([202, 69], -90), ...mark([239, 71], -85), ...mark([262, 102], 60),
    ...mark([246, 132], -60), ...mark([78, 205], 90), ...mark([126, 242], 120),
    thickArc(at([103, 209]), 50, 3.5, 124 * DEG, 315 * DEG),
    thickArc(at([103, 209]), 57, 3.5, 124 * DEG, 316 * DEG),
  ];
  const ink = (shape: Region, openings: Region[]): Region[] =>
    carveWhere([...shape, ...openings.flat()], (point) => inside(shape, point) && !openings.some((opening) => inside(opening, point))).map(reversedRun);
  c.fill(PART, toPath(ink(back, backCuts), { k: 0.595 }), "evenodd");
  c.fill(PART, toPath(ink(feather, cuts), { k: 0.595 }), "evenodd");
};
