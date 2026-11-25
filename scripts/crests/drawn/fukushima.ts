// The Fukushima water plantain, 福島沢瀉, struck and ruled in its own frame: the centre at (0, 0), x to the right, y up, the
// layout circle at 100. Its proportions were measured from pictures of the crest; the standing water plantain (立ち沢瀉, in leafy.ts)
// was measured the same way for the differences.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { arcA, carveWhere, disc, inside, mirrored, onPage, seg, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { longLast } from "./leafy.ts";

/** A thing drawn: the outlines it may be bounded by, and whether a point is inside it. */
interface Thing {
  outlines: Piece[];
  has: (p: V) => boolean;
}

const circ = (c: V, r: number): Thing => ({ outlines: disc(c, r), has: (p) => vdist(p, c) < r });
const lensOf = (a: Circle, b: Circle): Thing => ({ outlines: [...disc(a.c, a.r), ...disc(b.c, b.r)], has: (p) => vdist(p, a.c) < a.r && vdist(p, b.c) < b.r });
const bar = (p: V, q: V, w: number): Thing => ({ outlines: thickSeg(p, q, w), has: (p0) => inside(thickSeg(p, q, w), p0) });
const flip = (p: V): V => [-p[0], p[1]];
const mirror = (circle: Circle): Circle => ({ c: flip(circle.c), r: circle.r });

/** The upright lobe: the lens between two circles of 82 on grid points, its tip at (0, 100); its foot lies under the lower lobes. */
const UP: Circle = { c: [-59, 43], r: 82 };
/** A lower lobe is the lens between two circles: the outer edge, which bows up and out to the tip, and the under edge, which runs from the tip to the notch where the lobes meet. The right lobe's; the left is its mirror image. */
const OUTER: Circle = { c: [-39, -70], r: 101 };
const UNDER: Circle = { c: [93, 29], r: 107 };
/** The white round a piece that passes under the leaf. */
const GAP = 3;
/** The white veins: the upright one 3 wide with a long point, the lower ones the band between two circles of 192 and 195. */
const VEIN = 1.5;
const VEIN_TOP = 76;
const VEIN_TIP: Circle = { c: [-118.5, VEIN_TOP], r: 120 };
const SLANT: [Circle, Circle] = [{ c: [-115, -152], r: 192 }, { c: [-115, -152], r: 195 }];
/** The stems all stop on one level line, the middle one a little short. */
const STEM_END = -99;
const STEM_MIDDLE_END = -95;
/** The outer stem is the band between two circles about this point. */
const STEM: V = [165, -80];
const STEM_BAND = [151, 157];

/** One half of the spray, as the right side: its stalk and its four twigs, from, to and width. */
const TWIGS: [V, V, number][] = [[[59, 17], [77, 64], 4], [[67, 41], [60, 52], 3], [[68, 40], [80, 43], 3], [[61, 22], [75, 25], 3], [[60, 20], [50, 35], 3]];
/**
 * A bud: a round body of 7, which narrows to its twig between two ruled lines from its foot; two white slits in from its mouth, each
 * the lens between two circles of 7; and three round tips of 2 at the mouth, one on each finger the slits leave. Every centre and
 * every corner is a grid point. The fourth bud is the third moved, and the fifth the second.
 */
const BUDS: { body: V; foot: [V, V, V]; tips: V[]; slits: [V, V][] }[] = [
  { body: [79, 69], foot: [[75, 60], [73, 66], [82, 63]], tips: [[76, 74], [81, 75], [84, 72]], slits: [[[73, 75], [83, 70]], [[77, 73], [87, 69]]] },
  { body: [56, 56], foot: [[61, 48], [55, 50], [62, 55]], tips: [[50, 57], [53, 61], [57, 62]], slits: [[[48, 54], [57, 60]], [[52, 57], [61, 63]]] },
  { body: [85, 44], foot: [[75, 41], [79, 47], [82, 38]], tips: [[88, 49], [91, 46], [91, 41]], slits: [[[85, 52], [89, 42]], [[87, 48], [90, 37]]] },
  { body: [80, 26], foot: [[70, 23], [74, 29], [77, 20]], tips: [[83, 31], [86, 28], [86, 23]], slits: [[[80, 34], [84, 24]], [[82, 30], [85, 19]]] },
  { body: [46, 39], foot: [[51, 31], [45, 33], [52, 38]], tips: [[40, 40], [43, 44], [47, 45]], slits: [[[38, 37], [47, 43]], [[42, 40], [51, 46]]] },
];
const BUD = 7;
const TIP = 2;
const SLIT = 7;
/**
 * A flower: five round petals about a round middle of 10, and its white marks. The long mark is the crescent inside one circle and
 * outside another; the hook beside it is a smaller crescent; the other two are each the lens between two circles of one width.
 * The lower flower's petals are 7 and the upper one's 6; the lower one's fifth petal and its hook lie under the upper flower.
 */
