// Jewel figures measured from frame 21 left of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { C0, circle } from "../../construct/geo.ts";
import { DEG, carve, circleThrough, disc, mirrored, onCircle, reversedRun, seg, shortArc, thickArc, thickSeg, toPath, type Region, type V } from "../../construct/compass.ts";

/** Five broad jewel faces turn around the same point. */
export const itsutsuTamaBuild = (c: Builder): void => {
  c.precision(3);
  const next = onCircle([0, 0], 44, 18 * DEG);
  const face = [disc([0, 44], 52)];
  const bands = [
    disc(next, 52.7),
    thickArc([0, 39], 34.5, 2.45, 74 * DEG, 214 * DEG),
    thickArc([0, 29], 23.25, 2.45, 78 * DEG, 225 * DEG),
    thickArc([0, 17], 13.5, 2.3, 88 * DEG, 236 * DEG),
  ];
  const bead = carve(face, bands);
  c.guideCircle(C0, 96);
  for (const turn of [0, 72, 144, 216, 288]) c.fill("sacred-jewel", toPath(bead, { k: .983, turn }));
};

const jewelBow = (start: V, end: V, r: number, hint: V): Region[number] =>
  shortArc(circleThrough(start, end, r, hint), start, end);

const layeredJewel = (): Region[] => {
  const tip: V = [0, 94];
  const upper: V = [28, 62];
  const shoulder: V = [58, 32];
  const waist: V = [66, -3];
  const foot: V = [0, -78];
  const half = [
    jewelBow(tip, upper, 80, [-48, 94]),
    jewelBow(upper, shoulder, 88, [-27, 20]),
    jewelBow(shoulder, waist, 75, [-3, 1]),
    jewelBow(waist, foot, 71, [-1, -6]),
  ];
  const shell = [...half, ...reversedRun(half.map(mirrored))];
  return carve([shell], [
    thickArc([0, 69], 18, 2.6, 182 * DEG, 358 * DEG),
    thickArc([0, 51], 34, 2.7, 182 * DEG, 358 * DEG),
    thickArc([0, 30], 54, 2.75, 195 * DEG, 345 * DEG),
  ]);
};

/** Three jewels turn their pointed ends toward the enclosing circle. */
export const chuwaNiMitsuTamaBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const bead = layeredJewel();
  c.guideSpokes(6, 0, reach);
  for (const turn of [0, 120, 240]) {
    const at = onCircle([0, 0], reach * .46, (90 - turn) * DEG);
    c.fill("sacred-jewel", toPath(bead, { k: reach * .0049, at, turn }));
  }
};

/**
 * 中輪に玉 (frame 21, left r3c2): one jewel filling a ring drawn at the cell's width. In the book's pixels from the ring's centre:
 * the ring from 142.5 to 152.75; the jewel a circle of 121.5 with its point rising to 140, just under the ring; inside it three
 * loops drawn as white lines, closing on a point at 134, below the tip. The smallest is a circle of 28.5 about 100.5 up, with lines
 * from that point touching it; those lines run on down, and the two larger loops, circles of 54.1 about 82.1 up and 84.6 about
 * 56.1 up, run up into them.
 */
export const chuwaNiTamaBuild = (c: Builder): void => {
  const [outer, inner] = [152.75, 142.5];
  const k = 96 / outer;
  c.guideCircle(C0, 96);
  c.guideCircle(C0, inner * k);
  c.fill("frame", circle(C0, 96).join(circle(C0, inner * k)), "evenodd");
  const body = 121.5;
  const tip: V = [0, 140];
  // The point: ruled from the tip to where the lines touch the body's circle.
  const touch = (side: 1 | -1): V => {
    const d = Math.hypot(...tip);
    const angle = Math.PI / 2 - side * Math.acos(body / d);
    return onCircle([0, 0], body, angle);
  };
  const point: Region = [seg(tip, touch(-1)), seg(touch(-1), touch(1)), seg(touch(1), tip)];
  const apex: V = [0, 134];
  const [small, middle, large] = [{ c: [0, 100.5] as V, r: 28.5 }, { c: [0, 82.1] as V, r: 54.1 }, { c: [0, 56.1] as V, r: 84.6 }];
  const LINE = 4;
  // Where the line from the apex, leaning `lean` from straight down to the left, leaves a circle.
  const leaves = (lean: number, loop: { c: V; r: number }): number => {
    const [dx, dy] = [-Math.sin(lean), -Math.cos(lean)];
    const [ox, oy] = [apex[0] - loop.c[0], apex[1] - loop.c[1]];
    const b = ox * dx + oy * dy;
    const t = -b + Math.sqrt(b * b - (ox * ox + oy * oy - loop.r ** 2));
    return Math.atan2(oy + t * dy, ox + t * dx);
  };
  const lean = Math.asin(small.r / (apex[1] - small.c[1]));
  const sides = [-1, 1].map((side) => {
    const angle = leaves(lean, large);
    const end = onCircle(large.c, large.r, angle);
    return thickSeg(apex, [side * end[0], end[1]], LINE);
  });
  const loops = [small, middle, large].map((loop) => {
    const from = loop === small ? Math.PI / 2 + Math.acos(loop.r / (apex[1] - loop.c[1])) : leaves(lean, loop);
    return thickArc(loop.c, loop.r, LINE, from, 3 * Math.PI - from);
  });
  c.fill("sacred-jewel", toPath(carve([disc([0, 0], body), point], [...loops, ...sides]), { k }));
};
