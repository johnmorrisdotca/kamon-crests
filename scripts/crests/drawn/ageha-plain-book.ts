import type { Builder } from "../../construct/builder.ts";
import { drawSwallowtail } from "./swallowtail-book.ts";
import type { SwallowtailCell } from "./swallowtail-book.ts";

// Measurement grid of 34 R2 C2 上羽てふ: the unit is 1.63 pixels of the frame, x to the right and y down from the middle of the
// butterfly, whose farthest ink, the outside of the curled feeler, stands 99 from it. A mark is a point of an outline and the bow of
// the arc on to the next point.

// The near forewing: its pointed tip, the crown of its top edge, its back edge, and its front edge down to the head in two lines.
const near = [[-75, -51, 1], [-30, -55, -5], [35, -31, 0], [30, 40, 0], [-3, 52, 0], [-40, -15, 0]] as const;
const nearEyes = [[[-31, -35], 4, 1.8], [[-6, -27], 4, 1.8], [[19, -21], 4, 1.8]] as const;
// The foot of the eyed band in three scallops, then the veins: each ruled from the point (2, 58) where they meet at the head.
// A vein's two ends are the points 20 and 52 to 80 from (2, 58) on its line, which is why they are not whole numbers.
const nearCuts = [
  [[32, -10], [0, -14], 3.5],
  [[0, -14], [-22, -18], 3],
  [[-22, -18], [-41, -16], 2],
  [[-4, 38.9], [-22.1, -18.3], 0],
  [[1.5, 38], [0.1, -14], 0],
  [[-6, 39.7], [-21.1, 4.8], 0],
  [[-1.3, 38.3], [-7.6, 0.8], 0],
  [[4.3, 38.1], [8.2, 3.4], 0],
  [[7, 38.6], [15, 7.7], 0],
] as const;

// The far forewing: a pointed strip with three eyes along its scalloped edge, seen past the near wing's front edge.
const far = [[-79, 33, 2.5], [-66, 17, 2.5], [-53, 3, 2.5], [-40, -15, 0], [-3, 52, 0]] as const;
const farEyes = [[[-66, 27], 3, 1.3], [[-56, 16], 3, 1.3], [[-46, 4], 3, 1.3]] as const;
const farCuts = [[[-68, 36], [-36, -6], -11], [[-12.4, 41.4], [-25.6, 26.3], 0], [[-16.9, 46.7], [-35.7, 35.3], 0]] as const;

// The hindwing with its two tails, each a finger with a round end and a thumb beside it; it runs under the near wing.
const hind = [
  [5, -34, 0], [-5, -75, 4], [6, -80, 0], [9, -73, 5], [21, -63, 1], [22, -46, -3], [33, -48, 0],
  [35, -68, 6], [52, -70, 0], [53, -63, 4], [61, -52, 1], [57, -36, 0], [66, -32, 0], [73, -41, 3],
  [89, -18, 0], [97, -8, 1], [96, 8, 5], [95, 19, 2], [71, 30, 0], [32, 30, 0], [30, -28, 0],
] as const;
const hindCuts = [[[48, -44], [38, 22], -3.5], [[58, -42], [47, 24], -3.5], [[70, -38], [60, 24], -3.5], [[83, -24], [73, 22], -3.5]] as const;

// The head: a dome over a short chin, a white arc inside the dome for the book's double line, and a ringed eye.
const head = [[6, 58, 5], [22, 35, 5], [38, 50, 3], [32, 66, 3], [12, 68, 2]] as const;
const headCuts = [[[9.5, 55], [22, 39.5], 4], [[22, 39.5], [34.5, 50], 4]] as const;
const headEye = [[20.5, 58], 3.6, 1.6] as const;

// Three legs under the lower feeler, and two blades under the hindwing. Their places are the cell's; each leg is a plain bent bar
// 3.5 wide, where the book's are small freehand shapes.
const legs = [
  [[-39, 51, 0], [-35, 51, 0], [-36, 70, 0], [-47, 78, 0], [-49, 76, 0], [-40, 67, 0]],
  [[-29, 54, 0], [-25, 54, 0], [-26, 73, 0], [-35, 81, 0], [-37, 79, 0], [-30, 70, 0]],
  [[-16, 58, 0], [-12, 58, 0], [-13, 75, 0], [-22, 84, 0], [-24, 82, 0], [-17, 72, 0]],
  [[40, 30, 5], [64, 60, 5]],
  [[58, 28, 5], [86, 47, 5]],
] as const;

// The curled feeler turns through three arcs, each inside the last; the other runs from the head under the far wing to a
// hook of 10; the tongue curls under the head.
const feelerRoots = [[[2, 62], [-56, 44], 0], [[8.4, 60.8], [-0.1, 75.5], 0]] as const;
const feelerArcs = [
  [[-68, 3], 29, 30, 180], [[-82.5, 3], 14.5, 180, 360], [[-74, 3], 6, 0, 180],
  [[-59, 53.6], 10, 72.8, 322.8], [[6, 79], 7, 150, 420],
] as const;

const plain: SwallowtailCell = {
  centre: [0, 0],
  radius: 99,
  wings: [
    { marks: hind, cuts: hindCuts },
    { marks: far, cuts: farCuts, eyes: farEyes },
    { marks: near, cuts: nearCuts, eyes: nearEyes },
  ],
  stems: [[feelerRoots[0], 3.5], [feelerRoots[1], 3]],
  curls: [[...feelerArcs[0], 3.5], [...feelerArcs[1], 3.5], [...feelerArcs[2], 3.5], [...feelerArcs[3], 3.5], [...feelerArcs[4], 3]],
  legs, legCuts: [], head, headCuts, headEye,
};

export function agehaBookBuild(c: Builder): void {
  drawSwallowtail(c, plain);
}
