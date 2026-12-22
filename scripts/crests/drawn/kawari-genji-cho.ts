// 変わり源氏蝶 from frame 34 R r2c4. Marks are quarter pixels of the frame: across from the body's middle line, and down the cell.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.158;
const p = (x: number, y: number): V => [x * k, (602 - y) * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[], width = PAPER): Region[] => stripRun(place(marks), width);
const both = (half: readonly Mark[]): Region => shape([
  ...half,
  ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse(),
]);
const flipped = (loops: Region[]): Region[] => loops.map((loop) => loop.map(mirrored));

const tails = [
  { edge: shape([[290, 800, 1], [344, 915], [374, 1034], [367, 1083], [330, 1112], [280, 1112], [200, 1090, 1], [120, 840, 1]]),
    fold: [[232, 820, 1], [286, 920], [316, 1012], [310, 1043], [284, 1058], [230, 1036, 1]] },
  { edge: shape([[392, 730, 1], [456, 840], [504, 935], [507, 977], [480, 1009], [438, 1012], [406, 985], [362, 885], [318, 790, 1]]),
    fold: [[362, 780, 1], [412, 845], [451, 912], [440, 947], [405, 936], [377, 868], [342, 800, 1]] },
  { edge: shape([[162, 840, 1], [226, 970], [249, 1092], [229, 1141], [180, 1161], [131, 1141], [111, 1092], [76, 990], [30, 880, 1], [30, 840, 1]]),
    fold: [[122, 850, 1], [174, 968], [198, 1068], [191, 1086], [173, 1093], [155, 1086], [148, 1068], [118, 970], [72, 850, 1]] },
] as const satisfies readonly { edge: Region; fold: readonly Mark[] }[];

const hindwing = shape([
  [500, 440, 1], [512, 500], [506, 580], [458, 668, 1], [408, 722], [350, 795, 1], [270, 810], [205, 832, 1], [120, 856], [0, 858, 1], [0, 440, 1],
]);
const hindInk = carve([hindwing], [
  ...line([[474, 516, 1], [447, 625], [385, 697], [322, 758], [250, 784], [170, 806], [0, 824, 1]]),
  ...line([[330, 630, 1], [336, 690], [356, 728, 1]]),
  ...line([[194, 680, 1], [208, 740], [236, 788, 1]]),
  ...line([[376, 600, 1], [382, 632], [404, 642], [422, 618], [420, 560, 1]]),
  ...line([[256, 660, 1], [258, 708], [286, 732], [312, 702], [308, 640, 1]]),
  ...line([[110, 690, 1], [110, 748], [135, 776], [160, 748], [160, 680, 1]]),
]);

const forewing = shape([
  [0, 436, 1], [60, 432], [160, 427], [268, 402], [370, 352], [450, 302], [530, 232], [562, 190, 1],
  [560, 340], [534, 430], [495, 505], [440, 555], [390, 604], [320, 650], [235, 681], [160, 698], [60, 710], [0, 712, 1],
]);
const foreInk = carve([forewing], [
  ...line([[558, 262, 1], [536, 330], [494, 390, 1], [484, 450], [440, 505, 1], [402, 542], [352, 592, 1], [285, 618], [215, 654, 1], [130, 672], [0, 680, 1]]),
  disc(p(558, 262), PAPER / 2),
  ...line([[290, 390, 1], [258, 478], [188, 522], [130, 552], [0, 562, 1]]),
  ...line([[196, 518, 1], [192, 470], [212, 455], [232, 474, 1]]),
  ...line([[187, 489, 1], [152, 482], [130, 504], [146, 524, 1]]),
  ...line([[284, 426, 1], [345, 438, 1]]),
  ...line([[270, 458, 1], [338, 474, 1]]),
  ...line([[250, 488, 1], [316, 512, 1]]),
  ...line([[214, 510, 1], [282, 545, 1]]),
  ...line([[176, 530, 1], [242, 574, 1]]),
  ...line([[124, 554, 1], [184, 594, 1]]),
  ...([[466, 344], [446, 402], [398, 468], [312, 566], [152, 630]] as const).map(([x, y]) => disc(p(x, y), 2.2)),
]);

const abdomen = both([[0, 600, 1], [54, 600, 1], [66, 700], [54, 800], [0, 906, 1]]);
const thorax = both([[0, 436, 1], [62, 436, 1], [66, 500], [54, 600], [0, 702, 1]]);
const head = both([[0, 116, 1], [26, 152], [38, 202, 1], [84, 194], [134, 210, 1], [88, 226], [52, 254, 1], [48, 320], [56, 432, 1], [0, 460]]);
const eye = p(75, 288);
const feeler = line([[40, 402, 1], [200, 322], [325, 242], [390, 162], [411, 103], [394, 61], [352, 44], [316, 70, 1]], 2.7);
const crown = [head, disc(eye, 5), ...feeler, disc(p(316, 70), 1.35)];
const headInk = carve([...crown, ...flipped(crown)], [disc(eye, 3.8), ...flipped([disc(eye, 3.8)])]);
const pupils = [disc(eye, 2.3), ...flipped([disc(eye, 2.3)])];

const flip = (part: Part): Part => ({ ink: flipped(part.ink), edge: part.edge?.map(mirrored) });

export function kawariGenjiChoBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const side: Part[] = [
    ...tails.map(({ edge, fold }): Part => ({ ink: carve([edge], line(fold)), edge })),
    { ink: hindInk, edge: hindwing },
    { ink: foreInk, edge: forewing },
  ];
  const parts: Part[] = [
    ...side.flatMap((part) => [part, flip(part)]),
    { ink: [abdomen], edge: abdomen },
    { ink: carve([thorax], [disc(p(25, 612), 1.7), disc(p(-25, 612), 1.7)]), edge: thorax },
    { ink: [...headInk, ...pupils], edge: head },
  ];
  c.group(() => {
    stacked(parts, PAPER).forEach((ink, i) => {
      c.precision(i > 7 && i < 12 ? 2 : 3);
      c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
    });
  });
}
