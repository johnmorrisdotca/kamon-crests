import type { Builder } from "../../construct/builder.ts";
import { drawSwallowtail } from "./swallowtail-book.ts";
import type { SwallowtailCell, Stroke } from "./swallowtail-book.ts";

// Measurement grid of 34 R2 C3 上羽てふ: the unit is 1.7 pixels of the frame, x to the right and y down from the middle of the
// butterfly, whose farthest ink stands 99 from it. A mark is a point of an outline and the bow of the arc on to the next point.

// The near forewing: its pointed tip, the long top edge, the back edge that runs down beside the hindwing, and the front edge,
// which curves in from the head and out to the tip.
const near = [
  [-58.5, -72.2, 2], [-30, -72.2, 1.6], [-12, -60.4, 0], [8.5, -55.5, 2.5], [20, -38, 1.5], [40, -17, -2.2],
  [25.5, 17, -1.3], [31, 41, 0], [-1, 56, 3.3], [-33, 5, -4.8],
] as const;
// The three ringed eyes are equal, each with a pair of equal dashes below it.
const nearEyes = [[[-27.2, -50.3], 5, 2.4], [[1.8, -35.8], 5, 2.4], [[24.4, -20.4], 5, 2.4]] as const;
const dash = ([x, y]: readonly [number, number], turn: number, length: number): Stroke => {
  const a = turn * Math.PI / 180;
  const [u, v] = [Math.cos(a) * length / 2, Math.sin(a) * length / 2];
  return [[x - u, y - v], [x + u, y + v], 0];
};
// The foot of the band is two scalloped lines, then the veins: seven, each ruled from the band to the head.
const nearCuts: Stroke[] = [
  [[-34.5, -11], [-3.2, -1.3], 2], [[-3.2, -1.3], [7.7, -2], 0.3], [[7.7, -2], [28, 6.5], -1.5],
  [[-34.8, -6.8], [-4.7, 6.2], 0], [[-4.7, 6.2], [26.7, 9.5], 0],
  [[-23.1, 11], [-2.1, 52], 0], [[-18.1, 11.7], [0.9, 50], 0], [[-10.8, 17.3], [5.8, 50], 0], [[-2, 17.8], [10.1, 50], 0],
  [[2.1, 8.7], [11.7, 50], 0], [[12.9, 17.8], [17.2, 50], 0], [[19.2, 21], [20, 46], 0],
  dash([-22.6, -40.6], -32, 12.5), dash([5.5, -26.5], -25, 12.5), dash([25.3, -11.2], -10, 12.5),
];

// The far forewing: a ruffled strip along the near wing's front edge with two ringed eyes, and below it a fan of lines to the head.
const far = [
  [-90.4, 26.8, 2.2], [-82.4, 7.6, 0], [-68.4, 4, 0], [-61, -6.7, 1.3], [-48.6, -9.3, 1], [-36.5, -9.7, 0],
  [-20, 10, 0], [0, 60, 0], [-1.5, 71, 0], [-19, 66.5, 0], [-36.8, 59, 0], [-47, 49, 0], [-56.6, 38.5, 0], [-65.4, 33.4, 0], [-80, 26, 0],
] as const;
const farEyes = [[[-47.6, 4.9], 6.1, 2.8], [[-65.8, 17.6], 6.1, 2.8]] as const;
const farCuts: Stroke[] = [
  [[-24, 30.5], [-46, 48.8], 0],
  [[-27, 43], [1, 64.5], 0], [[-19.5, 43], [2, 63.5], 0],
  dash([-41.2, 14.1], -22, 12.5), dash([-57.5, 26.3], -38, 12.5),
];

