// Crests of leaves and lobes, struck and ruled, each in its own frame: the centre at (0, 0), x to the right, y up, the layout
// circle at 100. The quince is measured from its cells in the crest book of 1892 (伊呂波分新撰紋帳, frame 28), with a
// present-day picture read beside them for comparison only, as the crest's note says; the maple is from its own cell in
// that book, named beside it.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carve, carveWhere, circleCircle, circleThrough, disc, lineCircle, mirrored, nearest, onPage, reversed, reversedRun, rotated, seg, shortArc, thickArc, thickSeg, toPath, touch, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { curledBand } from "./quince-band.ts";

const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));
const turned = (regions: Region[], deg: number): Region[] => regions.map((region) => region.map((p) => rotated(p, deg * DEG)));
const both = (regions: Region[]): Region[] => [...regions, ...regions.map((region) => region.map(mirrored))];

interface MelonForm {
  count: number;
  shoulder: Circle;
  innerEdge: number;
  lobeGap: number;
  curl: Circle;
  bandOuter: number;
  bandInner: number;
  tip: Circle;
  side: Circle;
  petalBody: number;
  heart: number;
  petalFoot: number;
  stamenLength: number;
  stamenFoot: number;
}

/** The circle widths and grid points of the Oda quince and the plain melon. */
const MELON_FORMS = {
  oda: {
    count: 5,
    shoulder: { c: [30, 72], r: 22 }, innerEdge: 76, lobeGap: 2,
    curl: { c: [33, 59], r: 5.3 }, bandOuter: 72, bandInner: 68,
    tip: { c: [0, 51], r: 10 }, side: { c: [14, 38], r: 11 }, petalBody: 42,
    heart: 8, petalFoot: 14, stamenLength: 30, stamenFoot: 0,
  },
  uri: {
    count: 5,
    shoulder: { c: [28, 75], r: 20 }, innerEdge: 79, lobeGap: 1,
    curl: { c: [37, 62], r: 5.5 }, bandOuter: 76, bandInner: 71,
    tip: { c: [0, 49], r: 11 }, side: { c: [16, 42], r: 12 }, petalBody: 45,
    heart: 8, petalFoot: 11, stamenLength: 28, stamenFoot: 14,
  },
  three: {
    count: 3,
    shoulder: { c: [48, 55], r: 27 }, innerEdge: 57, lobeGap: 1,
    curl: { c: [41, 29], r: 4.9 }, bandOuter: 55, bandInner: 50,
    tip: { c: [0, 32], r: 11 }, side: { c: [12, 22], r: 14 }, petalBody: 30,
    heart: 5, petalFoot: 8, stamenLength: 21, stamenFoot: 9,
  },
} satisfies Record<string, MelonForm>;

/** The broad top lobe of the three melons. Its shoulders touch a flatter crown and meet the inner circle. */
const broadMelonLobe = (): Region => {
  const crown: Circle = { c: [0, -20], r: 120 };
  const shoulder: Circle = { c: [51, -20 + Math.sqrt(92 ** 2 - 51 ** 2)], r: 28 };
  const inside: Circle = { c: [0, 0], r: 57 };
  const upper = touch(crown, shoulder);
  const lower = nearest(circleCircle(shoulder.c, shoulder.r, inside.c, inside.r), [46, 34]);
  const crownArc = shortArc(crown, [-upper[0], upper[1]], upper);
  const sideArc = shortArc(shoulder, upper, lower);
  const bottomArc = shortArc(inside, lower, [-lower[0], lower[1]]);

  return [crownArc, sideArc, bottomArc, reversed(mirrored(sideArc))];
};

/**
 * The Oda quince and melon crests: lobes round a band round a flower. A lobe is the outer circle itself between two
 * round shoulders, cut straight down a white line each side to a circle about the centre, so that two lobes meet in a point;
 * inside it lies its piece of the band, with a curl at each end. A petal of the flower has three round ends and a white stamen up
 * its middle, and a white line parts it from the next. The lobe on top and the petal on top are built in full, and the rest of each where they stand, clockwise.
 */
