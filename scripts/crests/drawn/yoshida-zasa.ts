// 吉田さゝ, frame 38, right page, second row, third cell from the right.
// Measurements are in the cell's pixels about the centre of the cane ring, x to the right and y up; angles are degrees clockwise from the top.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, thickArc, thickSeg, vadd, vmul } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { bambooJoint } from "../library/bamboo-joint.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";
import { sparrowFlight } from "../library/sparrow-flight.ts";

const OUTER = 158;
const INNER = 114;
const K = 96 / OUTER;
const LINE = PAPER / K;
const MID = (OUTER + INNER) / 2;
const O: V = [0, 0];
const bamboo = "bamboo";
const sasa = "bamboo-grass";

const polar = (clock: number, radius: number): V => [radius * Math.sin(clock * DEG), radius * Math.cos(clock * DEG)];
const streak = (radius: number, from: number, to: number): Region => thickArc(O, radius, LINE, (90 - to) * DEG, (90 - from) * DEG);

// The six joints of the cane, and the two streaks ruled along each length between them.
const NODES = [0, 60, 118, 180, 242, 300];
const cane: Region[] = carve(
  [disc(O, OUTER)],
  [
    disc(O, INNER),
    ...NODES.flatMap((node, index) => {
      const span = (NODES[(index + 1) % 6] + 360 - node) % 360;

      return [streak(128, node + .24 * span, node + .62 * span), streak(144, node + .4 * span, node + .8 * span)];
    }),
  ],
);

/** A white line along a bowed run, between two fractions of its length. */
function cut(a: V, b: V, bow: number, from: number, to: number): Region {
  const edge = bowedArc(a, b, bow);
  if (edge.t === "L") return thickSeg(a, b, LINE);
  const at = (t: number) => edge.a0 + (edge.a1 - edge.a0) * t;

  return thickArc(edge.c, edge.r, LINE, Math.min(at(from), at(to)), Math.max(at(from), at(to)));
}

/** A leaf that bends as it runs from its foot: `outer` and `inner` are how far its two edges bow to the same side. */
function bent(foot: V, turn: number, length: number, outer: number, inner: number): Region[] {
  const tip = vadd(foot, polar(turn, length));

  return carve([[bowedArc(foot, tip, outer), bowedArc(tip, foot, -inner)]], [cut(foot, tip, (outer + inner) / 2, .12, .88)]);
}

/** Six lengths of bamboo cane joined in a ring, three fans of bamboo-grass leaves inside it and two sparrows flying beak to beak. */
export function yoshidaZasaBuild(c: Builder): void {
  c.precision(3);
  const top = polar(0, INNER - 4);
  const low = polar(118, INNER - 4);
  layerParts(c, () => {
    fillPart(c, bamboo, cane, { k: K });
    for (const node of NODES) {
      bambooJoint.build(c, vmul(polar(node, MID), K), node - 90, (OUTER - INNER + 8) * K, { motif: bamboo, keyline: PAPER, height: 7 * K });
    }
    for (const mirror of [false, true]) {
      fillPart(c, sasa, bent(top, 130, 88, 16, -5), { k: K, mirror }, PAPER);
      fillPart(c, sasa, bent(low, 241, 100, 9, -4), { k: K, mirror }, PAPER);
      fillPart(c, sasa, bent(low, 255, 92, 11, -4), { k: K, mirror }, PAPER);
      fillPart(c, sasa, bent(low, 3, 72, 14, -4), { k: K, mirror }, PAPER);
    }
    leafLens.build(c, vmul(vadd(top, polar(180, 33.5)), K), 180, 67 * K, { motif: sasa, width: .34, midrib: true, keyline: PAPER });
    const size = 60;
    for (const mirror of [false, true]) {
      sparrowFlight.build(c, [(mirror ? 1 : -1) * .5116 * size, -K + .0349 * size], 0, size, { motif: "sparrow", mirror, paper: PAPER, keyline: PAPER });
    }
  }, true);
}
