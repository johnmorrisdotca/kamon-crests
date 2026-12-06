// The chrysanthemum lozenge with leaves, measured from its cell in the 1892 crest book (frame 40, right page, second row, first
// column from the right: 菊ひし): a lozenge cut level through its side corners, half a chrysanthemum fanning up from the lower
// corner and three leaves above, every printed line a white line.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units; the side corners on the layout circle and the
// upper and lower corners 80 out. The flower's centre stands 8 above the lower corner. Its petals lie between ruled lines from that
// centre every 18 degrees, one upright in the middle, and each is rounded by an arc that rises to just under the level line. The
// leaves are freehand in the print: each printed line is an arc of a whole-number width through two points read from the cell.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { carveWhere, circleThrough, DEG, disc, inside, seg, shortArc, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
/** A white line is this wide, each printed line's middle down its middle. */
const GAP = 2;
const H = GAP / 2;
const SIDE = 96;
const TIP = 80;
/** The flower's centre, the round heart about it, and where its ruled lines end: 8.5 under the level line. */
const HEART: V = [0, 8 - TIP];
const HEART_R = 11;
const TOP = -8.5;
/** How far each petal's rounded top rises above the ends of its lines. */
const RISE = 4.5;

const lozenge: Region = [seg([SIDE, 0], [0, TIP]), seg([0, TIP], [-SIDE, 0]), seg([-SIDE, 0], [0, -TIP]), seg([0, -TIP], [SIDE, 0])];

/** A printed line as a white band: an arc of the given width from one point to another, its centre on the side of `hint`. */
const arc = (from: V, to: V, radius: number, hint: V): Region => {
  const piece = shortArc(circleThrough(from, to, radius, hint), from, to) as Extract<Piece, { t: "A" }>;

  return thickArc(piece.c, piece.r, GAP, Math.min(piece.a0, piece.a1), Math.max(piece.a0, piece.a1));
};
const line = (from: V, to: V): Region => thickSeg(from, to, GAP);

/** The leaves: the left leaf's lower edge and the long edge it shares with the middle leaf, its five veins, the middle leaf, the right leaf. */
const leaves: Region[] = [
  line([-96, 0], [-73, 3]),
  line([-73, 3], [-40, 20]),
  line([-40, 20], [-20, 47]),
  arc([-20, 47], [9, 74], 49, [25, 27]),
  line([-90, 2], [-82, 16]),
  line([-74, 4], [-66, 28]),
  line([-59, 10], [-49, 43]),
  line([-43, 23], [-32, 56]),
  arc([-22, 50], [-16, 68], 146, [118, 10]),
  arc([-7, 53], [35, 48], 38, [10, 20]),
  arc([35, 48], [31, 31], 25, [11, 45]),
  arc([-20, 38], [19, 46], 84, [16, -38]),
  arc([24, 47], [19, 19], 78, [-54, 46]),
  line([15, 38], [7, 10]),
  arc([10, 43], [-9, 23], 123, [89, -51]),
  line([-25, 29], [1, 36]),
  line([-4, 31], [-9, 8]),
  arc([-33, 18], [-9, 23], 135, [-48, 152]),
  arc([-31, 10], [-14, 16], 55, [-5, -38]),
  arc([-14, 18], [-19, 6], 33, [-47, 25]),
  arc([-30, 5], [-2, 6], 36, [-17, 39]),
  arc([-33, 23], [-32, 5], 10, [-27, 14]),
  line([-2, 6], [33, 20]),
  arc([33, 20], [53, 43], 86, [-22, 87]),
  arc([33, 20], [41, 3], 14, [47, 16]),
  arc([41, 3], [91, 1], 150, [60, -145]),
  arc([43, 16], [76, 19], 73, [66, -53]),
  arc([48, 27], [59, 19], 16, [62, 35]),
  arc([52, 30], [74, 20], 66, [36, -34]),
  arc([62, 16], [58, 6], 54, [109, -9]),
  line([74, 16], [68, 8]),
  line([86, 12], [83, 7]),
  line([39, 10], [50, 14]),
  line([48, 15], [47, 8]),
];

/** The flower: its lines every 18 degrees from the upright, from the heart up to the level of TOP. */
const SPOKES = [-45, -27, -9, 9, 27, 45];
const lineEnd = (a: number): V => [HEART[0] + (TOP - HEART[1]) * Math.tan(a * DEG), TOP];
const lineStart = (a: number): V => [HEART[0] + HEART_R * Math.sin(a * DEG), HEART[1] + HEART_R * Math.cos(a * DEG)];
/** A petal's rounded top: the arc through the ends of its two lines that rises RISE above them, its width a whole number. */
const petalTop = (left: number, right: number): Region => {
  const [a, b] = [lineEnd(left), lineEnd(right)];
  const chord = vdist(a, b);
  const radius = Math.round((chord * chord) / (8 * RISE) + RISE / 2);

  return arc(a, b, radius, [(a[0] + b[0]) / 2, TOP - radius]);
};
const flower: Region[] = [
  ...SPOKES.map((a) => line(lineStart(a), lineEnd(a))),
  ...[-63, -45, -27, -9, 9, 27, 45].map((a) => petalTop(a, a + 18)),
];
const level = line([-SIDE, 0], [SIDE, 0]);

const bands = [...leaves, ...flower, level];
const inHeartLine = (p: V): boolean => Math.abs(vdist(p, HEART) - HEART_R) < H;
const ink = (p: V): boolean => inside(lozenge, p) && !bands.some((band) => inside(band, p)) && !inHeartLine(p);
const pieces: Piece[] = [...lozenge, ...bands.flat(), ...disc(HEART, HEART_R + H), ...disc(HEART, HEART_R - H)];

/** Strikes the layout, then inks the leaves above the level line and the flower below it. */
export const hatsukiKikuBishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, SIDE);
  c.guideCircle(C0, TIP);
  c.fill("chrysanthemum", toPath(carveWhere(pieces, (p) => p[1] > 0 && ink(p)), PLACING));
  c.fill("chrysanthemum", toPath(carveWhere(pieces, (p) => p[1] < 0 && ink(p)), PLACING));
};
