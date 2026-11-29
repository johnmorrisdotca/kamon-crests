// The standing hollyhock, 立ち葵: three leaves rise from one foot. The ringed Honda drawing uses its original layout and
// the Tokugawa hollyhock leaf. The unframed 立あふひ below is constructed from the native print at frame 36 L3 C3.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import {
  DEG, arcTo, bowedArc, carve, circleThrough, disc, lineCircle, mirrored, moved, nearest,
  onCircle, onPage, reversedRun, rotated, seg, shortArc, thickArc, thickSeg, toPath,
} from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";
import { AOI_LEAF } from "./aoi.ts";

const at = (x: number, y: number, r: number): Circle => ({ c: [x, y], r });

/** A stem is 6 wide: 3 either side of its line. */
const HALF = 3;

/** How the three leaves stand and what their stems are struck with. Every centre is a grid point and every width a whole number. */
export interface Standing {
  /** The leaf's own origin, near its tip, stands this far from the centre, and the leaf hangs back from it towards the centre. */
  far: number;
  /** The white line between the upright stem and the right branch, which passes behind it. */
  gap: number;
  /** The foot stands on this level line. */
  base: number;
  /** The left branch's upper edge: it touches the upper line of the left leaf's stem and runs down into the upright stem. */
  upLeft: Circle;
  /** The left branch's lower edge: it touches the lower line of the left leaf's stem and the trunk's left side. */
  lowLeft: Circle;
  /** The trunk's left side, upright. */
  sideLeft: number;
  /** The foot's left side: it touches the trunk's side and flares out to the base. */
  footLeft: Circle;
  /** The right branch's upper edge: it touches the upper line of the right leaf's stem and the far side of the gap. */
  upRight: Circle;
  lowRight: Circle;
  sideRight: number;
  footRight: Circle;
}

/** The crest in a ring: the leaves stand closer to the centre and the branches are shorter, so that the three fill the ring. */
export const TACHI_AOI_RINGED: Standing = {
  far: 107,
  gap: 4,
  base: -92,
  upLeft: at(-33, -27, 30),
  lowLeft: at(-38, -33, 30),
  sideLeft: -8,
  footLeft: at(-66, -39, 58),
  upRight: at(42, -32, 35),
  lowRight: at(42, -31, 28),
  sideRight: 14,
  footRight: at(72, -42, 58),
};

const upright = (x: number): [V, V] => [[x, 0], [x, 1]];
const level = (y: number): [V, V] => [[0, y], [1, y]];
const meet = (line: [V, V], circ: Circle, hint: V): V => nearest(lineCircle(line[0], line[1], circ.c, circ.r), hint);

/** The trunk: the upright stem, the left branch that joins it, and the left half of the foot. Clockwise from the top of the stem. */
const trunk = (s: Standing, OVER: Circle): Region => {
  const { upLeft: UP_L, lowLeft: LOW_L, sideLeft: SIDE_L, footLeft: FOOT_L, base: BASE } = s;
  const topL = meet(upright(-HALF), OVER, [-HALF, 55]);
  const topR = meet(upright(HALF), OVER, [HALF, 55]);
  const footL = meet(level(BASE), FOOT_L, [-42, BASE]);
  const endLow = meet(level(-HALF), OVER, [-55, -HALF]);
  const endUp = meet(level(HALF), OVER, [-55, HALF]);
  const crotch = meet(upright(-HALF), UP_L, [-HALF, -31]);

  return [
    arcTo(OVER, topL, topR, false),
    seg(topR, [HALF, BASE]),
    seg([HALF, BASE], footL),
    arcTo(FOOT_L, footL, [SIDE_L, FOOT_L.c[1]], true),
    seg([SIDE_L, FOOT_L.c[1]], [SIDE_L, LOW_L.c[1]]),
    arcTo(LOW_L, [SIDE_L, LOW_L.c[1]], [LOW_L.c[0], -HALF], true),
    seg([LOW_L.c[0], -HALF], endLow),
    arcTo(OVER, endLow, endUp, false),
    seg(endUp, [UP_L.c[0], HALF]),
    arcTo(UP_L, [UP_L.c[0], HALF], crotch, false),
    seg(crotch, topL),
  ];
};

