import { DEG, arcA, bowedArc, carve, circleThrough, mirrored, moved, onCircle, reversedRun, shortArc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

// The three arcs of the left half of the leaf in 松葉葵.
const edge = (a: V, b: V, radius: number, hint: V) => shortArc(circleThrough(a, b, radius, hint), a, b);
const half = [
  edge([0, 38], [-30, 1], 75, [34, 0]),
  edge([-30, 1], [-23, -23], 18, [-15, -8]),
  edge([-23, -23], [0, -16], 18, [-11, -12]),
];
const outline = [...half, ...reversedRun(half.map(mirrored))];
const sourceSize = 61;
const centre: V = [0, -7.5];

// The small leaf retains the four bowed veins nearest the edge of each half.
const veins = [
  [[0, -9], [21, -14], 1.55],
  [[0, -4], [25.6, 2.5], 1.85],
  [[0, 6.8], [17.7, 14.5], 1.45],
  [[0, 18], [9.1, 25.9], .95],
] as const;

interface HollyhockOptions extends PartOptions {
  /** The heart-shaped blade with paired rolled roots in 葵くるま. */
  profile?: "rolled";
}

// Measurements from 36 R2 C4, with the origin midway between the two rolls.
const rolledHalf: Region = [
  bowedArc([0, 33.5], [26, 13], .9),
  bowedArc([26, 13], [31, -8], 3.2),
  bowedArc([31, -8], [17, -20.5], 5),
  bowedArc([17, -20.5], [0, -7.5], 3.1),
];
const rolledOutline = [...rolledHalf, ...reversedRun(rolledHalf.map(mirrored))];
const roll: V = [7.5, -.9];
const rollRadius = 6;
const rollEnd = 244 * DEG;
const rolledVeins: Piece[] = [
  arcA(roll, rollRadius, -54 * DEG, rollEnd),
  bowedArc(onCircle(roll, rollRadius, rollEnd), [21, -17.5], .5),
  bowedArc([0, 5.2], [0, 31.7], -2.6),
  bowedArc([5.4, 5.1], [9.7, 27.2], -1.5),
  bowedArc([9.1, 5], [17.2, 22.6], -1.1),
  bowedArc([12.9, 2], [26.8, 15.8], -1.7),
  bowedArc([13.3, -1.3], [32.6, 6.7], -2.3),
  bowedArc([12.8, -4], [33.3, -2.1], -1.6),
  bowedArc([12.4, -6.7], [31.6, -11.4], -1.2),
  bowedArc([13.6, 16.3], [15.4, 24.3], -.5),
  bowedArc([19.6, 10.2], [23, 19.5], -.85),
  bowedArc([21.8, 1.4], [29.1, 10.9], -.75),
];

function rolledInk(line: number): Region[] {
  const side = rolledVeins.map((piece) => piece.t === "A"
    ? thickArc(piece.c, piece.r, line, piece.a0, piece.a1)
    : thickSeg(piece.a, piece.b, line));
  return carve([rolledOutline], [...side, ...side.map((loop) => loop.map(mirrored))]);
}

/** Size is measured from the pointed tip to the bottom marks of the rounded lobes. */
export const leafHollyhock = definePart<HollyhockOptions>({
  id: "leaf-hollyhock",
  name: { en: "Veined hollyhock leaf", ja: "葉脈のある葵の葉" },
  description: {
    en: "Two rounded lobes join a pointed blade. The veined form has four pairs of ribs, and the rolled form has a pair of curls at its root.",
    ja: "二つの丸い耳が先のとがった葉につながります。葉脈の形は四組の葉脈を持ち、巻き葉の形は根元に二つの巻き目を持ちます。",
  },
  families: ["aoi"],
  sources: [
    { frame: 31, page: "L", row: 1, col: 1, label: "松葉あふひ" },
    { frame: 37, page: "R", row: 1, col: 1, label: "三ツあふひ" },
    { frame: 36, page: "R", row: 2, col: 4, label: "葵くるま" },
  ],
  stock: true,
  sampleSize: 140,
  sampleOptions: { motif: "hollyhock" },
  build(c, at, turn, size, { motif, keyline, paper = PAPER, profile }) {
    if (profile === "rolled") {
      const k = size / 55;
      fillPart(c, motif, rolledInk(paper / k), { k, at, turn }, keyline);
      return;
    }
    const k = size / sourceSize;
    const line = paper / k;
    if (line >= 4) throw new Error("leaf-hollyhock: the paper width must fit inside the blade");
    const ribs = veins.flatMap(([from, to, rise]): Region[] => {
      const arc = bowedArc([from[0], from[1]], [to[0], to[1]], rise);
      if (arc.t !== "A") throw new Error("leaf-hollyhock: a vein must be a bowed arc");
      const cut = thickArc(arc.c, arc.r, line, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
      return [cut, cut.map(mirrored)];
    });
    const ink = carve([outline], [thickSeg([0, -13], [0, 32.7], line), ...ribs]);
    fillPart(c, motif, ink.map((loop) => loop.map((piece) => moved(piece, centre))), { k, at, turn }, keyline);
  },
});

export default leafHollyhock;
