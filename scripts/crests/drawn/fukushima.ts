// The Fukushima water plantain, 福島沢瀉, struck and ruled in its own frame: the centre at (0, 0), x to the right, y up, the
// layout circle at 100. Its proportions were measured from pictures of the crest, and its stems, veins and sprays are those of the
// standing water plantain (立ち沢瀉, in leafy.ts) with the differences measured from them.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { carveWhere, disc, inside, mirrored, onPage, seg, thickSeg, toPath, vdist, vsub, vadd, vmul, vunit } from "../../construct/compass.ts";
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

/** One half of the spray, as the right side: where its twigs, buds and flowers stand. All are circles of whole radius. */
const TWIGS: [V, V, number][] = [[[56, 16], [75, 62], 4], [[67, 42], [58, 51], 3], [[69, 41], [82, 43], 3], [[61, 24], [79, 27], 3], [[54, 27], [50, 36], 3]];
/** A bud: the round body, and the two white slits from its far edge, each the lens between two circles of one radius. */
const BUDS: { body: Circle; slits: [V, V][] }[] = [
  { body: { c: [79, 69], r: 6 }, slits: [[[83, 77], [81, 67]], [[76, 78], [77, 68]]] },
  { body: { c: [58, 56], r: 6 }, slits: [[[61, 63], [60, 54]], [[54, 63], [56, 54]]] },
  { body: { c: [87, 45], r: 6 }, slits: [[[94, 47], [85, 45]], [[93, 41], [86, 42]]] },
  { body: { c: [86, 27], r: 6 }, slits: [[[93, 30], [85, 28]], [[93, 24], [86, 25]]] },
  { body: { c: [49, 40], r: 6 }, slits: [[[51, 47], [49, 38]], [[44, 46], [46, 38]]] },
];
const SLIT = 7;
/** A flower: five round petals about a round middle, and three white marks. */
const FLOWERS: { petals: Circle[]; marks: [V, V][] }[] = [
  {
    petals: [{ c: [62, 3], r: 7 }, { c: [66, 14], r: 7 }, { c: [72, 3], r: 7 }, { c: [67, -6], r: 7 }, { c: [57, -6], r: 7 }, { c: [54, 4], r: 7 }],
    marks: [[[69, 13], [62, 4]], [[61, 3], [53, 1]], [[63, 1], [63, -8]]],
  },
  {
    petals: [{ c: [41, 15], r: 7 }, { c: [47, 23], r: 7 }, { c: [35, 25], r: 7 }, { c: [29, 15], r: 7 }, { c: [37, 7], r: 7 }, { c: [49, 12], r: 7 }],
    marks: [[[46, 26], [38, 15]], [[33, 28], [35, 17]], [[51, 13], [41, 14]]],
  },
];

/** A white mark: the lens between two circles of one radius through two points, which pass on the side of `hint`. */
const lensBetween = (from: V, to: V, r: number): Thing => {
  const mid = vmul(vadd(from, to), 0.5);
  const d = vsub(to, from);
  const half = Math.hypot(d[0], d[1]) / 2;
  const n = vunit([-d[1], d[0]]);
  const h = Math.sqrt(r * r - half * half);

  return lensOf({ c: vadd(mid, vmul(n, h)), r }, { c: vadd(mid, vmul(n, -h)), r });
};

const union = (things: Thing[]): Thing => ({ outlines: things.flatMap((t) => t.outlines), has: (p) => things.some((t) => t.has(p)) });
const carved = (plus: Thing, minus: Thing[]): Region[] => carveWhere([...plus.outlines, ...minus.flatMap((t) => t.outlines)], (p) => plus.has(p) && !minus.some((t) => t.has(p)));

/**
 * The Fukushima water plantain, 福島沢瀉: a leaf of three pointed lobes, the upright one the lens between two circles and each
 * lower one the lens between a bowed outer edge and a straighter under edge, the three white veins forking from one point at the
 * centre with no ring; three stems under it, the middle one the shortest; and on each side a spray of two five-petalled
 * flowers and five buds, each bud a round body with two white slits, which is a different spray from the one of the standing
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
  const slits = BUDS.flatMap((one) => one.slits.map(([from, to]) => lensBetween(from, to, SLIT)));
  const marks = FLOWERS.flatMap((one) => one.marks.map(([from, to]) => lensBetween(from, to, 10)));
  const [lower, upper] = FLOWERS.map((one) => union(one.petals.map((petal) => circ(petal.c, petal.r))));
  const aroundUpper = union(FLOWERS[1].petals.map((petal) => circ(petal.c, petal.r + GAP)));
  // A bud's body: the lens from its stalk to beyond its mouth, cut off by a wide circle across the mouth.
  const bodies = BUDS.map((one): Thing => {
    const out = vunit(vsub(one.slits[0][0], one.slits[0][1]));
    const lens = lensBetween(vsub(one.body.c, vmul(out, 13)), vadd(one.body.c, vmul(out, 9)), 14);
    const cap = circ(vsub(one.body.c, vmul(out, 8)), 15);

    return { outlines: [...lens.outlines, ...cap.outlines], has: (p) => lens.has(p) && cap.has(p) };
  });
  const stalks = union([...TWIGS.map(([from, to, w]) => bar(from, to, w)), ...bodies]);
  const flowers: Thing = { outlines: [...lower.outlines, ...upper.outlines, ...aroundUpper.outlines], has: (p) => upper.has(p) || (lower.has(p) && !aroundUpper.has(p)) };
  const sprayShape = carved(union([stalks, flowers]), [...slits, ...marks, grown(UP), grown(OUTER)]);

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
