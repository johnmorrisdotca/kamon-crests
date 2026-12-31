// 五三桐, measured in the 1891 crest book (伊呂波分紋帳大全, NDL 780551), frame 39: three leaves under a round joint, and three
// flower spikes, each a stalk under a three-lobed bud with scalloped flowers filled in on both sides of it.
//
// Units: the crest's middle at (0, 0), y up, the layout circle at 100; one unit is 1.73 pixels of the frame. The right half is
// built, on the mean of the print's two halves, and the left half is its mirror.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, carve, carveWhere, inside, mirrored, onCircle, onPage, seg, thickArc, thickSeg, toPath, touch, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const at = (x: number, y: number, r: number): Circle => ({ c: [x, y], r });
const whole = (circle: Circle): Piece => arcA(circle.c, circle.r, 0, 360 * DEG);
const grown = (circle: Circle, by: number): Circle => ({ c: circle.c, r: circle.r + by });
const flip = (circle: Circle): Circle => at(-circle.c[0], circle.c[1], circle.r);
const both = (circle: Circle): Circle[] => circle.c[0] === 0 ? [circle] : [circle, flip(circle)];
const within = (circle: Circle, p: V, grow = 0): boolean => vdist(circle.c, p) < circle.r + grow;
/** The width of every white line, and of the white where one part lies over another. */
const LINE = 2;

const JOINT = at(0, 10, 8);

/** The middle leaf: its long upper edge, the round it runs into, and its two lobes and tip. */
const EDGE = at(-13, -48, 54);
const MIDDLE = [at(24, -48, 17), at(20.5, -67.5, 15), at(0, -76, 16), at(0, -58, 24)];
const middleLeaf = (p: V, grow = 0): boolean => {
  const q: V = [Math.abs(p[0]), p[1]];

  return (q[1] >= EDGE.c[1] && within(EDGE, q, grow)) || MIDDLE.some((circle) => within(circle, q, grow));
};
const middleEdges = (grow = 0): Piece[] => [EDGE, ...MIDDLE].flatMap(both).map((circle) => whole(grown(circle, grow)));

/** The right leaf: a round body with three lobes, under one long edge from the joint that touches the body. */
const BODY = at(56, -7, 29);
const TOP: Circle = { c: [41, -36.5], r: BODY.r + vdist([41, -36.5], BODY.c) };
const SIDE = [BODY, at(74.5, -17.5, 14.5), at(67, -37, 14.5), at(49, -38, 14)];
const meets = touch(TOP, BODY);
const sideLeaf = (p: V, grow = 0): boolean =>
  SIDE.some((circle) => within(circle, p, grow)) || (within(TOP, p, grow) && p[0] > 0 && p[1] > -30 && (meets[0] - TOP.c[0]) * (p[1] - TOP.c[1]) - (meets[1] - TOP.c[1]) * (p[0] - TOP.c[0]) >= 0);
const sideEdges = (grow = 0): Piece[] => [TOP, ...SIDE].map((circle) => whole(grown(circle, grow)));

/** A white line bowed from one point to another. */
const line = (a: V, b: V, bow: number): Region => {
  const piece = bowedArc(a, b, bow);

  return piece.t === "L" ? thickSeg(piece.a, piece.b, LINE) : thickArc(piece.c, piece.r, LINE, Math.min(piece.a0, piece.a1), Math.max(piece.a0, piece.a1));
};

const MIDDLE_VEINS: [V, V, number][] = [[[0, -5], [33, -52], 8], [[0, -16], [25.7, -62.5], 5.5], [[0, -30], [19, -72], 4], [[0, -48], [8.8, -75.5], 2.5]];
const RIB: [V, V, number] = [[6, 9.5], [75, -32], 5];
/** The point of the rib a share of the way along it. */
const onRib = (share: number): V => {
  const rib = bowedArc(...RIB);

  return rib.t === "A" ? onCircle(rib.c, rib.r, rib.a0 + (rib.a1 - rib.a0) * share) : RIB[0];
};
const SIDE_VEINS: [V, V, number][] = [
  [onRib(0.13), [69, 10], 7], [onRib(0.29), [76, -4], 7], [onRib(0.46), [81, -21], 6],
  [onRib(0.71), [67, -40], 1.5], [onRib(0.6), [57.5, -41], -3], [onRib(0.46), [49, -40], -2.5], [onRib(0.29), [26, -16], 1], [onRib(0.13), [14, -8], 1],
];

