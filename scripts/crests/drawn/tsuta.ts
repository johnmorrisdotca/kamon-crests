// The ivy leaf, 蔦, struck and ruled in its own frame: the centre at (0, 0), x to the right, y up, the layout circle at 100. Its
// proportions were measured from the 1892 crest book (伊呂波分新撰紋帳, frame 22, つた).
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carve, carveWhere, circleThrough, disc, mirrored, onPage, rotated, seg, shortArc, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { longLast } from "./leafy.ts";
import { fillPart, layerParts } from "../library/layers.ts";

/** A white line, and the white round a lobe that lies over another. */
const LINE = 2;
/** Where the veins meet: the middle of the small ring, a grid point on the axis. */
const RING: V = [0, 22];
/** The ring's white, and the disc in it. */
const RING_WHITE = 10;
const RING_DISC = 8;

/** The lobe that points down: a round body, and beyond it a scallop at the tip and two up each side. Its veins end on the body's circle. */
const DOWN_BODY: Circle = { c: [0, -33], r: 44 };
const DOWN_TIP: Circle = { c: [0, -55], r: 32 };
const DOWN_SIDE: Circle[] = [{ c: [38, -46], r: 12 }, { c: [29, -58], r: 14 }];
/** Its side veins on the right are arcs about one point, each a white line wide: the inner radius of each. */
const DOWN_VEINS: { c: V; r: number[] } = { c: [-60, -70], r: [106, 91, 77] };

/** The right lobe: a round body and four scallops round its end, from the upper edge down. */
const SIDE_BODY: Circle = { c: [48, 2], r: 41 };
const SIDE_EDGE: Circle[] = [{ c: [74, 22], r: 20 }, { c: [84, 0], r: 16 }, { c: [75, -23], r: 17 }, { c: [58, -27], r: 15 }];
/** Its midrib runs from the ring through this grid point. */
const SIDE_RIB: V = [90, -8];
/** Its veins above the midrib, and those below: arcs about one point each. */
const SIDE_UPPER: { c: V; r: number[] } = { c: [46, -48], r: [79, 70, 60] };
const SIDE_LOWER: { c: V; r: number[] } = { c: [-40, -50], r: [105, 119] };

/** The upper right lobe: a round body and three scallops, from the axis out. */
const TOP_BODY: Circle = { c: [25, 48], r: 28 };
const TOP_EDGE: Circle[] = [{ c: [14, 52], r: 28 }, { c: [42, 66], r: 21 }, { c: [58, 52], r: 19 }];
/** Its veins fan from the ring: arcs of one width about three points. */
const TOP_VEINS: { c: V[]; r: number } = { c: [[87, -3], [77, -24], [63, -43]], r: 89 };

const flip = (circ: Circle): Circle => ({ c: [-circ.c[0], circ.c[1]], r: circ.r });
const within = (circles: Circle[], p: V, grow = 0): boolean => circles.some((circ) => vdist(circ.c, p) < circ.r + grow);
/** Whether a point lies on the white line whose inner edge is the circle of radius `r` about `at`. */
const onLine = (at: V, r: number, p: V, width: number): boolean => vdist(at, p) > r && vdist(at, p) < r + width;
const rounds = (circles: Circle[], grow = 0): Piece[] => circles.flatMap((circ) => disc(circ.c, circ.r + grow));
const lines = (at: V, radii: number[], width: number): Piece[] => radii.flatMap((r) => [...disc(at, r), ...disc(at, r + width)]);
/** The endless line through two points, as a piece long enough to cross the whole crest. */
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 9, a[1] - (b[1] - a[1]) * 9], [a[0] + (b[0] - a[0]) * 9, a[1] + (b[1] - a[1]) * 9]);

/**
 * The ivy leaf, 蔦: five round lobes with scalloped edges about a small ring, the largest pointing down, one to each side and two
 * above with a white line between them. The lobe that points down lies over the side lobes, and they over the upper two, a white
 * line round each. A white midrib runs down the lower lobe and out along each side lobe, with white veins beside it, and three
 * white veins fan up each upper lobe. The right half is built in full and the left half where it stands.
 */
