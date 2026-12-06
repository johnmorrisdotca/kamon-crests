// The chrysanthemum clematis, 菊鉄線, struck from its cell in the 1892 crest book (frame 34, left page, row 4, third column from
// the right): six round petals, each ending in a small point, round a chrysanthemum of twelve petals and a disc, every printed line
// a white line.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. A petal is a circle of PETAL about a point on the
// circle of HUB, its point two small circles of FLANK, each touching the petal's circle from outside and passing through the tip on
// the layout circle. The chrysanthemum's petals lie between lines ruled half a white line inside the twelfths, each ending in a cap
// that touches both lines; the white round the flower is the caps grown by a white line. One petal of the clematis and the two
// chrysanthemum petals in its sixth are drawn, then stepped round six times, clockwise.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carveWhere, circleCircle, disc, nearest, rotated, seg, toPath, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const SIXTHS = [0, 60, 120, 180, 240, 300];
/** A white line is this wide, the printed line's middle down its middle. */
const GAP = 2.5;
const H = GAP / 2;

/** The petal's tip stands on the layout circle; its round is a circle of PETAL about a point HUB out; its point's sides are FLANK. */
const TIP: V = [0, 96];
const HUB = 56;
const PETAL = 37;
const FLANK = 5;
/** The chrysanthemum: its disc, the circle its petals start from, and each petal's cap. */
const DISC = 6;
const BASE = DISC + GAP;
const CAP = 7.5;
const HALF = 15 * DEG;
const CAP_AT = (CAP + H) / Math.sin(HALF);

const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const turnedBy = (p: V, deg: number): V => {
  const [s, c] = [Math.sin(deg * DEG), Math.cos(deg * DEG)];

  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c];
};

/** The upright petal's round, and the circles of its point: each touches the round from outside and passes through the tip. */
const round: Circle = { c: [0, HUB], r: PETAL };
const flankRight: Circle = { c: nearest(circleCircle(round.c, PETAL + FLANK, TIP, FLANK), [6, 98]), r: FLANK };
const flankLeft: Circle = { c: [-flankRight.c[0], flankRight.c[1]], r: FLANK };
const touch = vadd(round.c, vmul(vsub(flankRight.c, round.c), PETAL / vdist(flankRight.c, round.c)));
const inCircle = (c: Circle, p: V): boolean => vdist(c.c, p) < c.r;
const inPoint = (p: V): boolean => Math.abs(p[0]) < touch[0] && p[1] > touch[1] - 1 && p[1] < TIP[1] && !inCircle(round, p) && !inCircle(flankRight, p) && !inCircle(flankLeft, p);

/** The chrysanthemum's caps, upright and turned by twelfths, and the white round the flower: the caps grown by a white line, and the disc inside their centres. */
const caps: Circle[] = Array.from({ length: 12 }, (_, i) => ({ c: at(CAP_AT, i * 30), r: CAP }));
const inFlower = (p: V): boolean => Math.hypot(p[0], p[1]) < CAP_AT || caps.some((cap) => vdist(cap.c, p) < CAP + GAP);
/** A chrysanthemum petal at `deg` clockwise from the top: between lines half a white line inside its twelfth, out from the base, up to its cap. */
const inPetal = (p: V, deg: number): boolean => {
  const [x, y] = turnedBy(p, deg);
  const across = Math.abs(x) * Math.cos(HALF) - y * Math.sin(HALF);
  const shoulder = CAP_AT - CAP * Math.sin(HALF);

  return across <= -H && Math.hypot(x, y) > BASE && (y <= shoulder || vdist([x, y], [0, CAP_AT]) < CAP);
};
/** A petal's sides, ruled full length, parallel to the twelfth's edges and half a white line inside them. */
const petalSides = (deg: number): Piece[] =>
  [-1, 1].map((side) => {
    const edge = at(1, deg + side * 15);
    const off = vmul(turnedBy([side * Math.cos(HALF), -Math.sin(HALF)], -deg), -H);

    return seg(vadd(off, vmul(edge, -240)), vadd(off, vmul(edge, 240)));
  });

const outlines: Piece[] = [
  ...disc(round.c, PETAL),
  ...disc(flankRight.c, FLANK),
  ...disc(flankLeft.c, FLANK),
  ...disc([0, 0], CAP_AT),
  ...disc([0, 0], BASE),
  ...caps.flatMap((cap) => disc(cap.c, CAP + GAP)),
  ...[0, 30].flatMap((deg) => [...disc(at(CAP_AT, deg), CAP), ...petalSides(deg)]),
];
/** The upright petal and its point, less the white round the flower. */
const petal = carveWhere(outlines, (p) => (inCircle(round, p) || inPoint(p)) && !inFlower(p));
/** The chrysanthemum petals at the top and a twelfth clockwise. */
const flower = carveWhere(outlines, (p) => inPetal(p, 0) || inPetal(p, 30));
const turned = (regions: Region[], turn: number): Region[] => regions.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG)));

/** Strikes the layout, inks the disc, then the upright petal and the two chrysanthemum petals in its sixth, and steps them round, clockwise. */
export const kikuTessenBuild = (c: Builder): void => {
  c.guideCircle(C0, TIP[1]);
  c.guideCircle(C0, HUB);
  c.guideCircle(C0, CAP_AT);
  c.guideCircle(C0, BASE);
  c.guideCircle(C0, DISC);
  c.fill("chrysanthemum", toPath([disc([0, 0], DISC)], PLACING));
  for (const turn of SIXTHS) {
    c.fill("clematis", toPath(turned(petal, turn), PLACING));
    c.fill("chrysanthemum", toPath(turned(flower, turn), PLACING));
  }
};
