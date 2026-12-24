// The gardenia lozenge, 梔子菱, struck from its cell in the 1892 crest book (frame 27, left page, row 4, fourth column from the
// right): four pointed lobes, long ones out to the sides and shorter arches above and below, an egg drawn in each arch, a long
// lens in each side lobe and two small rings at the middle, every printed line a white line.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. Each edge of the outline is an arc whose centre
// stands where the compass, set at that arc's width on the lobe's tip, cuts a circle about the centre. An egg is a round end and
// two sides, each side's centre where the compass set at its width on the arch's tip cuts the circle about the end's centre that
// makes the side touch the end. A lens line is a circle through the centre and a side tip. The crest is mirrored both ways, so the
// upper half and the right lens are built, and turned half round for the lower half and the left lens.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { arcTo, carveWhere, circleCircle, disc, inside, nearest, rotated, toPath, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
/** A white line is this wide, each printed line's middle down its middle. */
const GAP = 2.5;
const H = GAP / 2;

/** The side lobes' tips stand on the layout circle, and the arches' tips on the circle of ARCH_TIP. */
const SIDE_TIP: V = [96, 0];
const ARCH_TIP: V = [0, 76];
/** A side lobe's edge: the compass width, and the circle about the centre its centre stands on. */
const SIDE = { r: 72, hub: 52 };
/** An arch's edge. */
const ARCH = { r: 48, hub: 31 };
/** The egg: its round end, the middle of its line END out from the centre, and the compass width of its sides. */
const END = { at: 14, r: 13 };
const EGG_SIDE = 75;
/** The lens: the middle of each of its lines is a circle of this width through the centre and the side tip. */
const LENS = 125;
/** The rings: their centres, and the middle of their lines. */
const RING = { at: 6.5, r: 2.5 };

const flipX = (c: Circle): Circle => ({ c: [-c.c[0], c.c[1]], r: c.r });
const flipY = (c: Circle): Circle => ({ c: [c.c[0], -c.c[1]], r: c.r });
const meet = (a: Circle, b: Circle, hint: V): V => nearest(circleCircle(a.c, a.r, b.c, b.r), hint);
const grown = (c: Circle, d: number): Circle => ({ c: c.c, r: c.r + d });

/** The right lobe's upper edge: its centre is below the axis, on the left of the tip. The top arch's right edge: centre on the left. */
const sideEdge: Circle = { c: nearest(circleCircle(SIDE_TIP, SIDE.r, [0, 0], SIDE.hub), [35, -38]), r: SIDE.r };
const archEdge: Circle = { c: nearest(circleCircle(ARCH_TIP, ARCH.r, [0, 0], ARCH.hub), [-10, 29]), r: ARCH.r };

/** The outline, counter-clockwise from the right tip, eight arcs meeting at the four tips and the four waists. */
const outline = ((): Region => {
  const [rt, lt, rb, lb] = [sideEdge, flipX(sideEdge), flipY(sideEdge), flipX(flipY(sideEdge))];
  const [tr, tl, br, bl] = [archEdge, flipX(archEdge), flipY(archEdge), flipX(flipY(archEdge))];
  const ne = meet(rt, tr, [38, 36]);
  const nw: V = [-ne[0], ne[1]];
  const sw: V = [-ne[0], -ne[1]];
  const se: V = [ne[0], -ne[1]];
  const [top, bottom, left] = [ARCH_TIP, [0, -ARCH_TIP[1]] as V, [-SIDE_TIP[0], 0] as V];

  return [
    arcTo(rt, SIDE_TIP, ne, true),
    arcTo(tr, ne, top, true),
    arcTo(tl, top, nw, true),
    arcTo(lt, nw, left, true),
    arcTo(lb, left, sw, true),
    arcTo(bl, sw, bottom, true),
    arcTo(br, bottom, se, true),
    arcTo(rb, se, SIDE_TIP, true),
  ];
})();

/** The top egg's circles: the round end about a point on the axis, and the left side, its centre on the right of the axis. */
const endCircle: Circle = { c: [0, END.at + END.r], r: END.r };
const eggLeft: Circle = { c: nearest(circleCircle(ARCH_TIP, EGG_SIDE, endCircle.c, EGG_SIDE - END.r), [60, 33]), r: EGG_SIDE };

/** The top egg with its circles grown by `d`: the round end from where it touches the left side round to the right side, then up each side to the point. */
const egg = (d: number): Region => {
  const end = grown(endCircle, d);
  const [left, right] = [grown(eggLeft, d), grown(flipX(eggLeft), d)];
  const touch = (side: Circle): V => vadd(end.c, vmul(vsub(end.c, side.c), end.r / vdist(end.c, side.c)));
  const [tl, tr] = [touch(left), touch(right)];
  const tip = meet(left, right, [0, 100]);

  return [arcTo(end, tl, tr, true), arcTo(right, tr, tip, true), arcTo(left, tip, tl, true)];
};

/** The right lens's lines: the upper one about a point below the axis, the lower one about its mirror image. */
const lensUpper: Circle = { c: nearest(circleCircle([0, 0], LENS, SIDE_TIP, LENS), [48, -110]), r: LENS };

/** The right lens with its circles grown by `d`: the upper line from the tip to the middle, then the lower one back. */
const lens = (d: number): Region => {
  const [upper, lower] = [grown(lensUpper, d), grown(flipY(lensUpper), d)];
  const tip = meet(upper, lower, [100, 0]);
  const middle = meet(upper, lower, [0, 0]);

  return [arcTo(upper, tip, middle, true), arcTo(lower, middle, tip, true)];
};

const turned = (region: Region): Region => region.map((piece) => rotated(piece, Math.PI));
const ring: V = [0, RING.at];
/** Each white line as the band between an outline grown by half a line and one shrunk by half a line. */
const bands: [Region, Region][] = [
  [egg(H), egg(-H)],
  [turned(egg(H)), turned(egg(-H))],
  [lens(H), lens(-H)],
  [turned(lens(H)), turned(lens(-H))],
  [disc(ring, RING.r + H), disc(ring, RING.r - H)],
  [disc([0, -RING.at], RING.r + H), disc([0, -RING.at], RING.r - H)],
];
const ink = (p: V): boolean => inside(outline, p) && !bands.some(([outer, inner]) => inside(outer, p) && !inside(inner, p));
const pieces: Piece[] = [...outline, ...bands.flat(2)];
const rightLens = lens(-H);
const leftLens = turned(lens(-H));
const upperHalf = carveWhere(pieces, (p) => p[1] > 0 && ink(p) && !inside(rightLens, p) && !inside(leftLens, p));
const lensInk = carveWhere(pieces, (p) => p[0] > 0 && ink(p) && inside(rightLens, p));

/** Strikes the layout, inks the upper half and the right lens, and turns them half round for the lower half and the left lens. */
export const kuchinashiBishiBuild = (c: Builder): void => {
  c.guideCircle(C0, SIDE_TIP[0]);
  c.guideCircle(C0, ARCH_TIP[1]);
  c.guideCircle(C0, SIDE.hub);
  c.guideCircle(C0, ARCH.hub);
  c.fill("helmet-horn", toPath(upperHalf, PLACING));
  c.fill("helmet-horn", toPath(lensInk, PLACING));
  c.fill("helmet-horn", toPath(upperHalf.map(turned), PLACING));
  c.fill("helmet-horn", toPath(lensInk.map(turned), PLACING));
};
