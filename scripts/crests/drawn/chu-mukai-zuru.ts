import type { Builder } from "../../construct/builder.ts";
import {
  DEG, arcA, bowedArc, carve, disc, mirrored, onCircle, pieceEnd, pieceStart,
  reversedRun, seg, thickArc, toPath,
} from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R, circle } from "../../construct/geo.ts";
import { PAPER } from "../library/part.ts";

// 21 L2 C4 中向ひ鶴, 1892. Coordinates are read from the labelled crop.
// The circle is centred at (178, 167) and spans 309 pixels at its widest.
const centre: V = [178, 167];
const unit = R / 154.5;
const ringWidth = 14 * unit;
const innerRadius = 138.75;
const point = ([x, y]: V): V => [(x - centre[0]) * unit, (centre[1] - y) * unit];
const rim = (degrees: number): V => {
  const [x, y] = onCircle(centre, innerRadius, -degrees * DEG);

  return [x, y];
};
const motif = "crane";
type Line = readonly [from: V, to: V, bow: number];

type Station = readonly [x: number, y: number, bow: number];

function rail(stations: readonly Station[]): Region {
  return stations.slice(0, -1).map(([x, y, bow], i) => {
    const [nx, ny] = stations[i + 1];

    return bowedArc(point([x, y]), point([nx, ny]), bow * unit);
  });
}

function band([from, to, bow]: Line, width = PAPER): Region {
  const guide = bowedArc(point(from), point(to), bow * unit);
  if (guide.t !== "A") throw new Error("chu-mukai-zuru: feather divisions are compass arcs");
  const drift = Math.sign(guide.a1 - guide.a0) * width / (3 * guide.r);

  return thickArc(guide.c, guide.r, width, guide.a0 - drift, guide.a1 + drift);
}

// The crown sides meet at the top. The two lower tips turn toward one
// another, with the small paper opening directly above the ring.
const rails: readonly Line[] = [
  [rim(90), [139, 74], -4], [[139, 74], [121, 135], -4],
  [[121, 135], [121, 172], -4],
  [rim(102), [118, 71], -6], [[118, 71], [105, 126], -5],
  [[105, 126], [97, 158], -4],
  [rim(170), [70, 156], 9], [[70, 156], [101, 166], 3],
  [[101, 166], [121, 172], -3],
  [rim(178), [55, 184], 6], [[55, 184], [76, 220], -6],
  [[76, 220], [106, 248], -5], [[106, 248], [131, 263], -5],
  [[133, 248], [130, 261], -3],
  [[130, 261], [149, 285], -4], [[149, 285], rim(267), -3],
  [[130, 261], [150, 280], -4], [[150, 280], [170, 293], -3],
];

const upright: readonly (readonly [degrees: number, root: V, bow: number])[] = [
  [109, [105, 111], -5], [119, [94, 121], -5], [128, [84, 127], -5],
  [138, [72, 135], -5], [148, [63, 143], -5], [157, [57, 151], -5],
  [165, [50, 156], -4], [184, [53, 180], 4], [195, [62, 198], 4],
  [204, [70, 210], 5], [214, [80, 226], 6], [223, [92, 234], 6],
  [233, [104, 245], 6], [243, [117, 253], 5], [253, [136, 272], 4],
  [262, [148, 280], 4],
];

const divisions: readonly Line[] = [
  [[113, 92], [103, 105], 3], [[105, 111], [94, 121], 4],
  [[121, 135], [105, 126], 5], [[105, 126], [84, 127], 6],
  [[119, 153], [97, 150], 6], [[97, 150], [77, 142], 5],
  [[79, 144], [66, 151], 3], [[94, 121], [90, 145], -5],
  [[66, 155], [78, 178], -5], [[78, 178], [99, 183], -4],
  [[98, 166], [99, 183], -4], [[99, 183], [123, 193], -6],
  [[55, 184], [73, 193], -4], [[73, 193], [92, 200], -4], [[92, 200], [122, 210], -6],
  [[68, 207], [86, 213], -4], [[86, 213], [106, 222], -5], [[106, 222], [130, 222], -4],
  [[83, 225], [100, 233], -5], [[100, 233], [124, 239], -4],
  [[78, 178], [73, 193], -4], [[73, 193], [86, 213], -4], [[86, 213], [100, 233], -4],
  [[99, 183], [92, 200], 4], [[92, 200], [106, 222], -4], [[106, 222], [112, 248], -4],
];

