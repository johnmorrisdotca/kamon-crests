import { DEG, arcA, bowedArc, carve, onCircle, seg, thickArc, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface CraneWingOptions extends PartOptions {
  mirror?: boolean;
}

// The rim and opening of 舞鶴, measured in units of the 153-pixel rim radius.
const rim: V = [0, 0];
const window: V = [0, .294];
const windowRadius = .51;
const crown = 96 * DEG;
const foot = -80 * DEG;
const innerCrown = 105 * DEG;
const shoulder = -38 * DEG;
const root: V = [.13, -.93];
const innerRail = bowedArc(onCircle(window, windowRadius, shoulder), root, .13);
const outline: Region = [
  arcA(rim, 1, foot, crown),
  seg(onCircle(rim, 1, crown), onCircle(window, windowRadius, innerCrown)),
  arcA(window, windowRadius, innerCrown, shoulder),
  innerRail,
  seg(root, onCircle(rim, 1, foot)),
];

function featherCuts(paper: number): Region[] {
  if (innerRail.t !== "A") throw new Error("crane-wing: the lower rail needs a compass arc");
  const lower = innerRail;
  // Every division lands on both rails, in the same order. The last six end
  // along the breast side of the wing rather than turning toward the window.
  const innerStations = [
    ...[24, 17, 9, 1, -12, -25].map((angle) => onCircle(window, windowRadius, angle * DEG)),
    ...[.12, .25, .40, .56, .71, .85].map((position) => onCircle(lower.c, lower.r, lower.a0 + position * (lower.a1 - lower.a0))),
  ];
  return innerStations.map((inner, i) => {
    const angle = (64 - i * (128 / (innerStations.length - 1))) * DEG;
    const outer = onCircle(rim, 1, angle);
    const arc = bowedArc(inner, outer, .046 * vdist(inner, outer));
    if (arc.t !== "A") throw new Error("crane-wing: feather division needs a compass arc");
    // Continue the same struck circle beyond both edges before clipping its paper.
    const sweep = arc.a1 - arc.a0;
    return thickArc(arc.c, arc.r, paper, arc.a0 - .18 * sweep, arc.a1 + .18 * sweep);
  });
}

/** Size is the rim radius. The centre is the centre of the round wing pair. */
export const craneWing = definePart<CraneWingOptions>({
  id: "crane-wing",
  name: { en: "Round crane wing", ja: "丸い鶴の翼" },
  description: {
    en: "A round rim and an open shoulder enclose long feathers divided by narrow compass arcs.",
    ja: "丸い縁から肩の空きまで翼を広げ、細い弧で長い羽を分けます。",
  },
  families: ["tsuru"],
  sources: [
    { frame: 21, page: "L", row: 3, col: 4, label: "鶴の丸" },
    { frame: 22, page: "R", row: 3, col: 1, label: "舞鶴" },
  ],
  stock: true,
  sampleSize: 94,
  sampleOptions: { motif: "crane" },
  build(c, at, turn, size, { motif, keyline, mirror, paper = PAPER }) {
    fillPart(c, motif, carve([outline], featherCuts(paper / size)), { at, turn, mirror, k: size }, keyline);
  },
});

export default craneWing;
