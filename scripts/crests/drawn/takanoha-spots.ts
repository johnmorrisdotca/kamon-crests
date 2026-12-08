import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carveWhere, DEG, disc, inside, moved, reversedRun, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const PART = "hawk-feather";

const gap = (piece: Piece, width: number): Region =>
  piece.t === "A" ? thickArc(piece.c, piece.r, width, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, width);

const cutFeather = (shape: Region, openings: Region[]): Region[] =>
  carveWhere([...shape, ...openings.flat()], (point) => inside(shape, point) && !openings.some((opening) => inside(opening, point))).map(reversedRun);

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
  c.fill(PART, toPath(cutFeather(back, backCuts), { k: 0.595 }), "evenodd");
  c.fill(PART, toPath(cutFeather(feather, cuts), { k: 0.595 }), "evenodd");
};

/** Frame 21 R r1c2: the spotted vanes bend around the two visible tips on the left. */
export const dakiIriTakanohaBuild = (c: Builder): void => {
  c.precision(3);
  const at = ([x, y]: V): V => [x - 161, 159 - y];
  const frontOutline: [V, number][] = [
    [[32, 110], 3], [[51, 51], 8], [[105, 24], 6], [[145, 42], 2],
    [[282, 193], 6], [[284, 236], 5], [[257, 275], 10], [[194, 293], 4],
    [[163, 272], 3], [[46, 146], 6],
  ];
  const rearOutline: [V, number][] = [
    [[32, 220], 4], [[66, 166], 3], [[174, 47], 8], [[212, 31], 6], [[267, 63], 9],
    [[294, 114], 8], [[270, 165], 4], [[140, 283], 7], [[86, 292], 8], [[43, 269], 5],
  ];
  const front = frontOutline.map(([point, bow], i) => bowedArc(at(point), at(frontOutline[(i + 1) % frontOutline.length][0]), bow));
  const rear = rearOutline.map(([point, bow], i) => bowedArc(at(point), at(rearOutline[(i + 1) % rearOutline.length][0]), bow));

  const frontSpots: V[] = [
    [114, 63], [145, 63], [106, 81], [138, 81], [159, 83],
    [144, 111], [164, 109], [186, 108], [157, 130], [178, 131], [202, 130],
    [187, 166], [212, 163], [237, 163], [203, 187], [229, 187], [256, 184],
    [245, 223], [270, 221], [264, 240],
    [57, 112], [84, 111], [57, 138], [84, 136], [81, 156],
    [112, 145], [135, 160], [108, 166], [107, 190], [133, 184], [132, 208],
    [165, 196], [184, 209], [166, 221], [183, 233], [161, 244], [180, 260],
    [214, 246], [209, 275], [235, 267],
  ];
  const frontCuts: Region[] = [
    thickSeg(at([52, 52]), at([268, 270]), 4.5),
    ...frontSpots.map((point) => disc(at(point), 6.3)),
    thickArc(at([109, 108]), 69, 3.8, 49 * DEG, 196 * DEG),
    thickArc(at([104, 101]), 69, 3.8, 49 * DEG, 198 * DEG),
  ];
  for (const [x, y] of [[96, 96], [145, 146], [197, 198]]) {
    frontCuts.push(thickSeg(at([x, y]), at([x - 2, y + 105]), 4));
    frontCuts.push(thickSeg(at([x, y]), at([x + 110, y - 2]), 4));
    for (const inset of [8, 15, 22]) {
      frontCuts.push(thickSeg(at([x + inset, y]), at([x + inset + 10, y + 10]), 2.4));
      frontCuts.push(thickSeg(at([x, y + inset]), at([x + 10, y + inset + 9]), 2.4));
    }
  }
  const rearSpots: V[] = [
    [192, 54], [226, 48], [248, 55], [179, 72], [195, 81], [224, 73],
    [252, 97], [273, 81], [278, 105], [242, 130], [272, 132], [257, 149],
    [53, 194], [77, 198], [53, 218], [76, 222], [95, 252], [118, 254], [95, 269], [128, 273],
  ];
  const rearCuts: Region[] = [
    front, ...front.map((piece) => gap(piece, 5)),
    thickSeg(at([57, 260]), at([276, 55]), 4.5),
    thickSeg(at([211, 30]), at([212, 114]), 4),
    thickSeg(at([212, 114]), at([302, 124]), 4),
    thickSeg(at([95, 175]), at([95, 241]), 4),
    thickSeg(at([38, 241]), at([153, 241]), 4),
    ...rearSpots.map((point) => disc(at(point), 6.3)),
    thickArc(at([114, 212]), 77, 3.8, 158 * DEG, 300 * DEG),
    thickArc(at([118, 206]), 76, 3.8, 157 * DEG, 301 * DEG),
  ];
  c.fill(PART, toPath(cutFeather(rear, rearCuts), { k: 0.58 }), "evenodd");
  c.fill(PART, toPath(cutFeather(front, frontCuts), { k: 0.58 }), "evenodd");
};