/** The right branch and the right half of the foot, beyond the gap. Clockwise from where the branch leaves the right leaf. */
const branch = (s: Standing, OVER: Circle): Region => {
  const { upRight: UP_R, lowRight: LOW_R, sideRight: SIDE_R, footRight: FOOT_R, base: BASE } = s;
  const far = HALF + s.gap;
  const endUp = meet(level(HALF), OVER, [55, HALF]);
  const endLow = meet(level(-HALF), OVER, [55, -HALF]);
  const footR = meet(level(BASE), FOOT_R, [44, BASE]);

  return [
    arcTo(OVER, endUp, endLow, false),
    seg(endLow, [LOW_R.c[0], -HALF]),
    arcTo(LOW_R, [LOW_R.c[0], -HALF], [SIDE_R, LOW_R.c[1]], true),
    seg([SIDE_R, LOW_R.c[1]], [SIDE_R, FOOT_R.c[1]]),
    arcTo(FOOT_R, [SIDE_R, FOOT_R.c[1]], footR, true),
    seg(footR, [far, BASE]),
    seg([far, BASE], [far, UP_R.c[1]]),
    arcTo(UP_R, [far, UP_R.c[1]], [UP_R.c[0], HALF], false),
    seg([UP_R.c[0], HALF], endUp),
  ];
};

/** A leaf's own stem and spindle, one black shape on its axis: from the circle under the trunk, in between the lobes to the neck, and on to the tip. */
const axis = (T: number, UNDER: Circle): Region => {
  const stand = (p: Piece): Piece => moved(rotated(p, Math.PI), [0, T]);
  const neck = AOI_LEAF.neck;
  // In the leaf's frame: the stem's side comes down the line 3 from the axis and ends on the circle round the neck.
  const onNeck = meet(upright(HALF), neck, [HALF, 62]);
  const from = meet(upright(HALF), at(0, T, UNDER.r), [HALF, T - UNDER.r]);
  const right: Piece[] = [seg(from, onNeck), arcTo(neck, onNeck, [neck.c[0] - neck.r, neck.c[1]], true), ...AOI_LEAF.spindle];
  const stood = right.map(stand);
  const left = reversedRun(stood.map(mirrored));
  const a = left[left.length - 1];
  const start = stood[0];
  if (a.t !== "L" || start.t !== "L") throw new Error("tachi-aoi: the stem's sides are ruled lines");

  return [...stood, ...left, arcTo(UNDER, a.b, start.a, true)];
};

/**
 * Draws the standing hollyhock so that its tips reach `reach` from the centre: the top leaf, then the same leaf where it
 * stands to the right and to the left, then the trunk and the right branch, with the white line between them.
 */
export const tachiAoiBuild = (c: Builder, part: string, reach: number, s: Standing): void => {
  const T = s.far;
  const k = reach / (T - AOI_LEAF.tip[1]);
  const top: Placing = { k };
  /** The leaf in the crest's frame: turned half round and moved up, so that its notch faces the centre. */
  const stand = (p: Piece): Piece => moved(rotated(p, Math.PI), [0, T]);
  const standAt = (p: V): V => [-p[0], T - p[1]];
  /** Where a leaf's own stem ends, under the trunk, and where the trunk's three stems end, over the leaves' own: two circles about the centre, 2 apart. */
  const under = at(0, 0, T - 66);
  const over = at(0, 0, T - 64);
  const cells = AOI_LEAF.cells.map((loop) => loop.map(stand));
  const stem = axis(T, under);

  c.guideCircle(C0, R);
  for (const circ of [over, under]) c.guideCircle(C0, circ.r * k);
  c.guideSpokes(4, 0, reach);
  for (const circ of AOI_LEAF.circles) c.guideCircle(onPage(standAt(circ.c), top), circ.r * k);
  c.guideLine(onPage(standAt(AOI_LEAF.side[0]), top), onPage(standAt(AOI_LEAF.side[1]), top));
  for (const circ of [s.upLeft, s.lowLeft, s.footLeft, s.upRight, s.lowRight, s.footRight]) c.guideCircle(onPage(circ.c, top), circ.r * k);

  for (const turn of [0, 90, 270]) {
    c.group(() => {
      c.fill(part, toPath([stem], { k, turn }));
      c.fill(part, toPath(cells, { k, turn }));
      c.fill(part, toPath(cells, { k, turn, mirror: true }));
    });
  }
  c.fill(part, toPath([trunk(s, over)], top));
  c.fill(part, toPath([branch(s, over)], top));
};

