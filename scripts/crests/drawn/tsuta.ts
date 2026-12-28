// The ivy leaf, 蔦, struck and ruled in its own frame: the centre at (0, 0), x to the right, y up, the layout circle at 100. Its
// proportions were measured from the 1892 crest book (伊呂波分新撰紋帳, frame 22, つた).
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, carve, carveWhere, circleThrough, disc, inside, lineLine, mirrored, onPage, reversedRun, rotated, seg, shortArc, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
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
export const tsutaBuild = (c: Builder, part: string, reach: number, pose?: Pick<Placing, "at" | "turn"> & { broad?: true }): void => {
  const placing: Placing = { ...pose, k: reach / 100 };
  const line = pose === undefined ? LINE : 1.6 / placing.k;
  const ringWhite = RING_DISC + line;
  const downRadii = pose === undefined ? DOWN_VEINS.r : [106, 91, 77, 64];
  const sideRadii = pose === undefined ? SIDE_LOWER.r : [94, 105, 119, 132];
  const ring = (p: V): boolean => vdist(RING, p) < ringWhite;
  // The inward three-leaf cell prints flatter leaves with more reach across the side lobes.
  const downBody: Circle = pose?.broad ? { c: [0, -31], r: 42 } : DOWN_BODY;
  const downTip: Circle = pose?.broad ? { c: [0, -51], r: 28 } : DOWN_TIP;
  const downSide: Circle[] = pose?.broad ? [{ c: [36, -45], r: 11 }, { c: [28, -54], r: 13 }] : DOWN_SIDE;
  const sideBody: Circle = pose?.broad ? { c: [53, 3], r: 47 } : SIDE_BODY;
  const sideEdge: Circle[] = pose?.broad
    ? [{ c: [86, 16], r: 20 }, { c: [96, -4], r: 16 }, { c: [85, -23], r: 17 }, { c: [65, -29], r: 15 }]
    : SIDE_EDGE;
  const topBody: Circle = pose?.broad ? { c: [26, 45], r: 27 } : TOP_BODY;
  const topEdge: Circle[] = pose?.broad ? [{ c: [14, 47], r: 24 }, { c: [42, 55], r: 20 }, { c: [61, 44], r: 19 }] : TOP_EDGE;
  const sideRib: V = pose?.broad ? [102, -7] : SIDE_RIB;
  const down = [downBody, downTip, ...downSide, ...downSide.map(flip)];
  const side = [sideBody, ...sideEdge];
  const top = [topBody, ...topEdge];
  const axis = [ruled([line / 2, 0], [line / 2, 10]), ruled([-line / 2, 0], [-line / 2, 10])];
  // How far a point stands above the right lobe's midrib.
  const slope = Math.hypot(sideRib[0] - RING[0], sideRib[1] - RING[1]);
  const above = (p: V): number => ((sideRib[0] - RING[0]) * (p[1] - RING[1]) - (sideRib[1] - RING[1]) * (p[0] - RING[0])) / slope;
  const beside = (off: number): Piece => {
    const n: V = [(-(sideRib[1] - RING[1]) * off) / slope, ((sideRib[0] - RING[0]) * off) / slope];

    return ruled([RING[0] + n[0], RING[1] + n[1]], [sideRib[0] + n[0], sideRib[1] + n[1]]);
  };
  const rib = [beside(line / 2), beside(-line / 2)];

  const downVein = (p: V): boolean => within([downBody], p) && (Math.abs(p[0]) < line / 2 || downRadii.some((r) => onLine([Math.sign(p[0]) * DOWN_VEINS.c[0], DOWN_VEINS.c[1]], r, p, line)));
  const downLobe = carveWhere(
    [...rounds(down), ...disc(RING, ringWhite), ...axis, ...lines(DOWN_VEINS.c, downRadii, line), ...lines([-DOWN_VEINS.c[0], DOWN_VEINS.c[1]], downRadii, line)],
    (p) => within(down, p) && !ring(p) && !downVein(p),
  );
  const sideVein = (p: V): boolean =>
    within([sideBody], p) && (Math.abs(above(p)) < line / 2 || (above(p) > 0 && SIDE_UPPER.r.some((r) => onLine(SIDE_UPPER.c, r, p, line))) || (above(p) < 0 && sideRadii.some((r) => onLine(SIDE_LOWER.c, r, p, line))));
  const sideLobe = carveWhere(
    [...rounds(side), ...rounds([downBody, downSide[0]], line), ...disc(RING, ringWhite), ...rib, ...lines(SIDE_UPPER.c, SIDE_UPPER.r, line), ...lines(SIDE_LOWER.c, sideRadii, line)],
    (p) => within(side, p) && !within(down, p, line) && !ring(p) && !sideVein(p),
  );
  const topLobe = carveWhere(
    [...rounds(top), ...rounds([sideBody, sideEdge[0]], line), ...disc(RING, ringWhite), axis[0], ...TOP_VEINS.c.flatMap((at) => lines(at, [TOP_VEINS.r], line))],
    (p) => within(top, p) && p[0] > line / 2 && !within(side, p, line) && !ring(p) && !(within([topBody], p) && TOP_VEINS.c.some((at) => onLine(at, TOP_VEINS.r, p, line))),
  );

  const right = [...topLobe, ...sideLobe];
  const left = right.map((loop) => loop.map(mirrored));
  if (pose !== undefined) {
    c.guideCircle(C0, R);
    // The three inward leaves approach the same dividing rays. Leave one unit on each side.
    const slope = 1 / Math.sqrt(3);
    const tip = (2 * slope - Math.hypot(...(pose.at ?? [0, 0]))) / placing.k;
    const seam = [ruled([0, tip], [100, tip + 100 * slope]), ruled([0, tip], [-100, tip + 100 * slope])];
    const trim = (loops: Region[]) => pose.broad
      ? carveWhere([...loops.flat(), ...seam], (p) => p[1] > tip + Math.abs(p[0]) * slope && loops.filter((loop) => inside(loop, p)).length % 2 === 1)
      : loops;
    c.group(() => layerParts(c, () => {
      fillPart(c, part, trim(right), placing);
      fillPart(c, part, trim(downLobe), placing);
      fillPart(c, part, [disc(RING, RING_DISC)], placing);
      fillPart(c, part, trim(left), placing);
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

/** The arc from `a` through `m` to `b`, its circle struck through the three. */
const arcVia = (a: V, m: V, b: V): Piece => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const turn = (p: V, q: V): V => [p[0] - (q[1] - p[1]), p[1] + (q[0] - p[0])];
  const centre = lineLine(mid(a, m), turn(mid(a, m), m), mid(m, b), turn(mid(m, b), b));
  const cross = (m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0]);

  return arcTo({ c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) }, a, b, cross > 0);
};

/** The right half of the leaf's edge, clockwise from the notch at the top: the upper, side and lower lobes. */
const KORIN_EDGE: [V, V, V][] = [
  [[0, 57], [28, 71], [67, 33]],
  [[67, 33], [90, -6], [39, -41]],
  [[39, -41], [26, -62], [0, -71]],
];
/** The openings in the right upper lobe and the right side lobe, each from the heart round and back to it. */
const KORIN_UPPER: [V, V, V][] = [
  [[3, 27], [12.4, 49.6], [35, 59]],
  [[35, 59], [47.9, 53.7], [52, 34]],
  [[52, 34], [28, 29], [8, 22]],
  [[8, 22], [4, 24], [3, 27]],
];
const KORIN_SIDE: [V, V, V][] = [
  [[9, 17], [37, 23], [66, 16]],
  [[66, 16], [73, -6], [62, -24]],
  [[62, -24], [50, -30], [40, -25]],
  [[40, -25], [30, -8], [9, 11]],
  [[9, 11], [8, 14], [9, 17]],
];
/** The right half of the opening in the lower lobe, from the heart to its foot. */
const KORIN_LOWER: [V, V, V][] = [
  [[0, 12], [10, 0], [20, -25]],
  [[20, -25], [15.6, -49.6], [0, -56]],
];
/** The small heart, and the white round it. */
const KORIN_HEART: V = [0, 16];

const korinRun = (arcs: [V, V, V][]): Region => arcs.map(([from, over, to]) => arcVia(from, over, to));

/** A leaf of five broad lobes, each opened, the openings drawn in to a small heart. */
export const korinTsutaBuild = (c: Builder): void => {
  c.precision(3);
  const edge = korinRun(KORIN_EDGE);
  const lower = korinRun(KORIN_LOWER);
  const [upper, side] = [korinRun(KORIN_UPPER), korinRun(KORIN_SIDE)];
  const openings = [upper, upper.map(mirrored), side, side.map(mirrored), [...lower, ...reversedRun(lower.map(mirrored))]];
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  c.fill("ivy", toPath(carve([[...edge, ...reversedRun(edge.map(mirrored))]], [...openings, disc(KORIN_HEART, 9.6)]), { k: 1 }), "evenodd");
  c.fill("ivy", toPath([disc(KORIN_HEART, 7.4)], { k: 1 }));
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