// The hindwing with its two lobed tails, each a finger with a notch; it runs under the near wing.
const hind = [
  [10, -45, 0], [9.5, -55, -1.5], [-5, -76, 1], [-3, -85, 2], [7.5, -88, 1], [15.6, -77, 0], [18, -81, 2.5], [27.4, -79.2, 1],
  [29.6, -74.4, 1], [26.6, -60.4, 0], [31.8, -53.8, 0], [38.4, -48.7, 0], [37, -62, 0], [37.6, -70, 1], [42, -75.5, 2],
  [48, -73, 1.5], [51.6, -63.4, 0], [59, -59.7, 2], [64, -51, 0], [56, -38.4, 1], [61, -31.8, 1],
  [71.5, -37.6, -1], [76, -40.2, 1], [84, -31.8, 2], [81.8, -22.6, 0], [88.4, -11.9, 1.5], [90.6, 17.9, 1.5],
  [87.6, 22.4, 0], [65, 26.5, 0], [36, 38, 0], [31, 30, 0],
] as const;
const hindCuts: Stroke[] = [
  [[59.3, -22.2], [36, 34], -5], [[68.5, -18.9], [48, 31], -7], [[77.4, -17], [54, 27], -5.4], [[81.8, -10.1], [65.6, 22.5], -3.4],
];

// The head: a wide dome over a rounded face, a white arc inside the dome for the book's double line, and a ringed eye.
const head = [[6.4, 61, 13.4], [33.2, 61, 0], [31, 67, 0], [28, 72, 0], [20.5, 75, 0], [13.5, 72.5, 0], [14, 66, 0]] as const;
const headCuts: Stroke[] = [[[9.5, 59], [29.5, 59.5], 7.5]];
const headEye = [[20.4, 69.4], 3.6, 1.6] as const;

// Three legs beside the lower feeler, then on the right two bent legs and a blade. Their places are the cell's; each
// is a plain bent bar, where the book's are small freehand shapes.
const legs = [
  [[-41, 60, 0], [-37, 60, 0], [-47, 78.5, 0], [-49, 77, 0]],
  [[-32, 66, 0], [-28, 66, 0], [-35.5, 85.5, 0], [-38, 84, 0]],
  [[30, 43, 0], [33.5, 43, 0], [36.5, 68, 0], [47, 69.5, 0], [47, 72, 0], [33.5, 72.2, 0]],
  [[38.5, 38, 0], [41.6, 38, 0], [45.6, 55, 0], [59, 74.6, 0], [56.5, 75.8, 0], [40.6, 58, 0]],
  [[64, 48.5, 4], [78.7, 60.6, 4]],
] as const;

// The curled feeler is a tube of two lines that turns through two arcs; the other feeler's tube runs from the head under the far
// wing to a curl; a tongue curls under the head, the hindwing's lower rim ends in a hook, and a bent leg stands under it.
const stems: readonly (readonly [Stroke, number])[] = [
  [[[-70, -47.2], [-62.6, -47.6], 0], 2.7], [[[-62.6, -47.6], [-44.4, -32.6], 1.1], 2.7],
  [[[-72.8, -41.7], [-53.8, -34.6], 1.9], 2.7], [[[-53.8, -34.6], [-40.6, -14], 2.3], 2.7],
  [[[-63.3, 39.2], [-37, 58.5], 1.6], 2.7], [[[-67.6, 44.8], [-36, 59], 1.1], 2.7],
  [[[54, 39], [54.3, 47], 0], 3], [[[69.5, 39], [68.5, 47], 0], 3],
];
const curls = [
  [[-72.4, -31.7], 15.85, 80, 318, 2.7], [[-74.5, -32], 9.8, 86, 292, 2.7], [[-67, -25.5], 6.2, -32, 96, 2.7],
  [[-72.3, 47.3], 9.5, 41, 262, 2.7],
  [[6, 84], 6, 150, 420, 3],
  [[78.3, 29], 8.6, 153, -97, 2.6], [[61.5, 39], 8, 180, 0, 3],
] as const;

const upper: SwallowtailCell = {
  centre: [0, 0],
  radius: 99,
  wings: [
    { marks: hind, cuts: hindCuts },
    { marks: far, cuts: farCuts, eyes: farEyes },
    { marks: near, cuts: nearCuts, eyes: nearEyes },
  ],
  stems,
  curls,
  legs, legCuts: [], head, headCuts, headEye,
};

export function agehaUpperBookBuild(c: Builder): void {
  drawSwallowtail(c, upper);
}
