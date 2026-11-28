import { bowedArc, carve, thickArc } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

export interface RadishRootOptions extends PartOptions {
  /** Curved lines left white across the shoulder. Defaults to 2. */
  rings?: 0 | 1 | 2;
  /** Sweep the tail to the left instead. */
  mirror?: boolean;
}

// Measured from the crown, in hundredths of the crest's reach: the round shoulder, the two sides, and the thin tail that sweeps to the right.
const SHOULDER_LEFT: V = [-22, -15];
const SHOULDER_RIGHT: V = [19, -13];
const BELLY: V = [-7, -54];
const HEEL: V = [46, -81];
const WAIST: V = [54, -59];
const TIP: V = [103, -84];
/** The distance from the crown to the tail's tip, which is the part's size. */
const SPAN = Math.hypot(TIP[0], TIP[1]);
const RINGS: readonly [V, V, number][] = [[[-15, -12], [7, -5], -2.5], [[-15, -23], [15, -13], -3.5]];

const unit = ([x, y]: V): V => [x / SPAN, y / SPAN];
const band = (arc: Piece, width: number): Region => {
  if (arc.t !== "A") throw new Error("radish-root: a shoulder line must be an arc");

  return thickArc(arc.c, arc.r, width, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
};

/** The root with its crown at the origin and its tail swept to the lower right, one unit from the crown to the tip. `paper` is the white lines' width in the same unit. */
export function radishRootInk(paper: number, rings: 0 | 1 | 2 = 2): Region[] {
  const outline: Region = [
    bowedArc(unit(SHOULDER_LEFT), unit(SHOULDER_RIGHT), 14 / SPAN),
    bowedArc(unit(SHOULDER_RIGHT), unit(WAIST), -5.5 / SPAN),
    bowedArc(unit(WAIST), unit(TIP), -1.5 / SPAN),
    bowedArc(unit(TIP), unit(HEEL), 1 / SPAN),
    bowedArc(unit(HEEL), unit(BELLY), 2 / SPAN),
    bowedArc(unit(BELLY), unit(SHOULDER_LEFT), 5 / SPAN),
  ];

  return carve([outline], RINGS.slice(0, rings).map(([from, to, bow]) => band(bowedArc(unit(from), unit(to), bow / SPAN), paper)));
}

/** Size is the distance from the crown to the tip of the tail. The centre is the crown. */
export const radishRoot = definePart<RadishRootOptions>({
  id: "radish-root",
  name: { en: "Radish root", ja: "大根の根" },
  description: {
    en: "A round shoulder narrows to a thin tail that sweeps to one side. Two curved lines are left white across the shoulder.",
    ja: "丸い肩から細くなり、先を横へ流した大根の根です。肩に曲がった白い線を二本残します。",
  },
  families: ["daikon"],
  sources: [{ frame: 20, page: "L", row: 2, col: 4, label: "ちがひ大根" }],
  sampleSize: 150,
  sampleOptions: { motif: "radish" },
  build(c, centre, turn, size, { motif, keyline, rings = 2, mirror = false, paper = PAPER }) {
    fillPart(c, motif, radishRootInk(paper / size, rings), { k: size, at: centre, turn, mirror }, keyline);
  },
});

export default radishRoot;
