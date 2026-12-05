// The standing hollyhock, 立ち葵, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, third
// row, third column from the right: 立あふひ) and drawn with compass and ruler. Units are the cell's: the side leaves' tips
// stand 101 either side of the upright line, and the foot's corners, the farthest points, 108 from the centre.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, carve, carveWhere, disc, lineCircle, mirrored, nearest, onCircle, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vdist, vmul } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

const PART = "hollyhock";
const K = R / 108;
/** A white line is the package's hair weight on the page, so this much in the cell's units. */
const HAIR = WEIGHT.hair / K;

// One leaf, tip up, about the point between its two curls. Its right half is a round lobe and a side ruled from the tip to touch it.
const TIP: V = [0, 53];
const LOBE: Circle = { c: [17, 15], r: 27 };
const from: V = [LOBE.c[0] - TIP[0], LOBE.c[1] - TIP[1]];
const far = Math.hypot(from[0], from[1]);
const lean = Math.atan2(from[1], from[0]) + Math.asin(LOBE.r / far);
const CORNER: V = vadd(TIP, vmul([Math.cos(lean), Math.sin(lean)], Math.sqrt(far * far - LOBE.r * LOBE.r)));
const NOTCH: V = nearest(lineCircle([0, 0], [0, 1], LOBE.c, LOBE.r), [0, -10]);
// The two halves lap a little over the middle line, so that no hairline shows between them.
const LAP = 0.3;
const half: Region = [arcTo(LOBE, NOTCH, CORNER, true), seg(CORNER, TIP), seg(TIP, [-LAP, TIP[1]]), seg([-LAP, TIP[1]], [-LAP, NOTCH[1]]), seg([-LAP, NOTCH[1]], NOTCH)];

// The bud on the leaf's middle line: the lens between two circles, 4 to 49 up and 7 either side.
const BUD: Circle = { c: [-32.7, 26.5], r: 39.7 };
const lens = (grow: number): Region => {
  const side: Circle = { c: BUD.c, r: BUD.r + grow };
  const [low, high] = lineCircle([0, 0], [0, 1], side.c, side.r).sort((a, b) => a[1] - b[1]);
  const right = arcTo(side, low, high, true);

  return [right, ...reversedRun([mirrored(right)])];
};

// The curl beside the stem, and the veins ruled from it to the edge.
const CURL: Circle = { c: [8, 0], r: 5 };
const HOOK = 215 * DEG;
const EYE: Circle = { c: onCircle(CURL.c, CURL.r / 2, HOOK), r: CURL.r / 2 };
const VEINS = [15, 36.5, 58, 79.5, 101, 122.5];
const veinEnds = (angle: number): [V, V] => {
  const way: V = [Math.sin(angle * DEG), Math.cos(angle * DEG)];

  return [vadd(CURL.c, vmul(way, CURL.r)), vadd(CURL.c, vmul(way, 70))];
};
const whites: Region[] = [
  lens(HAIR),
  thickArc(CURL.c, CURL.r, HAIR, -80 * DEG, HOOK),
  thickArc(EYE.c, EYE.r, HAIR, HOOK, HOOK + 190 * DEG),
  disc(onCircle(EYE.c, EYE.r, HOOK + 190 * DEG), HAIR / 2),
  ...VEINS.map((angle) => thickSeg(...veinEnds(angle), HAIR)),
];
/** The black cells of the right half of a leaf. */
const cells: Region[] = carve([half], whites);

// Where the three leaves stand: the point between the curls, and how far the leaf is turned clockwise from upright.
const LEAVES: { at: V; turn: number }[] = [{ at: [0, 40], turn: 0 }, { at: [50, -2], turn: 75 }, { at: [-50, -2], turn: -75 }];
const turned = (p: V, leaf: { at: V; turn: number }): V => {
  const a = -leaf.turn * DEG;

  return [leaf.at[0] + p[0] * Math.cos(a) - p[1] * Math.sin(a), leaf.at[1] + p[0] * Math.sin(a) + p[1] * Math.cos(a)];
};
/** The lobes of the three leaves, a white line larger: the stems stop against them. */
const LOBES: Circle[] = LEAVES.flatMap((leaf) => [LOBE.c, [-LOBE.c[0], LOBE.c[1]] as V].map((c) => ({ c: turned(c, leaf), r: LOBE.r + HAIR })));

// The stems: an upright stem to the top leaf, a branch each side between two circles, and a foot that flares to a level base.
const STEM = 8;
const BASE = -91;
const OUTER: Circle = { c: [76.5, -40], r: 54.5 };
const INNER: Circle = { c: [67, -41], r: 59 };
const left = (circ: Circle): Circle => ({ c: [-circ.c[0], circ.c[1]], r: circ.r });
const within = (circ: Circle, p: V): boolean => vdist(circ.c, p) < circ.r;
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 300, a[1] - (b[1] - a[1]) * 300], [a[0] + (b[0] - a[0]) * 300, a[1] + (b[1] - a[1]) * 300]);
const upright = (x: number): Piece => ruled([x, 0], [x, 1]);
const level = (y: number): Piece => ruled([0, y], [1, y]);
const inStems = (p: V): boolean => {
  const [x, y] = p;
  if (!(y > BASE && y < LEAVES[0].at[1] && Math.abs(x) < 70) || within(OUTER, p) || within(left(OUTER), p) || LOBES.some((lobe) => within(lobe, p))) return false;
  // The right branch passes behind the upright stem: a white line parts the two all the way down.
  if (x > STEM && x < STEM + HAIR) return false;
  if (Math.abs(x) < STEM || y < INNER.c[1]) return true;

  return within(INNER, p) || within(left(INNER), p);
};
/** The upright stem alone, and the rest: the left branch laps a little over the stem's side, so that no hairline shows where it joins. */
const inUpright = (p: V): boolean => inStems(p) && Math.abs(p[0]) < STEM;
const inBranches = (p: V): boolean => inStems(p) && (p[0] > STEM || p[0] < -STEM + LAP);
const stemLines: Piece[] = [
  level(BASE), upright(STEM), upright(-STEM), upright(-STEM + LAP), upright(STEM + HAIR), level(INNER.c[1]),
  ...[OUTER, left(OUTER), INNER, left(INNER), ...LOBES].flatMap((circ) => disc(circ.c, circ.r)),
];

export function tachiAoiStandingBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  for (const leaf of LEAVES) {
    const placing: Placing = { k: K, turn: leaf.turn, at: vmul(leaf.at, K) };
    c.group(() => {
      c.fill(PART, toPath([lens(0)], placing));
      c.fill(PART, toPath(cells, placing), "evenodd");
    });
    c.group(() => c.fill(PART, toPath(cells, { ...placing, mirror: true }), "evenodd"));
  }
  c.fill(PART, toPath(carveWhere(stemLines, inUpright), { k: K }), "evenodd");
  c.fill(PART, toPath(carveWhere(stemLines, inBranches), { k: K }), "evenodd");
}
