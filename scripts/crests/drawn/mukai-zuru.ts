import type { Builder } from "../../construct/builder.ts";
import {
  DEG, arcA, bowedArc, carveWhere, disc, inside, mirrored, onCircle, seg, thickArc, thickSeg,
  toPath, vlen, vsub,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { PAPER } from "../library/part.ts";

// 22 R1 C2 向ひ鶴, 1892. Stations are in the pixels of a 350-pixel proof of
// the cell, the same proof the facing neck part was read on, with the disc's
// centre at (176, 174) and its edge 152.5 away. The print is 5% wider than
// tall and its middle line stands 15 pixels right of the disc's centre; here
// the disc is round and the two birds mirror each other about its middle.
const centre: V = [176, 174];
const unit = R / 152.5;
const point = ([x, y]: V): V => [(x - centre[0]) * unit, (centre[1] - y) * unit];
const rim = (angle: number): V => {
  const [x, y] = onCircle([0, 0], 152.5 - 2.25, angle * DEG);

  return [centre[0] + x, centre[1] - y];
};
const motif = "crane";
type Stroke = readonly [from: V, to: V, bow: number, caps?: "round"];
type Station = readonly [x: number, y: number, bow: number];

function rail(stations: readonly Station[]): Piece[] {
  return stations.slice(0, -1).map(([x, y, bow], index) => {
    const [nx, ny] = stations[index + 1];

    return bowedArc(point([x, y]), point([nx, ny]), bow * unit);
  });
}

function paperLine([from, to, bow, caps]: Stroke, width = PAPER): Region {
  const start = point(from);
  const end = point(to);
  const guide = bowedArc(start, end, bow * unit);
  if (guide.t === "L") return thickSeg(start, end, width);
  const direction = Math.sign(guide.a1 - guide.a0);
  if (caps === "round") {
    const { c, r, a0, a1 } = guide;
    const half = width / 2;
    const swing = direction * Math.PI;

    return [
      arcA(c, r + half, a0, a1), arcA(end, half, a1, a1 + swing),
      arcA(c, r - half, a1, a0), arcA(start, half, a0 + Math.PI, a0 + Math.PI + swing),
    ];
  }
  const over = direction * width / (3 * guide.r);

  return thickArc(guide.c, guide.r, width, guide.a0 - over, guide.a1 + over);
}

// The far wing's leading edge crosses over the top, and long rails run down
// the outside of the upright feathers to the shoulder.
const rails: readonly Stroke[] = [
  [rim(84), [130, 58], -5], [[130, 58], [113, 102], -3.3],
  [rim(98), [114, 63], -5], [[114, 63], [86, 107], -4],
  [[86, 107], [72, 150], -4],
  [rim(109), [94, 72], -3], [[94, 72], [63, 113], -5],
  [[63, 113], [49, 154], -3],
  [rim(177), [72, 150], 11], [[49, 154], [72, 150], 1.5],
  [[72, 150], [117, 156], 4],
  [rim(177), [49, 180], 5], [[49, 180], [66, 210], -5],
  [[66, 210], [96, 233], -4], [[96, 233], [124, 237], -4],
];

const longFeathers: readonly (readonly [angle: number, root: V, bow: number])[] = [
  [115, [94, 72], -4], [123, [82, 86], -4], [131, [73, 98], -4],
  [141, [63, 113], -5], [149, [60, 126], -5], [158, [54, 140], -3],
  [166, [49, 154], -3], [171, [43, 159], -3],
  [189, [45, 178], 5], [198, [54, 192], 6], [207, [64, 207], 7],
  [216, [72, 218], 7], [225, [83, 227], 7], [233, [94, 232], 7],
  [241, [104, 236], 6], [249, [115, 237], 6.3], [257, [130, 261], 6],
  [264, [143, 291], 5],
];

const shoulderCuts: readonly Stroke[] = [
  [[130, 58], [114, 63], 4], [[119, 77], [103, 80], 5], [[113, 102], [94, 96], 7],
  [[110, 119], [83, 121], 6], [[112, 137], [77, 136], 6],
  [[99, 97], [95, 118], 5], [[95, 118], [96, 137], -4], [[96, 137], [93, 152], 3],
  [[101, 82], [83, 86], 4], [[86, 107], [72, 97], -4], [[83, 121], [63, 113], 5],
  [[77, 136], [58, 127], 6], [[72, 150], [54, 140], 7],
];

const breastCuts: readonly Stroke[] = [
  [[43, 157], [57, 173], -3], [[57, 173], [80, 174], -4], [[80, 174], [115, 168], -5],
  [[49, 180], [67, 188], -4], [[67, 188], [91, 188], -4], [[91, 188], [115, 183], -4],
  [[57, 196], [76, 204], -4, "round"], [[76, 204], [96, 204], -5], [[96, 204], [119, 196], -4],
  [[66, 210], [86, 220], -4], [[86, 220], [108, 218], -5], [[108, 218], [125, 211], -4],
  [[82, 226], [102, 232], -4], [[102, 232], [119, 225], -4],
  [[66, 151], [80, 174], -6], [[80, 174], [91, 188], -4], [[91, 188], [96, 204], -4],
  [[96, 204], [108, 218], -4], [[108, 218], [110, 236], -3],
  [[57, 173], [86, 220], 1],
  [[94, 151], [100, 170], -3], [[100, 170], [105, 186], -3],
  [[105, 186], [109, 202], -3], [[109, 202], [119, 215], -3],
];

// The white field. Above the shoulders it is an arch between the two wings;
// the heads and necks stand in it and the bills meet on the middle line.
// Below the bills it runs down between the breasts and opens into a kite
// above the crossed tails.
const archSide = rail([
  [176, 38.9, -2], [155.2, 52.8, -2], [140, 70.7, -2], [127.7, 92.5, -2], [119.2, 117.4, -1.5],
  [115.4, 142.2, 2.5], [121.1, 168, 0],
]);
const arch: Region = [...archSide, seg(point([121.1, 168]), point([230.9, 168])), ...archSide.map(mirrored).reverse()];
const breast = rail([
  [176, 134, 0], [156.6, 141.9, -2], [151.7, 152.6, 0], [155.6, 172.1, .5], [160.5, 191.5, 1.5],
  [161.4, 206.1, 2], [155.6, 220.6, 1.5], [145.7, 235.6, 1], [133.4, 238.6, 0], [176, 297.23, 0],
]);
const field: Region = [...breast, ...breast.map(mirrored).reverse()];
const outline = (marks: readonly V[]): Region => marks.map((mark, i) => seg(point(mark), point(marks[(i + 1) % marks.length])));
const neck = outline([[132.4, 114.4], [123.9, 137.2], [121.1, 164.1], [121.1, 172], [176, 172], [176, 131.3], [150.4, 108.4]]);
const body = outline([
  [121.1, 164.1], [119.2, 191.9], [121.5, 222], [124.5, 245.1], [133.4, 238.6], [145.7, 235.6],
  [160.8, 225.7], [167.5, 211.8], [167.5, 144.2], [176, 134], [176, 131.3], [150.4, 108.4],
  [132.4, 114.4], [123.9, 137.2],
]);

// The head is a circle drawn out to the bill's point.
const headCentre = point([150.4, 108.4]);
const head = 19.4 * unit;
const billTip = point([176, 131.3]);
const toTip = Math.atan2(billTip[1] - headCentre[1], billTip[0] - headCentre[0]);
const spread = Math.acos(head / vlen(vsub(billTip, headCentre)));
const bill: Region = [
  seg(billTip, onCircle(headCentre, head, toTip + spread)),
  seg(onCircle(headCentre, head, toTip + spread), onCircle(headCentre, head, toTip - spread)),
  seg(onCircle(headCentre, head, toTip - spread), billTip),
];
const eye = point([152.3, 106.4]);
const eyeWhite = 6.1 * unit;
const pupil = 2.45 * unit;

// White lines on the ink: the far wing's edge over the top, the feathers,
// the back of the neck down to the tail, the fold of the neck, and the
// tails where they cross under the kite.
const feathers = [
  ...rails.map((line) => paperLine(line)),
  ...longFeathers.map(([angle, root, bow]) => paperLine([rim(angle), root, bow])),
  ...shoulderCuts.map((line) => paperLine(line)),
  ...breastCuts.map((line) => paperLine(line)),
];
const seams = [
  paperLine([[121.1, 164.1], [119.2, 191.9], .5]),
  paperLine([[119.2, 191.9], [121.5, 222], .5]),
  paperLine([[121.5, 222], [124.5, 245.1], .5]),
  paperLine([[124.5, 245.1], [183.5, 326.31], 0]),
  paperLine([[176, 297.23], [196.3, 325.17], 0]),
];
const folds = [
  paperLine([[143.9, 125.4], [144.9, 191.9], 0]),
  paperLine([[144.9, 191.9], [119.2, 191.9], 13.5]),
  paperLine([[141, 122], [158, 117], 2], 2.4),
];

// The sprig the two bills hold, inked on the white field.
const sprig = [
  thickSeg(point([176, 134.3]), point([176, 166]), 1.6),
  ...[[168.5, 162], [162.5, 154]].flatMap(([x, y]) => [
    thickSeg(point([176, 134.3]), point([x, y]), 1.6),
    thickSeg(point([176, 134.3]), point([352 - x, y]), 1.6),
  ]),
];

const within = (regions: Region[], p: V): boolean => regions.some((region) => inside(region, p));
const flip = ([x, y]: V): V => [-x, y];
const both = (pieces: Piece[]): Piece[] => [...pieces, ...pieces.map(mirrored)];

const ink = carveWhere(
  [
    ...disc([0, 0], R), ...arch, ...field, ...sprig.flat(),
    ...both([
      ...disc(headCentre, head), ...bill, ...neck, ...disc(eye, eyeWhite), ...disc(eye, pupil),
      ...feathers.flat(), ...seams.flat(), ...folds.flat(),
    ]),
  ],
  (p) => {
    if (vlen(p) >= R) return false;
    const sides = [p, flip(p)];
    if (sides.some((side) => vlen(vsub(side, eye)) < pupil)) return true;
    if (sides.some((side) => vlen(vsub(side, eye)) < eyeWhite)) return false;
    if (inside(field, p)) return within(sprig, p);
    const bird = sides.some((side) => vlen(vsub(side, headCentre)) < head || inside(bill, side) || inside(neck, side));
    if (inside(arch, p) && !bird) return false;
    if (sides.some((side) => within(seams, side))) return false;
    if (bird || sides.some((side) => inside(body, side))) return !sides.some((side) => within(folds, side));

    return !sides.some((side) => within(feathers, side));
  },
);

export function mukaiZuruBuild(c: Builder): void {
  c.precision(3);
  c.group(() => c.fill(motif, toPath(ink, { k: 1 }), "evenodd"));
}
