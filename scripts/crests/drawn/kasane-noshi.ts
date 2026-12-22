// かさねのし (重ね熨斗), frame 26 of the 1892 crest book (left page, first row, first column from the right): three bundles of noshi
// strips stand round a round knot, each bound by a tie of two cords and spread above it into three panels with cut ends, and three
// heart-shaped loops of noshi lie over them, one between each two bundles. A loop is two curled strips whose ends meet in a cleft,
// with a pointed tongue standing in its opening. The print is in outline; here every strip, cord, panel and loop is black, and a
// printed line between two of them is a white line.
//
// The frame: the knot's centre at (0, 0), x to the right, y up, in the cell's own measure (1.7 pixels of the full-size scan to a
// unit), which is drawn `K` times the size on the page. The bundle that stands straight up and the loop that hangs straight down
// are set out, each with its left half the mirror of its right, and the same two are built at the places a third of a turn round.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, angleOf, arcA, carve, circleCircle, disc, mirrored, nearest, onCircle, reversedRun, rotated, seg, tangentCircle, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const motif = "noshi";
/** The figure is drawn this many times the cell's measure, so that its farthest points stand near the layout circle. */
const K = 1.06;
const PLACING: Placing = { k: K };
/** Every white line. */
const GAP = 1.8;
/** The round knot at the middle, to the middle of its printed line. */
const KNOT = 12;

/** The loop that hangs straight down, its left half: the round of its lobe, outside and inside, and the circles its sides are arcs of. */
const LOBE: Circle = { c: [-16.5, -66], r: 22 };
const OPENING: Circle = { c: [-12.5, -58], r: 13.5 };
const SIDE = 60;
/** Where the loop's outer line leaves the knot, in degrees, and where its inner line and the tongue's edge leave it. */
const LOOP_ROOT = 243;
const OPENING_ROOT: V = [-3, -12];
/** The tongue: its shoulder and its point. */
const TONGUE_SHOULDER: V = [-8, -35];
const TONGUE_POINT: V = [0, -43];

/** The bundle that stands straight up: the tie's foot, middle and top, how far apart the strips' white lines stand at the tie and at the knot, and the panels' corners. */
const TIE = [38.5, 44, 49.5] as const;
const STRIP_LINES = [5.85, 3.4] as const;
const PANEL_FOOT: V = [-5.5, 49.5];
const PANEL_SHOULDER: V = [-15, 80.5];
const PANEL_POINT: V = [0, 90];
const SIDE_CORNER: V = [-29, 84.5];
const SIDE_HEEL: V = [-45, 55.5];

const flip = ([x, y]: V): V => [-x, y];
const bothHalves = (left: Region): Region => [...left, ...reversedRun(left.map(mirrored))];
const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));
const turned = (regions: Region[], turn: number): Region[] => regions.map((region) => region.map((piece) => rotated(piece, -turn * DEG)));

/** The left half of a closed line of the loop, from the axis by the knot to the axis in the cleft: a side that is an arc of a circle of `SIDE` from `root`, running without a bend into the round of the lobe. `out` moves the whole line outward. */
const halfLine = (root: V, lobe: Circle, out: number): Region => {
  const side = tangentCircle({ c: root, r: 0 }, 1, lobe, -1, SIDE, [SIDE, lobe.c[1]]);
  const join = onCircle(side.c, side.r + out, angleOf(side.c, lobe.c));
  const start = nearest(circleCircle(side.c, side.r + out, [0, 0], Math.hypot(root[0], root[1])), root);
  const end = nearest(circleCircle(lobe.c, lobe.r + out, flip(lobe.c), lobe.r + out), [0, -R]);
  const after = (from: number, to: number): number => (to < from ? to + 360 * DEG : to);
  const leaving = angleOf(side.c, start);
  const round = angleOf(lobe.c, join);

  return [seg([0, 0], start), arcA(side.c, side.r + out, leaving, after(leaving, angleOf(side.c, join))), arcA(lobe.c, lobe.r + out, round, after(round, angleOf(lobe.c, end)))];
};

const loopRoot = onCircle([0, 0], KNOT, LOOP_ROOT * DEG);
const outside = (out: number): Region => bothHalves(halfLine(loopRoot, LOBE, out));
const opening = bothHalves(halfLine(OPENING_ROOT, OPENING, 0));
const aroundKnot = disc([0, 0], KNOT + GAP / 2);

/** The loop: its two curled strips, parted by the cleft, and the tongue in its opening. */
const loop = (): Region[] => {
  const cleft = thickSeg([0, OPENING.c[1]], [0, -2 * R], GAP);
  const strips = carve([outside(-GAP / 2)], [opening, cleft, aroundKnot]);
  const tongue = carve([polygon([OPENING_ROOT, TONGUE_SHOULDER, TONGUE_POINT, flip(TONGUE_SHOULDER), flip(OPENING_ROOT)])], [aroundKnot]);

  return [...strips, ...tongue];
};

/** The bundle: its strips, the tie and the three panels, cut away where the loops on either side lie over it. */
const bundle = (): Region[] => {
  const [foot, middle, top] = TIE;
  const left: V[] = [[-8, 0], [-25, foot], SIDE_HEEL, SIDE_CORNER, PANEL_SHOULDER];
  const whole = polygon([...left, PANEL_POINT, ...left.map(flip).reverse()]);
  const [atTie, atKnot] = STRIP_LINES;
  const strip = (x: number): Region => thickSeg([(x * atKnot) / atTie, KNOT], [x, foot], GAP);
  const parting = thickSeg(PANEL_FOOT, [2 * PANEL_SHOULDER[0] - PANEL_FOOT[0], 2 * PANEL_SHOULDER[1] - PANEL_FOOT[1]], GAP);
  const lines = [foot, middle, top].map((y) => thickSeg([-R, y], [R, y], GAP));
  const over = [...turned([outside(GAP / 2)], 120), ...turned([outside(GAP / 2)], 240)];

  return carve([whole], [...lines, strip(-atTie), strip(0), strip(atTie), parting, parting.map(mirrored), ...over, aroundKnot]);
};

/** Strikes the layout circle, builds the bundle and the loop at their three places, clockwise from the top, and inks the knot last. */
export const kasaneNoshiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const one = bundle();
  const hanging = loop();
  for (const turn of [0, 120, 240]) c.fill(motif, toPath(turned(one, turn), PLACING), "evenodd");
  for (const turn of [240, 0, 120]) c.fill(motif, toPath(turned(hanging, turn), PLACING), "evenodd");
  c.fill(motif, toPath([disc([0, 0], KNOT - GAP / 2)], PLACING));
};
