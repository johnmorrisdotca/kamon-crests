// 上杉笹, frame 38, right page, third row, second cell from the right.
// Measurements are in the cropped cell's pixels, about the ring centre (162, 162).
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { arcTo, carve, disc, lineLine, mirrored, onCircle, pieceStart, reversedRun, seg, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const axis = 162;
const read = ([x, y]: V): V => [x - axis, axis - y];
const straight = (a: V, b: V): Piece => seg(read(a), read(b));

const bisector = (a: V, b: V): [V, V] => {
  const middle: V = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

  return [middle, [middle[0] + a[1] - b[1], middle[1] + b[0] - a[0]]];
};

// Each bowed edge is struck through the two ends and one point along the print.
const bowed = (start: V, middle: V, end: V): Piece => {
  const [a, b, c] = [read(start), read(middle), read(end)];
  const centre = lineLine(...bisector(a, b), ...bisector(b, c));
  const ccw = (b[0] - a[0]) * (c[1] - a[1]) > (b[1] - a[1]) * (c[0] - a[0]);

  return arcTo({ c: centre, r: vdist(centre, a) }, a, c, ccw);
};

const clockwise = (loop: Region): Region => {
  const points = loop.flatMap((edge) => edge.t === "L" ? [pieceStart(edge)] :
    [edge.a0, (edge.a0 + edge.a1) / 2, edge.a1].map((angle) => onCircle(edge.c, edge.r, angle)));
  const area = points.reduce((sum, point, i) => {
    const next = points[(i + 1) % points.length];
    return sum + point[0] * next[1] - point[1] * next[0];
  }, 0);

  return area < 0 ? loop : reversedRun(loop);
};

const mirror = (loop: Region): Region => reversedRun(loop.map(mirrored));
const paperLine = (a: V, b: V, width = 3.4): Region => thickSeg(read(a), read(b), width);

export function uesugiZasaBuild(c: Builder): void {
  const inner = c.ring("ring-medium");
  const placing = { k: (inner - RING_GAP) / 126 };
  c.precision(3);

  const ink = (motif: string, loops: Region[]): void => c.fill(motif, toPath(loops.map(clockwise), placing), "evenodd");
  const pair = (motif: string, loops: Region[]): void => {
    ink(motif, loops.map(mirror));
    ink(motif, loops);
  };

  // The inner circle is part of the printed design. Stand its leaf tips just inside it.
  ink("bamboo-grass", [reversedRun(disc([0, 0], 126)), reversedRun(disc([0, 0], 119))]);
  const top: Region = [
    bowed([147, 44], [136, 58], [135, 82]),
    bowed([135, 82], [148, 79], [160, 78]),
    straight([160, 78], [160, 44]), straight([160, 44], [147, 44]),
  ];
  const upperLeaf: Region = [
    bowed([133, 66], [94, 83], [57, 106]),
    bowed([57, 106], [94, 102], [131, 83]),
    straight([131, 83], [133, 66]),
  ];
  const sideLeaves: Region[] = [
    [bowed([62, 111], [79, 110], [98, 107]), bowed([98, 107], [83, 117], [76, 140]), bowed([76, 140], [65, 128], [62, 111])],
    [bowed([48, 138], [63, 149], [79, 157]), bowed([79, 157], [65, 157], [46, 151]), straight([46, 151], [48, 138])],
    [bowed([46, 156], [60, 165], [80, 172]), bowed([80, 172], [62, 172], [46, 168]), straight([46, 168], [46, 156])],
    [bowed([46, 173], [60, 180], [80, 185]), bowed([80, 185], [67, 189], [48, 185]), straight([48, 185], [46, 173])],
    [bowed([84, 197], [67, 204], [59, 218]), bowed([59, 218], [78, 215], [93, 207]), straight([93, 207], [84, 197])],
    [bowed([103, 214], [85, 219], [68, 229]), bowed([68, 229], [92, 227], [113, 224]), straight([113, 224], [103, 214])],
  ];
  const lower: Region = [
    bowed([99, 233], [130, 251], [159, 280]),
    bowed([159, 280], [145, 252], [124, 234]),
    bowed([124, 234], [111, 231], [99, 233]),
  ];
  const lowerOuter: Region = [
    bowed([76, 235], [112, 265], [147, 278]),
    bowed([147, 278], [114, 255], [91, 235]),
    bowed([91, 235], [83, 233], [76, 235]),
  ];
  pair("bamboo-grass", [top, upperLeaf, ...sideLeaves, lower, lowerOuter]);

  const middleBlade: Region = [
    bowed([162, 83], [134, 111], [132, 143]),
    bowed([132, 143], [147, 151], [162, 158]),
    bowed([162, 158], [177, 151], [192, 143]),
    bowed([192, 143], [190, 111], [162, 83]),
  ];
  ink("bamboo-grass", carve([reversedRun(middleBlade)], [paperLine([162, 102], [162, 145], 3.8)]));

  // The sweep of the wing and the tail on one side, with individual ends measured along the cell.
  const feather = (root: V, tip: V, shoulder: V, inside: V): Region => [
    bowed(root, inside, tip), bowed(tip, shoulder, root),
  ];
  const flight: Region[] = [
    feather([128, 142], [141, 86], [134, 113], [126, 111]),
    feather([121, 139], [129, 87], [123, 110], [117, 110]),
    feather([115, 139], [118, 91], [115, 114], [110, 113]),
    feather([110, 140], [107, 95], [109, 118], [103, 118]),
    feather([106, 142], [98, 103], [103, 126], [97, 124]),
    feather([103, 146], [89, 108], [98, 131], [91, 130]),
    feather([102, 152], [84, 121], [96, 140], [87, 142]),
    feather([103, 157], [81, 137], [96, 149], [87, 153]),
    feather([102, 164], [79, 152], [94, 157], [87, 165]),
  ];
  const tail: Region[] = [
    feather([99, 169], [77, 175], [88, 173], [87, 167]),
    feather([99, 175], [80, 187], [91, 181], [87, 175]),
    feather([102, 179], [86, 199], [96, 190], [90, 185]),
    feather([105, 183], [97, 211], [104, 198], [98, 193]),
    feather([110, 187], [106, 221], [112, 207], [106, 201]),
    feather([116, 191], [118, 228], [122, 211], [115, 205]),
    feather([122, 193], [134, 234], [134, 217], [123, 213]),
  ];
  pair("sparrow", [...flight, ...tail]);

  const body: Region = [
    bowed([106, 153], [122, 146], [139, 150]),
    bowed([139, 150], [148, 155], [159, 162]),
    straight([159, 162], [146, 167]),
    straight([146, 167], [157, 172]),
    bowed([157, 172], [145, 183], [133, 191]),
    bowed([133, 191], [140, 217], [159, 242]),
    bowed([159, 242], [133, 238], [116, 226]),
    bowed([116, 226], [103, 204], [103, 185]),
    bowed([103, 185], [100, 165], [106, 153]),
  ];
  const cheek = feather([111, 161], [144, 158], [130, 151], [130, 165]);
  const eye = reversedRun(disc(read([135, 156]), 4.8));
  const collar = feather([109, 172], [145, 171], [130, 169], [128, 185]);
  pair("sparrow", [body, cheek, eye, collar]);
}
