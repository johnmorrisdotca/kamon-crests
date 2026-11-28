import { bowedArc, carve, disc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface PerchedOptions extends PartOptions {
  mirror?: boolean;
}

type Mark = readonly [x: number, y: number, bow: number];
const rise = 36;
const cell = (x: number, y: number): V => [(x - 39) / rise, (83.5 - y) / rise];

const body: readonly Mark[] = [
  [50, 62.3, -.25], [46.4, 62.7, 3.45], [38.8, 81.3, .28], [34.9, 81.8, .75], [32.4, 86.8, .48],
  [29.6, 92.3, .24], [27.2, 92.9, .32], [24.1, 86.4, -.46], [22.4, 81, -.64],
  [24.1, 74.7, .55], [27.1, 69.4, .63], [33.2, 65.2, .7], [36.4, 60.2, .8],
  [40.5, 57.1, .52], [44.8, 57.6, .31], [47, 59.7, -.19],
];
const outline: Region = body.map(([x, y, bow], i) => {
  const [a, b] = body[(i + 1) % body.length];
  return bowedArc(cell(x, y), cell(a, b), bow / rise);
});

function stroke(a: V, b: V, bow: number, width: number): Region {
  const arc = bowedArc(a, b, bow / rise);
  if (arc.t !== "A") throw new Error("sparrow-perched: a curved stroke needs a compass arc");
  return thickArc(arc.c, arc.r, width, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
}

function ink(paper: number): Region[] {
  const wing = stroke(cell(34.1, 67.5), cell(24.6, 80.7), -3, paper);
  const quills = [[30.8, 69.8], [29.7, 72.15], [28.6, 74.5]].map(([x, y]) =>
    stroke(cell(x, y), cell(x - 3.35, y + 2.3), -.45, paper),
  );
  const tail = [
    thickSeg(cell(26.85, 84.4), cell(27.95, 90.6), paper),
    thickSeg(cell(29.4, 83.9), cell(29.1, 88.45), paper),
  ];
  const feet = [
    stroke(cell(36.5, 80.1), cell(37.7, 83.5), -.85, 1.65 / rise),
    stroke(cell(40.2, 79.8), cell(41.8, 83.7), -.58, 1.65 / rise),
    disc(cell(37.7, 83.5), .825 / rise),
    disc(cell(41.8, 83.7), .825 / rise),
  ];
  return carve([outline, ...feet], [disc(cell(41, 60.7), 1 / rise), wing, ...quills, ...tail]);
}

/** Set the perch contact at the centre. Size is measured from crown to tail tip. */
export const sparrowPerched = definePart<PerchedOptions>({
  id: "sparrow-perched",
  name: { en: "Perched sparrow", ja: "枝に止まる雀" },
  description: {
    en: "A rounded breast and head sit forward of a folded wing. Two small claws meet the perch below.",
    ja: "丸い胸と頭を折りたたんだ翼の前に置き、小さな足二つを下の枝につなぎます。",
  },
  families: ["suzume", "sasa"],
  sources: [{ frame: 38, page: "R", row: 3, col: 3, label: "龜井ささ" }],
  stock: true,
  sampleSize: 116,
  sampleOptions: { motif: "sparrow" },
  build(c, at, turn, size, { motif, mirror, paper = PAPER, keyline }) {
    fillPart(c, motif, ink(paper / size), { at, turn, k: size, mirror }, keyline);
  },
});

export default sparrowPerched;
