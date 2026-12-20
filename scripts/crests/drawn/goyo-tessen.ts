import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleCircle, circleThrough, disc, lineCircle, nearest, onCircle, seg, shortArc, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const turnedBy = ([x, y]: V, degrees: number): V => [x * Math.cos(degrees * DEG) - y * Math.sin(degrees * DEG), x * Math.sin(degrees * DEG) + y * Math.cos(degrees * DEG)];

/**
 * 五ようてつせん (frame 34, left page, second row, third column from the right), in the book's pixels from the middle of the heart, x to
 * the right and y up, for the petal that stands upright: three lobes on three circles, a long edge ruled from the last lobe toward the
 * heart and turned into it by an arc, and beside it the petal's turned edge, which lies on the next petal and is cut by that petal's
 * first lobe.
 */
export const goyoTessenBuild = (c: Builder): void => {
  const heart = 22;
  const [first, top, last]: Circle[] = [{ c: [-57.5, 105.4], r: 28.5 }, { c: [-10, 127.5], r: 37.5 }, { c: [40, 118], r: 28.5 }];
  const [edgeLow, edgeHigh]: V[] = [[43, 90], [60.5, 110.5]];
  const [bendHeight, turning, underRadius] = [70, 82, 93];
  const k = R / (Math.hypot(...top.c) + top.r);
  const w = 1.6 / k;
  const ring: Circle = { c: [0, 0], r: heart };

  // The long edge: ruled through its two measured points from the last lobe down to the bend, then an arc that touches it into the heart.
  const along = vunit(vsub(edgeHigh, edgeLow));
  const aside: V = [along[1], -along[0]];
  const bend = vadd(edgeLow, vmul(along, (bendHeight - edgeLow[1]) / along[1]));
  const turn: Circle = { c: vadd(bend, vmul(aside, turning)), r: turning };
  const root = nearest(circleCircle(turn.c, turn.r, ring.c, ring.r), [9, 20]);
  const shoulder = nearest(lineCircle(edgeLow, edgeHigh, last.c, last.r), [68, 123]);
  const [notchLeft, notchRight] = [nearest(circleCircle(first.c, first.r, top.c, top.r), [-43, 134]), nearest(circleCircle(top.c, top.r, last.c, last.r), [21, 143])];

  // The petal before this one lays its turned edge on this petal: the turned edge's under side runs from that petal's root, a fifth of
  // a turn round, to a point on this petal's first lobe, and the lobe's own circle is the rest of the border between them.
  const rootBefore = turnedBy(root, 72);
  const tuck = onCircle(first.c, first.r, -33 * DEG);
  const before = circleThrough(rootBefore, tuck, underRadius, [60, 70]);
  const petal: Region = [
    shortArc(turn, root, bend), seg(bend, shoulder), arcTo(last, shoulder, notchRight, true), arcTo(top, notchRight, notchLeft, true),
    arcTo(first, notchLeft, tuck, true), shortArc(before, tuck, rootBefore), arcTo(ring, rootBefore, root, false),
  ];

  // The turned edge, a white line in from its three sides: the long edge, the next petal's first lobe and its own under side.
  const next: Circle = { c: turnedBy(first.c, -72), r: first.r + w };
  const [inTurn, inUnder]: Circle[] = [{ c: turn.c, r: turn.r - w }, { c: turnedBy(before.c, -72), r: underRadius + w }];
  const [inLow, inHigh, inBend] = [edgeLow, edgeHigh, bend].map((p) => vadd(p, vmul(aside, w)));
  const horn = nearest(lineCircle(inLow, inHigh, next.c, next.r), [52, 97]);
  const point = nearest(circleCircle(next.c, next.r, inUnder.c, inUnder.r), turnedBy(tuck, -72));
  const apex = nearest(circleCircle(inTurn.c, inTurn.r, inUnder.c, inUnder.r), root);
  const flap: Region = [shortArc(inUnder, apex, point), shortArc(next, point, horn), seg(horn, inBend), shortArc(inTurn, inBend, apex)];

  c.precision(3);
  c.guideCircle(C0, R);
  const clear = disc([0, 0], heart + w / 2);
  const parts = [...carve([petal], [clear]), ...carve([flap], [clear])];
  for (const turned of [0, 72, 144, 216, 288]) c.fill("clematis", toPath(parts, { k, turn: turned }));
  c.fill("clematis", toPath([disc([0, 0], heart - w / 2)], { k }));
};
