// 丸に三ッ紅葉, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 44, left page, fourth row, third
// column from the right). Units are the cell's pixels about the ring's centre, x right and y up.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { DEG, carve, carveWhere, circleThrough, disc, seg, shortArc, thickArc, thickSeg, vdist, vmul } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

const motif = "maple";
/** Each leaf's upright lobe reaches this far from where its veins meet. */
const LEAF = 67;
/** Where each leaf's veins meet, and how far the leaf is turned clockwise from upright: the top leaf first, then right and left. */
const LEAVES: { at: V; turn: number }[] = [{ at: [0, 63], turn: 0 }, { at: [66.5, 5], turn: 86 }, { at: [-66.5, 5], turn: -86 }];
/** The side leaves' tips are the motif's farthest points, with the foot's corners 0.2 inside them. */
const REACH = Math.hypot(LEAVES[1].at[0] + LEAF * Math.sin(LEAVES[1].turn * DEG), LEAVES[1].at[1] + LEAF * Math.cos(LEAVES[1].turn * DEG));
/** The side leaves' lobes, clockwise from the lowest: how far each is turned and how far it reaches, a fraction of the upright lobe's reach, LEAF. */
const LOBES: [number, number][] = [[-124, 0.63], [-82, 0.8], [-45, 1], [0, 1], [45, 1], [82, 0.8], [124, 0.63]];
/** The upright leaf's own lobes, read from its own part of the cell: the lobes beside the upright one reach out further than it does. */
const TOP_LOBES: [number, number][] = [[-124, 0.63], [-89, 0.99], [-58.5, 1.15], [0, 1], [58.5, 1.15], [89, 0.99], [124, 0.63]];
/** Each lobe is the lens between two equal arcs from a point this far behind the veins' meeting to its tip, this wide for its length. */
const ROOT = 0.15;
const WIDTH = 0.52;
/** A vein: how far it is turned and how long it runs, a fraction of LEAF. */
type Vein = [number, number];
/** The side leaves' veins run to the upright lobe and the two lobes each side of it, this far along them. */
const VEIN = 0.88;
const SIDE_VEINS: Vein[] = LOBES.slice(1, -1).map(([turn, reach]): Vein => [turn, reach * VEIN]);
/** The upright leaf's veins, read from its own part of the cell: each stops short of the lobe it runs to, the outer two bent in towards the upright one. */
const TOP_VEINS: Vein[] = [[-76, 0.66], [-53, 0.78], [0, 0.71], [53, 0.78], [76, 0.66]];
/** The white arc at the leaf's foot, under the veins' meeting: through these two points, on a circle of this radius. */
const HEEL: V = [0.34, -0.22];
const HEEL_R = 0.4;

/** One leaf, its upright lobe reaching 1 from where its veins meet: seven lobes, five white veins and a white arc at its foot. */
function leaf(paper: number, shape: [number, number][], ribs: Vein[]): Region[] {
  const lobes = shape.map(([turn, reach]): Region => {
    const along: V = [Math.sin(turn * DEG), Math.cos(turn * DEG)];
    const across: V = [along[1], -along[0]];
    const tip = vmul(along, reach);
    const root = vmul(along, -ROOT);
    const length = reach + ROOT;
    const radius = (length * (1 + WIDTH * WIDTH)) / (4 * WIDTH);

    return [shortArc(circleThrough(root, tip, radius, vmul(across, -1)), root, tip), shortArc(circleThrough(root, tip, radius, across), tip, root)];
  });
  const heel = circleThrough(HEEL, [-HEEL[0], HEEL[1]], HEEL_R, [0, -1]);
  const top = heel.c[1] + heel.r;
  const veins = ribs.map(([turn, length]) => thickSeg([0, top], vmul([Math.sin(turn * DEG), Math.cos(turn * DEG)], length), paper));
  const foot = thickArc(heel.c, heel.r, paper, Math.atan2(HEEL[1] - heel.c[1], HEEL[0] - heel.c[0]), Math.atan2(HEEL[1] - heel.c[1], -HEEL[0] - heel.c[0]));

  return carve(lobes, [...veins, foot]);
}

/** Half the upright stem's width. */
const STEM = 10.5;
const BASE = -117;
/** Each branch's upper edge, which meets the stem's side, and its outer edge, which flares into the foot. */
const UPPER: Circle = { c: [60, -33], r: 50 };
const OUTER: Circle = { c: [97, -49], r: 75.5 };
const left = (circ: Circle): Circle => ({ c: [-circ.c[0], circ.c[1]], r: circ.r });
const within = (circ: Circle, p: V): boolean => vdist(circ.c, p) < circ.r;
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 300, a[1] - (b[1] - a[1]) * 300], [a[0] + (b[0] - a[0]) * 300, a[1] + (b[1] - a[1]) * 300]);
const upright = (x: number): Piece => ruled([x, 0], [x, 1]);
const level = (y: number): Piece => ruled([0, y], [1, y]);

/** Three maple leaves on one trunk, the side leaves' tips and the foot's corners meeting the ring's white at `inner`. */
export function maruNiMitsuMomijiBuild(c: Builder, inner: number): void {
  const k = (inner - RING_GAP) / REACH;
  const line = PAPER / k;
  const inTrunk = (p: V): boolean => {
    const [x, y] = p;
    if (!(y > BASE && y < LEAVES[0].at[1]) || within(OUTER, p) || within(left(OUTER), p)) return false;
    // The right branch passes behind the upright stem: a white line parts the two all the way down.
    if (x > STEM && x < STEM + line) return false;
    if (Math.abs(x) < STEM || y < UPPER.c[1]) return Math.abs(x) < OUTER.c[0];

    return within(UPPER, p) || within(left(UPPER), p);
  };
  const edges: Piece[] = [
    level(BASE), level(LEAVES[0].at[1]), upright(STEM), upright(-STEM), upright(STEM + line), level(UPPER.c[1]),
    ...[UPPER, left(UPPER), OUTER, left(OUTER)].flatMap((circ) => disc(circ.c, circ.r)),
  ];
  c.precision(3);
  c.group(() => layerParts(c, () => {
    fillPart(c, motif, carveWhere(edges, inTrunk), { k });
    const paper = PAPER / (LEAF * k);
    const top = leaf(paper, TOP_LOBES, TOP_VEINS);
    const side = leaf(paper, LOBES, SIDE_VEINS);
    fillPart(c, motif, top, { k: LEAF * k, at: vmul(LEAVES[0].at, k), turn: LEAVES[0].turn }, PAPER);
    for (const one of LEAVES.slice(1)) fillPart(c, motif, side, { k: LEAF * k, at: vmul(one.at, k), turn: one.turn }, PAPER);
  }, true));
}
