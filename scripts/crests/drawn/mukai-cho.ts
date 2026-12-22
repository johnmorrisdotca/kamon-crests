// 対い蝶 from frame 34 R r1c3. Marks are quarter pixels of the frame: across from the line between the two butterflies, and down the cell.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.15;
const p = (x: number, y: number): V => [x * k, (645 - y) * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[]): Region[] => stripRun(place(marks), PAPER);
const eyed = (outline: Region, cuts: Region[], eyes: readonly (readonly [x: number, y: number, r: number])[]): Region[] => [
  ...carve([outline], [...cuts, ...eyes.map(([x, y, r]) => disc(p(x, y), r))]),
  ...eyes.map(([x, y, r]) => disc(p(x, y), r - PAPER)),
];
const ticks = (x: number, y: number): Region[] => [
  ...line([[x - 40, y + 50, 1], [x - 6, y + 62], [x + 28, y + 56, 1]]),
  ...line([[x - 44, y + 86, 1], [x - 10, y + 98], [x + 24, y + 92, 1]]),
];

const hindwing = shape([
  [340, 380, 1], [412, 258], [463, 245], [512, 270], [529, 318], [498, 380, 1], [502, 415], [518, 440, 1],
  [563, 410], [600, 450], [594, 510, 1], [622, 565], [596, 610], [546, 634], [532, 672], [558, 697], [600, 684], [632, 727], [606, 777, 1],
  [614, 836], [600, 884], [560, 920, 1], [544, 974], [502, 1012, 1], [480, 1044], [436, 1054, 1], [250, 1040, 1],
]);
const hindInk = carve([hindwing], [
  ...line([[518, 432, 1], [512, 560], [446, 720, 1]]),
  ...line([[490, 736, 1], [402, 850], [340, 1016, 1]]),
  ...line([[514, 779, 1], [434, 872], [384, 1012, 1]]),
  ...line([[535, 827, 1], [466, 905], [424, 1004, 1]]),
  ...line([[542, 882, 1], [497, 935], [448, 1014, 1]]),
]);
const nearFeeler = shape([
  [230, 330, 1], [158, 270], [100, 245], [58, 248], [34, 278], [46, 310], [76, 314], [108, 296], [142, 345], [162, 420], [168, 510, 1], [230, 510, 1],
]);
const farFeeler = shape([
  [110, 596, 1], [60, 594], [22, 602], [6, 630], [22, 656], [46, 664, 1], [58, 700], [60, 800], [54, 900], [55, 1000], [62, 1100, 1], [110, 1110, 1],
]);
const farWing = shape([
  [12, 486, 1], [70, 476], [130, 480], [230, 490, 1], [230, 1050, 1], [82, 1080, 1], [84, 960], [92, 800], [88, 690], [72, 600], [48, 535],
]);
const farInk = eyed(farWing, [
  ...ticks(142, 566),
  ...line([[70, 764, 1], [230, 758, 1]]), ...line([[70, 796, 1], [230, 790, 1]]),
  ...line([[118, 832, 1], [116, 1070, 1]]),
], [[138, 560, 4.1]]);
const nearWing = shape([
  [25, 44, 1], [100, 38], [175, 62], [229, 108], [254, 178, 1], [302, 190], [352, 228], [390, 288], [410, 402, 1],
  [456, 455], [486, 535], [490, 615], [470, 680], [434, 745], [388, 812], [338, 900], [296, 1044, 1],
  [148, 1060, 1], [152, 900], [166, 790], [188, 645], [197, 520], [196, 400], [180, 290], [152, 195], [111, 125],
]);
const nearInk = eyed(nearWing, [
  ...line([[180, 578, 1], [220, 580], [250, 603, 1], [308, 628], [350, 670, 1], [398, 696], [446, 745, 1]]),
  ...line([[170, 612, 1], [216, 616], [246, 637, 1], [300, 662], [340, 703, 1], [386, 730], [424, 772, 1]]),
  ...line([[222, 690, 1], [194, 850], [178, 1040, 1]]),
  ...line([[268, 716, 1], [230, 862], [208, 1040, 1]]),
  ...line([[314, 754, 1], [266, 885], [238, 1040, 1]]),
  ...line([[354, 800, 1], [302, 910], [268, 1040, 1]]),
  ...ticks(264, 253), ...ticks(352, 406), ...ticks(422, 543),
], [[260, 250, 4.1], [345, 404, 4.1], [413, 541, 4.1]]);
const leg = (x: number, y: number): Region => shape(([
  [-44, 48, 1], [-36, 12], [-2, 0], [28, 20], [32, 60], [35, 100], [60, 148, 1], [22, 127], [-30, 122, 1], [-2, 96], [-4, 52, 1], [-24, 62],
] as const satisfies readonly Mark[]).map(([dx, dy, corner]): Mark => [x + dx, y + dy, corner]));
const face = shape([
  [112, 1090], [126, 1044], [166, 1026], [212, 1045], [236, 1092], [222, 1138], [190, 1166], [150, 1178], [104, 1180], [66, 1194], [54, 1212], [66, 1218], [84, 1206, 1],
  [91, 1228], [66, 1247], [34, 1241], [15, 1215], [24, 1184], [54, 1160], [90, 1146],
]);
const faceInk = eyed(face, line([[134, 1090, 1], [149, 1062], [175, 1051], [202, 1066], [214, 1096, 1]]), [[160, 1134, 3.8]]);
const farEye = disc(p(78, 1126), 3.4);

const flip = (part: Part): Part => ({ ink: part.ink.map((loop) => loop.map(mirrored)), edge: part.edge?.map(mirrored) });

export function mukaiChoBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const legs = [leg(425, 990), leg(350, 1006), leg(275, 1026)];
  const parts: Part[] = [
    { ink: hindInk, edge: hindwing },
    { ink: [nearFeeler], edge: nearFeeler },
    { ink: [farFeeler], edge: farFeeler },
    { ink: farInk, edge: farWing },
    { ink: nearInk, edge: nearWing },
    ...legs.map((outline): Part => ({ ink: [outline], edge: outline })),
    { ink: [...carve([farEye], [disc(p(78, 1126), 1.9)])], edge: farEye },
    { ink: faceInk, edge: face },
  ];
  for (const side of [parts, parts.map(flip)]) {
    c.group(() => {
      stacked(side, PAPER).forEach((ink, i) => {
        c.precision(i === 3 || i === 4 ? 3 : 2);
        c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
      });
    });
  }
}
