// 三つ沢瀉の丸, frame 14 L r1c2. Three arrowhead leaves stand tip to tip on nine stalks round a disc; two sprigs from each leaf close the round.
// The frame: x to the right, y up, in the page's own units. The upper leaf is struck with its stalks and sprigs, then stepped round by thirds.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, mirrored, onCircle, reversedRun, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const GAP = 1.8;
const CENTRE: V = [0, 0];
const DISC = 10.5;
const HUB: V = [0, 55];
const TIP: V = [0, 95];
const SHOULDER: V = [15.7, 61.3];
/** The two long lobes end where they meet the next leaf's. */
const SIDE = onCircle(CENTRE, 47.5, 30 * DEG);
const CLEFT: V = [0, 40.5];

const bent = (from: V, to: V, bow: number, width: number): Region => {
  const arc = bowedArc(from, to, bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1) : thickSeg(from, to, width);
};
const mirror = (region: Region): Region => region.map(mirrored);

const half = [bowedArc(TIP, SHOULDER, 3.8), bowedArc(SHOULDER, SIDE, 4), bowedArc(SIDE, CLEFT, 3.2)];
const leaf: Region = [...half, ...reversedRun(half.map(mirrored))];
const sideRib = bent(HUB, [36, 27.5], 1.5, GAP);
const ribs: Region[] = [thickSeg(HUB, [0, 92], GAP), sideRib, mirror(sideRib), disc(HUB, 4)];
const under = bent(SIDE, CLEFT, 3.2, GAP * 2);
const stalks = carve(
  [thickSeg(CENTRE, [0, 50], 5), thickSeg([1.5, 2.5], [22, 36], 4.6), thickSeg([-1.5, 2.5], [-22, 36], 4.6)],
  [disc(CENTRE, DISC + GAP), leaf, under, mirror(under)],
);

/** A sprig: its stem runs from the leaf to the end flower, with three flowers outside it and two inside. */
const END: V = [70, 52];
const STEM = bowedArc([12, 60.5], END, 5);
if (STEM.t !== "A") throw new Error("the sprig's stem is an arc");
const along = (t: number): V => onCircle(STEM.c, STEM.r, STEM.a0 + (STEM.a1 - STEM.a0) * t);
const FLOWERS: [from: number, centre: V][] = [[0.17, [26.5, 79.5]], [0.32, [43, 75]], [0.6, [58.5, 67]], [0.28, [40.2, 49.8]], [0.5, [54.3, 46.8]]];
const flower = (from: V, centre: V, size: number): Region[] => {
  const direction = Math.atan2(centre[1] - from[1], centre[0] - from[0]);
  return [0, 120, 240].map((turn) => disc(onCircle(centre, 3.2 * size, direction + turn * DEG), 3.6 * size));
};
const outside = [bent(TIP, SHOULDER, 3.8, GAP * 2), bent(SHOULDER, SIDE, 4, GAP * 2)];
const sprig = carve([
  thickArc(STEM.c, STEM.r, 3.6, STEM.a0, STEM.a1), ...flower(along(0.8), END, 1.25),
  ...FLOWERS.flatMap(([from, centre]) => [thickSeg(along(from), centre, 2.6), ...flower(along(from), centre, 1.1)]),
], [leaf, ...outside]);

export function mitsuOmodakaNoMaruBuild(c: Builder): void {
  const ink = (loops: Region[]): void => c.fill("sword-leaf", toPath(loops, { k: 1 }), "evenodd");
  c.guideCircle(C0, R);
  ink([disc(CENTRE, DISC)]);
  const face = carve([leaf], ribs);
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      for (const part of [face, stalks, sprig, sprig.map(mirror)]) ink(part.map((region) => region.map((piece) => rotated(piece, -turn * DEG))));
    });
  }
}
