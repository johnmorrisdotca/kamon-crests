// 尻合わせ三つ葉葵: the three hollyhock leaves as the 1892 crest book draws it (伊呂波分新撰紋帳, frame 37, right page, first row, first column from the right: 三ッあふひ):
// three hollyhock leaves a third of a turn apart, their tips outward and their notches toward a round middle. Each curl at a leaf's
// foot is the head of a hooked band that runs out along the leaf's foot, and the space between the bands and the middle is ink,
// parted by single lines from the middle to each notch and to each meeting of two leaves. Units are hundredths of the tips' reach
// from the middle.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carve, carveWhere, circleThrough, disc, inside, onCircle, reversedRun, thickArc, thickSeg, toPath, vadd } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

/**
 * The leaf: its tip 63 above the point between its curls, a lobe of 27 with its side bowed on a circle of 135, a curl of 5, a bud and
 * seven pointed blades a side.
 */
const LEAF: BookLeaf = { tip: 63, lobe: { c: [21, 7], r: 27 }, side: 135, curl: { c: [12, 0], r: 5 }, bud: { low: 7, high: 51, half: 6 }, veins: [1, 16, 32, 52, 70, 85, 101], blade: { share: 0.22, from: 6.5 } };
/** How far the point between a leaf's curls stands from the middle. */
const OUT = 37;
/** The round middle. */
const MIDDLE = 15;
/** The ink between the middle and the leaves reaches out to where two leaves meet. */
const HUB = 40;
/** The head round each curl, and where its band leaves it and ends on the leaf's edge: degrees about the curl and about the lobe. */
const HEAD = 7.6;
const HEAD_FROM = 150;
const BAND_FROM = -50;
const BAND_TO = -22;
/** The band's upper edge is an arc of this circle, bowed toward the leaf's foot. */
const BAND_BOW = 60;

const at = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];
const turned = (p: V, turn: number): V => [p[0] * Math.cos(turn * DEG) + p[1] * Math.sin(turn * DEG), -p[0] * Math.sin(turn * DEG) + p[1] * Math.cos(turn * DEG)];
/** Each outline traced clockwise on the page: the carved outlines go the other way, so they are run backwards (rule 11). */
const clockwise = (loops: Region[]): Region[] => loops.map(reversedRun);

/** Draws the three leaves so that their tips reach `reach` on the page. */
export function shiriAwaseMitsubaAoiBuild(c: Builder, reach: number): void {
  const k = reach / (OUT + LEAF.tip);
  const hair = WEIGHT.hair / k;
  // The band's upper edge: from the head below the curl, out to the lobe's edge, as a white line that the blades stop short of.
  const from: V = onCircle(LEAF.curl.c, HEAD, BAND_FROM * DEG);
  const to: V = onCircle(LEAF.lobe.c, LEAF.lobe.r, BAND_TO * DEG);
  const bow: Circle = circleThrough(from, to, BAND_BOW, [30, 60]);
  const edge = arcTo(bow, from, to, true);
  if (edge.t !== "A") throw new Error("shiri-awase-mitsuba-aoi: the band's edge is an arc");
  const band = thickArc(bow.c, bow.r, hair, edge.a0, edge.a1 + 0.2);
  const head = thickArc(LEAF.curl.c, HEAD, hair, BAND_FROM * DEG, HEAD_FROM * DEG);
  const raw = bookLeaf(LEAF, hair, [band]);
  // The cells are an outline with holes, read even-odd: the head's line is cut from them where they are ink.
  const inCells = (p: V): boolean => raw.cells.filter((loop) => inside(loop, p)).length % 2 === 1;
  const parts = { ...raw, cells: carveWhere([...raw.cells.flat(), ...head], (p) => inCells(p) && !inside(head, p)) };
  const right = { ...parts, cells: clockwise(parts.cells), bud: reversedRun(parts.bud), blades: clockwise(parts.blades) };

  c.precision(3);
  c.guideCircle(C0, reach);
  c.guideSpokes(6, 0, reach);
  // The middle: a black disc with a white line round it, and the ink out to the leaves, parted by a line to each notch and to each
  // meeting of two leaves.
  c.fill("hollyhock", toPath(clockwise([disc([0, 0], MIDDLE)]), { k }));
  const lobes = [0, 120, 240].flatMap((turn) => parts.lobes.map((lobe) => disc(turned(vadd(lobe.c, [0, OUT]), turn), lobe.r + hair)));
  const lines = [0, 60, 120, 180, 240, 300].map((turn) => thickSeg([0, 0], at(turn, HUB + 5), hair));
  c.fill("hollyhock", toPath(clockwise(carve([disc([0, 0], HUB)], [disc([0, 0], MIDDLE + hair), ...lobes, ...lines])), { k }), "evenodd");
  for (const turn of [0, 120, 240]) fillBookLeaf(c, right, { k, at: at(turn, OUT * k), turn }, parts);
}