// Leave a white keyline inside the measured surrounding ring. The upper
// opening reaches the crown; the lower opening ends between the two toes.
const inner = R - ringWidth;
const windowLeft = rail([
  [178, 27.5, -4], [139, 74, -4], [121, 135, -3],
  [121, 172, -4], [126, 214, -5], [130, 261, -3],
  [142, 276, -1.5], [178, 306.5, 0],
]);
const window = [...windowLeft, ...reversedRun(windowLeft.map(mirrored))];

// A long feather lies just inside each side of the opening, its point near the crown.
const blade: Region = [
  bowedArc(point([119, 118]), point([171, 47]), 4 * unit),
  bowedArc(point([171, 47]), point([125, 125]), -2.4 * unit),
  seg(point([125, 125]), point([119, 118])),
];
const opening = carve([window], [blade, blade.map(mirrored)]);
const cuts = [
  ...rails.slice(3, 13).map((line) => band(line)),
  ...upright.map(([degrees, root, bow]) => band([rim(degrees), root, bow])),
  ...divisions.map((line) => band(line)),
];
const wing = carve([disc([0, 0], inner - PAPER)], [...opening, ...cuts, ...cuts.map((loop) => loop.map(mirrored))]);

// The left crown, the stout bill hanging to the middle and the breast are
// measured in the centre of this cell. Mirroring places the second crane,
// and the two bills meet along the centre line.
const crown = arcA(point([152.5, 140]), 22.5 * unit, 173 * DEG, -10 * DEG);
const head: Region = [
  ...rail([[130, 259, 3.2], [123, 211, 3.6], [124, 176, 3.8], [126, 153, 0]]),
  bowedArc(point([126, 153]), pieceStart(crown), 3.5 * unit),
  crown,
  bowedArc(pieceEnd(crown), point([172.5, 158]), -.8 * unit),
  bowedArc(point([172.5, 158]), point([178, 178]), .9 * unit),
  seg(point([178, 178]), point([178, 199])),
  ...rail([[178, 199, 0], [173, 181, 0], [161, 163, -1.7], [156, 165.5, -.6],
    [154.5, 177, -.4], [156, 187, 0], [166, 210, .5], [169.5, 232, .6],
    [169.5, 247, 1], [166.5, 256, 1.2], [158, 263, 1], [145, 264, 1.5], [130, 259, 0]]),
];
const eye = point([156, 134]);
const detailing = [
  disc(eye, 6.1 * unit),
  band([[146, 151], [155, 145], 1.8]),
  band([[166, 148], [147, 169], .9]),
  band([[138, 216], [160, 215], -2]),
  band([[138, 224], [162, 224], -3]),
  band([[139, 233], [162, 234], -2]),
  band([[143, 243], [161, 241], -2]),
];
const paper = [...detailing, ...detailing.map((loop) => loop.map(mirrored))];
const face = [...carve([head, reversedRun(head.map(mirrored))], paper), disc(eye, 2.45 * unit), disc([-eye[0], eye[1]], 2.45 * unit)];
// A pointed tail feather lies along each lower side of the opening, and the
// two points stop short of one another above the ring.
const tail: Region[] = [[
  bowedArc(point([136, 271]), point([176, 297]), -1 * unit),
  bowedArc(point([176, 297]), point([134, 261]), .5 * unit),
  seg(point([134, 261]), point([136, 271])),
]];

export function chuMukaiZuruBuild(c: Builder): void {
  c.group(() => {
    c.precision(2);
    c.fill("frame", circle(C0, R).join(circle(C0, inner)), "evenodd");
    c.fill(motif, toPath(wing, { k: 1 }), "evenodd");
    c.precision(3);
    c.fill(motif, toPath(face, { k: 1 }), "evenodd");
    c.precision(2);
    for (const mirror of [false, true]) c.fill(motif, toPath(tail, { k: 1, mirror }));
  });
}
