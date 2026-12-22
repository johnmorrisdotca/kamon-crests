import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, circleThrough, disc, mirrored, onCircle, reversedRun, rotated, seg, shortArc, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const origin: V = [0, 0];

export const hanagataSuhamaBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  const crown = [disc([0, 59], 33), disc([-29, 48], 23), disc([29, 48], 23)];
  c.fill("sandbar", toPath([disc(origin, 48)], { k: 1 }));
  for (const turn of [0, 120, 240]) c.fill("sandbar", toPath(crown, { k: 1, turn }));
};

/** One white cut between two rules, from the hub's shoulder to the inside of the rim. */
const ribCut = (): Region => {
  const hub = { c: origin, r: 25 };
  const rim = { c: origin, r: 91 };
  const point = (x: number, radius: number): V => [x, Math.sqrt(radius * radius - x * x)];
  const footLeft = point(1, hub.r);
  const footRight = point(2.8, hub.r);
  const tipLeft = point(2.6, rim.r);
  const tipRight = point(8.5, rim.r);

  return [
    seg(footLeft, tipLeft),
    shortArc(rim, tipLeft, tipRight),
    seg(tipRight, footRight),
    shortArc(hub, footRight, footLeft),
  ];
};

export const suhamaKirikuchiBuild = (c: Builder): void => {
  const right = ribCut();
  const pair = [right, right.map(mirrored)];
  const ribs = Array.from({ length: 12 }, (_, i) => (15 + i * 30) * DEG)
    .flatMap((angle) => pair.map((cut) => cut.map((edge) => rotated(edge, angle))));

  c.guideCircle(C0, R);
  c.fill("sandbar", toPath([disc(origin, R), disc(origin, 22), ...ribs], { k: 1 }), "evenodd");
};

// 花州浜 from frame 45: a five-petalled sandbar in a thin ring, the same both ways about the upright. Each piece of the right
// half's outline is an arc of a whole-number radius through two points read from the cell, or a ruled line; each slit between
// two petals ends in a round knob, a half circle of KNOB. The left half is the right half mirrored.
const KNOB = 4.5;
const curve = (from: V, to: V, radius: number, centreSide: V): Piece => shortArc(circleThrough(from, to, radius, centreSide), from, to);
const knob = (c: V, from: number, to: number): Piece => arcA(c, KNOB, from * DEG, to * DEG);
/** The knobs' centres: between the top and side petals, between the side and lower petals, and on the upright at the bottom. */
const KNOB_TOP: V = [26.3, 22.4];
const KNOB_SIDE: V = [28.6, -25.9];
const KNOB_BOTTOM: V = [0, -44.3];
/** The bottom slit's walls stand WALL either side of the upright, and meet its knob at FOOT degrees. */
const WALL = 2.15;
const FOOT = Math.atan2(-Math.sqrt(KNOB * KNOB - WALL * WALL), WALL) / DEG;
const onKnob = (c: V, deg: number): V => onCircle(c, KNOB, deg * DEG);

const hanaRight: Piece[] = [
  // The top petal: a pointed tip between two hollow flanks, its shoulder, and its side running in to the first slit.
  curve([0, 79.8], [7.6, 72.6], 17, [15, 88]),
  seg([7.6, 72.6], [16.8, 67.4]),
  curve([16.8, 67.4], [31.2, 58.7], 51, [-2, 20]),
  curve([31.2, 58.7], [38.5, 45.8], 17, [22, 45]),
  curve([38.5, 45.8], [36.6, 36.5], 30, [9, 47]),
  curve([36.6, 36.5], onKnob(KNOB_TOP, 142), 90, [86, -39]),
  knob(KNOB_TOP, 142, 322),
  // The side petal: a rounded shoulder, a long edge out to its point, and back in to the second slit.
  curve(onKnob(KNOB_TOP, 322), [46.3, 33.7], 18, [47, 16]),
  curve([46.3, 33.7], [58.1, 28.3], 35, [38, 0]),
  seg([58.1, 28.3], [80.1, 12.6]),
  curve([80.1, 12.6], [73, -5.1], 42, [115, -11]),
  seg([73, -5.1], [68.9, -22.4]),
  curve([68.9, -22.4], [55.6, -29.5], 19, [54, -11]),
  curve([55.6, -29.5], [46, -28.15], 12, [52, -18]),
  seg([46, -28.15], [38, -23.4]),
  curve([38, -23.4], onKnob(KNOB_SIDE, 90), 18, [30, -39]),
  knob(KNOB_SIDE, 90, 270),
  // The lower petal: out from the slit to its shoulder, down to its corner, and along its foot to the slit at the bottom.
  curve(onKnob(KNOB_SIDE, 270), [47.5, -34.5], 42, [29, -72]),
  curve([47.5, -34.5], [50.8, -42.6], 12, [39, -43]),
  curve([50.8, -42.6], [45.9, -68], 49, [2, -46]),
  seg([45.9, -68], [44.4, -73.8]),
  curve([44.4, -73.8], [7.3, -69], 64, [34, -11]),
  curve([7.3, -69], [WALL, -62], 12, [14, -59]),
  seg([WALL, -62], onKnob(KNOB_BOTTOM, FOOT)),
];
// The bottom slit's knob stands on the upright, so it is one arc across both halves.
const hanaSuhama: Region = [...hanaRight, knob(KNOB_BOTTOM, FOOT, 180 - FOOT), ...reversedRun(hanaRight.map(mirrored))];

export const hanaSuhamaBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin");
  c.fill("sandbar", toPath([hanaSuhama], { k: 1 }));
};
