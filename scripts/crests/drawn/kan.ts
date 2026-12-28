// The open curled bands from frame 27 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, carve, carveWhere, circleThrough, disc, mirrored, seg, tangentCircle, thickArc, toPath, touch } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { curledBand } from "./quince-band.ts";

const centre: V = [0, 0];

/** One curved band, then equally spaced copies with the open end facing in or out. */
const openBands = (c: Builder, count: number, distance: number, face: Region[], outward: boolean): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  for (let i = 0; i < count; i += 1) {
    const angle = 360 * i / count;
    const at: V = [distance * Math.sin(angle * DEG), distance * Math.cos(angle * DEG)];
    c.fill("curled-band", toPath(face, { k: 1, at, turn: angle + (outward ? 180 : 0) }));
  }
};

/**
 * Three bands turned by thirds, measured from the upper band in the scan's pixels about its outer circle's centre: the outer circle
 * 90.5, the inner one 65.5 and 4.5 lower. Each end is a disc as wide as the band, its centre on the line 5.7 degrees above level and
 * touching the outer circle inside, and cut underneath by a circle of radius 37. One printed line of paper parts the outer circles.
 */
export const mitsuKanBuild = (c: Builder): void => {
  const outer = { c: centre, r: 90.5 };
  const inner = { c: [0, -4.5] as V, r: 65.5 };
  const tipR = 24.5;
  const out: V = [-Math.cos(5.7 * DEG), Math.sin(5.7 * DEG)];
  const tip = { c: [out[0] * (outer.r - tipR), out[1] * (outer.r - tipR)] as V, r: tipR };
  const under = { c: [-71.5, 28] as V, r: 37 };
  const mirror = ([x, y]: V): V => [-x, y];
  const within = (o: { c: V; r: number }, p: V): boolean => Math.hypot(p[0] - o.c[0], p[1] - o.c[1]) < o.r;
  const inked = (point: V): boolean => {
    const p: V = [-Math.abs(point[0]), point[1]];
    const ring = within(outer, p) && !within(inner, p) && p[1] * out[0] - p[0] * out[1] > 0;

    return ring || (within(tip, p) && within(under, p));
  };
  const far = 200;
  const ruled = seg([-out[0] * far, -out[1] * far], [out[0] * far, out[1] * far]);
  const circles = [tip, under].flatMap((o) => [disc(o.c, o.r), disc(mirror(o.c), o.r)]);
  const band = carveWhere([...disc(outer.c, outer.r), ...disc(inner.c, inner.r), ...circles.flat(), ruled, mirrored(ruled)], inked);
  const gap = 4;
  const distance = (2 * outer.r + gap) / Math.sqrt(3);
  // Units on the page to a pixel of the scan.
  const k = 0.555;

  c.precision(3);
  c.guideCircle(C0, R);
  for (const angle of [0, 120, 240]) {
    const at: V = [k * distance * Math.sin(angle * DEG), k * distance * Math.cos(angle * DEG)];
    c.fill("curled-band", toPath(band, { k, at, turn: angle }), "evenodd");
  }
};

export const itsutsuKanBuild = (c: Builder): void => {
  const band = curledBand({ c: centre, r: 35 }, { c: centre, r: 27 }, { c: [28, -4], r: 8.8 }, 4.5, 1.6);
  openBands(c, 5, 59, band, false);
};

export const kanWaTsunagiBuild = (c: Builder): void => {
  const crestPart = "curled-band";
  const horizontal = curledBand({ c: centre, r: 72 }, { c: centre, r: 62 }, { c: [42, 51], r: 10 }, 5, 0);
  const side = carve([
    thickArc(centre, 33, 10, -107 * DEG, 107 * DEG),
    disc([-12, -30], 8.6),
    disc([-12, 30], 8.6),
  ], []);

  c.precision(3);
  c.guideCircle(C0, R);
  c.fill(crestPart, toPath(horizontal, { k: 1, at: [0, -2] }));
  c.fill(crestPart, toPath(horizontal, { k: 1, at: [0, 2], turn: 180 }));
  c.fill(crestPart, toPath(side, { k: 1, at: [57, 0] }));
  c.fill(crestPart, toPath(side, { k: 1, at: [-57, 0], turn: 180 }));
};

export const kanBishiBuild = (c: Builder): void => {
  const head: V = [12, 69];
  const side: V = [82, 12];
  const circle = circleThrough(head, side, 93, [104, 111]);
  const band = carve([
    thickArc(circle.c, circle.r, 7.5, angleOf(circle.c, head), angleOf(circle.c, side)),
    disc([13, 74], 8.8),
    disc([83, 16], 9.4),
  ], []);

  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 180]) {
    for (const mirror of [false, true]) c.fill("curled-band", toPath(band, { k: 1, turn, mirror }));
  }
};

