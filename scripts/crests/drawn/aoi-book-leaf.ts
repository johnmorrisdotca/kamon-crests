// The hollyhock leaf as the 1892 crest book draws it (伊呂波分新撰紋帳, frame 36): a heart with a pointed tip, a round lobe each side
// of the stem, a small curl beside the stem in each lobe, veins that fan from the curl to the edge (white lines, or pointed blades), and a bud on the middle line.
// Each crest gives the leaf its own numbers, read from its own cell; this file only says how a leaf is struck and ruled from them.
//
// A leaf is set out tip up, about the point between its two curls. Its right half is built and its left half is that mirrored.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleCircle, disc, inside, lineCircle, mirrored, nearest, onCircle, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const PART = "hollyhock";

/** A leaf's numbers, in its cell's units. */
export interface BookLeaf {
  /** How far the tip stands above the point between the curls. */
  tip: number;
  /** The round lobe of the right half. Its side is ruled from the tip to touch it. */
  lobe: Circle;
  /** Given, the side is not ruled but bowed: an arc of a circle this large from the tip, touching the lobe. */
  side?: number;
  /** The curl beside the stem in the right half. */
  curl: Circle;
  /**
   * The bud on the middle line: where it starts and ends above the point between the curls, and half its width. The white line round
   * it lies outside these, so a bud ends short enough of the tip and starts far enough above the curls to leave ink between.
   */
  bud: { low: number; high: number; half: number };
  /** The veins, from the curl toward the edge: degrees clockwise from the middle line. */
  veins: number[];
  /**
   * Left out, a vein is one white line. Given, a vein is a pointed blade with a white line round it, as the book draws it: the
   * blade's width at its middle as a share of its length, and how far from the curl's circle it starts.
   */
  blade?: { share: number; from: number };
}

/** What a leaf is drawn from: the black cells of its right half, its bud, and the two lobes' circles. */
export interface BookLeafParts {
  cells: Region[];
  bud: Region;
  /** The blades of the right half, where the veins are blades. */
  blades: Region[];
  lobes: [Circle, Circle];
  /** The foot of the notch between the lobes, where a stem ends. */
  notch: number;
}

// The lap and the hook are how the leaf is built here, not readings: the two halves lap a little over the middle line, so that no
// hairline shows between them.
const LAP = 0.3;
/** The curl is a white arc that runs on into a half-size hook. */
const HOOK = 215 * DEG;

/**
 * Strikes and rules one leaf, every white line `hair` wide in the leaf's units. `over` is what lies over the leaf's right half, in
 * the leaf's units: the half is cut away under it.
 */
