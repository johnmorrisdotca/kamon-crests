// 源氏蝶 from frame 34 R r4c3. Marks are quarter pixels of the frame, each the mean of the two sides: across from the body's middle line, and down the cell.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.143;
const p = (x: number, y: number): V => [x * k, (44 - y) * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[], width = PAPER): Region[] => stripRun(place(marks), width);
const whole = (half: readonly Mark[]): Mark[] => [
  ...half,
  ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse(),
];
const both = (half: readonly Mark[]): Region => shape(whole(half));
const arch = (half: readonly Mark[]): Region[] => line([...half.map(([x, y, corner]): Mark => [-x, y, corner]).reverse(), ...half.slice(1)]);
const flipped = (loops: Region[]): Region[] => loops.map((loop) => loop.map(mirrored));

const tail = both([
  [0, -512], [55, -490, 1], [120, -506], [195, -490, 1], [137, -426], [110, -340], [92, -260], [48, -185, 1], [40, -140, 1], [0, -140, 1],
]);
const tailInk = carve([tail], [
  ...line([[-30, -150, 1], [-42, -270], [-52, -370], [-80, -430, 1], [-40, -434], [0, -422, 1], [40, -434], [80, -430, 1], [52, -370], [42, -270], [30, -150, 1]]),
  ...line([[0, -382, 1], [0, -236, 1]]),
]);
const curled = shape([
  [60, -120, 1], [78, -190, 1], [122, -290], [150, -390], [190, -432], [258, -454], [316, -436], [346, -400, 1],
  [290, -394], [244, -362], [262, -326], [314, -316], [366, -300], [386, -344], [370, -394, 1],
  [440, -362], [496, -314], [506, -268], [465, -228], [375, -172], [280, -115], [168, -70], [60, -50, 1],
]);
const curledInk = carve([curled], [
  ...line([[90, -100, 1], [126, -148], [170, -240], [200, -306], [256, -352, 1]]),
  ...line([[80, -70, 1], [130, -112], [215, -180], [304, -236], [364, -310, 1]]),
  ...line([[288, -334, 1], [240, -276], [222, -220, 1], [280, -254], [332, -322, 1]]),
]);
const hindwing = shape([
  [535, -245, 1], [566, -216], [574, -176, 1], [604, -146], [614, -60, 1], [420, 0, 1], [80, 60, 1], [80, -30, 1], [210, -50], [320, -98], [410, -160], [480, -204],
]);
const forewing = shape([
  [622, -70, 1], [634, -30], [630, 12, 1], [656, 62], [650, 104, 1],
  [622, 82], [586, 94], [588, 134, 1], [584, 172], [614, 184], [652, 146, 1],
  [658, 184], [642, 222, 1], [650, 280], [618, 356, 1],
  [588, 322], [560, 320], [556, 360, 1], [532, 382], [544, 408], [598, 392, 1],
  [588, 430], [566, 452, 1], [552, 500], [528, 524, 1], [430, 450], [350, 408], [225, 372], [95, 344], [0, 340, 1], [0, 56, 1], [80, 52], [155, 42], [295, 10], [420, -36], [520, -62],
]);
const bars = [[250, 72, 101, 72, 96], [255, 142, 171, 122, 147], [262, 210, 241, 188, 217], [262, 285, 322, 243, 274]] as const;
const foreInk = carve([forewing], [
  ...line([[300, -10, 1], [296, 60], [318, 96, 1], [303, 160], [330, 236, 1], [346, 310], [348, 424, 1]]),
  ...line([[330, -20, 1], [326, 56], [348, 96, 1], [333, 160], [360, 236, 1], [376, 310], [378, 436, 1]]),
  ...bars.flatMap(([x, top, bottom, rootTop, rootBottom]) => line([[80, rootTop, 1], [x, top, 1], [x, bottom, 1], [80, rootBottom, 1]])),
  shape([[470, 4, 1], [440, -12], [410, 8], [440, 38], [491, 78, 1], [526, 32], [540, -4], [508, -18]]),
  ...([[427, 116], [539, 214], [425, 231], [450, 355]] as const).map(([x, y]) => disc(p(x, y), 3.3)),
]);
const abdomen = both([[0, -186], [66, -166], [106, -110], [112, -40], [100, 69, 1], [0, 69, 1]]);
const abdomenInk = carve([abdomen], [
  ...arch([[0, -154], [54, -134], [74, -70], [76, 70, 1]]),
  ...arch([[0, -88], [36, -70], [48, -20], [48, 70, 1]]),
  ...line([[-18, -28, 1], [-18, 70, 1]]), ...line([[18, -28, 1], [18, 70, 1]]),
]);
const thorax = both([[0, 55], [62, 66], [96, 110], [102, 190], [92, 312, 1], [0, 330, 1]]);
const thoraxInk = carve([thorax], [
  ...arch([[0, 90], [52, 104], [72, 160], [70, 330, 1]]),
  ...arch([[0, 145], [28, 160], [40, 210], [42, 330, 1]]),
  ...line([[-14, 204, 1], [-14, 330, 1]]), ...line([[14, 204, 1], [14, 330, 1]]),
]);
const head = both([[0, 312], [62, 318], [76, 346, 1], [48, 430], [62, 490], [100, 522, 1], [56, 548], [0, 558]]);
const feeler = [
  ...line([[52, 340, 1], [190, 422], [280, 460], [370, 484], [414, 512], [424, 556], [390, 595], [344, 590], [328, 560], [350, 536], [380, 556, 1]], 2.7),
  disc(p(380, 556), 1.35),
];
const eye = p(106, 447);
const eyeInk = [disc(eye, 4.7), disc(eye, 3.3), disc(eye, 1.7)];
const headInk = carve([head, ...feeler, ...flipped(feeler)], []);

const flip = (part: Part): Part => ({ ink: flipped(part.ink), edge: part.edge?.map(mirrored) });
const side: Part[] = [
  { ink: curledInk, edge: curled },
  { ink: [hindwing], edge: hindwing },
  { ink: foreInk, edge: forewing },
  { ink: eyeInk },
];

export function genjiChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    for (const ink of stacked([
      { ink: tailInk, edge: tail },
      ...side.flatMap((part) => [part, flip(part)]),
      { ink: abdomenInk, edge: abdomen },
      { ink: thoraxInk, edge: thorax },
      { ink: headInk, edge: head },
    ], PAPER)) c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
  });
}
