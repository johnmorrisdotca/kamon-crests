// Crests of arms and tools, ruled and struck: arrows, the arrow's nock, axes and sickles. Each is set out in its own frame, the
// centre at (0, 0), x to the right and y up, and scaled so that its farthest point stands on the layout circle. The arrows
// and the crossed nocks are measured from their own cells in the crest book of 1892 (伊呂波分新撰紋帳, frame 29), named beside each;
// the single nock's default proportions are from a public picture, named beside it. The drawing is this construction.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carve, circleCircle, circleThrough, disc, lineLine, moved, nearest, onCircle, onPage, rotated, seg, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));
/** A region turned `deg` clockwise about the frame's centre, then moved by `by`. */
const put = (region: Region, deg: number, by: V = [0, 0]): Region => region.map((p) => moved(rotated(p, -deg * DEG), by));
const putAll = (regions: Region[], deg: number, by: V = [0, 0]): Region[] => regions.map((region) => put(region, deg, by));
/** Points round some outlines: every corner, and each arc every few degrees. */
const pointsOf = (regions: Region[]): V[] =>
  regions.flatMap((region) => region.flatMap((p) => (p.t === "L" ? [p.a] : Array.from({ length: 25 }, (_, i) => onCircle(p.c, p.r, p.a0 + ((p.a1 - p.a0) * i) / 24)))));
/**
 * Where a crest that is the same left and right stands in the layout circle: how far up the middle of the smallest circle about
 * a point of the upright line that holds it all is, and that circle's radius.
 */
const fit = (regions: Region[]): { up: number; reach: number } => {
  const points = pointsOf(regions);
  const reach = (up: number): number => Math.max(...points.map((p) => Math.hypot(p[0], p[1] - up)));
  let [lo, hi] = [-100, 100];
  for (let i = 0; i < 60; i += 1) {
    const [a, b] = [lo + (hi - lo) / 3, hi - (hi - lo) / 3];
    if (reach(a) < reach(b)) hi = b;
    else lo = a;
  }

  return { up: (lo + hi) / 2, reach: reach((lo + hi) / 2) };
};
/** The outlines (the ink, the white cut from it, the ink, and so on) moved so that the middle of the ink's circle is the centre, and the scale that brings that circle to `reach`. */
export const centred = (sets: Region[][], reach: number, keep = false): { sets: Region[][]; placing: Placing; up: number } => {
  const ink = sets.filter((_, i) => i % 2 === 0).flat();
  // `keep` leaves the frame's own centre where it is: a crossed pair in a ring crosses on the centre.
  const at = keep ? { up: 0, reach: Math.max(...pointsOf(ink).map((p) => Math.hypot(...p))) } : fit(ink);

  return { sets: sets.map((regions) => putAll(regions, 0, [0, -at.up])), placing: { k: reach / at.reach }, up: at.up };
};

/**
 * The fletched end of an arrow, upright, its shaft on the y axis and the nock at the top. Each vane is the space between four
 * ruled lines: the white beside the shaft, the outer edge leaning out towards the nock, and a top and a bottom that rise outwards at
 * one slope, so the top is a notch and the bottom a point. Bands of white lines cross each vane at the same slope.
 */
interface Fletch {
  /** Half the shaft's width, and the white between the shaft and a vane. */
  shaft: number;
  gap: number;
  /** The shaft's ends. */
  nock: number;
  foot: number;
  /** A vane's outer edge: its distance from the axis at y = 0, and how much farther out it stands for each unit up. */
  wide: number;
  lean: number;
  /** The rise of the vane's top, bottom and bands for each unit out, and where the top and the bottom lines cross the axis. */
  slope: number;
  top: number;
  bottom: number;
  /** The white lines across a vane: where each one's middle crosses the axis, and their width measured along the shaft. */
  bands: number[];
  band: number;
  /** White lines ruled level across the shaft (the bindings), and their width. */
  ties?: number[];
  /** The slit of the nock: its width and its depth. */
  slit?: [number, number];
}