export const yotsuKaraKanBishiBuild = (c: Builder): void => {
  const crown = { c: [0, 57] as V, r: 22 };
  const shoulder = { c: [28, 50] as V, r: 15 };
  const join = tangentCircle(crown, 1, shoulder, 1, 6.4, [20, 74]);
  const crownTouch = touch(crown, join);
  const shoulderTouch = touch(shoulder, join);
  const width = 8.2;
  const crownEnd = angleOf(crown.c, crownTouch);
  const blend = thickArc(join.c, join.r, width, angleOf(join.c, crownTouch), angleOf(join.c, shoulderTouch));
  const curl = thickArc(shoulder.c, shoulder.r, width, angleOf(shoulder.c, shoulderTouch), -95 * DEG);
  const lobe = carve([
    thickArc(crown.c, crown.r, width, crownEnd, Math.PI - crownEnd),
    blend, blend.map(mirrored),
    curl, curl.map(mirrored),
    disc([28, 39], 8.8), disc([-28, 39], 8.8),
  ], []);

  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("curled-band", toPath(lobe, { k: 1 }));
  c.fill("curled-band", toPath(lobe, { k: 1, turn: 180 }));
  c.fill("curled-band", toPath(lobe, { k: 1, at: [8, 0], turn: 90 }));
  c.fill("curled-band", toPath(lobe, { k: 1, at: [-8, 0], turn: 270 }));
};

/**
 * Three Kara bands turned about the middle, each a cup facing in between two lobes that curl in to a round tip. One band is cut
 * from circles at the middle of the printed lines, so a white of one printed line is left where two bands' lines meet: each
 * lobe's outer circle, its hole and its tip, and the cup's outer and inner circles. The hole is its circle and, below it towards
 * the outside, the square under its lower quarter, its outer corner rounded, as the print's inner line runs flat along its foot. The lobe's ring is open
 * between its tip and the cup: on the cup's side of the line through the lobe's centre and the tip's centre, above that flat foot
 * and towards the middle line from the hole's centre. Below the foot the cup's hollow is its inner circle, and where it meets the
 * foot a small circle touching both rounds the corner, as the print's inner line runs on from the foot down into the cup.
 */
export const mitsuKaraKanBuild = (c: Builder): void => {
  const lobe = { c: [37.77, 55.75] as V, r: 28.64 };
  const hole = { c: [39.72, 56.98] as V, r: 15.91 };
  const tipR = 10.37;
  const toward = [23.51 - lobe.c[0], 65.7 - lobe.c[1]];
  const k = (lobe.r - tipR) / Math.hypot(toward[0], toward[1]);
  const tip = { c: [lobe.c[0] + toward[0] * k, lobe.c[1] + toward[1] * k] as V, r: tipR };
  const cupOut = { c: [0, 38.07] as V, r: 31.29 };
  const cupIn = { c: [0, 41.6] as V, r: 22.86 };
  const foot = hole.c[1] - hole.r;
  const holeEdge = hole.c[0] + hole.r;
  const bend = { c: [holeEdge - 4, foot + 4] as V, r: 4 };
  // Where the cup's hollow meets the flat foot, the corner is rounded by a small circle touching both.
  const filletR = 3;
  const fillet = { c: [Math.sqrt((cupIn.r + filletR) ** 2 - (cupIn.c[1] - foot + filletR) ** 2), foot - filletR] as V, r: filletR };
  const within = (o: { c: V; r: number }, p: V): boolean => Math.hypot(p[0] - o.c[0], p[1] - o.c[1]) < o.r;
  const cupSide = (p: V): boolean => toward[0] * (p[1] - lobe.c[1]) - toward[1] * (p[0] - lobe.c[0]) > 0;
  const inked = (point: V): boolean => {
    const p: V = [Math.abs(point[0]), point[1]];
    const square = p[0] > hole.c[0] && p[0] < holeEdge && p[1] > foot && p[1] < hole.c[1];
    const inHole = within(hole, p) || (square && (p[0] < bend.c[0] || p[1] > bend.c[1] || within(bend, p)));
    const opening = cupSide(p) && p[1] > foot && p[0] < hole.c[0] && !within(tip, p);
    const ring = within(lobe, p) && !inHole && !opening;
    const cup = within(cupOut, p) && p[1] < foot;
    const corner = p[1] < foot && p[1] > fillet.c[1] && p[0] < fillet.c[0] && !within(fillet, p) && p[1] > cupIn.c[1] + ((fillet.c[1] - cupIn.c[1]) * p[0]) / fillet.c[0];
    const hollow = p[1] < foot && (within(cupIn, p) || corner);

    return !hollow && (ring || cup || within(tip, p));
  };
  const far = 400;
  const mirror = ([x, y]: V): V => [-x, y];
  const across: V = [toward[0] * 20, toward[1] * 20];
  const ruled = seg([lobe.c[0] - across[0], lobe.c[1] - across[1]], [lobe.c[0] + across[0], lobe.c[1] + across[1]]);
  const upright = (u: number) => [seg([u, -far], [u, far]), seg([-u, -far], [-u, far])];
  const circles = [lobe, hole, tip, cupOut, cupIn, bend, fillet].flatMap((o) => [disc(o.c, o.r), disc(mirror(o.c), o.r)]);
  const band = carveWhere([...circles.flat(), seg([-far, foot], [far, foot]), ...upright(hole.c[0]), ...upright(holeEdge), ...upright(bend.c[0]), seg([-far, bend.c[1]], [far, bend.c[1]]), ruled, mirrored(ruled)], inked);

  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("curled-band", toPath(band, { k: 1, turn }), "evenodd");
};
