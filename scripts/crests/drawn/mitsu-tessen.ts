import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleCircle, disc, lineCircle, lineLine, nearest, onCircle, seg, shortArc, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/**
 * 三ッてつせん (frame 34, left page, third row, fourth column from the right), in the book's pixels from the middle of the heart, x to the
 * right and y up, for the petal that stands upright: three lobes on three circles, a long edge ruled from the right lobe toward the heart
 * and turned into it by an arc, and on the other side the petal's turned edge, a narrow strip with a pointed tip.
 */
export const mitsuTessenBuild = (c: Builder): void => {
  const heart = 22.5;
  const [left, top, right]: Circle[] = [{ c: [-62.5, 84], r: 40 }, { c: [-13, 114.5], r: 46 }, { c: [54.5, 102.5], r: 34 }];
  const bend: V = [34, 42];
  const turning = 50;
  const tip: V = [-34, 62];
  const foot = onCircle([0, 0], heart, 125 * DEG);
  const strip = 10;
  const k = R / (Math.hypot(...top.c) + top.r);
  const w = 1.6 / k;
  const ring: Circle = { c: [0, 0], r: heart };

  // The long edge touches the right lobe; its arc into the heart touches the edge at the bend.
  const half = vmul(vadd(bend, right.c), 0.5);
  const touching = nearest(circleCircle(half, Math.hypot(...vsub(right.c, bend)) / 2, right.c, right.r), [76, 75]);
  const along = vunit(vsub(touching, bend));
  const turn: Circle = { c: vadd(bend, vmul([along[1], -along[0]], turning)), r: turning };
  const root = nearest(circleCircle(turn.c, turn.r, ring.c, ring.r), [17, 15]);
  const [notchRight, notchLeft] = [nearest(circleCircle(top.c, top.r, right.c, right.r), [31, 128]), nearest(circleCircle(left.c, left.r, top.c, top.r), [-58, 124])];

  // The turned edge: its inner side runs from the tip to the heart, its outer side beside it, from the left lobe to the heart.
  const down = vunit(vsub(foot, tip));
  const aside: V = [down[1], -down[0]];
  const [outerHigh, outerLow] = [vadd(tip, vmul(aside, strip)), vadd(foot, vmul(aside, strip))];
  const shoulder = nearest(lineCircle(outerHigh, outerLow, left.c, left.r), [-40, 51]);
  const heel = nearest(lineCircle(outerHigh, outerLow, ring.c, ring.r), [-20, 10]);
  const outline: Region = [
    shortArc(turn, root, bend), seg(bend, touching), arcTo(right, touching, notchRight, true), arcTo(top, notchRight, notchLeft, true),
    arcTo(left, notchLeft, shoulder, true), seg(shoulder, heel), arcTo(ring, heel, root, false),
  ];

  // The turned edge lies on the petal: a white line follows its two inner sides, on the petal's side of them.
  const up = vunit(vsub(tip, shoulder));
  const [before, after] = [vsub(shoulder, vmul(up, 4 * w)), vadd(foot, vmul(down, 3 * w))];
  const [beforeOut, afterOut] = [vadd(before, vmul([-up[1], up[0]], w)), vadd(after, vmul([-down[1], down[0]], w))];
  const corner = lineLine(beforeOut, vadd(beforeOut, up), afterOut, vadd(afterOut, down));
  const white: Region = [seg(before, tip), seg(tip, after), seg(after, afterOut), seg(afterOut, corner), seg(corner, beforeOut), seg(beforeOut, before)];

  c.precision(3);
  c.guideCircle(C0, R);
  const petal = carve([outline], [white, disc([0, 0], heart + w / 2)]);
  for (const turned of [0, 120, 240]) c.fill("clematis", toPath(petal, { k, turn: turned }));
  c.fill("clematis", toPath([disc([0, 0], heart - w / 2)], { k }));
};