interface Flower {
  middle: V;
  petal: number;
  petals: V[];
  crescents: [Circle, Circle][];
  marks: [V, V, number][];
}
const LOWER: Flower = {
  middle: [57, 2],
  petal: 7,
  petals: [[63, 11], [69, 0], [57, -6], [45, 1]],
  crescents: [[{ c: [51, -3], r: 9 }, { c: [48, -6], r: 11 }]],
  marks: [[[54, 10], [64, 2], 8], [[62, 10], [63, -10], 11]],
};
const UPPER: Flower = {
  middle: [40, 16],
  petal: 6,
  petals: [[32, 25], [45, 23], [51, 13], [40, 8], [30, 15]],
  crescents: [[{ c: [35, 9], r: 8 }, { c: [31, 5], r: 11 }], [{ c: [34, 19], r: 4 }, { c: [32, 20], r: 4 }]],
  marks: [[[36, 25], [49, 14], 10], [[47, 19], [43, 6], 8]],
};
const MIDDLE = 10;
/** The white between the upper flower and what lies under it. */
const OVER = 2;

const union = (things: Thing[]): Thing => ({ outlines: things.flatMap((t) => t.outlines), has: (p) => things.some((t) => t.has(p)) });
const carved = (plus: Thing, minus: Thing[]): Region[] => carveWhere([...plus.outlines, ...minus.flatMap((t) => t.outlines)], (p) => plus.has(p) && !minus.some((t) => t.has(p)));

/**
 * The Fukushima water plantain, 福島沢瀉: a leaf of three pointed lobes, the upright one the lens between two circles and each
 * lower one the lens between a bowed outer edge and a straighter under edge, the three white veins forking from one point at the
 * centre with no ring; three stems under it, the middle one the shortest; and on each side a spray of two five-petalled
 * flowers and five buds, each bud a round body with two white slits and three round tips, which is a different spray from the one of the standing
 * water plantain. The right half of the spray is built in full and the left where it stands.
 */
