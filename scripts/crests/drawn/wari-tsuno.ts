// Two antlers that make one circle, from frame 28 of the 1891 crest book. The right one is built and the left is its mirror.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, bowedArc, carve, circleCircle, lineCircle, nearest, onCircle, seg, shortArc, thickArc, thickSeg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const WHITE = 2;
const HALF = WHITE / 2;
/** The knob at the foot, struck about the lowest point of the rim. */
const KNOB: Circle = { c: [0, -R], r: 17.5 };
/** The inside of the beam: the space between this circle and the rim thins out all the way to the top. */
const BEAM: Circle = { c: [0, 15], r: 78.5 };
/** The back of the tine, which meets the beam at the foot of the opening. */
const TINE: Circle = { c: [137, 13], r: 101 };
const CROOK = 4;
const NOTCH: V = [HALF, -73.5];
/** The front of the tine, and the smaller circle that carries it on to the tip. */
const FRONT: Circle = { c: [125.5, -6], r: 110 };
const SHOULDER = 66;

const curve = (a: V, b: V, bow: number): Region => {
  const arc = bowedArc(a, b, bow);
  if (arc.t !== "A") return thickSeg(a, b, WHITE);

  return thickArc(arc.c, arc.r, WHITE, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
};
const tick = ([x, y]: V, [dx, dy]: V): Region => thickSeg([x - dx * 0.4, y - dy * 0.4], [x + dx, y + dy], WHITE);

/** Where a circle stands at one height, on the side towards `x`. */
const at = ({ c, r }: Circle, y: number, x: number): V => nearest(lineCircle([-R, y], [R, y], c, r), [x, y]);

const antler = (): Region[] => {
  const rim: Circle = { c: [0, 0], r: R };
  const [top, foot] = [R, -R].map((y): V => [HALF, Math.sign(y) * Math.sqrt(R ** 2 - HALF ** 2)]);
  const [corner, turn] = [-57.5, 33].map((y) => at(FRONT, y, 0));
  const shoulder: Circle = { c: vadd(turn, vmul(vsub(FRONT.c, turn), SHOULDER / FRONT.r)), r: SHOULDER };
  const tip = nearest(circleCircle(shoulder.c, shoulder.r, TINE.c, TINE.r), [52, 67]);
  const crook: Circle = { c: nearest(circleCircle(BEAM.c, BEAM.r - CROOK, TINE.c, TINE.r - CROOK), [53, -37]), r: CROOK };
  const [onTine, onBeam] = [TINE, BEAM].map(({ c, r }) => vadd(c, vmul(vsub(crook.c, c), r / (r - CROOK))));
  const beamTop: V = [HALF, BEAM.c[1] + Math.sqrt(BEAM.r ** 2 - HALF ** 2)];
  const face: Region = [
    arcTo(rim, top, foot, false),
    seg(foot, NOTCH),
    bowedArc(NOTCH, corner, 1),
    shortArc(FRONT, corner, turn),
    shortArc(shoulder, turn, tip),
    shortArc(TINE, tip, onTine),
    shortArc(crook, onTine, onBeam),
    arcTo(BEAM, onBeam, beamTop, true),
    seg(beamTop, top),
  ];
  const cuts: Region[] = [
    thickArc(KNOB.c, KNOB.r, WHITE, 0, Math.PI),
    ...([[25, 53, -67, -4], [39, 42, -66, -2.5], [54, 31, -66, -1.5], [69, 19, -67.5, -1]] as const).map(([angle, x, y, bow]) => curve(onCircle(KNOB.c, KNOB.r, angle * DEG), [x, y], bow)),
    curve([47.5, -48.5], [60.5, -47.5], -1),
    curve([48.5, -55], [60.5, -54], -1),
    ...[39.5, 32.5, 25.5, 18.5].map((y) => tick(at(rim, y, R), [-7.5, 0])),
    ...[-26.5, -31, -35.5, -40].map((angle) => tick(onCircle([0, 0], R, angle * DEG), [-6, 4.8])),
    ...[1, -7, -15, -23].map((y) => tick(at(BEAM, y, R), [7.5, 0])),
    ...[36, 29, 22, 15].map((y) => tick(at(TINE, y, 0), [-7, 3])),
    ...[-18, -25, -32, -39].map((y) => tick(at(FRONT, y, 0), [6.5, 4])),
  ];

  return carve([face], cuts);
};

export const wariTsunoBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const right = antler();
  c.fill("horn", toPath(right, { k: 1 }), "evenodd");
  c.fill("horn", toPath(right, { k: 1, mirror: true }), "evenodd");
};