/** A flower spike about its own axis: the bud's head and shoulder, the stalk's white line, and the scallops down one side. */
interface Spike {
  x: number;
  bud: Circle[];
  /** The circle of the white line over the topmost flower, a line's half width outside it: it runs down into the line beside the stalk. */
  turn: Circle;
  flowers: Circle[];
  /** What fills the flowers in, behind the scallops. */
  fill: Circle[];
  /** Where a white line parts the upper flower from the lower. */
  part?: [V, V, number];
}
const TALL: Spike = {
  x: 0, bud: [at(0, 84.8, 7), at(8.5, 79, 6)], turn: at(13, 67, 9.8),
  flowers: [at(13, 67, 8.8), at(20.5, 61, 7), at(21.5, 53, 7), at(22.5, 43, 7), at(24, 34.5, 7), at(24, 26, 7)],
  fill: [at(12, 58, 11), at(13, 40, 12), at(12, 26, 12)], part: [[3, 42], [30, 47.5], 5],
};
const SHORT: Spike = {
  x: 55, bud: [at(0, 58, 5), at(7.6, 50.5, 5)], turn: at(9.8, 42, 7.2),
  flowers: [at(9.8, 42, 6.2), at(14, 34.5, 6.5), at(16.5, 26.5, 6.5), at(17, 19, 6.5)], fill: [at(0, 52, 5), at(8, 30, 9), at(8, 20, 10)],
};
const spike = (one: Spike, p: V, grow = 0): boolean => {
  const q: V = [Math.abs(p[0] - one.x), p[1]];

  return [...one.bud, ...one.flowers, ...one.fill].some((circle) => within(circle, q, grow)) || (q[0] < one.turn.c[0] - one.turn.r && q[1] < one.bud[0].c[1] && q[1] > 8);
};
const spikeEdges = (one: Spike, grow = 0): Piece[] => [
  ...[1, -1].map((side) => one.x + side * (one.turn.c[0] - one.turn.r)).map((x) => seg([x, 0], [x, 100])),
  ...[...one.bud, ...one.flowers, ...one.fill].flatMap(both).map((circle) => whole(grown(at(circle.c[0] + one.x, circle.c[1], circle.r), grow))),
];
/** A spike's white lines, on both sides of its stalk. */
const spikeLines = (one: Spike): Region[] =>
  [1, -1].flatMap((side) => {
    const { c, r } = one.turn;
    const on = (p: V): V => [one.x + side * p[0], p[1]];
    const centre = on(c);
    const from = side === 1 ? 45 : 0;
    const to = side === 1 ? 180 : 135;

    return [
      thickArc(centre, r, LINE, from * DEG, to * DEG),
      thickSeg(on([c[0] - r, c[1]]), on([c[0] - r, 0]), LINE),
      ...(one.part ? [line(on(one.part[0]), on(one.part[1]), side * one.part[2])] : []),
    ];
  });

const clear = (p: V): boolean => !within(JOINT, p, LINE);
const gap = whole(grown(JOINT, LINE));

const leaf = carve(carveWhere([...middleEdges(), gap, seg([-60, EDGE.c[1]], [60, EDGE.c[1]])], (p) => clear(p) && middleLeaf(p)), [
  thickSeg([0, 10], [0, -79], LINE),
  ...MIDDLE_VEINS.flatMap(([a, b, bow]) => [line(a, b, bow), line([-a[0], a[1]], [-b[0], b[1]], -bow)]),
]);
const right = carve(carveWhere([...sideEdges(), ...middleEdges(LINE), gap], (p) => clear(p) && sideLeaf(p) && !middleLeaf(p, LINE)), [RIB, ...SIDE_VEINS].map(([a, b, bow]) => line(a, b, bow)));
const tall = carve(carveWhere([...spikeEdges(TALL), ...sideEdges(LINE), ...sideEdges(LINE).map(mirrored), gap], (p) => clear(p) && spike(TALL, p) && !sideLeaf([Math.abs(p[0]), p[1]], LINE) && !middleLeaf(p, LINE)), spikeLines(TALL));
const short = carve(carveWhere([...spikeEdges(SHORT), ...sideEdges(LINE), ...spikeEdges(TALL, LINE)], (p) => spike(SHORT, p) && !sideLeaf(p, LINE) && !spike(TALL, p, LINE)), spikeLines(SHORT));

const onAxis = (loop: Region): boolean => inside(loop, [0, 50]);

export function gosanNoKiriBuild(c: Builder): void {
  const here: Placing = { k: R / 100 };
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideLine(onPage([0, 100], here), onPage([0, -100], here));
  c.group(() => {
    // The stalk with its bud, then the flowers: the white lines part them all the way.
    c.fill("paulownia", toPath(tall.filter(onAxis), here));
    c.fill("paulownia", toPath(tall.filter((loop) => !onAxis(loop)), here));
    c.fill("paulownia", toPath([[whole(JOINT)]], here));
    c.fill("paulownia", toPath(leaf, here));
  });
  for (const one of [here, { ...here, mirror: true }]) c.group(() => {
    c.fill("paulownia", toPath(short, one));
    c.fill("paulownia", toPath(right, one));
  });
}