export const bookLeaf = (leaf: BookLeaf, hair: number, over: Region[] = []): BookLeafParts => {
  const tip: V = [0, leaf.tip];
  const from: V = [leaf.lobe.c[0] - tip[0], leaf.lobe.c[1] - tip[1]];
  const far = Math.hypot(from[0], from[1]);
  const lean = Math.atan2(from[1], from[0]) + Math.asin(leaf.lobe.r / far);
  const corner: V = vadd(tip, vmul([Math.cos(lean), Math.sin(lean)], Math.sqrt(far * far - leaf.lobe.r * leaf.lobe.r)));
  const notch: V = nearest(lineCircle([0, 0], [0, 1], leaf.lobe.c, leaf.lobe.r), [0, leaf.lobe.c[1] - leaf.lobe.r]);
  // Past the tip the lap follows the other half's side, so that no new line is ruled there.
  const past: V = [-LAP, tip[1] + LAP * Math.tan(lean)];
  let half: Region = [arcTo(leaf.lobe, notch, corner, true), seg(corner, tip), seg(tip, past), seg(past, [-LAP, notch[1]]), seg([-LAP, notch[1]], notch)];
  if (leaf.side !== undefined) {
    // The bowed side's circle runs through the tip and holds the lobe inside it, touching it; its centre is on the leaf's far side.
    const bow: Circle = { c: nearest(circleCircle(tip, leaf.side, leaf.lobe.c, leaf.side - leaf.lobe.r), [-leaf.side, 0]), r: leaf.side };
    const touch: V = vadd(bow.c, vmul(vunit(vsub(leaf.lobe.c, bow.c)), leaf.side));
    // Past the tip the lap follows the other half's bowed side.
    const other: Circle = { c: [-bow.c[0], bow.c[1]], r: bow.r };
    const over: V = [-LAP, other.c[1] + Math.sqrt(other.r ** 2 - (other.c[0] + LAP) ** 2)];
    half = [arcTo(leaf.lobe, notch, touch, true), arcTo(bow, touch, tip, true), arcTo(other, tip, over, true), seg(over, [-LAP, notch[1]]), seg([-LAP, notch[1]], notch)];
  }

  // The bud is the lens between two equal circles through its two ends.
  const reach = (leaf.bud.high - leaf.bud.low) / 2;
  const r = (reach * reach + leaf.bud.half * leaf.bud.half) / (2 * leaf.bud.half);
  const side: Circle = { c: [leaf.bud.half - r, (leaf.bud.low + leaf.bud.high) / 2], r };
  const lens = (grow: number): Region => {
    const grown: Circle = { c: side.c, r: side.r + grow };
    const [low, high] = lineCircle([0, 0], [0, 1], grown.c, grown.r).sort((a, b) => a[1] - b[1]);
    const right = arcTo(grown, low, high, true);

    return [right, ...reversedRun([mirrored(right)])];
  };

  // A blade is the same lens on its vein's line, from a little off the curl to a white line short of the leaf's edge.
  const inLeaf = (p: V): boolean => {
    if (p[0] < 0 || over.some((region) => inside(region, p))) return false;
    if (leaf.side !== undefined) return inside(half, p);
    if (Math.hypot(p[0] - leaf.lobe.c[0], p[1] - leaf.lobe.c[1]) <= leaf.lobe.r) return true;
    const along = (p[0] - tip[0]) * Math.cos(lean) + (p[1] - tip[1]) * Math.sin(lean);
    const off = (p[0] - tip[0]) * Math.sin(lean) - (p[1] - tip[1]) * Math.cos(lean);

    return along >= 0 && along <= Math.hypot(corner[0] - tip[0], corner[1] - tip[1]) && off >= 0;
  };
  const blade = (angle: number, share: number, off: number): ((grow: number) => Region) => {
    const way: V = [Math.sin(angle * DEG), Math.cos(angle * DEG)];
    const right: V = [way[1], -way[0]];
    let edge = leaf.curl.r;
    while (inLeaf(vadd(leaf.curl.c, vmul(way, edge + 0.1)))) edge += 0.1;
    // The white line round the blade ends a white line's width short of the edge, or of what lies over the leaf: the blade is the
    // longest, to half a unit, whose lens, grown by the white line, ends there.
    const start = leaf.curl.r + off;
    const fits = (length: number): { wide: number; radius: number; reach: number } => {
      const wide = (length * share) / 2;
      const radius = (length * length) / 4 / (2 * wide) + wide / 2;

      return { wide, radius, reach: start + length / 2 + Math.sqrt((radius + hair) ** 2 - (radius - wide) ** 2) };
    };
    let length = Math.round(edge - start);
    while (length > 1 && fits(length).reach > edge - hair) length -= 0.5;
    if (fits(length).reach > edge - hair) throw new Error(`bookLeaf: no blade fits at ${angle} degrees`);
    const { wide, radius } = fits(length);
    const middle = vadd(leaf.curl.c, vmul(way, start + length / 2));

    return (grow: number): Region => {
      const reachOut = Math.sqrt((radius + grow) ** 2 - (radius - wide) ** 2);
      const [low, high] = [vadd(middle, vmul(way, -reachOut)), vadd(middle, vmul(way, reachOut))];

      return [arcTo({ c: vadd(middle, vmul(right, wide - radius)), r: radius + grow }, low, high, true), arcTo({ c: vadd(middle, vmul(right, radius - wide)), r: radius + grow }, high, low, true)];
    };
  };
  const blades = leaf.blade === undefined ? [] : leaf.veins.map((angle) => blade(angle, leaf.blade!.share, leaf.blade!.from));

  const eye: Circle = { c: onCircle(leaf.curl.c, leaf.curl.r / 2, HOOK), r: leaf.curl.r / 2 };
  const long = leaf.tip + 2 * leaf.lobe.r;
  const whites: Region[] = [
    lens(hair),
    thickArc(leaf.curl.c, leaf.curl.r, hair, -80 * DEG, HOOK),
    thickArc(eye.c, eye.r, hair, HOOK, HOOK + 190 * DEG),
    disc(onCircle(eye.c, eye.r, HOOK + 190 * DEG), hair / 2),
    ...(leaf.blade === undefined
      ? leaf.veins.map((angle) => {
        const way: V = [Math.sin(angle * DEG), Math.cos(angle * DEG)];

        return thickSeg(vadd(leaf.curl.c, vmul(way, leaf.curl.r)), vadd(leaf.curl.c, vmul(way, long)), hair);
      })
      : blades.map((one) => one(hair))),
    ...over,
  ];

  return { cells: carve([half], whites), bud: lens(0), blades: blades.map((one) => one(0)), lobes: [leaf.lobe, { c: [-leaf.lobe.c[0], leaf.lobe.c[1]], r: leaf.lobe.r }], notch: notch[1] };
};

/**
 * Fills one leaf where `placing` stands it: the bud and the right half, then the left half, which is the right half mirrored
 * unless `left` gives it its own (a half cut away under something the other half is clear of).
 */
export const fillBookLeaf = (c: Builder, parts: BookLeafParts, placing: Placing, left: BookLeafParts = parts): void => {
  c.group(() => {
    c.fill(PART, toPath([parts.bud], placing));
    c.fill(PART, toPath(parts.cells, placing), "evenodd");
    for (const one of parts.blades) c.fill(PART, toPath([one], placing));
  });
  c.group(() => {
    c.fill(PART, toPath(left.cells, { ...placing, mirror: true }), "evenodd");
    for (const one of left.blades) c.fill(PART, toPath([one], { ...placing, mirror: true }));
  });
};

/**
 * The two lobes as discs on the page, each `grow` larger, for a leaf drawn `k` times its cell's size with its tip outward on the
 * upright line and the point between its curls `out` cell units from the centre: what a stem or a blade behind the leaf stops against.
 */
export const lobeDiscs = (parts: BookLeafParts, out: number, k: number, grow: number): Region[] => parts.lobes.map((lobe) => disc([lobe.c[0] * k, (lobe.c[1] + out) * k], lobe.r * k + grow));
