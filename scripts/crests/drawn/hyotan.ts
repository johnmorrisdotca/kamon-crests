// Bottle-gourd arrangements from frame 44 right of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { arcTo, circleCircle, circleThrough, mirrored, nearest, reversedRun, seg, shortArc, tangentCircle, toPath, touch } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";

const gourdArc = (from: V, to: V, radius: number, hint: V): Region[number] =>
  shortArc(circleThrough(from, to, radius, hint), from, to);

const radiantGourd = (width: number, waist: number, neck: number): Region => {
  const tip: V = [0, 96];
  const shoulder: V = [width, 70];
  const bend: V = [waist, 51];
  const smallBulb: V = [width * 0.58, 37];
  const stemStart: V = [neck, 23];
  const stemEnd: V = [neck * 0.78, 11];
  const side = [
    gourdArc(tip, shoulder, 29, [0, 69]),
    gourdArc(shoulder, bend, 24, [1, 67]),
    gourdArc(bend, smallBulb, 18, [28, 49]),
    gourdArc(smallBulb, stemStart, 15, [0, 35]),
    gourdArc(stemStart, stemEnd, 16, [21, 16]),
  ];
  return [...side, seg(stemEnd, [-stemEnd[0], stemEnd[1]]), ...reversedRun(side.map(mirrored))];
};

/** Five bottle gourds point their stems toward a small open centre. */
export const itsutsuHyotanBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, 96);
  for (const turn of [0, 72, 144, 216, 288]) {
    c.fill("bottle-gourd", toPath([radiantGourd(26, 17, 7)], { k: 1, turn }));
  }
};

/** The single upright bottle gourd nearly meets the inner edge of the circle. */
export const maruNiHyotanBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const stem: V = [5, 91];
  const neck: V = [7.8, 78];
  const upperSide: V = [27, 50];
  const waist: V = [22, 15];
  const bottomSide: V = [37, -39];
  const foot: V = [0, -86];
  const side = [
    gourdArc(stem, neck, 31, [31, 88]),
    gourdArc(neck, upperSide, 32, [-3, 49]),
    gourdArc(upperSide, waist, 44, [-13, 38]),
    gourdArc(waist, bottomSide, 65, [-25, -29]),
    gourdArc(bottomSide, foot, 45, [-6, -36]),
  ];
  const outline = [seg([-stem[0], stem[1]], stem), ...side, ...reversedRun(side.map(mirrored))];
  c.guideLine([100, 11], [100, 189]);
  c.fill("bottle-gourd", toPath([outline], { k: reach / 100 }));
};

/**
 * The single upright bottle gourd with no ring, as the cell of 丸にひようたん draws it: a neck with upright sides, a small bulb, a long
 * waist and a large bulb. The neck's top and the foot are arcs of the outer circle, as they are arcs of the ring's inner edge in
 * the cell. Each bulb is a circle on the upright axis, and is fuller towards the waist: there its side is a wider circle that
 * touches the bulb at its widest. Each side of the waist is one circle that touches both of those, and a small circle that touches
 * the neck's side and the small bulb rounds each shoulder.
 */
export const hyotanBuild = (c: Builder): void => {
  c.precision(3);
  const outer: Circle = { c: [0, 0], r: 96 };
  const upper: Circle = { c: [0, 45], r: 30 };
  const lower: Circle = { c: [0, -58], r: 45 };
  const upperFlank: Circle = { c: [upper.r - 40, upper.c[1]], r: 40 };
  const lowerFlank: Circle = { c: [lower.r - 60, lower.c[1]], r: 60 };
  const neck = 8;
  const round = 8;
  const waist = tangentCircle(upperFlank, 1, lowerFlank, 1, 40, [60, 7]);
  const shoulder: Circle = { c: [neck + round, upper.c[1] + Math.sqrt((upper.r + round) ** 2 - (neck + round) ** 2)], r: round };
  const top: V = [neck, Math.sqrt(outer.r ** 2 - neck ** 2)];
  const neckFoot: V = [neck, shoulder.c[1]];
  const upperWide: V = [upper.r, upper.c[1]];
  const lowerWide: V = [lower.r, lower.c[1]];
  const foot = nearest(circleCircle(outer.c, outer.r, lower.c, lower.r), [30, -91]);
  const side = [
    seg(top, neckFoot),
    arcTo(shoulder, neckFoot, touch(shoulder, upper), true),
    arcTo(upper, touch(upper, shoulder), upperWide, false),
    arcTo(upperFlank, upperWide, touch(upperFlank, waist), false),
    arcTo(waist, touch(waist, upperFlank), touch(waist, lowerFlank), true),
    arcTo(lowerFlank, touch(lowerFlank, waist), lowerWide, false),
    arcTo(lower, lowerWide, foot, false),
  ];
  const outline = [arcTo(outer, [-top[0], top[1]], top, false), ...side, arcTo(outer, foot, [-foot[0], foot[1]], false), ...reversedRun(side.map(mirrored))];
  c.guideCircle(C0, 96);
  c.fill("bottle-gourd", toPath([outline], { k: 1 }));
};

/**
 * Three gourds with their stems joined in a Y, as the cell of 三ッがしはひようたん draws them. One gourd is built upright: a large
 * bulb, a waist, a small bulb rounded in more tightly below, and a neck that curves into a stem with straight, parallel sides
 * running to the centre. The same gourd stands at every third of a turn, so the three stems meet in clean corners.
 */
export const mitsuGashiwaHyotanBuild = (c: Builder): void => {
  c.precision(3);
  const stem = 6;
  const large: Circle = { c: [0, 65], r: 31 };
  const small: Circle = { c: [0, 26], r: 20 };
  const under: Circle = { c: [8, 26], r: 12 };
  const waist = tangentCircle(large, 1, small, 1, 8, [26, 36]);
  const neckRound = 3;
  const neck: Circle = { c: [stem + neckRound, under.c[1] - Math.sqrt((under.r + neckRound) ** 2 - (stem + neckRound - under.c[0]) ** 2)], r: neckRound };
  const top: V = [0, large.c[1] + large.r];
  const side = [
    arcTo(large, top, touch(large, waist), false),
    arcTo(waist, touch(waist, large), touch(waist, small), true),
    arcTo(small, touch(small, waist), [small.r, small.c[1]], false),
    arcTo(under, [small.r, small.c[1]], touch(under, neck), false),
    arcTo(neck, touch(neck, under), [stem, neck.c[1]], true),
    seg([stem, neck.c[1]], [stem, 0]),
  ];
  const outline = [...side, seg([stem, 0], [-stem, 0]), ...reversedRun(side.map(mirrored))];
  c.guideCircle(C0, 96);
  c.guideSpokes(6, 0, 96);
  for (const turn of [0, 120, 240]) {
    c.fill("bottle-gourd", toPath([outline], { k: 1, turn }));
  }
};
