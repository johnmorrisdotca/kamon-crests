// 三つ葵 as the 1892 crest book draws it (伊呂波分新撰紋帳, frame 37, right page, first row, first column from the right: 三ッあふひ):
// three hollyhock leaves with their tips outward about a round middle, a short stem from the middle to each leaf.
// Units are the cell's, 1.62 pixels of the frame. A leaf is set out tip up about the point between its two curls.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, carve, disc, lineCircle, lineLine, nearest, onCircle, seg, thickArc, thickSeg, toPath, vadd, vlen, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const PART = "hollyhock";

/**
 * The leaf: its tip 60 above the point between its curls, a round lobe of 28.1 about a point 21 to the side and 8 up (so that two
 * leaves stand one white line apart), a curl of 7.5 about a point 11.5 to the side, and the middle blade from 5 to 56 up and 7 either
 * side. The veins are set out below.
 */
const LEAF: BookLeaf = { tip: 60, lobe: { c: [21, 8], r: 28.1 }, curl: { c: [11.5, 0], r: 7.5 }, bud: { low: 5, high: 56, half: 7 }, veins: [] };
/** The point between a leaf's curls stands this far from the middle. */
const OUT = 38;
const K = R / (OUT + LEAF.tip);
/** Every white line is the package's thread, which is the width of the book's own line at this size. */
const LINE = WEIGHT.thread / K;

/** The blades' tips on the leaf's edge, in degrees from the middle line as seen from the point between the curls. */
const TIPS = [29, 43.5, 58, 72.5, 87];
/** A vein runs between two blades and parts in two this far out; a vein that would start on the open leaf starts this far out. */
const FORK = 30;
const START = 9;
/** A branch bows this much, so that a blade's sides round in to its tip. */
const BOW = 1;
/** The middle blade's side parts at this height, and its branch runs to the first blade's tip. */
const BUD_FORK = 26;
/** The scroll's tail: from the curl, 6 degrees below its level line, to the lobe's edge 42 degrees below the lobe's; and where its branch leaves it. */
const TAIL = { from: -6 * DEG, to: -42 * DEG, bow: 2.2, fork: 0.45 };
/** A white line is carried this far past the leaf's edge, so that it cuts the edge cleanly. */
const PAST = 3;

/** The round middle, to the centre of the book's line, and the stems: 30 degrees either side of each leaf's line. */
const MIDDLE = 16.4;
const STEM_SPREAD = 30;

const way = (deg: number): V => [Math.sin(deg * DEG), Math.cos(deg * DEG)];
const tip: V = [0, LEAF.tip];
const toLobe = vsub(LEAF.lobe.c, tip);
const lean = Math.atan2(toLobe[1], toLobe[0]) + Math.asin(LEAF.lobe.r / vlen(toLobe));
const corner: V = vadd(tip, vmul([Math.cos(lean), Math.sin(lean)], Math.sqrt(vlen(toLobe) ** 2 - LEAF.lobe.r ** 2)));

/** Where the line from the point between the curls meets the leaf's edge: its ruled side, or its lobe beyond the corner. */
const edge = (deg: number): V => {
  const far = vmul(way(deg), 200);
  const side = lineLine([0, 0], far, tip, corner);

  return side[0] <= corner[0] ? side : nearest(lineCircle([0, 0], far, LEAF.lobe.c, LEAF.lobe.r), far);
};

const white = (from: V, to: V, bow = 0): Region => {
  const piece = bowedArc(from, to, bow);

  return piece.t === "A" ? thickArc(piece.c, piece.r, LINE, piece.a0, piece.a1) : thickSeg(from, to, LINE);
};
const past = (from: V, to: V): V => vadd(to, vmul(vunit(vsub(to, from)), PAST));
const branch = (from: V, to: V, bow: number): Region => white(from, past(from, to), bow);