export const mokkoBuild = (c: Builder, frame: string, flower: string, reach: number, form: keyof typeof MELON_FORMS = "oda", broadTop = false): void => {
  const { count, shoulder, innerEdge, lobeGap, curl, bandOuter, bandInner, tip, side, petalBody, heart, petalFoot, stamenLength, stamenFoot } = MELON_FORMS[form];
  const halfTurn = Math.PI / count;
  const placing: Placing = { k: reach / 100 };
  const mirror = (circ: Circle): Circle => ({ c: [-circ.c[0], circ.c[1]], r: circ.r });
  const within = (circ: Circle, p: V): boolean => Math.hypot(p[0] - circ.c[0], p[1] - circ.c[1]) < circ.r;
  // How far a point stands inside the line between this lobe and the next, on the side given (1 the right, -1 the left).
  const inside = (p: V, side: number): number => -side * p[0] * Math.cos(halfTurn) + p[1] * Math.sin(halfTurn);
  // The line `off` inside the line between two lobes, from near the centre out past the outer circle.
  const beside = (side: number, off: number): Piece => {
    const at = (along: number): V => [side * (along * Math.sin(halfTurn) - off * Math.cos(halfTurn)), along * Math.cos(halfTurn) + off * Math.sin(halfTurn)];

    return seg(at(2), at(110));
  };
  const about = (r: number): Piece[] => disc([0, 0], r);
  const pair = (circ: Circle): Piece[] => [...disc(circ.c, circ.r), ...disc(mirror(circ).c, circ.r)];
  const far = (p: V): number => Math.hypot(p[0], p[1]);

  // Whether a point lies past a circle's centre, going round from the lobe's own line, and outside that circle: what a round end leaves off.
  const past = (circ: Circle, p: V): boolean => Math.abs(p[0]) * circ.c[1] > p[1] * circ.c[0] && !within(circ, [Math.abs(p[0]), p[1]]);
  // The outside arc and its round shoulders come down to the small white line beside each neighbour.
  const lobe = (rounding: Circle): Region[] => carveWhere([...about(100), ...about(innerEdge), ...pair(rounding), beside(1, lobeGap), beside(-1, lobeGap)], (p) => far(p) < 100 && far(p) > innerEdge && inside(p, 1) > lobeGap && inside(p, -1) > lobeGap && !past(rounding, p));
  const band = curledBand({ c: [0, 0], r: bandOuter }, { c: [0, 0], r: bandInner }, curl, 5.5, 2.5);
  const standard = [...lobe(shoulder), ...band];
  const seamHeight = lobeGap / Math.sin(halfTurn);
  const belowSeam = polygon([[0, seamHeight], [140 * Math.sin(halfTurn), 140 * Math.cos(halfTurn) + seamHeight], [140, -100], [0, -100]]);
  const first = broadTop ? [...carve([broadMelonLobe()], both([belowSeam])), ...band] : standard;
  const stamenEnds: V[] = stamenFoot > 0 ? [[0, stamenFoot + 2], [0, stamenLength - 2]] : [];
  const stamen = (p: V): boolean => {
    if (stamenFoot === 0) return Math.abs(p[0]) < 2 && p[1] > 0 && far(p) < stamenLength;

    return (Math.abs(p[0]) < 2 && p[1] >= stamenFoot + 2 && p[1] <= stamenLength - 2) || stamenEnds.some((at) => vdist(at, p) < 2);
  };
  const petal = carveWhere(
    [...about(petalFoot), ...about(stamenLength), ...stamenEnds.flatMap((at) => disc(at, 2)), ...disc(tip.c, tip.r), ...pair(side), beside(1, 1), beside(-1, 1), seg([2, 2], [2, 40]), seg([-2, 2], [-2, 40])],
    (p) => far(p) > petalFoot && inside(p, 1) > 1 && inside(p, -1) > 1 && (far(p) < petalBody || within(tip, p) || within(side, [Math.abs(p[0]), p[1]])) && !stamen(p),
  );

  for (const r of [100, innerEdge, bandOuter, bandInner]) c.guideCircle(C0, r * placing.k);
  for (const circ of [shoulder, mirror(shoulder), curl, mirror(curl)]) c.guideCircle(onPage(circ.c, placing), circ.r * placing.k);
  for (let i = 0; i < count; i += 1) c.fill(frame, toPath(turned(i === 0 ? first : standard, (-360 * i) / count), placing));
  for (const r of [stamenLength, petalFoot, heart]) c.guideCircle(C0, r * placing.k);
  for (const circ of [tip, side, mirror(side)]) c.guideCircle(onPage(circ.c, placing), circ.r * placing.k);
  for (let i = 0; i < count; i += 1) c.fill(flower, toPath(turned(petal, (-360 * i) / count), placing));
  c.fill(flower, toPath([disc([0, 0], heart)], placing));
};