/** One vane's outline, `grow` wider all round: `side` is 1 for the right vane and -1 for the left. */
const vane = (f: Fletch, side: number, grow = 0): Region => {
  const inner = f.shaft + f.gap - grow;
  const across = grow * Math.hypot(1, f.slope);
  const out = grow * Math.hypot(1, f.lean);
  const edge = (y: number): V => [f.wide + out + f.lean * y, y];
  const level = (cut: number, x: number): V => [x, cut + f.slope * x];
  const corner = (cut: number): V => lineLine(edge(0), edge(1), level(cut, 0), level(cut, 1));
  const points: V[] = [level(f.top + across, inner), corner(f.top + across), corner(f.bottom - across), level(f.bottom - across, inner)];

  return polygon(points.map(([x, y]): V => [side * x, y]));
};

const shaftOf = (f: Fletch, grow = 0): Region => polygon([[-f.shaft - grow, f.foot - grow], [f.shaft + grow, f.foot - grow], [f.shaft + grow, f.nock + grow], [-f.shaft - grow, f.nock + grow]]);

/** The ink of a fletched end and the white lines cut from it. */
const fletched = (f: Fletch): { black: Region[]; white: Region[] } => {
  const white: Region[] = [];
  for (const side of [1, -1]) for (const cut of f.bands) white.push(thickSeg([side * (f.shaft + f.gap / 2), cut + f.slope * (f.shaft + f.gap / 2)], [side * 2 * f.wide, cut + f.slope * 2 * f.wide], f.band / Math.hypot(1, f.slope)));
  for (const y of f.ties ?? []) white.push(thickSeg([-f.shaft - f.gap / 2, y], [f.shaft + f.gap / 2, y], f.band * 0.75));
  if (f.slit !== undefined) white.push(polygon([[-f.slit[0] / 2, f.nock - f.slit[1]], [f.slit[0] / 2, f.nock - f.slit[1]], [f.slit[0] / 2, f.nock + 2], [-f.slit[0] / 2, f.nock + 2]]));

  return { black: [vane(f, 1), vane(f, -1), shaftOf(f)], white };
};

/** Two arrows side by side: the feathered end each is drawn from, and the distance of each shaft from the middle. */
interface Pair {
  fletch: Fletch;
  apart: number;
}

/**
 * Two arrows side by side, 並び矢, from the plain print (frame 29, right page, fourth row, fourth column), in units of half a
 * shaft's length measured over the outer edges of its printed lines: each shaft 5.6 across with a white line 3.2 wide each side
 * (the print's shaft is a hollow rectangle and its lines are the white here); a vane 38.8 out at the shaft's middle, leaning out
 * 0.072 for each unit up; its top, its foot and its bands rise 0.54 outwards; three white lines 3.6 wide, 8.7 apart, cross it near
 * each end; the shafts 44.2 either side of the middle. The print draws the two arrows a little unevenly; they are drawn alike.
 */
const PLAIN_PAIR: Pair = {
  fletch: { shaft: 2.8, gap: 3.2, nock: 100, foot: -100, wide: 38.8, lean: 0.072, slope: 0.54, top: 65.7, bottom: -88, bands: [-53.7, -45.9, -38.1, 13.5, 22.2, 30.9], band: 3.6 },
  apart: 44.2,
};

/**
 * The same pair inside a ring, from its own print (frame 29, left page, third row, first column): the vanes 38.2 out, leaning
 * out 0.062, rising 0.475 outwards, the bands 3.9 wide and 8.1 to 8.9 apart, each shaft 6.6 across with a white line 3.6 wide each
 * side, and the shafts 43.6 either side of the middle. The corners of the vanes touch the ring.
 */
const RINGED_PAIR: Pair = {
  fletch: { shaft: 3.3, gap: 3.6, nock: 100, foot: -100, wide: 38.2, lean: 0.062, slope: 0.475, top: 63.1, bottom: -85.2, bands: [-51.6, -43.5, -35.4, 13.3, 22.2, 31], band: 3.9 },
  apart: 43.6,
};

export const narabiYaBuild = (c: Builder, part: string, reach: number, ringed = false): void => {
  const { fletch, apart } = ringed ? RINGED_PAIR : PLAIN_PAIR;
  const one = fletched(fletch);
  const { sets, placing, up } = centred([-apart, apart].flatMap((x) => [putAll(one.black, 0, [x, 0]), putAll(one.white, 0, [x, 0])]), reach);
  c.guideCircle(C0, reach);
  for (const x of [-apart, apart]) c.guideLine(onPage([x, -100 - up], placing), onPage([x, 100 - up], placing));
  for (const i of [0, 2]) c.group(() => c.fill(part, toPath(carve(sets[i], sets[i + 1]), placing)));
};

