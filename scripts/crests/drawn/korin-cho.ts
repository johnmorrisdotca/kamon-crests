// 光琳蝶 from frame 33 L r2c4. Marks are quarter pixels of the frame, across and down the cell.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.149;
const p = (x: number, y: number): V => [(x - 604) * k, (694 - y) * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[], width = PAPER): Region[] => stripRun(place(marks), width);
const eyed = (outline: Region, cuts: Region[], eyes: readonly (readonly [x: number, y: number, r: number])[]): Region[] => [
  ...carve([outline], [...cuts, ...eyes.map(([x, y, r]) => disc(p(x, y), r))]),
  ...eyes.map(([x, y, r]) => disc(p(x, y), r - PAPER)),
];
const feeler = (marks: readonly Mark[]): Region[] => line(marks, 2.7);

const farFeeler = carve(feeler([
  [334, 690, 1], [322, 545], [290, 430], [238, 365], [180, 346], [125, 376], [107, 437], [128, 487], [172, 503], [214, 488], [229, 461], [204, 441, 1],
]), []);
const claw = (x: number, y: number): Region => shape(([
  [-15, -16, 1], [-13, 38], [-46, 66], [-108, 88, 1], [-40, 97], [6, 98], [38, 120, 1], [21, 70], [15, 28], [17, 4, 1],
] as const satisfies readonly Mark[]).map(([dx, dy, corner]): Mark => [x + dx, y + dy, corner]));
const nearFeeler = carve([
  ...feeler([[470, 1165, 1], [330, 1108], [205, 1026], [110, 950], [56, 937], [23, 972], [40, 1007], [64, 976, 1]]),
  claw(208, 1036), claw(268, 1074), claw(334, 1110),
], []);

const farWing = shape([
  [460, 700, 1], [370, 650], [300, 607], [225, 592], [150, 615], [104, 670], [92, 745], [106, 835], [145, 915], [210, 985], [300, 1055], [420, 1144, 1], [520, 1100, 1], [500, 900, 1],
]);
const farInk = eyed(farWing, [
  ...line([[460, 800, 1], [330, 710], [255, 682], [195, 690], [154, 731], [149, 795], [175, 865], [225, 935], [300, 1000], [442, 1106, 1]]),
  shape([[296, 862, 1], [334, 958], [418, 1052, 1], [362, 942]]),
  shape([[351, 797, 1], [362, 896], [414, 1000, 1], [386, 890]]),
], [[257, 762, 4.4]]);

const tail = shape([
  [800, 470, 1], [838, 456], [862, 360], [884, 282], [935, 252], [986, 270], [1010, 322, 1], [1055, 350], [1068, 402], [1040, 455], [1004, 500], [992, 552], [994, 622, 1], [980, 760, 1], [820, 760, 1],
]);
const tailInk = carve([tail], line([
  [830, 590, 1], [880, 518], [896, 425], [911, 362], [935, 332], [962, 366], [1002, 388], [1014, 415], [980, 456], [942, 508], [932, 565], [956, 720, 1],
]));

const nearWing = shape([
  [470, 1020, 1], [414, 900], [385, 760], [371, 650], [373, 530], [386, 390], [414, 256], [458, 176], [512, 130], [572, 117], [630, 137], [670, 192], [692, 276, 1],
  [752, 314], [796, 366], [816, 435], [818, 508, 1], [852, 560], [874, 640], [878, 745], [860, 1020, 1],
]);
const nearInk = eyed(nearWing, [
  ...line([[492, 990, 1], [466, 830], [456, 650], [458, 480], [472, 345], [508, 272], [572, 253], [628, 274], [670, 354, 1], [726, 388], [762, 455], [776, 545], [802, 610], [812, 690], [796, 840, 1]]),
  shape([[590, 624, 1], [544, 712], [516, 830], [512, 1000, 1], [536, 1000, 1], [542, 850], [572, 730]]),
  shape([[684, 696, 1], [650, 775], [628, 860], [616, 1000, 1], [640, 1000, 1], [650, 880], [670, 790]]),
], [[572, 428, 4.1], [670, 533, 4.1], [736, 652, 4.1]]);

const hindwing = shape([
  [1006, 612, 1], [1024, 566], [1046, 512], [1086, 470], [1126, 466], [1158, 518], [1196, 578], [1198, 632], [1168, 676], [1124, 714], [1110, 750], [1126, 784], [1168, 798], [1198, 830], [1174, 870, 1],
  [1190, 925], [1172, 964], [1130, 995], [1116, 1042], [1076, 1080, 1], [1078, 1122], [1038, 1155], [985, 1144], [935, 1095, 1], [680, 1060, 1],
  [688, 932], [718, 870], [796, 814], [878, 748], [955, 692],
]);
const hindInk = carve([hindwing], [
  ...line([[738, 1010, 1], [768, 912], [830, 847], [910, 795], [985, 740], [1045, 674], [1072, 620], [1086, 580], [1106, 569], [1118, 606], [1134, 638], [1098, 682], [1060, 726], [1056, 764], [1082, 814], [1120, 842], [1128, 884], [1096, 932], [1090, 982], [1050, 1010], [1016, 1044], [930, 1062, 1]]),
  ...line([[990, 780, 1], [880, 868], [778, 1034, 1]]),
  ...line([[990, 836, 1], [910, 900], [842, 1020, 1]]),
  ...line([[1036, 860, 1], [950, 925], [890, 1020, 1]]),
  ...line([[1080, 890, 1], [1000, 940], [930, 1020, 1]]),
  ...line([[1064, 972, 1], [1018, 996], [976, 1024, 1]]),
]);
const leg = (x: number, y: number): Region => shape(([
  [-42, 28], [-4, 0], [30, 20], [32, 62], [14, 128], [30, 180], [52, 230, 1], [14, 210], [-40, 198, 1], [-26, 148], [2, 84, 1], [-32, 94], [-66, 116, 1], [-52, 68],
] as const satisfies readonly Mark[]).map(([dx, dy, corner]): Mark => [x + dx, y + dy, corner]));

const head = shape([
  [466, 1060], [476, 1004], [530, 966], [600, 957], [654, 974], [686, 1024], [688, 1090], [652, 1140], [604, 1176], [530, 1184], [472, 1200], [462, 1224], [492, 1250],
  [470, 1274], [416, 1266], [393, 1228], [404, 1172], [448, 1130],
]);
const headInk = eyed(head, line([[492, 1062, 1], [512, 1022], [560, 1002], [606, 1004], [646, 1040], [656, 1092, 1]]), [[566, 1134, 4.1]]);
const farEye = disc(p(446, 1092), 3.2);

export function korinChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const legs = [leg(908, 1008), leg(820, 1006), leg(730, 1000)];
  c.group(() => {
    for (const ink of stacked([
      { ink: farFeeler },
      { ink: nearFeeler },
      { ink: farInk, edge: farWing },
      { ink: tailInk, edge: tail },
      { ink: nearInk, edge: nearWing },
      { ink: hindInk, edge: hindwing },
      ...legs.map((outline) => ({ ink: [outline], edge: outline })),
      { ink: [farEye, disc(p(446, 1092), 1.7)], edge: farEye },
      { ink: headInk, edge: head },
    ], PAPER)) c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
  });
}
