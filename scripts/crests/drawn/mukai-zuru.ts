import type { Builder } from "../../construct/builder.ts";
import {
  DEG, arcA, bowedArc, carve, disc, mirrored, onCircle, pieceEnd, pieceStart,
  reversedRun, seg, thickArc, thickSeg, toPath,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { PAPER } from "../library/part.ts";

// 向ひ鶴, 1892, 22 R1 C2. Stations use the same 350-pixel cell proof as
// the neck part, including its inset. The circle spans about 305 pixels.
const centre: V = [176, 174];
const unit = R / 152.5;
const point = ([x, y]: V): V => [(x - centre[0]) * unit, (centre[1] - y) * unit];
const rim = (angle: number): V => {
  const [x, y] = onCircle([0, 0], 152.5 - 2.25, angle * DEG);

  return [centre[0] + x, centre[1] - y];
};
const motif = "crane";
type Stroke = readonly [from: V, to: V, bow: number, caps?: "round"];
type Station = readonly [x: number, y: number, bow: number];

function rail(stations: readonly Station[]): Piece[] {
  return stations.slice(0, -1).map(([x, y, bow], index) => {
    const [nx, ny] = stations[index + 1];

    return bowedArc(point([x, y]), point([nx, ny]), bow * unit);
  });
}

function paperLine([from, to, bow, caps]: Stroke, width = PAPER): Region {
  const start = point(from);
  const end = point(to);
  const guide = bowedArc(start, end, bow * unit);
  if (guide.t === "L") return thickSeg(start, end, width);
  const direction = Math.sign(guide.a1 - guide.a0);
  if (caps === "round") {
    const { c, r, a0, a1 } = guide;
    const half = width / 2;
    const swing = direction * Math.PI;

    return [
      arcA(c, r + half, a0, a1), arcA(end, half, a1, a1 + swing),
      arcA(c, r - half, a1, a0), arcA(start, half, a0 + Math.PI, a0 + Math.PI + swing),
    ];
  }
  const over = direction * width / (3 * guide.r);

  return thickArc(guide.c, guide.r, width, guide.a0 - over, guide.a1 + over);
}

// Two long outside shoulder rails enclose the upright feathers. The rows
// terminate at the shoulder where the neck part opens into the breast.
const rails: readonly Stroke[] = [
  [rim(84), [130, 58], -5], [[130, 58], [113, 102], -3],
  [[113, 102], [117, 156], -4],
  [rim(98), [114, 63], -5], [[114, 63], [86, 107], -4],
  [[86, 107], [72, 150], -4],
  [rim(109), [94, 72], -3], [[94, 72], [63, 113], -5],
  [[63, 113], [49, 154], -3],
  [rim(177), [72, 150], 11], [[49, 154], [72, 150], 1.5],
  [[72, 150], [117, 156], 4],
  [rim(177), [49, 180], 5], [[49, 180], [66, 210], -5],
  [[66, 210], [96, 233], -4], [[96, 233], [124, 237], -4],
];

const longFeathers: readonly (readonly [angle: number, root: V, bow: number])[] = [
  [115, [94, 72], -4], [123, [82, 86], -4], [131, [73, 98], -4],
  [141, [63, 113], -5], [149, [60, 126], -5], [158, [54, 140], -3],
  [166, [49, 154], -3], [171, [43, 159], -3],
  [189, [45, 178], 5], [198, [54, 192], 6], [207, [64, 207], 7],
  [216, [72, 218], 7], [225, [83, 227], 7], [233, [94, 232], 7],
  [241, [104, 236], 6], [249, [115, 237], 6], [257, [130, 261], 6],
  [264, [143, 291], 5],
];

const shoulderCuts: readonly Stroke[] = [
  [[130, 58], [114, 63], 4], [[119, 77], [103, 80], 5], [[113, 102], [94, 96], 7],
  [[110, 119], [83, 121], 6], [[112, 137], [77, 136], 6],
  [[99, 97], [95, 118], 5], [[95, 118], [96, 137], -4], [[96, 137], [93, 152], 3],
  [[101, 82], [83, 86], 4], [[86, 107], [72, 97], -4], [[83, 121], [63, 113], 5],
  [[77, 136], [58, 127], 6], [[72, 150], [54, 140], 7],
];

// The edges of the breast feathers are hollow in this cell. Successive
// scallops terminate on the bowed rail before the open lower crossing.
const breastCuts: readonly Stroke[] = [
  [[43, 157], [57, 173], -3], [[57, 173], [80, 174], -4], [[80, 174], [115, 168], -5],
  [[49, 180], [67, 188], -4], [[67, 188], [91, 188], -4], [[91, 188], [115, 183], -4],
  [[57, 196], [76, 204], -4, "round"], [[76, 204], [96, 204], -5], [[96, 204], [119, 196], -4],
  [[66, 210], [86, 220], -4], [[86, 220], [108, 218], -5], [[108, 218], [125, 211], -4],
  [[82, 226], [102, 232], -4], [[102, 232], [119, 225], -4],
  [[66, 151], [80, 174], -6], [[80, 174], [91, 188], -4], [[91, 188], [96, 204], -4],
  [[96, 204], [108, 218], -4], [[108, 218], [110, 236], -3],
  [[57, 173], [86, 220], 1],
  [[94, 151], [100, 170], -3], [[100, 170], [105, 186], -3],
  [[105, 186], [109, 202], -3], [[109, 202], [119, 215], -3],
];

// Keep the same circular field and feather stations as the first desk.
// Their printed centre lines give one physical width of reserved paper.
const openingLeft = rail([
  [176, 26, -5], [130, 58, -5], [113, 102, -3], [117, 156, -4],
  [121, 199, -4], [124, 237, -4], [142, 290, -4], [176, 322, 0],
]);
const opening = [...openingLeft, ...reversedRun(openingLeft.map(mirrored))];
const wingCuts = [
  ...rails.slice(3).map((line) => paperLine(line)),
  ...longFeathers.map(([angle, root, bow]) => paperLine([rim(angle), root, bow])),
  ...shoulderCuts.map((line) => paperLine(line)),
  ...breastCuts.map((line) => paperLine(line)),
];
const wing = carve([disc([0, 0], R)], [opening, ...wingCuts, ...wingCuts.map((loop) => loop.map(mirrored))]);

// The brow and crown keep the landed neck's cell stations. The two long
// bills turn inward from the face and meet the tied sprig below the eyes.
const crown = arcA(point([147, 114]), 20.5 * unit, 171 * DEG, -7 * DEG);
const neck: Region = [
  ...rail([[124, 237, 2.1], [117, 176, 2.4], [118, 145, 0]]),
  bowedArc(point([118, 145]), pieceStart(crown), 3.7 * unit),
  crown,
  bowedArc(pieceEnd(crown), point([161, 133]), -1.8 * unit),
  seg(point([161, 133]), point([176, 148])),
  bowedArc(point([176, 148]), point([156, 140]), -1.1 * unit),
  ...rail([[156, 140, -2.7], [148, 163, 5], [157, 188, 6.6],
    [157, 213, 7], [146, 231, 2.5], [135, 239, 0], [124, 237, 0]]),
];
const eye = point([152, 108]);
const faceCuts = [
  disc(eye, 6.0 * unit),
  paperLine([[139, 129], [151, 120], 2]),
  paperLine([[158, 136], [167, 142], .65]),
];
const face = [...carve([neck], faceCuts), disc(eye, 2.6 * unit)];
const sprig = carve([
  paperLine([[176, 148], [168, 162], 2], 2.4 * unit),
  paperLine([[173, 153], [174, 168], -2], 2.4 * unit),
], []);

// Keep the two crossing runs inside the white lower window at the same
// stations. The nearer feather leaves paper of the crest's usual width.
const tailMark: Stroke = [[124, 237], [190, 306], 3.3];
const tailWidth = 4.5 * unit;
const tail = paperLine(tailMark, tailWidth);
const nearTail = tail.map(mirrored);
const overlap = paperLine(tailMark, tailWidth + 2 * PAPER).map(mirrored);
const tails = [...carve([tail], [overlap]), nearTail];

export function mukaiZuruBuild(c: Builder): void {
  c.group(() => {
    c.precision(2);
    c.fill(motif, toPath(wing, { k: 1 }), "evenodd");
    c.fill(motif, toPath(tails, { k: 1 }));
    for (const mirror of [false, true]) {
      c.precision(3);
      c.fill(motif, toPath(face, { k: 1, mirror }), "evenodd");
      c.precision(2);
      c.fill(motif, toPath(sprig, { k: 1, mirror }));
    }
  });
}
