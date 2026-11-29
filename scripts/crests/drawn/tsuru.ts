import type { Builder } from "../../construct/builder.ts";
import {
  DEG, arcA, bowedArc, carve, disc, onCircle, pieceEnd, pieceStart, thickArc, thickSeg, toPath, vadd, vmul, vsub,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { PAPER } from "../library/part.ts";

// 鶴の丸, 1892 伊呂波分新撰紋帳 21 L3 C4. Coordinates are from the
// 350-pixel cell crop, whose circular wing rim measures 161 pixels in radius.
const centre: V = [174, 176];
const rim = 161;
const at = ([x, y]: V): V => [(x - centre[0]) / rim, (centre[1] - y) / rim];
type Bow = readonly [x: number, y: number, bow: number];
type Cut = readonly [from: V, to: V, bow: number];

function paperLine(piece: Piece, width: number): Region {
  if (piece.t === "L") return thickSeg(piece.a, piece.b, width);
  const { c, r, a0, a1 } = piece;
  const half = width / 2;
  const swing = Math.sign(a1 - a0) * Math.PI;

  return [
    arcA(c, r + half, a0, a1),
    arcA(pieceEnd(piece), half, a1, a1 + swing),
    arcA(c, r - half, a1, a0),
    arcA(pieceStart(piece), half, a0 + Math.PI, a0 + Math.PI + swing),
  ];
}

function cutLines(cuts: readonly Cut[], width: number): Region[] {
  return cuts.map(([start, end, bow]) => paperLine(bowedArc(at(start), at(end), bow / rim), width));
}

// The shaft of the left-facing head overlaps the opening at the breast.
const opening = rail([
  [172, 43, 7], [217, 56, 7], [243, 94, 4], [246, 143, 3],
  [231, 177, -5], [212, 190, -2], [178, 198, 4], [135, 190, 7],
  [101, 146, 3], [107, 108, 3],
  [122, 77, 3], [149, 53, 2], [172, 43, 0],
]);

// The two tip folds cross above the head. Below them, the upper and lower
// feather seams meet wing-root rails at the measured stations.
const crownCuts: readonly Cut[] = [
  [[113, 74], [184, 16], 5], [[136, 56], [217, 57], 12],
  [[148, 54], [197, 32], 4], [[143, 16], [99, 129], 11],
  [[111, 22], [85, 141], 13], [[74, 35], [77, 151], 16],
  [[216, 17], [241, 141], 13],
];

function rail(marks: readonly Bow[]): Piece[] {
  return marks.slice(0, -1).map(([x, y, bow], i) => {
    const [nx, ny] = marks[i + 1];
    return bowedArc(at([x, y]), at([nx, ny]), bow / rim);
  });
}

const leftWing = rail([[73, 153, 5], [74, 210, 7], [99, 266, 4], [133, 302, 0]]);
const rightWing = rail([[253, 126, 6], [282, 148, 6], [268, 205, 5], [247, 255, 6], [218, 301, 0]]);
type Station = readonly [piece: number, at: number];
type Feather = readonly [outer: V, root: Station, bow: number];
const leftFeathers: readonly Feather[] = [
  [[43, 55], [0, .14], 14], [[24, 98], [0, .37], -10], [[15, 127], [0, .62], -11],
  [[7, 161], [0, .9], -12], [[9, 199], [1, .37], -10], [[14, 229], [1, .58], -11],
  [[30, 260], [1, .92], -9], [[45, 283], [2, .46], -8], [[69, 304], [2, .82], -6],
];
const rightFeathers: readonly Feather[] = [
  [[241, 26], [0, .13], 12], [[264, 38], [0, .58], 12], [[289, 57], [1, .18], 13],
  [[313, 80], [1, .36], 11], [[329, 108], [1, .71], 9], [[342, 137], [2, .04], 9],
  [[346, 167], [2, .28], 8], [[347, 200], [2, .63], 8], [[336, 231], [2, .96], 6],
  [[323, 258], [3, .37], 6], [[304, 281], [3, .63], 4], [[278, 307], [3, .86], 3.5],
];

function station(run: Piece[], [i, fraction]: Station): V {
  const piece = run[i];
  return piece.t === "A"
    ? onCircle(piece.c, piece.r, piece.a0 + fraction * (piece.a1 - piece.a0))
    : vadd(piece.a, vmul(vsub(piece.b, piece.a), fraction));
}

function railPaper(run: Piece[], width: number): Region[] {
  return run.map((piece, i) => {
    if (piece.t === "L") return paperLine(piece, width);
    const { c, r, a0, a1 } = piece;
    const overlap = Math.sign(a1 - a0) * width / (2 * r);
    // End caps overlap at the marks so paper does not pinch at a change of bow.
    const start = i === 0 ? a0 : a0 - overlap;
    const end = i === run.length - 1 ? a1 : a1 + overlap;
    return paperLine(arcA(c, r, start, end), width);
  });
}

function joiningCut(from: V, to: V, bow: number, width: number, bothEnds: boolean): Region {
  const arc = bowedArc(from, to, bow / rim);
  if (arc.t !== "A") throw new Error("A joined feather cut needs a compass arc");
  // The square ends sit inside the adjoining paper, clear of its boundary.
  const overlap = Math.sign(arc.a1 - arc.a0) * width / (3 * arc.r);
  const start = bothEnds ? arc.a0 - overlap : arc.a0;
  return thickArc(arc.c, arc.r, width, start, arc.a1 + overlap);
}

function wingSeams(run: Piece[], feathers: readonly Feather[], width: number): Region[] {
  return [
    ...railPaper(run, width),
    ...feathers.map(([outer, root, bow]) => joiningCut(at(outer), station(run, root), bow, width, false)),
  ];
}

const crown = arcA(at([173, 108]), 41 / rim, 177 * DEG, -23 * DEG);
const head: Region = [
  bowedArc(at([105, 134]), pieceStart(crown), 2.5 / rim),
  crown,
  bowedArc(pieceEnd(crown), at([207, 155]), -4 / rim),
  bowedArc(at([207, 155]), at([225, 172]), 3 / rim),
  bowedArc(at([225, 172]), at([184, 196]), 6 / rim),
  bowedArc(at([184, 196]), at([132, 191]), 4 / rim),
  bowedArc(at([132, 191]), at([119, 176]), 3 / rim),
  bowedArc(at([119, 176]), at([160, 148]), 6 / rim),
  bowedArc(at([160, 148]), at([171, 131]), -3 / rim),
  bowedArc(at([171, 131]), at([105, 134]), -9 / rim),
];
const faceCuts: readonly Cut[] = [
  [[104, 134], [149, 113], 1.7], [[181, 95], [192, 130], 6],
  [[192, 130], [175, 176], 4.5], [[138, 186], [168, 193], -3],
  [[190, 95], [201, 103], 2], [[192, 104], [204, 111], 2],
  [[193, 112], [204, 120], 2],
];
const eye = at([162, 90]);

// The shallow rows and the short offset turns between them form the scales.
const breastRows = [
  rail([[111, 172, 5], [139, 194, -5], [177, 201, -5], [226, 190, 0]]),
  rail([[86, 187, 8], [131, 207, -6], [181, 218, -5], [239, 208, 0]]),
  rail([[90, 221, 7], [133, 232, -5], [183, 243, -5], [242, 236, 0]]),
  rail([[108, 246, 6], [156, 255, -3], [191, 266, -5], [237, 258, 0]]),
  rail([[146, 270, 5], [192, 280, -5], [228, 274, 0]]),
];

type ScaleTurn = readonly [upper: Station, lower: Station, bow: number];
const scaleTurns: readonly (readonly ScaleTurn[])[] = [
  [[[1, .22], [1, .38], 3], [[1, .83], [1, .94], 4], [[2, .49], [2, .38], 3], [[2, .9], [2, .72], 2.5]],
  [[[1, .21], [1, .24], 3], [[1, .66], [1, .65], -3], [[2, .26], [2, .19], 3], [[2, .65], [2, .56], 3.5]],
  [[[1, .38], [1, .05], 3], [[1, .88], [1, .61], -2.5], [[2, .22], [2, .05], 3], [[2, .63], [2, .49], 4]],
  [[[2, .29], [1, .24], 2], [[2, .69], [1, .83], 2]],
];

function breastSeams(width: number): Region[] {
  return [
    ...breastRows.flatMap((row) => railPaper(row, width)),
    ...scaleTurns.flatMap((row, i) => row.map(([upper, lower, bow]) =>
      joiningCut(station(breastRows[i], upper), station(breastRows[i + 1], lower), bow, width, true))),
  ];
}

const tailCuts: readonly Cut[] = [
  [[106, 287], [181, 281], 7], [[116, 298], [186, 296], 6],
  [[208, 274], [228, 296], 6], [[155, 315], [178, 334], 3],
  [[193, 310], [177, 334], -3], [[126, 297], [115, 321], 4],
  [[137, 303], [126, 329], 4], [[218, 299], [232, 316], -3],
  [[228, 293], [244, 306], -3], [[228, 297], [178, 334], 8],
  [[105, 288], [149, 313], -7],
];

/** The crane from the labelled 1892 cell, sized by the outer wing radius. */
export function tsuruBuild(c: Builder): void {
  const motif = "crane";
  const width = PAPER / R;
  const placing = { k: R };
  c.precision(3);
  c.group(() => {
    const paper = [
      opening, ...cutLines(crownCuts, width),
      ...wingSeams(leftWing, leftFeathers, width), ...wingSeams(rightWing, rightFeathers, width),
      ...breastSeams(width), ...cutLines(tailCuts, width),
    ];
    c.fill(motif, toPath(carve([disc([0, 0], 1)], paper), placing));
    const face = carve([head], [disc(eye, 7.1 / rim), ...cutLines(faceCuts, width)]);
    c.fill(motif, toPath([...face, disc(eye, 2.7 / rim)], placing));
  });
}