// The feathered ends at frame 29, right r3c4 and left r3c2, share straight outer edges and paired bands.
const BOOK_FLETCH: Fletch = {
  shaft: 4, gap: 1.5, nock: 100, foot: -100, wide: 38, lean: 0.045,
  slope: 0.52, top: 77, bottom: -88, bands: [-54, -46, -38, 19, 27, 35], band: 2.75,
};

/** Reuse the ruled feathered end at its centre, or at each of three equally spaced shafts. */
export const bookArrowRowsBuild = (c: Builder, part: string, reach: number, shafts: number[]): void => {
  const one = fletched(BOOK_FLETCH);
  const outlines = shafts.map((x): [Region[], Region[]] => [putAll(one.black, 0, [x, 0]), putAll(one.white, 0, [x, 0])]);
  const { sets, placing, up } = centred(outlines.flat(), reach);
  for (const x of shafts) c.guideLine(onPage([x, -100 - up], placing), onPage([x, 100 - up], placing));
  for (let i = 0; i < sets.length; i += 2) c.group(() => c.fill(part, toPath(carve(sets[i], sets[i + 1]), placing)));
};

const RADIAL_FLETCH: Fletch = {
  shaft: 1.6, gap: 1.1, nock: 61, foot: 5.5, wide: 19, lean: 0.05,
  slope: 0.34, top: 53.8, bottom: 17, bands: [23, 26, 29, 37, 40, 43], band: 1.35,
};

/** Three short fletchings face out around the pierced hub of the thread-ringed print (frame 29, left r1c2). */
export const itowaMitsuYaBuild = (c: Builder, reach: number): void => {
  const one = fletched(RADIAL_FLETCH);
  const { sets, placing } = centred([[...one.black], [...one.white]], reach, true);
  const ink = carve(sets[0], sets[1]);
  for (const angle of [0, 120, 240]) {
    const tip = onCircle([0, 0], RADIAL_FLETCH.nock, (90 - angle) * DEG);
    c.guideLine(C0, onPage(tip, placing));
    c.group(() => c.fill("arrow", toPath(putAll(ink, angle), placing)));
  }
  c.fill("arrow", toPath(carve([disc([0, 0], 5.4)], [disc([0, 0], 1.25)]), placing));
};

/**
 * Two fletched ends crossed, 違い矢, from the ringed print (frame 29, left page, second row, first column), in units of half a
 * shaft's length (the shaft's ends, over the outer edges of its printed lines, 100 either side of the crossing): the shaft 4 across
 * between the lines of its hollow print, a white line 3.2 wide each side of it; a vane 34.6 out at the crossing, leaning out 0.075
 * for each unit up; its top, its foot and its bands rising 0.7 outwards; three white lines 3.7 wide and about 9 apart near each end;
 * and a white line 3.2 wide where one passes under. The shafts lean 46.7 degrees each side of upright and their ends touch the ring.
 * The print draws the two arrows unevenly (the vane ends rise 0.5 on one and 0.85 on the other); they are drawn alike.
 */
const CROSSED: Fletch = { shaft: 2, gap: 3.2, nock: 100, foot: -100, wide: 34.6, lean: 0.075, slope: 0.7, top: 60.5, bottom: -93.5, bands: [-60.5, -51.8, -43.8, 12.1, 21.2, 30.3], band: 3.7 };
const CROSSED_PARTING = 3.2;
const CROSSED_LEAN = 46.7;
const PARTING = 2.3;

/** The two lines the shafts of a crossed pair lie on, `deg` each side of upright, through the point `up` above the centre. */
const crossLines = (c: Builder, placing: Placing, deg: number, up: number): void => {
  for (const side of [-1, 1]) c.guideLine(onPage([-side * 100 * Math.sin(deg * DEG), -100 * Math.cos(deg * DEG) + up], placing), onPage([side * 100 * Math.sin(deg * DEG), 100 * Math.cos(deg * DEG) + up], placing));
};

export const chigaiYaBuild = (c: Builder, part: string, reach: number): void => {
  const one = fletched(CROSSED);
  const over = [vane(CROSSED, 1, CROSSED_PARTING), vane(CROSSED, -1, CROSSED_PARTING), shaftOf(CROSSED, CROSSED_PARTING)];
  const { sets, placing, up } = centred([putAll(one.black, -CROSSED_LEAN), [...putAll(one.white, -CROSSED_LEAN), ...putAll(over, CROSSED_LEAN)], putAll(one.black, CROSSED_LEAN), putAll(one.white, CROSSED_LEAN)], reach, true);
  c.guideCircle(C0, reach);
  crossLines(c, placing, CROSSED_LEAN, -up);
  for (const i of [0, 2]) c.group(() => c.fill(part, toPath(carve(sets[i], sets[i + 1]), placing)));
};