const leafArc = (a: V, b: V, radius: number, hint: V): Piece => shortArc(circleThrough(a, b, radius, hint), a, b);

function vein(a: V, b: V, rise: number, paper: number): Region {
  const bow = bowedArc(a, b, rise);
  return bow.t === "A" ? thickArc(bow.c, bow.r, paper, bow.a0, bow.a1) : thickSeg(a, b, paper);
}

/** The broad leaf and paired rolled marks of 36 L3 C3. The origin is where its stem meets the notch. */
function standingLeaf(paper: number): Region[] {
  const half: Region = [
    leafArc([0, 50], [29, 36], 64, [38, 65]),
    leafArc([29, 36], [40, 2], 25, [17, 13]),
    leafArc([40, 2], [19, -11], 25, [20, 14]),
    leafArc([19, -11], [0, -2], 20, [10, 8]),
  ];
  const body = [...half, ...reversedRun(half.map(mirrored))];
  const ribs: Region[] = [
    vein([7, 5], [1.1, 48], 1.6, paper),
    vein([10, 7], [37, 5], 3.5, paper),
    vein([8, 8], [39, 15], 4.7, paper),
    vein([7, 9], [34, 25], 4.2, paper),
    vein([6.5, 12], [25, 34], 3.4, paper),
    vein([6, 15], [16.2, 40], 2, paper),
    vein([5.4, 20], [9.1, 46.6], .9, paper),
    vein([12, 0], [26.4, -7], 2.2, paper),
  ];
  const roll: V = [10, 1.5];
  const rollRadius = 6.1;
  const rollEnd = 312 * DEG;
  ribs.push(thickArc(roll, rollRadius, paper, 23 * DEG, rollEnd), disc(onCircle(roll, rollRadius, rollEnd), paper / 2));
  return carve([body], [...ribs, ...ribs.map((one) => one.map(mirrored))]);
}

/** The three continuous stems, opening into the broad level foot in 36 L3 C3. */
const standingFoot: V = [56, -86];

function standingStems(paper: number): Region[] {
  const shoulder: Circle = at(45, -34, 40);
  const foot = standingFoot;
  const start: V = [5, 39];
  const join: V = [5, -34];
  const root: V = [45, 6];
  const lowerRoot: V = [49, -4];
  const right: Region = [
    seg(start, join),
    arcTo(shoulder, join, root, false),
    seg(root, lowerRoot),
    leafArc(lowerRoot, foot, 45.5, [72, -42]),
  ];
  const flip = ([x, y]: V): V => [-x, y];
  const stem: Region = [seg(flip(start), start), ...right, seg(foot, flip(foot)), ...reversedRun(right.map(mirrored))];
  return carve([stem], [thickSeg([5, -32], [5, -88], paper)]);
}

/** 立あふひ has a broad foot, an upright leaf and a pair turning a little above the horizontal. */
export function tachiAoiFromBookBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideLine(C0, [100, 4]);
  const scale = (R - .1) / Math.hypot(...standingFoot);
  const paper = PAPER / scale;
  c.zoom(scale);
  const leaf = standingLeaf(paper);
  c.fill("hollyhock", toPath(standingStems(paper), { k: 1 }), "evenodd");
  const places: Placing[] = [
    { k: 1, at: [0, 36.5] },
    { k: 1, turn: 75, at: [46, 0] },
    { k: 1, turn: -75, at: [-46, 0] },
  ];
  c.group(() => layerParts(c, () => {
    fillPart(c, "hollyhock", leaf, places[0]);
    for (const placing of places.slice(1)) fillPart(c, "hollyhock", leaf, placing, paper);
  }));
}