export const tsutaBuild = (c: Builder, part: string, reach: number, pose?: Pick<Placing, "at" | "turn">): void => {
  const placing: Placing = { ...pose, k: reach / 100 };
  const line = pose === undefined ? LINE : 1.6 / placing.k;
  const ringWhite = RING_DISC + line;
  const downRadii = pose === undefined ? DOWN_VEINS.r : [106, 91, 77, 64];
  const sideRadii = pose === undefined ? SIDE_LOWER.r : [94, 105, 119, 132];
  const ring = (p: V): boolean => vdist(RING, p) < ringWhite;
  const down = [DOWN_BODY, DOWN_TIP, ...DOWN_SIDE, ...DOWN_SIDE.map(flip)];
  const side = [SIDE_BODY, ...SIDE_EDGE];
  const top = [TOP_BODY, ...TOP_EDGE];
  const axis = [ruled([line / 2, 0], [line / 2, 10]), ruled([-line / 2, 0], [-line / 2, 10])];
  // How far a point stands above the right lobe's midrib.
  const slope = Math.hypot(SIDE_RIB[0] - RING[0], SIDE_RIB[1] - RING[1]);
  const above = (p: V): number => ((SIDE_RIB[0] - RING[0]) * (p[1] - RING[1]) - (SIDE_RIB[1] - RING[1]) * (p[0] - RING[0])) / slope;
  const beside = (off: number): Piece => {
    const n: V = [(-(SIDE_RIB[1] - RING[1]) * off) / slope, ((SIDE_RIB[0] - RING[0]) * off) / slope];

    return ruled([RING[0] + n[0], RING[1] + n[1]], [SIDE_RIB[0] + n[0], SIDE_RIB[1] + n[1]]);
  };
  const rib = [beside(line / 2), beside(-line / 2)];

  const downVein = (p: V): boolean => within([DOWN_BODY], p) && (Math.abs(p[0]) < line / 2 || downRadii.some((r) => onLine([Math.sign(p[0]) * DOWN_VEINS.c[0], DOWN_VEINS.c[1]], r, p, line)));
  const downLobe = carveWhere(
    [...rounds(down), ...disc(RING, ringWhite), ...axis, ...lines(DOWN_VEINS.c, downRadii, line), ...lines([-DOWN_VEINS.c[0], DOWN_VEINS.c[1]], downRadii, line)],
    (p) => within(down, p) && !ring(p) && !downVein(p),
  );
  const sideVein = (p: V): boolean =>
    within([SIDE_BODY], p) && (Math.abs(above(p)) < line / 2 || (above(p) > 0 && SIDE_UPPER.r.some((r) => onLine(SIDE_UPPER.c, r, p, line))) || (above(p) < 0 && sideRadii.some((r) => onLine(SIDE_LOWER.c, r, p, line))));
  const sideLobe = carveWhere(
    [...rounds(side), ...rounds([DOWN_BODY, DOWN_SIDE[0]], line), ...disc(RING, ringWhite), ...rib, ...lines(SIDE_UPPER.c, SIDE_UPPER.r, line), ...lines(SIDE_LOWER.c, sideRadii, line)],
    (p) => within(side, p) && !within(down, p, line) && !ring(p) && !sideVein(p),
  );
  const topLobe = carveWhere(
    [...rounds(top), ...rounds([SIDE_BODY, SIDE_EDGE[0]], line), ...disc(RING, ringWhite), axis[0], ...TOP_VEINS.c.flatMap((at) => lines(at, [TOP_VEINS.r], line))],
    (p) => within(top, p) && p[0] > line / 2 && !within(side, p, line) && !ring(p) && !(within([TOP_BODY], p) && TOP_VEINS.c.some((at) => onLine(at, TOP_VEINS.r, p, line))),
  );

  const right = [...topLobe, ...sideLobe];
  const left = right.map((loop) => loop.map(mirrored));
  if (pose !== undefined) {
    c.guideCircle(C0, R);
    c.group(() => layerParts(c, () => {
      fillPart(c, part, right, placing);
      fillPart(c, part, downLobe, placing);
      fillPart(c, part, [disc(RING, RING_DISC)], placing);
      fillPart(c, part, left, placing);
    }, true));
    return;
  }
  c.guideCircle(C0, reach);
  for (const r of [RING_WHITE, RING_DISC]) c.guideCircle(onPage(RING, placing), r * placing.k);
  c.fill(part, toPath(longLast(right), placing));
  c.group(() => {
    c.fill(part, toPath(longLast(downLobe), placing));
    c.fill(part, toPath([disc(RING, RING_DISC)], placing));
  });
  c.fill(part, toPath(longLast(left), placing));
};

