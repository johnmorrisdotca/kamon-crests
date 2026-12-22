import type { Builder } from "../../construct/builder.ts";
import {
  DEG, bowedArc, carveWhere, disc, inside, onCircle, rotated, seg, thickArc, thickSeg,
  toPath, vadd, vlen, vmul, vsub,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";

// 22 R4 C2 石もち三ッつる, 1892. Points are in the cell's pixels from the
// disc's centre, x to the right and y up, for the bird whose tail is at the
// top; the disc is 157 pixels in radius. The other two birds are this one
// turned. 石持ち is a black disc with the crest left white on it, so the
// ground between the birds is ink and every printed line inside a bird is a
// black line.
const unit = R / 157;
const LINE = 2;
const RIM = 2.4;
const THIRD = -120 * DEG;
const motif = "crane";

type Mark = readonly [x: number, y: number];

const at = ([x, y]: Mark): V => [x * unit, y * unit];
const turned = ([x, y]: V, a: number): V => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const rim = (angle: number): V => onCircle([0, 0], R, angle * DEG);
const curve = (from: V, to: V, bow: number): Piece => bowedArc(from, to, bow * unit);
const along = (piece: Piece, t: number): V =>
  piece.t === "L" ? vadd(piece.a, vmul(vsub(piece.b, piece.a), t)) : onCircle(piece.c, piece.r, piece.a0 + t * (piece.a1 - piece.a0));
const stroke = (piece: Piece, width = LINE): Region =>
  piece.t === "L" ? thickSeg(piece.a, piece.b, width) : thickArc(piece.c, piece.r, width, piece.a0, piece.a1);

// The black ground. One third of its edge: under this bird's left wing to the
// root of the neck, across the breast, and under the right wing to where the
// next bird's left wing begins.
const wingTip = at([-122, 61]);
const neckRoot = at([-22, 80]);
const breastEnd = at([32, 80]);
const underLeft = curve(wingTip, neckRoot, 13);
const breastTop = curve(neckRoot, breastEnd, 6);
const underRight = curve(breastEnd, turned(wingTip, THIRD), 11);
const ground: Region = [0, 1, 2].flatMap((k) => [underLeft, seg(neckRoot, breastEnd), underRight].map((piece) => rotated(piece, k * THIRD)));

// The head, neck and breast, white on the ground.
const eye = at([-69, 52]);
const head = 19 * unit;
const neck: Region = [
  curve(at([-58, 67]), at([-36, 58]), -2),
  curve(at([-36, 58]), at([-19, 68]), -4),
  curve(at([-19, 68]), neckRoot, -2),
  breastTop,
  curve(breastEnd, at([35, 62]), 2),
  curve(at([35, 62]), at([22, 42]), 2),
  curve(at([22, 42]), at([7, 33]), 2),
  curve(at([7, 33]), at([-12, 27]), 1.5),
  curve(at([-12, 27]), at([-32, 26]), 1.5),
  curve(at([-32, 26]), at([-61, 36]), 2),
  seg(at([-61, 36]), at([-58, 67])),
];
const billTip = at([-106, 17]);
const bill: Region = [seg(billTip, at([-73.2, 35.9])), seg(at([-73.2, 35.9]), at([-85.4, 49.1])), seg(at([-85.4, 49.1]), billTip)];

// The black marks on the white bird: the eye, the cheek, the mouth and the
// stripe down the neck.
const eyeRing = 5;
const eyeWhite = 3.2;
const pupil = 1.4;
const cheek = thickArc(eye, 14 * unit, LINE, -55 * DEG, 55 * DEG);
const mouth = thickSeg(at([-81.5, 40.5]), at([-95.4, 27.6]), 1.4);
const stripe: Region = [curve(at([-46, 47]), at([12, 66]), -14), curve(at([12, 66]), at([-46, 47]), 8)];

// The sprig in the bill, white on the ground.
const sprig = [
  thickSeg(at([-86, 25]), at([-56, 7]), 2.4),
  thickSeg(at([-75.5, 18.7]), at([-77, 8]), LINE),
  thickSeg(at([-75.5, 18.7]), at([-67, 24]), LINE),
  thickSeg(at([-65, 12.4]), at([-64, 3]), LINE),
  thickSeg(at([-65, 12.4]), at([-57, 19]), LINE),
];

// The feather lines. Each wing has a column of scales beside the tail, a
// second rank, and long feathers that run out to the rim.
const tailLeft = seg(rim(101), neckRoot);
const tailRight = seg(rim(95), neckRoot);
const scalesLeft = curve(rim(106.5), along(underLeft, .86), -2);
const rankLeft = curve(rim(112), along(underLeft, .72), -3);
const scalesRight = curve(rim(84), along(breastTop, .6), 2);
const rankRight = curve(rim(72), along(underRight, .5), 3);
const rungs = (from: Piece, to: Piece, places: readonly number[], bow: number): Piece[] =>
  places.map((t) => curve(along(from, t), along(to, t), bow));
const lines: Piece[] = [
  seg(wingTip, rim(156)),
  tailLeft, tailRight, scalesLeft, rankLeft, scalesRight, rankRight,
  ...rungs(scalesLeft, tailLeft, [.18, .34, .5, .66, .82], 4),
  ...rungs(rankLeft, scalesLeft, [.26, .42, .58, .74, .9], 4),
  ...[118.5, 124, 129.5, 135, 140.5, 146, 151].map((angle, i) => curve(rim(angle), along(rankLeft, .16 + i * .125), 3)),
  ...rungs(tailRight, scalesRight, [.18, .34, .5, .66, .82], 4),
  ...rungs(scalesRight, rankRight, [.2, .4, .6, .8], 3),
  ...[41.5, 46.8, 52.1, 57.4, 62.7, 68].map((angle, i) => curve(along(rankRight, .9 - i * .14), rim(angle), 3)),
];
const feathers = lines.map((line) => stroke(line));
const breastLine = stroke(breastTop);

const within = (regions: Region[], p: V): boolean => regions.some((region) => inside(region, p));

/** Whether a point of the bird at the top is one of its own: true for black, false for white, undefined off the bird. */
function bird(p: V): boolean | undefined {
  const fromEye = vlen(vsub(p, eye));
  if (fromEye < pupil || (fromEye > eyeWhite && fromEye < eyeRing)) return true;
  if (inside(breastLine, p)) return true;
  if (fromEye < head || inside(neck, p) || inside(bill, p)) return inside(cheek, p) || inside(mouth, p) || inside(stripe, p);

  return undefined;
}

const turns = [0, 1, 2];
const ink = carveWhere(
  [
    ...disc([0, 0], R), ...disc([0, 0], R - RIM), ...ground,
    ...turns.flatMap((k) =>
      [
        neck, bill, disc(eye, head), disc(eye, eyeRing), disc(eye, eyeWhite), disc(eye, pupil),
        cheek, mouth, stripe, breastLine, ...sprig, ...feathers,
      ].flat().map((piece) => rotated(piece, k * THIRD)),
    ),
  ],
  (p) => {
    if (vlen(p) >= R) return false;
    if (vlen(p) > R - RIM) return true;
    const places = turns.map((k) => turned(p, -k * THIRD));
    for (const place of places) {
      const own = bird(place);
      if (own !== undefined) return own;
    }
    if (inside(ground, p)) return !places.some((place) => within(sprig, place));

    return places.some((place) => within(feathers, place));
  },
);

export function kokumochiMitsuZuruBuild(c: Builder): void {
  c.precision(3);
  c.group(() => c.fill(motif, toPath(ink, { k: 1 }), "evenodd"));
}
