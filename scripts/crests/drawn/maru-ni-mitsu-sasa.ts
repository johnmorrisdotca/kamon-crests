// 丸に三ッささ, frame 37, left page, second row, fourth cell from the right.
// Measurements are in the cell's pixels about the ring centre, x to the right and y up, for the spray that hangs from the top; the ring's outer line has a radius of 152.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, thickArc, thickSeg, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";
import { twigFork } from "../library/twig-fork.ts";

const OUTER = 152;
const RING = 17.5;
const K = R / OUTER;
const LINE = PAPER / K;
const sasa = "bamboo-grass";

const about = (radius: number, clock: number): V => [radius * Math.sin(clock * DEG), radius * Math.cos(clock * DEG)];
const turned = ([x, y]: V, clock: number): V => [x * Math.cos(clock * DEG) + y * Math.sin(clock * DEG), y * Math.cos(clock * DEG) - x * Math.sin(clock * DEG)];

/** A white line along a bowed or straight run, between two fractions of its length. */
function cut(a: V, b: V, bow: number, from: number, to: number): Region {
  const edge = bowedArc(a, b, bow);
  if (edge.t === "L") return thickSeg(vadd(a, vmul(vsub(b, a), from)), vadd(a, vmul(vsub(b, a), to)), LINE);
  const at = (t: number) => edge.a0 + (edge.a1 - edge.a0) * t;

  return thickArc(edge.c, edge.r, LINE, Math.min(at(from), at(to)), Math.max(at(from), at(to)));
}

/** One leaf from its base to its tip: `left` and `right` are how far each edge bows out, and the midrib runs between them. */
function leaf(base: V, tip: V, left: number, right: number): Region[] {
  return carve([[bowedArc(base, tip, left), bowedArc(tip, base, right)]], [cut(base, tip, (left - right) / 2, .08, .92)]);
}

// Each spray hangs from a root on the upright; its side leaves end where the next spray's do, 60 degrees round.
const ROOT: V = [0, 90];
const middle = leaf(ROOT, [0, 0], 25, 25);
const side = leaf(ROOT, about(78, 60), 5, 20);
const outer = leaf(ROOT, about(122, 60), 12, 8);
const thirds = [0, 120, 240];
const sides = [false, true];

/** Three sprays of five bamboo-grass leaves hang from roots near the ring and meet at the centre, each root with a forked twig and a smaller twig either side. */
export function maruNiMitsuSasaBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-medium", R, RING * K);
  layerParts(c, () => {
    for (const turn of thirds) for (const mirror of sides) fillPart(c, sasa, outer, { k: K, turn, mirror });
    for (const turn of thirds) for (const mirror of sides) fillPart(c, sasa, side, { k: K, turn, mirror }, PAPER);
    for (const turn of thirds) fillPart(c, sasa, middle, { k: K, turn }, PAPER);
  }, true);
  for (const turn of thirds) {
    twigFork.build(c, vmul(turned([0, 107], turn), K), turn, 34 * K, { motif: sasa, forkAt: .32, width: .24, spread: 69, sideReach: 1.2 });
    for (const x of [-58, 58]) twigFork.build(c, vmul(turned([x, 106], turn), K), turn, 24 * K, { motif: sasa, forkAt: .4, width: .26, spread: 62, sideReach: 1 });
  }
}