const ivyBow = (from: V, to: V, radius: number, hint: V): Region[number] =>
  shortArc(circleThrough(from, to, radius, hint), from, to);

const ivyStroke = (piece: Region[number], width: number): Region => piece.t === "A"
  ? thickArc(piece.c, piece.r, width, piece.a0, piece.a1)
  : thickSeg(piece.a, piece.b, width);

const korinLobes = (): Region[] => [
  disc([0, -42], 47.0), disc([41, 31], 40.0), disc([-41, 31], 40.0),
  disc([58, -10], 41.0), disc([-58, -10], 41.0), disc([0, 7], 39.6),
];

/** Rounded lobes meet at the small heart along five sweeping white seams. */
export const korinTsutaBuild = (c: Builder): void => {
  c.precision(3);
  const centre: V = [0, 10];
  const edges: Region[] = [disc(centre, 8.65)];
  for (const sign of [-1, 1]) {
    edges.push(ivyStroke(ivyBow([0, 13], [sign * 86, 27], 76, [sign * 36, -46]), 4.0));
    edges.push(ivyStroke(ivyBow([0, 6], [sign * 41, -71], 77, [sign * 78, -8]), 3.7));
  }
  edges.push(thickSeg([0, 15], [0, 64], 3.9));
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  c.fill("ivy", toPath(carve(korinLobes(), edges), { k: 0.955 }));
  c.fill("ivy", toPath([disc(centre, 6.9)], { k: 0.955 }));
};

const ivyTiles = (): Region[] => {
  const bowls: Region[] = [
    disc([0, -38], 42), disc([40, 26], 37), disc([-40, 26], 37),
    disc([57, -9], 35.5), disc([-57, -9], 35.5), disc([0, 12], 42),
  ];
  const cuts: Region[] = [thickSeg([0, 17], [0, 66], 1.9), thickSeg([0, 14], [0, -70], 2.2), disc([0, 16], 9.1)];
  for (const sign of [-1, 1]) {
    cuts.push(ivyStroke(ivyBow([0, 18], [sign * 91, 12], 105, [sign * 34, -80]), 2.15));
    cuts.push(ivyStroke(ivyBow([0, 16], [sign * 48, -53], 82, [sign * 71, 16]), 2.15));
    for (const [y, x, outer] of [[-7, 28, -36], [-22, 25, -47], [-35, 20, -57], [-48, 14, -66]]) {
      cuts.push(ivyStroke(ivyBow([0, y], [sign * x, outer], 73, [sign * 62, y + 14]), 1.9));
    }
    for (const [x, y] of [[17, 42], [32, 56], [46, 51], [57, 41], [68, 8], [71, -14], [63, -25]]) {
      cuts.push(ivyStroke(ivyBow([sign * 10, 18], [sign * x, y], 88, [sign * 30, y - 55]), 1.8));
    }
  }
  return [...carve(bowls, cuts), disc([0, 16], 7.0)];
};

const placeIvy = (loop: Region, x: number, y: number, k: number, turn = 0): Region => loop.map((edge) => {
  const moved = rotated(edge, turn * DEG);
  const move = ([a, b]: V): V => [x + k * a, y + k * b];
  return moved.t === "A" ? { ...moved, c: move(moved.c), r: k * moved.r } : { ...moved, a: move(moved.a), b: move(moved.b) };
});

/** A broad ivy leaf opens in a filled roundel. */
export const kokumochiTsutaBuild = (c: Builder): void => {
  c.precision(3);
  const holes = ivyTiles().map((tile) => placeIvy(tile, 0, -3, 0.86));
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  c.fill("ivy", toPath(carve([disc([0, 0], 96)], holes), { k: 0.984 }));
};

/** The family leaf is broad across the two low, softly rounded side lobes. */
export const todoTsutaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  c.fill("ivy", toPath(ivyTiles(), { k: 0.99 }));
};
