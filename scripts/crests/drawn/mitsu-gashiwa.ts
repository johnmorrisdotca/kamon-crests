// Three oak leaves, 三つ柏, measured from their own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 17, right page, third row,
// second column from the right: 三ッかしは) and drawn with compass and ruler. Units are the cell's, the centre at (0, 0), y up: the
// upright leaf's tip stands 91 above the centre. The upright leaf is the one read; its two halves are averaged and made one.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { R } from "../../construct/geo.ts";
import { DEG, carve, disc, mirrored, reversedRun, rotated, seg, thickArc, thickSeg, toPath, vadd, vlen, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

/** How far the upright leaf's tip stands from the centre, in the cell's units. */
const TIP = 91;

// The right half of a leaf's scalloped edge: four lobes, each a circle, from the tip down to the stalk. Neighbouring lobes cross at
// the notches between them.
const TOP: Circle = { c: [0, 73], r: 18 };
const SHOULDER: Circle = { c: [19, 67], r: 19 };
const SIDE: Circle = { c: [23, 51], r: 25 };
const FOOT: Circle = { c: [10, 42], r: 29 };

/** The disc where the three stalks meet: the middle of its printed line. */
const HUB = 13;
/** A white line is the package's hair weight on the page when the leaves fill the layout circle, and scales with them in a ring. */
const HAIR = (WEIGHT.hair * TIP) / R;
/** The white midrib runs up from the hub to here. */
const MIDRIB = 87;

/** The veins of the right half: each an arc of a circle about a centre on the left, from the midrib (or from `from` high, for the short one low down) to where it ends near the edge. */
const VEINS: { c: V; r: number; from?: number; end: number }[] = [
  { c: [-27, 73], r: 72, from: 13, end: 26 },
  { c: [-27, 73], r: 67, end: 52.5 },
  { c: [-28, 73], r: 58, end: 63.5 },
  { c: [-40, 75], r: 60, end: 74.5 },
  { c: [-75, 86], r: 86, end: 80 },
];

const both = (regions: Region[]): Region[] => [...regions, ...regions.map((region) => region.map(mirrored))];
const turned = (regions: Region[], deg: number): Region[] => regions.map((region) => region.map((p) => rotated(p, deg * DEG)));
const at = (deg: number, r: number): V => [r * Math.cos(deg * DEG), r * Math.sin(deg * DEG)];

/** Where a ruled line from `from` touches the circle, with the circle on its left. */
const touching = (from: V, circle: Circle): V => {
  const d = vsub(circle.c, from);
  const a = Math.atan2(d[1], d[0]) - Math.asin(circle.r / vlen(d));

  return vadd(from, vmul([Math.cos(a), Math.sin(a)], Math.sqrt(vlen(d) ** 2 - circle.r ** 2)));
};

/** One leaf, upright, as black regions with its white lines cut out; `hair` is a white line's width in the cell's units. */
const leaf = (hair: number): Region[] => {
  // The root narrows into the hub: from where the divider meets the hub's ring, a ruled line touches the foot circle.
  const root = at(30, HUB);
  const touch = touching(root, FOOT);
  const foot: Region = [seg([0, 0], root), seg(root, touch), seg(touch, FOOT.c), seg(FOOT.c, [0, FOOT.c[1]]), seg([0, FOOT.c[1]], [0, 0])];
  const black: Region[] = both([disc(TOP.c, TOP.r), disc(SHOULDER.c, SHOULDER.r), disc(SIDE.c, SIDE.r), disc(FOOT.c, FOOT.r), foot]);
  // Each vein leaves the midrib where its circle crosses it, low, and runs out and up to its end.
  const veins: Region[] = VEINS.map(({ c, r, from, end }) => thickArc(c, r, hair, from === undefined ? Math.atan2(-Math.sqrt(r * r - c[0] * c[0]), -c[0]) : Math.asin((from - c[1]) / r), Math.asin((end - c[1]) / r)));
  const white: Region[] = [
    disc([0, 0], HUB + hair / 2),
    thickSeg([0, 0], [0, MIDRIB], hair),
    thickSeg([0, 0], at(30, 2 * TIP), hair),
    thickSeg([0, 0], at(150, 2 * TIP), hair),
    ...both(veins),
  ];

  const [outline, ...holes] = carve(black, white);

  return [...holes, reversedRun(outline)];
};

/**
 * 三つ柏: three oak leaves a third of a turn apart, their stalks on a disc in a white ring; `reach` is where the tips stand, on the
 * page. A white line is `vein` wide on the page when it is given, and the hair weight scaled with the leaves when it is not.
 */
export const mitsuGashiwaBuild = (c: Builder, part: string, reach: number, vein?: number): void => {
  const placing: Placing = { k: reach / TIP };
  const hair = vein === undefined ? HAIR : (vein * TIP) / reach;
  const one = leaf(hair);
  for (const turn of [0, -120, 120]) c.group(() => c.fill(part, toPath(turned(one, turn), placing), "evenodd"));
  c.fill(part, toPath([reversedRun(disc([0, 0], HUB - hair / 2))], placing));
};
