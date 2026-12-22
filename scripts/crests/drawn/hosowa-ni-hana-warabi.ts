// 細ワ花ワらび, frame 15, right page.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleCircle, disc, mirrored, nearest, onCircle, reversedRun, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";

const RING = 9;
const LINE = 2;
const HEART = { white: 14.75, black: 12.75 };
const OUTER: Circle = { c: [-7, 44], r: 28.5 };
const INNER: Circle = { c: [2, 42.5], r: 27 };
const HEAD: Circle = { c: [-6.7, 63], r: 5.5 };
const PARTING = 1.2;
const FOOT = { outer: 149, inner: 131 };
const UPRIGHT = { half: 5.2, neck: 21.2, wide: 8.8, shoulder: 27.3, tip: 34 };
const LEVEL = { half: 3.1, neck: 26.8, wide: 8.7, shoulder: 32.7, tip: 39.7 };
const CUSP = { from: 16, to: 38, at: 27, reach: 74.8 };

/** Where the line from `p` touches `circle`, on the side of `hint`. */
const touching = (p: V, circle: Circle, hint: V): V => {
  const mid: V = [(p[0] + circle.c[0]) / 2, (p[1] + circle.c[1]) / 2];

  return nearest(circleCircle(circle.c, circle.r, mid, vdist(p, circle.c) / 2), hint);
};

/** Two upright fern loops of white fronds round a black heart, four white pointed bars, in a field cut back at four cusps, in a thin ring. */
export function hosowaNiHanaWarabiBuild(c: Builder): void {
  c.precision(3);
  const field = c.ring("ring-thin", 96, RING) - LINE;
  const heart: Circle = { c: [0, 0], r: HEART.white };
  const outerFoot = onCircle([0, 0], HEART.white, FOOT.outer * DEG);
  const innerFoot = onCircle([0, 0], HEART.white, FOOT.inner * DEG);
  const outerTouch = touching(outerFoot, OUTER, [-40, 30]);
  const innerTouch = touching(innerFoot, INNER, [-30, 30]);
  const crown: V = [-PARTING, OUTER.c[1] + Math.sqrt(OUTER.r ** 2 - (PARTING + OUTER.c[0]) ** 2)];
  const cheek: V = [HEAD.c[0] + HEAD.r, HEAD.c[1]];
  const notch = nearest(circleCircle(HEAD.c, HEAD.r, INNER.c, INNER.r), [-12, 65]);
  const frond: Region = [
    seg(outerFoot, outerTouch),
    arcTo(OUTER, outerTouch, crown, false),
    seg(crown, cheek),
    arcTo(HEAD, cheek, notch, false),
    arcTo(INNER, notch, innerTouch, true),
    seg(innerTouch, innerFoot),
    arcTo(heart, innerFoot, outerFoot, true),
  ];
  const bar = ({ half, neck, wide, shoulder, tip }: typeof UPRIGHT): Region => {
    const right: V[] = [[half, 0], [half, neck], [wide, shoulder], [0, tip]];
    const points = [...right, ...right.slice(0, 3).reverse().map(([x, y]): V => [-x, y])];

    return points.map((point, i) => seg(point, points[(i + 1) % points.length]));
  };
  const upright = bar(UPRIGHT);
  const level = bar(LEVEL).map((piece) => (piece.t === "L" ? seg([piece.a[1], piece.a[0]], [piece.b[1], piece.b[0]]) : piece));
  const cuspPoints: V[] = [onCircle([0, 0], field + LINE, CUSP.to * DEG), onCircle([0, 0], CUSP.reach, CUSP.at * DEG), onCircle([0, 0], field + LINE, CUSP.from * DEG)];
  const cusp: Region = [seg(cuspPoints[0], cuspPoints[1]), seg(cuspPoints[1], cuspPoints[2]), arcTo({ c: [0, 0], r: field + LINE }, cuspPoints[2], cuspPoints[0], true)];
  const mirror = (loop: Region): Region => reversedRun(loop.map(mirrored));
  const flip = (loop: Region): Region => reversedRun(loop.map((piece) => (piece.t === "L" ? seg([piece.a[0], -piece.a[1]], [piece.b[0], -piece.b[1]]) : { ...piece, c: [piece.c[0], -piece.c[1]] as V, a0: -piece.a0, a1: -piece.a1 })));
  const quarters = (loop: Region): Region[] => [loop, mirror(loop), flip(loop), flip(mirror(loop))];
  const white = [...quarters(frond), upright, flip(upright), level, mirror(level), ...quarters(cusp), disc([0, 0], HEART.white)];

  c.fill("bracken", toPath([...carve([disc([0, 0], field)], white), disc([0, 0], HEART.black)], { k: 1 }), "evenodd");
}
