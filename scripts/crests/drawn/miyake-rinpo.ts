// The faceted dharma wheel of the Miyake name, from frame 13 of the 1892 crest book: eight spokes cut like gems, a broad ring
// with eight round holes, and twenty-four pointed teeth. Every number is a distance from the hub's centre, y up, for the
// spoke and the teeth at the top.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleThrough, disc, lineCircle, lineLine, nearest, rotated, seg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const LINE = 2;
const HUB = 11.5;
const RING = { inner: 58, outer: 76, hole: 4.5, holeAt: 67 };
/** One side of a spoke, from the hub out to its widest point and in again to the ring, and the two points its facets run to on the axis. */
const SPOKE = { root: [3.8, 12] as V, widest: [12, 36] as V, end: [8, 57] as V, near: 28, far: 44.5 };
const SIDE = 14;
const LARGE = { foot: 7, shoulder: [13, 86.5] as V, tip: R };
const SMALL = { foot: 5.8, shoulder: [8, 84.5] as V, tip: 91, at: 16 };

type Rule = [V, V];
const mirror = ([x, y]: V): V => [-x, y];
const ring = (r: number): Circle => ({ c: [0, 0], r });
/** A ruled line moved half a white line to its left. */
const beside = ([p, q]: Rule): Rule => {
  const d = vunit(vsub(q, p));
  const off = vmul([-d[1], d[0]], LINE / 2);

  return [vadd(p, off), vadd(q, off)];
};
const meet = (a: Rule, b: Rule): V => lineLine(...a, ...b);
const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));

/** The six facets of the spoke at the top. */
const spoke = (): Region[] => {
  const { root, widest, end } = SPOKE;
  const near: V = [0, SPOKE.near];
  const far: V = [0, SPOKE.far];
  const inner = ring(HUB + LINE / 2);
  const outer = ring(RING.inner - LINE / 2);
  const ridge: Rule = [[LINE / 2, 0], [LINE / 2, R]];
  const on = (rule: Rule, circle: Circle): V => nearest(lineCircle(...rule, circle.c, circle.r), [0, circle.r]);
  const lower: Rule = [root, widest];
  const upper: Rule = [widest, end];
  const [low, high] = [beside([widest, near]), beside([far, widest])];
  const lowSide: Region = [
    seg(meet(low, ridge), on(ridge, inner)), arcTo(inner, on(ridge, inner), on(lower, inner), false),
    seg(on(lower, inner), meet(low, lower)), seg(meet(low, lower), meet(low, ridge)),
  ];
  const highSide: Region = [
    seg(on(ridge, outer), meet(high, ridge)), seg(meet(high, ridge), meet(high, upper)),
    seg(meet(high, upper), on(upper, outer)), arcTo(outer, on(upper, outer), on(ridge, outer), true),
  ];
  const cross = (edge: Rule, y: number): Region => {
    const corner = meet(edge, [[0, y], [1, y]]);

    return polygon([mirror(corner), corner, meet(edge, [[0, 0], [0, 1]])]);
  };
  const flip = (region: Region): Region => region.map((p) => p.t === "L" ? seg(mirror(p.a), mirror(p.b)) : { ...p, a0: Math.PI - p.a0, a1: Math.PI - p.a1 });

  return [lowSide, flip(lowSide), highSide, flip(highSide), cross(beside([near, widest]), widest[1] - LINE / 2), cross(beside([widest, far]), widest[1] + LINE / 2)];
};

/** A tooth standing on the ring at the top: a narrow foot, sides struck hollow, and a ruled point. */
const tooth = ({ foot, shoulder, tip }: typeof LARGE): Region => {
  const base = ring(RING.outer + LINE / 2);
  const from: V = [foot, Math.sqrt(base.r ** 2 - foot ** 2)];
  const hollow = circleThrough(from, shoulder, SIDE, [R, base.r]);
  const other = { c: mirror(hollow.c), r: SIDE };

  return [
    arcTo(hollow, from, shoulder, false), seg(shoulder, [0, tip]), seg([0, tip], mirror(shoulder)),
    arcTo(other, mirror(shoulder), mirror(from), false), arcTo(base, mirror(from), from, false),
  ];
};

export const miyakeRinpoBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const eighths = Array.from({ length: 8 }, (_, i) => i * 45 * DEG);
  const turn = (region: Region, a: number): Region => region.map((piece) => rotated(piece, a));
  const holes = eighths.map((a) => turn(disc([0, RING.holeAt], RING.hole), a));
  const sector = [...spoke(), tooth(LARGE), turn(tooth(SMALL), SMALL.at * DEG), turn(tooth(SMALL), -SMALL.at * DEG)];
  c.fill("dharma-wheel", toPath([disc([0, 0], HUB - LINE / 2)], { k: 1 }));
  c.fill("dharma-wheel", toPath(carve([disc([0, 0], RING.outer - LINE / 2)], [disc([0, 0], RING.inner + LINE / 2), ...holes]), { k: 1 }), "evenodd");
  c.fill("dharma-wheel", toPath(eighths.flatMap((a) => sector.map((region) => turn(region, a))), { k: 1 }));
};