/**
 * Two whole arrows crossed, 違い矢, as the crest book of 1892 has them (frame 29): each 50 degrees from upright and crossing well
 * below their middles, the fletched ends up; the arrow in front, its nock at the upper right, ends in a forked head, and the one
 * behind in a leaf-shaped head with a drop cut from it. In units of half the crest's width, from the crossing: the nock 98 up the
 * shaft and the head's foot 73 down it; the shaft 4 wide; a vane out to 29 from the shaft's middle, from 9 to 83 up the shaft, its ends rising 0.54 outwards;
 * two bands of three white lines across each vane.
 */
const WHOLE: Fletch = { shaft: 2, gap: 1.5, nock: 98, foot: -78, wide: 29, lean: 0, slope: 0.54, top: 81, bottom: 7, bands: [61, 56, 51, 34, 29, 24], band: 1.6 };
const LEAN = 50;
/** The forked head: the black between a circle of 16 and a circle of 15 struck 8 farther down the shaft, which meet in the two points. */
const fork = (): Region[] => carve([disc([0, -91], 16)], [disc([0, -99], 15)]);
/**
 * The leaf head: a circle of 17 on the shaft, and a point 25 beyond its centre, joined to it by the arcs of two circles of 12 that
 * touch the circle from outside. A drop is cut from it: a circle of 5 and the two lines from a point 10 beyond its centre that touch it.
 */
const leaf = (y = -90, k = 1): { black: Region; white: Region } => {
  const body: Circle = { c: [0, y], r: 17 * k };
  const tip: V = [0, y - 25 * k];
  const sideRadius = 12 * k;
  const side: Circle = { c: nearest(circleCircle(body.c, body.r + sideRadius, tip, sideRadius), [20 * k, y - 26 * k]), r: sideRadius };
  const other: Circle = { c: [-side.c[0], side.c[1]], r: sideRadius };
  const touch = (circle: Circle): V => [body.c[0] + ((circle.c[0] - body.c[0]) * body.r) / (body.r + sideRadius), body.c[1] + ((circle.c[1] - body.c[1]) * body.r) / (body.r + sideRadius)];
  const hole: Circle = { c: [0, y + k], r: 5 * k };
  const point: V = [0, y - 9 * k];
  const lift = Math.acos(hole.r / (10 * k));
  const [right, left] = [onCircle(hole.c, hole.r, -Math.PI / 2 + lift), onCircle(hole.c, hole.r, -Math.PI / 2 - lift)];

  return {
    black: [arcTo(body, touch(other), touch(side), false), shortArc(side, touch(side), tip), shortArc(other, tip, touch(other))],
    white: [arcTo(hole, left, right, false), seg(right, point), seg(point, left)],
  };
};

const THREE_ARROWS: Fletch = {
  shaft: 2, gap: 0.95, nock: 100, foot: -80, wide: 24.5, lean: 0.078,
  slope: 0.5, top: 79, bottom: 24, bands: [35, 39, 43, 60, 64, 68], band: 1.45,
};

/** Three small eyed heads opposite three feathered ends, as printed in frame 29, left r2c2 and r3c4. */
export const threeWholeArrowsBuild = (c: Builder, reach: number, ringed = false): void => {
  const f = ringed ? { ...THREE_ARROWS, foot: -53, top: 81, bottom: 18 } : THREE_ARROWS;
  const head = ringed ? leaf(-56, 0.56) : leaf(-83, 0.61);
  const one = fletched(f);
  const blade = [...one.black, head.black];
  const white = [...one.white, ...(ringed ? [] : [head.white])];
  const angles = ringed ? [61, -61, 0] : [60, -60, 180];
  const offset: V = [0, ringed ? -15 : 0];
  const screen = shaftOf(f, 1.9);
  const outlines = angles.map((angle, i): [Region[], Region[]] => [
    putAll(blade, angle, offset),
    [...putAll(white, angle, offset), ...angles.slice(i + 1).map((front) => put(screen, front, offset))],
  ]);
  const { sets, placing } = centred(outlines.flat(), reach, true);
  for (const angle of angles) c.guideLine(onPage(offset, placing), onPage(onCircle(offset, 100, (90 - angle) * DEG), placing));
  for (let i = 0; i < sets.length; i += 2) c.group(() => c.fill("arrow", toPath(carve(sets[i], sets[i + 1]), placing)));
};

