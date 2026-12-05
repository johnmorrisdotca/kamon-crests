// The hollyhock leaf as the 1892 crest book draws it (伊呂波分新撰紋帳, frame 36): a heart with a pointed tip, a round lobe each side
// of the stem, a small curl beside the stem in each lobe, veins that fan from the curl to the edge, and a bud on the middle line.
// Each crest gives the leaf its own numbers, read from its own cell; this file only says how a leaf is struck and ruled from them.
//
// A leaf is set out tip up, about the point between its two curls. Its right half is built and its left half is that mirrored.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, disc, lineCircle, mirrored, nearest, onCircle, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vmul } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const PART = "hollyhock";

/** A leaf's numbers, in its cell's units. */
export interface BookLeaf {
  /** How far the tip stands above the point between the curls. */
  tip: number;
  /** The round lobe of the right half. Its side is ruled from the tip to touch it. */
  lobe: Circle;
  /** The curl beside the stem in the right half. */
  curl: Circle;
  /**
   * The bud on the middle line: where it starts and ends above the point between the curls, and half its width. The white line round
   * it lies outside these, so a bud ends short enough of the tip and starts far enough above the curls to leave ink between.
   */
  bud: { low: number; high: number; half: number };
  /** The veins, ruled from the curl to the edge: degrees clockwise from the middle line. */
  veins: number[];
}

/** What a leaf is drawn from: the black cells of its right half, its bud, and the two lobes' circles. */
export interface BookLeafParts {
  cells: Region[];
  bud: Region;
  lobes: [Circle, Circle];
  /** The foot of the notch between the lobes, where a stem ends. */
  notch: number;
}

// The lap and the hook are how the leaf is built here, not readings: the two halves lap a little over the middle line, so that no
// hairline shows between them.
const LAP = 0.3;
/** The curl is a white arc that runs on into a half-size hook. */
const HOOK = 215 * DEG;

/** Strikes and rules one leaf, every white line `hair` wide in the leaf's units. */
export const bookLeaf = (leaf: BookLeaf, hair: number): BookLeafParts => {
  const tip: V = [0, leaf.tip];
  const from: V = [leaf.lobe.c[0] - tip[0], leaf.lobe.c[1] - tip[1]];
  const far = Math.hypot(from[0], from[1]);
  const lean = Math.atan2(from[1], from[0]) + Math.asin(leaf.lobe.r / far);
  const corner: V = vadd(tip, vmul([Math.cos(lean), Math.sin(lean)], Math.sqrt(far * far - leaf.lobe.r * leaf.lobe.r)));
  const notch: V = nearest(lineCircle([0, 0], [0, 1], leaf.lobe.c, leaf.lobe.r), [0, leaf.lobe.c[1] - leaf.lobe.r]);
  // Past the tip the lap follows the other half's side, so that no new line is ruled there.
  const past: V = [-LAP, tip[1] + LAP * Math.tan(lean)];
  const half: Region = [arcTo(leaf.lobe, notch, corner, true), seg(corner, tip), seg(tip, past), seg(past, [-LAP, notch[1]]), seg([-LAP, notch[1]], notch)];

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

  const eye: Circle = { c: onCircle(leaf.curl.c, leaf.curl.r / 2, HOOK), r: leaf.curl.r / 2 };
  const long = leaf.tip + 2 * leaf.lobe.r;
  const whites: Region[] = [
    lens(hair),
    thickArc(leaf.curl.c, leaf.curl.r, hair, -80 * DEG, HOOK),
    thickArc(eye.c, eye.r, hair, HOOK, HOOK + 190 * DEG),
    disc(onCircle(eye.c, eye.r, HOOK + 190 * DEG), hair / 2),
    ...leaf.veins.map((angle) => {
      const way: V = [Math.sin(angle * DEG), Math.cos(angle * DEG)];

      return thickSeg(vadd(leaf.curl.c, vmul(way, leaf.curl.r)), vadd(leaf.curl.c, vmul(way, long)), hair);
    }),
  ];

  return { cells: carve([half], whites), bud: lens(0), lobes: [leaf.lobe, { c: [-leaf.lobe.c[0], leaf.lobe.c[1]], r: leaf.lobe.r }], notch: notch[1] };
};

/** Fills one leaf where `placing` stands it: the bud and the right half, then the left half. */
export const fillBookLeaf = (c: Builder, parts: BookLeafParts, placing: Placing): void => {
  c.group(() => {
    c.fill(PART, toPath([parts.bud], placing));
    c.fill(PART, toPath(parts.cells, placing), "evenodd");
  });
  c.group(() => c.fill(PART, toPath(parts.cells, { ...placing, mirror: true }), "evenodd"));
};

/**
 * The two lobes as discs on the page, each `grow` larger, for a leaf drawn `k` times its cell's size with its tip outward on the
 * upright line and the point between its curls `out` cell units from the centre: what a stem or a blade behind the leaf stops against.
 */
export const lobeDiscs = (parts: BookLeafParts, out: number, k: number, grow: number): Region[] => parts.lobes.map((lobe) => disc([lobe.c[0] * k, (lobe.c[1] + out) * k], lobe.r * k + grow));