/** Loops written so that the last arc of all is a long one: the compass arm rests on a centre the arc gives exactly. */
export const longLast = (loops: Region[]): Region[] => {
  const long = (piece: Piece): number => (piece.t === "A" ? piece.r * Math.abs(piece.a1 - piece.a0) : 0);
  const turned = loops.map((loop) => {
    const last = loop.reduce((best, piece, i) => (long(piece) > long(loop[best]) ? i : best), 0);

    return [...loop.slice(last + 1), ...loop.slice(0, last + 1)];
  });

  return turned.sort((a, b) => long(a[a.length - 1]) - long(b[b.length - 1]));
};

/** The leaf in frame 44 L3 C4, with the two sides averaged about the upright vein. */
export const momijiBuild = (c: Builder, part: string, reach: number): void => {
  const tip: V = [0, 96];
  const shoulderNotch: V = [20, 26];
  const shoulder: V = [72, 51];
  const sideNotch: V = [49, 1];
  const side: V = [90, -6];
  const baseNotch: V = [45, -35];
  const base: V = [57, -71];
  const foot: V = [0, -52];
  const edge = (a: V, b: V, r: number, hint: V): Piece => shortArc(circleThrough(a, b, r, hint), a, b);
  const basalEdge = circleThrough(base, foot, 130, [68, 53]);
  const right = [
    edge(tip, shoulderNotch, 76, [-64, 42]),
    edge(shoulderNotch, shoulder, 56, [66, -3]),
    edge(shoulder, sideNotch, 78, [-5, 56]),
    edge(sideNotch, side, 39, [64, -32]),
    edge(side, baseNotch, 65, [38, 25]),
    edge(baseNotch, base, 47, [15, -65]),
    shortArc(basalEdge, base, foot),
  ];
  const blade = [...right, ...reversedRun(right.map(mirrored))];
  const crescent = thickArc([0, -63], 33, 1.6, 16 * DEG, 164 * DEG);
  const vein = (a: V, b: V, r: number, hint: V): Region => {
    const circle = circleThrough(a, b, r, hint);
    const arc = shortArc(circle, a, b);
    if (arc.t !== "A") throw new Error("Expected a maple vein arc.");

    return thickArc(circle.c, r, 1.45, arc.a0, arc.a1);
  };
  const sideVeins = [
    vein([7, -31], [63, 42], 162, [180, -105]),
    vein([17, -35], [69, -12], 58, [54, -62]),
  ];
  const stalkJoin = { c: basalEdge.c, r: basalEdge.r + 1.4 };
  const stalkShoulder = (x: number): V => nearest(lineCircle([x, -96], [x, 0], stalkJoin.c, stalkJoin.r), [x, -55]);
  const join = stalkShoulder(7);
  const rightJoin = shortArc(stalkJoin, stalkShoulder(0), join);
  const stalk: Region = [
    reversed(mirrored(rightJoin)),
    rightJoin,
    edge(join, [18, -93], 59, [63, -56]),
    edge([18, -93], [-18, -93], 160, [0, 122]),
    edge([-18, -93], [-join[0], join[1]], 59, [-63, -56]),
  ];
  const paper = [crescent, thickSeg([0, -30], [0, 79], 1.45), ...sideVeins, ...sideVeins.map((run) => run.map(mirrored))];
  c.precision(3);
  c.guideCircle(C0, reach);
  c.fill(part, toPath([blade, ...carve(paper, []).map(reversedRun), stalk], { k: reach / 96 }), "evenodd");
};
