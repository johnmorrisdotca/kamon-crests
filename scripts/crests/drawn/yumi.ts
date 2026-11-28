import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, lineLine, mirrored, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));

export const itsutsuYumiBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  c.guideSpokes(5, 0, R);
  const bow = polygon([[0, 0], [-11, 17], [-17, 43], [-16, 63], [-10, 76], [0, 91],
    [-4, 73], [-9, 61], [-10, 44], [-7, 20]]);
  const upperMark = polygon([[-13.4, 59], [-10.2, 59], [-10.3, 62], [-13.3, 62]]);
  const lowerMark = polygon([[-13.3, 46], [-11, 46], [-11, 49], [-13.5, 49]]);
  const thread = thickSeg([0, 0], [0, 88], 2.2);
  for (const turn of [0, 72, 144, 216, 288]) {
    c.fill("bow", toPath([bow, upperMark, lowerMark], { k: 1, turn }), "evenodd");
    c.fill("bow", toPath([thread], { k: 1, turn }));
  }
};

/** The arc from `a` through `m` to `b`, its circle struck through the three. */
const arcVia = (a: V, m: V, b: V): Piece => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const turn = (p: V, q: V): V => [p[0] - (q[1] - p[1]), p[1] + (q[0] - p[0])];
  const centre = lineLine(mid(a, m), turn(mid(a, m), m), mid(m, b), turn(mid(m, b), b));
  const cross = (m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0]);
  return arcTo({ c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) }, a, b, cross > 0);
};

/**
 * 違い弓 (frame 42, right r1c1): two bows crossed, mirror images, the one from the upper left in front. Each stave is a band about
 * 25 across between the outer edges of its lines, running level from its upper tip, running straight down through the crossing and hooked
 * straight down at its lower tip, both tips cut blunt; the string is a straight line 7 wide, the book's line weight. In the book's
 * pixels from the middle of the crossing, for the front bow.
 */
const STAVE: [V, V, V][] = [
  [[-125, 113], [-70, 110], [-30, 80]],
  [[80, -16], [102, -36], [109, -75]],
  [[97, -109], [90, -70], [74, -45]],
  [[-30, 45.5], [-80, 84.5], [-112, 92]],
];
const STRING: [V, V, number] = [[-123, 111], [103, -104], 7];
const BOW_PARTING = 2.5;

export const chigaiYumiBuild = (c: Builder): void => {
  const [a, hook, d, f] = STAVE.map(([p, m, q]) => arcVia(p, m, q));
  // Through the crossing the stave's edges run straight.
  const front: Region = [a, seg([-30, 80], [80, -16]), hook, seg([109, -75], [109, -109]), seg([109, -109], [97, -109]), d, seg([74, -45], [-30, 45.5]), f, seg([-112, 92], [-125, 113])];
  const string = thickSeg(...STRING);
  const flip = (region: Region): Region => reversedRun(region.map(mirrored));
  const edge = (piece: Piece): Region => (piece.t === "A" ? thickArc(piece.c, piece.r, 2 * BOW_PARTING, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, 2 * BOW_PARTING));
  const over = [front, ...front.map(edge), thickSeg(STRING[0], STRING[1], STRING[2] + 2 * BOW_PARTING)];
  const placing = { k: R / 170 };
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill("bow", toPath(carve([flip(front)], over), placing));
    c.fill("bow", toPath(carve([flip(string)], over), placing));
  });
  c.group(() => {
    c.fill("bow", toPath([front], placing));
    c.fill("bow", toPath([string], placing));
  });
};