/** The white lines of the right half of a leaf, beyond its curl and its middle blade. */
const veins = (): Region[] => {
  const out: Region[] = [];
  const ends = TIPS.map(edge);

  // The middle blade's side parts: its branch runs to the first blade's tip.
  const reach = (LEAF.bud.high - LEAF.bud.low) / 2;
  const r = (reach * reach + LEAF.bud.half * LEAF.bud.half) / (2 * LEAF.bud.half);
  const side = { c: [LEAF.bud.half - r, (LEAF.bud.low + LEAF.bud.high) / 2] as V, r: r + LINE / 2 };
  const budFork: V = [side.c[0] + Math.sqrt(side.r ** 2 - (BUD_FORK - side.c[1]) ** 2), BUD_FORK];
  out.push(branch(budFork, ends[0], BOW));

  // Each vein between two blades: from the curl, or from the open leaf, out to where it parts, and a branch to the tip either side.
  for (let i = 0; i + 1 < TIPS.length; i += 1) {
    const dir = way((TIPS[i] + TIPS[i + 1]) / 2);
    const fork = vmul(dir, FORK);
    const onCurl = lineCircle([0, 0], dir, LEAF.curl.c, LEAF.curl.r);
    const across = Math.abs(LEAF.curl.c[0] * dir[1] - LEAF.curl.c[1] * dir[0]);
    const start = onCurl.length === 2 ? onCurl[0] : across < LEAF.curl.r + LINE ? vmul(dir, LEAF.curl.c[0] * dir[0] + LEAF.curl.c[1] * dir[1]) : vmul(dir, START);
    out.push(white(start, vmul(dir, FORK + 0.5)));
    out.push(branch(fork, ends[i], -BOW));
    out.push(branch(fork, ends[i + 1], BOW));
  }

  // The scroll's tail, and its branch to the last blade's tip.
  const from = onCircle(LEAF.curl.c, LEAF.curl.r, TAIL.from);
  const to = onCircle(LEAF.lobe.c, LEAF.lobe.r, TAIL.to);
  const tail = bowedArc(from, past(from, to), TAIL.bow);
  if (tail.t !== "A") throw new Error("mitsu-aoi: the tail is an arc");
  out.push(thickArc(tail.c, tail.r, LINE, tail.a0, tail.a1));
  out.push(branch(onCircle(tail.c, tail.r, tail.a0 + (tail.a1 - tail.a0) * TAIL.fork), ends[ends.length - 1], BOW));

  // The line between the two scrolls, from the notch up to the foot of the middle blade.
  out.push(thickSeg([0, LEAF.lobe.c[1] - LEAF.lobe.r], [0, LEAF.bud.low + LINE], LINE));

  return out;
};

export function mitsuAoiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(12, 0, R);
  const parts = bookLeaf(LEAF, LINE, veins());

  // A stem: the space between the middle's white line, the two lines either side of the leaf's line, and the leaf's two lobes.
  const inner = MIDDLE + LINE / 2;
  const outer = OUT;
  const [a0, a1] = [(90 - STEM_SPREAD) * DEG, (90 + STEM_SPREAD) * DEG];
  const sector: Region = [arcA([0, 0], inner, a0, a1), seg(onCircle([0, 0], inner, a1), onCircle([0, 0], outer, a1)), arcA([0, 0], outer, a1, a0), seg(onCircle([0, 0], outer, a0), onCircle([0, 0], inner, a0))];
  const lobes = parts.lobes.map((lobe) => disc([lobe.c[0], lobe.c[1] + OUT], lobe.r + LINE));
  const stem = carve([sector], lobes);

  for (const turn of [0, 120, 240]) {
    c.fill(PART, toPath(stem, { k: K, turn }));
    fillBookLeaf(c, parts, { k: K, at: vmul(way(turn), OUT * K), turn });
  }
  c.fill(PART, toPath([disc([0, 0], MIDDLE - LINE / 2)], { k: K }));
}
