// 鎧蝶菱 from frame 34 R r3c4. Marks are quarter pixels of the frame from the crest's middle, the print turned upright by 2 degrees.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.153;
const p = (x: number, y: number): V => [x * k, -y * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [x * k, -y * k, corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[], width = PAPER): Region[] => stripRun(place(marks), width);
const both = (half: readonly Mark[]): Region => shape([
  ...half,
  ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse(),
]);

const wing = shape([
  [4, -484, 1], [100, -456], [185, -364, 1], [238, -346], [260, -312, 1],
  [221, -297], [207, -274], [218, -258], [240, -262, 1], [246, -240], [268, -234], [285, -247], [286, -274, 1],
  [330, -258], [374, -217], [408, -168, 1],
  [366, -166], [348, -143], [358, -121], [385, -118, 1], [389, -91], [413, -78], [434, -95], [428, -137, 1],
  [464, -122], [490, -75, 1], [560, -44], [620, 18, 1], [572, 65], [488, 88, 1],
  [462, 143], [420, 178], [368, 199, 1],
  [368, 166], [346, 150], [327, 158], [323, 180, 1], [297, 180], [287, 198], [299, 218], [342, 226, 1],
  [326, 257], [286, 280, 1], [256, 316], [214, 338, 1],
  [208, 312], [188, 301], [168, 307], [160, 328, 1], [132, 332], [120, 350], [134, 367], [184, 380, 1],
  [158, 409], [112, 422, 1], [66, 464], [4, 488, 1],
  [4, -20, 1], [64, -112, 1], [116, -156], [131, -240], [120, -318], [88, -384], [40, -420], [4, -400, 1],
  [27, -432], [33, -458],
]);
const seams = [
  ...line([[126, -186, 1], [150, -172, 1], [183, -112], [230, -64, 1], [226, -10], [241, 37], [272, 80, 1], [259, 130], [261, 185], [279, 271, 1]]),
  disc(p(279, 271), PAPER / 2),
  ...line([[108, -160, 1], [150, -92], [189, -58, 1], [189, 6], [206, 45], [236, 88, 1], [230, 135], [232, 185], [256, 262, 1]]),
  ...line([[40, 214, 1], [150, 246], [262, 262, 1], [279, 271, 1]]),
  ...line([[60, 8, 1], [115, -13], [162, -30, 1]]),
  ...line([[60, 47, 1], [125, 33], [176, 24, 1]]),
  ...line([[60, 87, 1], [130, 75], [188, 67, 1]]),
  ...line([[55, 122, 1], [130, 109], [202, 102, 1]]),
  ...line([[50, 155, 1], [130, 147], [204, 144, 1]]),
  ...line([[45, 187, 1], [130, 188], [208, 193, 1]]),
];
const spots: readonly V[] = [[262, -126], [318, 2], [430, 24]];
const ring = 4.1;
const wingInk = [
  ...carve([wing], [...seams, ...spots.map(([x, y]) => disc(p(x, y), ring))]),
  ...spots.map(([x, y]) => disc(p(x, y), ring - PAPER)),
];
const feeler = shape([
  [4, -398, 1], [40, -420], [88, -384], [120, -318], [131, -240], [116, -156], [92, -122], [58, -100, 1],
  [50, -112, 1], [80, -150], [99, -232], [95, -290], [76, -338], [44, -366], [4, -372, 1],
]);
const head = both([[0, -142], [40, -122], [54, -78], [46, -40, 1], [0, -28]]);
const eye = p(82, -84);
const groove = (top: number, foot: number, width: number): Region => both([[0, top, 1], [width, top, 1], [0, foot, 1]]);
const thoraxEdge = both([[0, -22, 1], [62, -22, 1], [64, 50], [48, 140], [0, 222, 1]]);
const thorax = carve([thoraxEdge], [groove(6, 196, 14)]);
const collar = shape([[0, 226, 1], [50, 152, 1], [60, 190, 1], [52, 238, 1], [0, 288, 1], [-52, 238, 1], [-60, 190, 1], [-50, 152, 1]]);
const abdomenEdge = both([[0, 292, 1], [58, 236, 1], [61, 310], [52, 385], [0, 486, 1]]);
const abdomen = carve([abdomenEdge], [groove(318, 420, 10)]);

const flip = (part: Part): Part => ({ ink: part.ink.map((loop) => loop.map(mirrored)), edge: part.edge?.map(mirrored) });

export function yoroiChoBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const side: Part[] = [
    { ink: wingInk },
    { ink: [feeler], edge: feeler },
    { ink: [...carve([disc(eye, 4.2)], [disc(eye, 2.6)]), disc(eye, 1.5)], edge: disc(eye, 4.2) },
  ];
  const parts: Part[] = [
    ...side.flatMap((part) => [part, flip(part)]),
    { ink: abdomen, edge: abdomenEdge }, { ink: [collar], edge: collar }, { ink: thorax, edge: thoraxEdge }, { ink: [head], edge: head },
  ];
  c.group(() => {
    for (const ink of stacked(parts, PAPER)) c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
  });
}