export const fukushimaBuild = (c: Builder, part: string, reach: number): void => {
  const placing: Placing = { k: reach / 100 };
  const upright = lensOf(UP, mirror(UP));
  const lowerRight = lensOf(OUTER, UNDER);
  const lowerLeft = lensOf(mirror(OUTER), mirror(UNDER));
  const leaf = union([upright, lowerRight, lowerLeft]);
  const tipOut = (side: number): Thing => ({
    outlines: [...disc([side * VEIN_TIP.c[0], VEIN_TIP.c[1]], VEIN_TIP.r)],
    has: (p) => vdist(p, [side * VEIN_TIP.c[0], VEIN_TIP.c[1]]) < VEIN_TIP.r,
  });
  // The upright vein: a white line 3 wide, ending in a long point.
  const veinUp: Thing = {
    outlines: [...disc(VEIN_TIP.c, VEIN_TIP.r), ...disc(flip(VEIN_TIP.c), VEIN_TIP.r), seg([-VEIN, 3], [-VEIN, VEIN_TOP]), seg([VEIN, 3], [VEIN, VEIN_TOP]), seg([-VEIN, 3], [VEIN, 3]), seg([-VEIN, VEIN_TOP], [VEIN, VEIN_TOP])],
    has: (p) => (Math.abs(p[0]) < VEIN && p[1] > 3 && p[1] <= VEIN_TOP) || (p[1] > VEIN_TOP && tipOut(1).has(p) && tipOut(-1).has(p)),
  };
  // The lower veins: bands between two circles about one point, from the centre to a level end near the tip.
  const slantEnd = -66.5;
  const lowerVein = (side: number): Thing => {
    const cc: V = [side * SLANT[0].c[0], SLANT[0].c[1]];
    const end: Piece = seg([-300, slantEnd], [300, slantEnd]);
    const axis: Piece = seg([0, -300], [0, 300]);

    return {
      outlines: [...disc(cc, SLANT[0].r), ...disc(cc, SLANT[1].r), end, axis],
      has: (p) => vdist(p, cc) > SLANT[0].r && vdist(p, cc) < SLANT[1].r && p[1] > slantEnd && side * p[0] > 0,
    };
  };
  const veins = union([veinUp, lowerVein(1), lowerVein(-1)]);
  const leafShape = carved(leaf, [veins]);

  // The stems, each a white line short of the lobe over it.
  const grown = (circle: Circle): Thing => circ(circle.c, circle.r + GAP);
  const underR = grown(UNDER);
  const underL = grown(mirror(UNDER));
  const middle = carved({ outlines: [seg([-3, STEM_MIDDLE_END], [3, STEM_MIDDLE_END]), seg([-3, STEM_MIDDLE_END], [-3, -20]), seg([3, STEM_MIDDLE_END], [3, -20]), seg([-3, -20], [3, -20])], has: (p) => Math.abs(p[0]) < 3 && p[1] > STEM_MIDDLE_END && p[1] < -20 }, [underR, underL]);
  const outerStem: Thing = {
    outlines: [...disc(STEM, STEM_BAND[0]), ...disc(STEM, STEM_BAND[1]), seg([-300, STEM_END], [300, STEM_END])],
    has: (p) => vdist(p, STEM) > STEM_BAND[0] && vdist(p, STEM) < STEM_BAND[1] && p[1] > STEM_END && p[0] < 60 && p[0] > 0,
  };
  const side = longLast(carved(outerStem, [underR]));

  // The spray: twigs, buds and flowers, the upper flower over the lower with a white line between, and the leaf over all.
  const pair = ([a, b]: [V, V], r: number): Thing => lensOf({ c: a, r }, { c: b, r });
  const crescent = ([a, b]: [Circle, Circle]): Thing => ({ outlines: [...disc(a.c, a.r), ...disc(b.c, b.r)], has: (p) => vdist(p, a.c) < a.r && vdist(p, b.c) > b.r });
  const marks = [LOWER, UPPER].flatMap((one) => [...one.crescents.map(crescent), ...one.marks.map(([a, b, r]) => pair([a, b], r))]);
  const flower = (one: Flower, more: number): Thing => union([circ(one.middle, MIDDLE + more), ...one.petals.map((at) => circ(at, one.petal + more))]);
  const [lower, upper, aroundUpper] = [flower(LOWER, 0), flower(UPPER, 0), flower(UPPER, OVER)];
  const foot = (corners: V[]): Thing => {
    const region = corners.map((at, i) => seg(at, corners[(i + 1) % corners.length]));

    return { outlines: region, has: (p) => inside(region, p) };
  };
  const slits = BUDS.flatMap((one) => one.slits.map((two) => pair(two, SLIT)));
  const bodies = BUDS.flatMap((one) => [circ(one.body, BUD), foot(one.foot)]);
  const tips = BUDS.flatMap((one) => one.tips.map((at) => circ(at, TIP)));
  const under = union([...TWIGS.map(([from, to, w]) => bar(from, to, w)), ...bodies, lower]);
  const spray: Thing = { outlines: [...under.outlines, ...upper.outlines, ...aroundUpper.outlines], has: (p) => upper.has(p) || (under.has(p) && !aroundUpper.has(p)) };
  const cut = [...slits, ...marks];
  const leafOver = [grown(UP), grown(OUTER)];
  // The round tips are inked after the slits are cut, so each stays whole. A tip's arc is written in short runs: a small arc of
  // nearly half a turn, written to two decimals, would not give its centre back.
  const inRuns = (loops: Region[]): Region[] => loops.map((loop) => loop.flatMap((piece) => {
    if (piece.t !== "A" || piece.r !== TIP) return [piece];
    const n = Math.ceil(Math.abs(piece.a1 - piece.a0) / 1.6);

    return Array.from({ length: n }, (_, i) => arcA(piece.c, piece.r, piece.a0 + ((piece.a1 - piece.a0) * i) / n, piece.a0 + ((piece.a1 - piece.a0) * (i + 1)) / n));
  }));
  const sprayShape = inRuns(carveWhere([...spray.outlines, ...tips.flatMap((t) => t.outlines), ...[...cut, ...leafOver].flatMap((t) => t.outlines)], (p) => !leafOver.some((t) => t.has(p)) && (tips.some((t) => t.has(p)) || (spray.has(p) && !cut.some((t) => t.has(p))))));

  c.guideCircle(C0, reach);
  for (const gap of [UP, OUTER, UNDER]) c.gapCircle(onPage(gap.c, placing), gap.r * placing.k);
  c.fill(part, toPath(leafShape, placing));
  c.group(() => {
    c.fill(part, toPath(middle, placing));
    c.fill(part, toPath(side, placing));
  });
  c.fill(part, toPath(side.map((loop) => loop.map(mirrored)), placing));
  c.fill(part, toPath(sprayShape, placing));
  c.fill(part, toPath(sprayShape.map((loop) => loop.map(mirrored)), placing));
};
