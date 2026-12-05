// The mallet, 槌, struck from its cell in the 1892 crest book (frame 22, left page, row 4, the leftmost cell): the head of a
// wooden mallet seen from one end, its round end face to the left with the rings of the wood on it, its side to the right with
// the grain running in chevrons, and a lobed piece above and below.
//
// The frame: the head's centre at (0, 0), x to the right, y up, in the page's own units, with the lower piece's far ear on the layout circle. Every compass width is a whole number
// and every centre a grid point. A white line is 2 wide. The grain is regular here where the print's is drawn by hand: one slope, even spacing, three rows.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { carve, carveWhere, disc, seg, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const GAP = 2;
const PLACING: Placing = { k: 1 };

/** The head's outline: a circle for each side, and a wide one across the top and across the bottom. */
const LEFT: Circle = { c: [-16, 0], r: 71 };
const RIGHT: Circle = { c: [16, 0], r: 72 };
const OVER: Circle = { c: [6, -89], r: 158 };
const BELOW: Circle = { c: [0, 66], r: 135 };
/** The edge of the end face. */
const FACE: Circle = { c: [-97, 0], r: 81 };
/** The rings of the wood on the end face, the smallest first: each a white line just inside its circle, and hidden where the ring before it lies over it. */
const RINGS: Circle[] = [
  { c: [-51, 40], r: 10 },
  { c: [-50, 33], r: 21 },
  { c: [-50, 17], r: 30 },
];
/** The grain: chevrons whose points lie on three levels, opening to the left on the upper and lower ones and to the right on the middle one. */
const GRAIN_LEVEL = 40;
const OUTER_POINTS = [0, 25, 50, 75];
const MIDDLE_POINTS = [-8, 17, 42, 67];
/** An arm of a chevron runs 3 along for 1 up or down. */
const arm = (point: V, toward: 1 | -1, rise: 1 | -1): Region => thickSeg(point, [point[0] + toward * 150, point[1] + rise * 50], GAP);
const grain: Region[] = [
  ...[GRAIN_LEVEL, -GRAIN_LEVEL].flatMap((level) => OUTER_POINTS.flatMap((x) => [arm([x, level], -1, 1), arm([x, level], -1, -1)])),
  ...MIDDLE_POINTS.flatMap((x) => [arm([x, 0], 1, 1), arm([x, 0], 1, -1)]),
];
/** A lobed piece: three lobes in a row, and a ruled ear at each end. The upper one sits on the head; the lower one hangs from it. */
type Fitting = { lobes: Circle[]; ears: [V, V, V][] };
const UPPER: Fitting = {
  lobes: [
    { c: [-33, 66], r: 13 },
    { c: [6, 61], r: 27 },
    { c: [35, 64], r: 12 },
  ],
  ears: [
    [[-52, 73], [-37, 61], [-31, 79]],
    [[57, 70], [37, 76], [40, 61]],
  ],
};
const LOWER: Fitting = {
  lobes: [
    { c: [-33, -70], r: 13 },
    { c: [5, -64], r: 25 },
    { c: [35, -68], r: 12 },
  ],
  ears: [
    [[-46, -80], [-31, -82], [-35, -61]],
    [[57, -77], [42, -61], [37, -79]],
  ],
};

const within = (circle: Circle, point: V, grow = 0): boolean => vdist(point, circle.c) < circle.r + grow;
const round = (circle: Circle, grow = 0): Region => disc(circle.c, circle.r + grow);
const inHead = (point: V, grow = 0): boolean => (within(LEFT, point, grow) || within(RIGHT, point, grow)) && within(OVER, point, grow) && within(BELOW, point, grow);
const headOutline = (grow = 0): Region => [...round(LEFT, grow), ...round(RIGHT, grow), ...round(OVER, grow), ...round(BELOW, grow)];

// The end face, with the rings of the wood in white.
const inRing = (point: V): boolean => RINGS.some((one, i) => within(one, point) && !within(one, point, -GAP) && (i === 0 || !within(RINGS[i - 1] ?? one, point)));
const face: Region[] = carveWhere([...headOutline(), ...round(FACE), ...RINGS.flatMap((one) => [...round(one), ...round(one, -GAP)])], (point) => inHead(point) && within(FACE, point) && !inRing(point));
// The side, a white line clear of the end face, with the grain in white.
const side: Region[] = carve(
  carveWhere([...headOutline(), ...round(FACE, GAP)], (point) => inHead(point) && !within(FACE, point, GAP)),
  grain,
);
// A lobed piece, a white line clear of the head.
const inEar = ([a, b, c]: [V, V, V], point: V): boolean => {
  const side = (p: V, q: V): number => (q[0] - p[0]) * (point[1] - p[1]) - (q[1] - p[1]) * (point[0] - p[0]);

  return side(a, b) > 0 && side(b, c) > 0 && side(c, a) > 0;
};
const fitting = ({ lobes, ears }: Fitting): Region[] =>
  carveWhere(
    [...lobes.flatMap((lobe) => round(lobe)), ...ears.flatMap(([a, b, c]) => [seg(a, b), seg(b, c), seg(c, a)]), ...headOutline(GAP)],
    (point) => (lobes.some((lobe) => within(lobe, point)) || ears.some((ear) => inEar(ear, point))) && !inHead(point, GAP),
  );

/** Draws the mallet: the end face and its rings, the side and its grain, then the two lobed pieces. */
export const tsuchiBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.fill("mallet", toPath(face, PLACING));
  c.fill("mallet", toPath(side, PLACING));
  c.fill("mallet", toPath(fitting(UPPER), PLACING));
  c.fill("mallet", toPath(fitting(LOWER), PLACING));
};
