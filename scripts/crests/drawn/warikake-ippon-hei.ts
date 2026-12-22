// 割り掛け一本幣 (warikake ippon hei), read from its own cell in the 1892 crest book (frame 10, left page, third row, fourth
// column from the right): a staff standing up the middle in front of a tall five-sided head, and on each side three blocks of
// folded paper stepping outward and down, with two split strips of three blocks hanging under the first. One side is drawn,
// the right, each corner the mean of the cell's two sides, and turned over for the left; the line down the first block is the
// right side's alone, as in the cell. The points are in units of the page from its middle.
import type { Builder } from "../../construct/builder.ts";
import { carve, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "hei";
/** A white line is this wide, as the single wand has it. */
const GAP = 2.5;

/** The head: its tip on the layout circle, its shoulders and its foot. */
const HEAD: V[] = [[0, 96], [17.5, 89], [12.5, 22], [-12.5, 22], [-17.5, 89]];
/** The staff: its half width, its top inside the head and its foot. */
const STAFF = 4;
const STAFF_TOP = 68;
const STAFF_FOOT = -95.5;

/** The three blocks that step outward, from the head out. */
const STEPS: V[][] = [
  [[18.5, 65], [35, 66.5], [43, 29], [19.5, 28.5]],
  [[42.5, 41], [57.5, 41.5], [65, 1.5], [49.5, 0.5]],
  [[62, 10.5], [75, 10], [84, -27], [66, -27]],
];
/** The two strips under the first block, each from the top down: the one by the staff, then the outer one. */
const STRIPS: V[][][] = [
  [[[19.5, 28.5], [31.5, 28.5], [35, -0.5], [18, -0.5]], [[18, -0.5], [35, -0.5], [34, -26.5], [11, -23]], [[18, -26.5], [31, -28.5], [28.5, -49], [15.5, -48.5]]],
  [[[31.5, 28.5], [43, 29], [48.5, 0.5], [35, -0.5]], [[35, -0.5], [48.5, 0.5], [49.5, -25.5], [34, -26.5]], [[47.5, -23], [58.5, -21.5], [63, -50.5], [49, -50.5]]],
];
/** The fold across the corner of the inner strip's middle block. */
const FOLD: [V, V] = [[34, -12.4], [25, -27.6]];
/** The line down the right side's first block: from its upper corner by the head to the split between the strips, and on past both edges. */
const SEAM: [V, V] = [[18.8, 67.8], [33.4, 26.6]];

const outline = (corners: V[]): Region => corners.map((corner, i) => seg(corner, corners[(i + 1) % corners.length]));
const over = ([x, y]: V): V => [-x, y];
/** A block's outline with every side moved out by the white line's width, the corners kept sharp: what it hides of a block behind it. */
const grown = (corners: V[]): Region => {
  const turn = Math.sign(corners.reduce((sum, [x, y], i) => sum + x * corners[(i + 1) % corners.length][1] - corners[(i + 1) % corners.length][0] * y, 0));
  const sides = corners.map((a, i) => {
    const b = corners[(i + 1) % corners.length];
    const d: V = [(b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1])];

    return { at: [a[0] + d[1] * GAP * turn, a[1] - d[0] * GAP * turn] as V, d };
  });

  return outline(sides.map((side, i) => {
    const before = sides[(i + sides.length - 1) % sides.length];
    const t = ((side.at[0] - before.at[0]) * side.d[1] - (side.at[1] - before.at[1]) * side.d[0]) / (before.d[0] * side.d[1] - before.d[1] * side.d[0]);

    return [before.at[0] + before.d[0] * t, before.at[1] + before.d[1] * t] as V;
  }));
};

const [FIRST, SECOND, THIRD] = STEPS;
const [[NEAR_TOP, NEAR_MID, NEAR_FOOT], [FAR_TOP, FAR_MID, FAR_FOOT]] = STRIPS;
/** Each block of the right side with the blocks that lie over it, from the front back. */
const LAID: [V[], V[][]][] = [
  [FIRST, []],
  [NEAR_TOP, [FIRST]],
  [FAR_TOP, [FIRST, NEAR_TOP]],
  [NEAR_MID, [NEAR_TOP]],
  [FAR_MID, [FAR_TOP, NEAR_MID]],
  [NEAR_FOOT, [NEAR_MID]],
  [FAR_FOOT, [FAR_MID]],
  [SECOND, [FIRST, FAR_TOP]],
  [THIRD, [SECOND]],
];
const STAFF_BAR: V[] = [[-STAFF, STAFF_TOP], [STAFF, STAFF_TOP], [STAFF, STAFF_FOOT], [-STAFF, STAFF_FOOT]];

export const warikakeIpponHeiBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill(motif, toPath(carve([outline(HEAD)], [grown(STAFF_BAR)]), { k: 1 }), "evenodd");
    for (const side of [(p: V): V => p, over]) {
      for (const [block, above] of LAID) {
        const fold = block === NEAR_MID ? [thickSeg(side(FOLD[0]), side(FOLD[1]), GAP)] : [];
        const seam = block === FIRST && side !== over ? [thickSeg(SEAM[0], SEAM[1], GAP)] : [];
        c.fill(motif, toPath(carve([outline(block.map(side))], [...above.map((front) => grown(front.map(side))), ...fold, ...seam]), { k: 1 }), "evenodd");
      }
    }
    c.fill(motif, toPath([outline(STAFF_BAR)], { k: 1 }), "evenodd");
  });
};
