// ワらびさくら, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 15, right page, fourth row,
// second column from the right). Units are the cell's, about the middle of the flower's heart, x right and y up, with the
// petal that points up; the build scales them so that the petals' farthest points stand on the layout circle.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, carve, circleCircle, disc, mirrored, nearest, onCircle, reversedRun, thickSeg, toPath, touch, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";

const PART = "cherry";
const O: V = [0, 0];
const TURNS = [0, 72, 144, 216, 288];
/** The one white line: round the heart, between neighbouring petals at their closest, and inside each curl. */
const LINE = 1.2;
/** The heart, out to the white line round it. */
const HEART = 14.3;
/** The line between this petal and the next one to the left, and the unit vector across it towards this petal. */
const EDGE = 126 * DEG;
const ALONG: V = [Math.cos(EDGE), Math.sin(EDGE)];
const ACROSS: V = [Math.sin(EDGE), -Math.cos(EDGE)];
/** A point this far out along that line and this far across it. */
const beside = (out: number, across: number): V => vadd(vmul(ALONG, out), vmul(ACROSS, across));

/** The band's head: the round it turns over, outside and inside. */
const HEAD: Circle = { c: [-19.5, 72.5], r: 20.5 };
const EYE: Circle = { c: [-18.3, 70.5], r: 12.2 };
/** The bracken curl at the band's end: its outer circle touches the petal's middle line, and its tail ends this many degrees round. */
const CURL: Circle = { c: [-6.6, 69.5], r: 6.6 };
const CURL_EYE = 3.2;
const CURL_END = 135 * DEG;
/** The band's outer edge leaves the heart this far from the line between petals. */
const FOOT = 0.9;
/**
 * The band's outer edge bows away from the line between petals along a circle of this radius, then turns up into the head along
 * one circle that touches the bow, comes this near the line between petals and touches the head's round.
 */
const WAIST = { gap: LINE / 2, r: 85 };
/** That circle meets the head this many degrees round the head's circle. */
const SHOULDER = 184 * DEG;
/** The band's inner edge from the heart up, and where on the head's inner round the arc that joins the two begins. */
const SPINE: Circle = { c: [-70.9, 9.6], r: 66.7 };
const CHEEK = 170 * DEG;
/** The stamen down the middle of each petal: how far it reaches and how wide it is. */
const STAMEN = { to: 42, w: 2.6 };

/** The petal that points up: two bands from the heart that turn over and curl in beside the middle line, joined along it. */
const petal = (): Region => {
  const footOut = onCircle(O, HEART, EDGE - Math.asin(FOOT / HEART));
  const footIn = nearest(circleCircle(O, HEART, SPINE.c, SPINE.r), [0, HEART]);
  const shoulder = onCircle(HEAD.c, HEAD.r, SHOULDER);
  const inward = vunit(vsub(HEAD.c, shoulder));
  const across = (p: V): number => p[0] * ACROSS[0] + p[1] * ACROSS[1];
  const reach = (across(shoulder) - WAIST.gap) / (1 - across(inward));
  const rise: Circle = { c: vadd(shoulder, vmul(inward, reach)), r: reach };
  const bow: Circle = { c: nearest(circleCircle(footOut, WAIST.r, rise.c, WAIST.r + rise.r), beside(35, -WAIST.r)), r: WAIST.r };
  const waist = touch(bow, rise);
  const crown: V = [0, HEAD.c[1] + Math.sqrt(HEAD.r * HEAD.r - HEAD.c[0] * HEAD.c[0])];
  const outer: Piece[] = [arcTo(bow, footOut, waist, true), arcTo(rise, waist, shoulder, false), arcTo(HEAD, shoulder, crown, false)];

  const pinch: V = [0, CURL.c[1]];
  const mid = (CURL.r + CURL_EYE) / 2;
  const tip: Circle = { c: onCircle(CURL.c, mid, CURL_END), r: (CURL.r - CURL_EYE) / 2 };
  const hole: Circle = { c: CURL.c, r: CURL_EYE };
  const open = nearest(circleCircle(hole.c, hole.r, EYE.c, EYE.r), [CURL.c[0], CURL.c[1] + CURL_EYE]);
  const eyeLeft = onCircle(EYE.c, EYE.r, CHEEK);
  const back = vunit(vsub(EYE.c, eyeLeft));
  const off = vsub(eyeLeft, SPINE.c);
  const swell = (off[0] * off[0] + off[1] * off[1] - SPINE.r * SPINE.r) / (2 * (SPINE.r - (off[0] * back[0] + off[1] * back[1])));
  const cheek: Circle = { c: vadd(eyeLeft, vmul(back, swell)), r: swell };
  const join = touch(SPINE, cheek);
  const inner: Piece[] = [
    arcTo(CURL, pinch, onCircle(CURL.c, CURL.r, CURL_END), false),
    arcTo(tip, onCircle(CURL.c, CURL.r, CURL_END), onCircle(CURL.c, CURL_EYE, CURL_END), false),
    arcTo(hole, onCircle(CURL.c, CURL_EYE, CURL_END), open, true),
    arcTo(EYE, open, eyeLeft, true),
    arcTo(cheek, eyeLeft, join, true),
    arcTo(SPINE, join, footIn, false),
  ];
  const heart: Circle = { c: O, r: HEART };
  const flip = (p: V): V => [-p[0], p[1]];

  return [
    ...outer, ...reversedRun(outer.map(mirrored)), arcTo(heart, flip(footOut), flip(footIn), true),
    ...reversedRun(inner.map(mirrored)), ...inner, arcTo(heart, footIn, footOut, true),
  ];
};

/** Five petals of curled bands round the heart, a stamen down the middle of each. */
export const warabiZakuraBuild = (c: Builder): void => {
  c.precision(3);
  const k = R / (vdist(O, HEAD.c) + HEAD.r);
  const one = petal();
  const stamen = carve([thickSeg([0, HEART], [0, STAMEN.to], STAMEN.w), disc([0, STAMEN.to], STAMEN.w / 2)], []);
  c.guideCircle(C0, R);
  c.guideSpokes(5, 0, R);
  for (const turn of TURNS) {
    c.fill(PART, toPath([one], { k, turn }));
    c.fill(PART, toPath(stamen, { k, turn }));
  }
  c.fill(PART, toPath([disc(O, HEART - LINE)], { k }));
};
