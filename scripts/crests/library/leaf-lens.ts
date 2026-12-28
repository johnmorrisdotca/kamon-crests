import { arcA, carve, disc, shortArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { clockwiseOutline, fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface LeafOptions extends PartOptions {
  /** Full width divided by tip-to-tip length. Defaults to .34. */
  width?: number;
  /** Round the lower end while keeping the opposite tip pointed. */
  roundedBase?: boolean;
  /** True stops short of the tips, "full" reaches both tips, and false leaves the blade solid. */
  midrib?: boolean | "full";
  /** Trace the finished blade clockwise, retaining the midrib's white line. */
  clockwise?: boolean;
}

/** The two-arc leaf outline, also used when the leaf is cut from a filled field. */
export function leafLensOutline(width: number): Region {
  const half = width / 2;
  const radius = (.25 + half * half) / (2 * half);
  const bottom: V = [0, -.5];
  const top: V = [0, .5];

  return [
    shortArc({ c: [half - radius, 0], r: radius }, bottom, top),
    shortArc({ c: [radius - half, 0], r: radius }, top, bottom),
  ];
}

function roundedBaseOutline(width: number): Region {
  const half = width / 2;
  const shoulder = -.5 + half;
  const rise = .5 - shoulder;
  const radius = (rise * rise + half * half) / (2 * half);
  const left: V = [-half, shoulder];
  const right: V = [half, shoulder];
  const tip: V = [0, .5];

  return [
    arcA([0, shoulder], half, Math.PI, 2 * Math.PI),
    shortArc({ c: [half - radius, shoulder], r: radius }, right, tip),
    shortArc({ c: [radius - half, shoulder], r: radius }, tip, left),
  ];
}

const lower: V = [0, -.36];
const upper: V = [0, .40];

/** Size is the full length, from the lower tip to the upper tip. */
export const leafLens = definePart<LeafOptions>({
  id: "leaf-lens",
  name: { en: "Lens leaf", ja: "レンズ形の葉" },
  description: { en: "Two arcs meet at the tips of the leaf, with a white midrib between them.", ja: "二本の弧が葉の先で合い、中央に白い葉脈を残します。" },
  families: ["nanten", "sasa"],
  sources: [
    { frame: 23, page: "L", row: 4, col: 4, label: "枝なんてん" },
    { frame: 38, page: "R", row: 4, col: 2, label: "米津ささ" },
  ],
  stock: true,
  sampleSize: 156,
  sampleOptions: { motif: "nanten" },
  build(c, centre, turn, size, { motif, keyline, width = .34, roundedBase = false, midrib = true, paper = PAPER, clockwise = false }) {
    if (!Number.isFinite(width) || width <= 0 || width >= 1) throw new Error("leaf-lens: width must be between zero and one");
    const edge = roundedBase ? roundedBaseOutline(width) : leafLensOutline(width);
    const line = paper / size;
    if (midrib && line >= width) throw new Error("leaf-lens: the midrib is too wide to fit inside the leaf");
    const cut = midrib === "full"
      ? [thickSeg([0, -.5], [0, .5], line)]
      : [thickSeg(lower, upper, line), disc(lower, line / 2), disc(upper, line / 2)];
    const ink = midrib ? carve([edge], cut) : [edge];

    fillPart(c, motif, clockwise ? ink.map(clockwiseOutline) : ink, { k: size, at: centre, turn }, keyline);
  },
});

export default leafLens;
