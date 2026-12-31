// Three split cloves joined in outline, 三つ割り陰合わせ丁子, measured in the 1892 crest book, NDL 780550, frame 12.
// The three printed cloves were laid over one another, a third of a turn apart, and the middle of their lines was read.
// Crop pixels, the middle of the crest at (0, 0), y up. One clove is drawn, with its cap at the top, and the other two are its turns.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, carve, circleCircle, disc, lineCircle, mirrored, nearest, onCircle, pieceEnd, pieceStart, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

/** The printed line's width, and the middle of the line round the crest. */
const LINE = 4.4;
const RIM = 147.4;
const k = R / (RIM + LINE / 2);

const arc = (circle: Circle, from: V, to: V): Piece => arcA(circle.c, circle.r, Math.atan2(from[1] - circle.c[1], from[0] - circle.c[0]), Math.atan2(to[1] - circle.c[1], to[0] - circle.c[0]));
const ink = (piece: Piece): Region[] => [
  piece.t === "L" ? thickSeg(piece.a, piece.b, LINE) : thickArc(piece.c, piece.r, LINE, Math.min(piece.a0, piece.a1), Math.max(piece.a0, piece.a1)),
  disc(pieceStart(piece), LINE / 2), disc(pieceEnd(piece), LINE / 2),
];

/** The cap stands on the rim, a circle struck from just outside it. */
const CAP: Circle = { c: [0, 150.5], r: 58 };
const capEnd = nearest(circleCircle(CAP.c, CAP.r, [0, 0], RIM), [56, 136]);

/** Two neighbouring buds touch on the line between their cloves, 38 from the middle, and the foot of the bud is struck through both places. */
const touch = onCircle([0, 0], 38, 30 * DEG);
const FOOT: Circle = { c: [0, 76], r: 76 * Math.cos(30 * DEG) };
const SHOULDER: Circle = { c: [touch[0] - 32 * Math.sin(30 * DEG), touch[1] + 32 * Math.cos(30 * DEG)], r: 32 };
const widest: V = [SHOULDER.c[0] + SHOULDER.r, SHOULDER.c[1]];
const SIDE: Circle = { c: [widest[0] - 105, widest[1]], r: 105 };
const budTop = nearest(circleCircle(SIDE.c, SIDE.r, CAP.c, CAP.r), [33, 102]);

/** The side petals of two cloves meet 108 from the middle, and one line runs on from there to the rim. */
const meet = onCircle([0, 0], 108, 30 * DEG);
const petalEnd = nearest(lineCircle([0, 70], [1, 70], SIDE.c, SIDE.r), [46, 70]);
const petal = bowedArc(meet, petalEnd, 5);

/** The petal's short line runs from the cap, on the way out from the middle of the cap's circle. */
const tick: V = [74, 102];
const tickRoot = onCircle(CAP.c, CAP.r, Math.atan2(tick[1] - CAP.c[1], tick[0] - CAP.c[0]));

const right: Piece[] = [arc(SHOULDER, touch, widest), arc(SIDE, widest, budTop), petal, { t: "L", a: tickRoot, b: tick }];
const clove: Region[] = carve([
  ...[arc(CAP, [-capEnd[0], capEnd[1]], capEnd), arc(FOOT, [-touch[0], touch[1]], touch), ...right, ...right.map(mirrored)].flatMap(ink),
  ...ink({ t: "L", a: [0, CAP.c[1] - CAP.r], b: [0, 61] }), ...ink({ t: "L", a: meet, b: onCircle([0, 0], RIM, 30 * DEG) }),
], []);

export function mitsuwariKageAwaseChojiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("clove", toPath([disc([0, 0], RIM + LINE / 2), disc([0, 0], RIM - LINE / 2)].map(clockwiseOutline), { k }), "evenodd");
  for (const turn of [0, 120, 240]) c.group(() => c.fill("clove", toPath(clove.map(clockwiseOutline), { k, turn }), "evenodd"));
}