const SWORD_ARROW: Fletch = {
  shaft: 2.65, gap: 1.25, nock: 147, foot: 16.8, wide: 27, lean: 0.13,
  slope: 0.33, top: 130, bottom: 33, bands: [51, 56, 61, 91, 96, 101], band: 1.6,
};

/** Three flared blades alternate with three feathered ends around the central disc, frame 29 left r1c3. */
export const mitsuKenYaBuild = (c: Builder, reach: number): void => {
  const one = fletched(SWORD_ARROW);
  const fletch = carve(one.black, one.white);
  const foot: V = [4.4, 15];
  const shoulder: V = [43, 132];
  const tip: V = [0, 149];
  const backFoot: V = [-foot[0], foot[1]];
  const backShoulder: V = [-shoulder[0], shoulder[1]];
  const blade = [
    shortArc(circleThrough(foot, shoulder, 157, [150, 45]), foot, shoulder),
    shortArc(circleThrough(shoulder, tip, 71, [42, 195]), shoulder, tip),
    shortArc(circleThrough(tip, backShoulder, 71, [-42, 195]), tip, backShoulder),
    shortArc(circleThrough(backShoulder, backFoot, 157, [-150, 45]), backShoulder, backFoot),
    seg(backFoot, foot),
  ];
  const layout = [...fletch, put(blade, 60), put(blade, 180), put(blade, 300), ...putAll(fletch, 120), ...putAll(fletch, 240)];
  const { placing } = centred([layout], reach, true);
  c.guideSpokes(6);
  for (const angle of [0, 120, 240]) {
    c.group(() => c.fill("arrow", toPath(putAll(fletch, angle), placing)));
    c.group(() => c.fill("sword", toPath([put(blade, angle + 60)], placing)));
  }
  c.fill("arrow", toPath([disc([0, 0], 13.4)], placing));
};

export const chigaiYaWholeBuild = (c: Builder, part: string, reach: number): void => {
  const one = fletched(WHOLE);
  const head = leaf();
  const over = [vane(WHOLE, 1, PARTING), vane(WHOLE, -1, PARTING), shaftOf(WHOLE, PARTING)];
  const { sets, placing, up } = centred(
    [putAll([...one.black, head.black], -LEAN), [...putAll([...one.white, head.white], -LEAN), ...putAll(over, LEAN)], putAll([...one.black, ...fork()], LEAN), putAll(one.white, LEAN)],
    reach,
  );
  c.guideCircle(C0, reach);
  crossLines(c, placing, LEAN, -up);
  for (const i of [0, 2]) c.group(() => c.fill(part, toPath(carve(sets[i], sets[i + 1]), placing)));
};

/**
 * The arrow's nock, 矢筈: the end of the arrow that takes the string, drawn as one broad vane with a notch in its top and a point
 * at its foot. The defaults are measured from the Wikimedia Commons picture Japanese crest Maru ni Yahazu, the source of 矢筈 and
 * 丸に矢筈, in units of its ring's outer radius: its sides 29.65 out at the middle, leaning out 0.098 for each unit up; the notch's
 * foot 52.9 up and the point 78.4 down, their lines rising 0.48 outwards.
 */
type Nock = [number, number, number, number, number, number];
const yahazuOutline = ([wide, lean, notch, point, top, bottom]: Nock = [29.65, 0.098, 0.48, 0.48, 52.9, -78.4]): Region => {
  const corner = (cut: number, slope: number): V => lineLine([wide, 0], [wide + lean, 1], [0, cut], [1, cut + slope]);
  const right = [corner(top, notch), corner(bottom, point)];
  return polygon([[0, top], right[0], right[1], [0, bottom], [-right[1][0], right[1][1]], [-right[0][0], right[0][1]]]);
};

export const yahazuBuild = (c: Builder, part: string, reach: number, keep = false, measures?: Nock): void => {
  const { sets, placing } = centred([[yahazuOutline(measures)]], reach, keep);
  c.guideCircle(C0, reach);
  c.guideLine(onPage([0, -100], placing), onPage([0, 100], placing));
  c.fill(part, toPath(sets[0], placing));
};

