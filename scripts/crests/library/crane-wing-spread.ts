import { bowedArc, carve, thickArc } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface SpreadWingOptions extends PartOptions {
  mirror?: boolean;
}

const span = 126;
const point = ([x, y]: V): V => [(x - 185) / span, (158 - y) / span];

// The wing reaches out from the breast at 22 R3 C2. Its pendant tips step
// down toward the last long feather. The crown is at the top of the wing.
const edge: readonly (readonly [x: number, y: number, bow: number])[] = [
  [175, 151, 3.1], [216, 141, 5.4], [251, 146, 2.0], [276, 158, 0],
  [264, 163, 4.0], [287, 173, 0], [274, 179, 4.1], [297, 187, 0],
  [285, 193, 4.0], [304, 204, 0], [292, 208, 3.9], [308, 221, 0],
  [298, 225, 3.0], [310, 240, 0], [302, 243, 2.3], [311, 261, -4.6],
  [278, 239, -3.4], [232, 225, -1.2], [195, 221, 1.9], [174, 207, 2.7],
  [163, 181, 1.8],
];
const outline: Region = edge.map(([x, y, bow], i) => {
  const [nextX, nextY] = edge[(i + 1) % edge.length];

  return bowedArc(point([x, y]), point([nextX, nextY]), bow / span);
});

// Each cut meets its tip notch. The two-sided arc extends beyond the wing so
// every feather division reaches the edge at the same physical paper width.
const featherStations: readonly (readonly [from: V, to: V, bow: number])[] = [
  [[173, 160], [264, 163], 4.1], [[168, 170], [274, 179], 5.4],
  [[163, 182], [285, 193], 5.7], [[166, 196], [292, 208], 6.1],
  [[169, 208], [298, 225], 6.0], [[188, 215], [302, 243], 5.4],
];

function cuts(paper: number): Region[] {
  return featherStations.map(([from, to, bow]) => {
    const arc = bowedArc(point(from), point(to), bow / span);
    if (arc.t !== "A") throw new Error("crane-wing-spread: a feather division needs a compass arc");
    const sweep = arc.a1 - arc.a0;

    return thickArc(arc.c, arc.r, paper, arc.a0 - .19 * sweep, arc.a1 + .14 * sweep);
  });
}

/** Size is the reach from the root to the rightmost feather tip. */
export const craneWingSpread = definePart<SpreadWingOptions>({
  id: "crane-wing-spread",
  name: { en: "Spread crane wing", ja: "広げた鶴の翼" },
  description: {
    en: "Overlapping feathers extend across an open wing, with narrow arcs leading to the stepped tips.",
    ja: "広げた翼に羽を重ね、段になった先まで細い弧のすき間を通します。",
  },
  families: ["tsuru"],
  sources: [
    { frame: 21, page: "L", row: 3, col: 4, label: "鶴の丸" },
    { frame: 22, page: "R", row: 3, col: 2, label: "飛鶴" },
  ],
  stock: true,
  sampleSize: 68,
  sampleOptions: { motif: "crane" },
  build(c, at, turn, size, { motif, keyline, mirror, paper = PAPER }) {
    fillPart(c, motif, carve([outline], cuts(paper / size)), { k: size, at, turn, mirror }, keyline);
  },
});

export default craneWingSpread;