/**
 * The nock of the pair with no ring (frame 29, left r3c3), in the same units: the book's two nocks averaged, their length from the
 * point to the prongs' tips made the one above's. Its sides lean out 0.101 for each unit up; the notch's lines rise 0.61 outwards
 * and the point's 0.705, so the notch is deeper and the point blunter.
 */
export const BOOK_YAHAZU: Nock = [30.7, 0.101, 0.61, 0.705, 47.3, -78.5];

/**
 * The nock of the ringed pair (frame 29, left page, first row, fourth column from the right: 丸ニちがひ矢はづ), in units of the ring's
 * outer radius (155.6 of the book's pixels), measured along each nock's own axis from the ring's centre and to the outer edge of
 * the book's outline. The two printed nocks are averaged: the sides 34.85 out at the centre, leaning out 0.078 for each unit up;
 * the notch's foot 57.9 up, its lines rising 0.59 outwards; the point 86 down, its lines rising 0.84.
 */
export const RINGED_CROSSED_YAHAZU: Nock = [34.85, 0.078, 0.59, 0.84, 57.9, -86];

/** The printed nocks lean 51.3 degrees to the right and 45.1 to the left of upright; the pair is drawn as mirror images at their mean. */
const RINGED_CROSSED_LEAN = 48.2;

/**
 * The ringed pair at its printed size: the prongs' tips reach into the ring, as the book's touch its inner line, and the nock
 * that rises to the right is in front.
 */
export const printedCrossedYahazuBuild = (c: Builder, outer: number): void => {
  const nock = yahazuOutline(RINGED_CROSSED_YAHAZU);
  const placing: Placing = { k: outer / 100 };
  const front = put(nock, RINGED_CROSSED_LEAN);
  const back = put(nock, -RINGED_CROSSED_LEAN);
  const screen = [-1.45, 0, 1.45].map((x) => put(nock, RINGED_CROSSED_LEAN, [x, 0]));
  crossLines(c, placing, RINGED_CROSSED_LEAN, 0);
  c.group(() => c.fill("arrow-nock", toPath(carve([back], screen), placing)));
  c.group(() => c.fill("arrow-nock", toPath([front], placing)));
};

/** The ringed pair crosses at its centre, with the upper-right nock in front (frame 29, left r1c4). */
export const ringedCrossedYahazuBuild = (c: Builder, reach: number, measures?: Nock): void => {
  const nock = yahazuOutline(measures);
  const front = put(nock, 45);
  const back = put(nock, -45);
  const screen = [-1.45, 0, 1.45].map((x) => put(nock, 45, [x, 0]));
  const { sets, placing } = centred([[back], screen, [front]], reach, true);
  crossLines(c, placing, 45, 0);
  c.group(() => c.fill("arrow-nock", toPath(carve(sets[0], sets[1]), placing)));
  c.group(() => c.fill("arrow-nock", toPath(sets[2], placing)));
};

/**
 * Three upright nocks side by side in a ring (frame 29, left r4c3), the book's three averaged in its pixels, the origin halfway
 * between the point and the prongs' tips: the sides 30.64 out at the middle, leaning out 0.040 for each unit up; the notch's foot
 * 71.9 up, its lines rising 0.485 outwards; the point 88.5 down, its lines rising 0.457. The nocks stand 71.7 apart, so that
 * neighbouring prongs come a narrow white apart.
 */
const ROW_YAHAZU: Nock = [30.64, 0.0401, 0.485, 0.457, 71.9, -88.5];

const ROW_APART = 71.7;

/** The book's group sits 3.5 below the ring's centre. */
const ROW_DOWN = -3.5;

export const ringedRowYahazuBuild = (c: Builder, reach: number): void => {
  const nock = yahazuOutline(ROW_YAHAZU);
  const { sets, placing } = centred([[-ROW_APART, 0, ROW_APART].map((x) => put(nock, 0, [x, ROW_DOWN]))], reach, true);
  c.guideCircle(C0, reach);
  for (const x of [-ROW_APART, 0, ROW_APART]) c.guideLine(onPage([x, -100], placing), onPage([x, 100], placing));
  for (const one of sets[0]) c.fill("arrow-nock", toPath([one], placing));
};
