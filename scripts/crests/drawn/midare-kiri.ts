// 乱れ桐 from frame 38, right page, fourth cell from the right in the third row.
// The placement marks are in pixels, with y down on the crop.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carve, disc, lineCircle, nearest, thickArc, thickSeg, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const SCALE = .51;
const point = ([x, y]: V): V => [(x - 166) * SCALE, (158 - y) * SCALE];
const edge = (from: V, to: V, bow: number) => bowedArc(point(from), point(to), SCALE * bow);
const outline = (marks: [V, number][]): Region => marks.map(([from, bow], i) => edge(from, marks[(i + 1) % marks.length][0], bow));

const band = (arc: Piece, width: number): Region => arc.t === "A"
  ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1)
  : thickSeg(arc.a, arc.b, width);
const opening = (from: V, to: V, bow: number, width = 2): Region => band(edge(from, to, bow), width);
const spineCut = (spine: Piece, from: V, to: V, bow: number): Region => {
  const near = point(from);
  if (spine.t !== "A") throw new Error("Paulownia midrib must be an arc");
  const start = nearest(lineCircle([-96, near[1]], [96, near[1]], spine.c, spine.r), near);
  return band(bowedArc(start, point(to), bow * SCALE), 2);
};

const left = outline([
  [[113, 169], 5], [[146, 184], 8], [[153, 229], 12], [[123, 259], 9],
  [[57, 272], 5], [[33, 271], 8], [[43, 225], 6], [[57, 201], 4], [[84, 184], 2],
]);
const leftSpine = edge([113, 182], [43, 262], 6);
const leftLines = [
  band(leftSpine, 2.4),
  spineCut(leftSpine, [109, 188], [63, 214], 9),
  spineCut(leftSpine, [100, 210], [53, 234], 6),
  spineCut(leftSpine, [79, 231], [49, 250], 3),
  spineCut(leftSpine, [107, 209], [94, 259], 9),
  spineCut(leftSpine, [82, 239], [69, 267], 5),
];

const right = outline([
  [[180, 157], 8], [[227, 137], 7], [[272, 134], 4], [[309, 135], 4],
  [[307, 163], 7], [[289, 177], 6], [[274, 199], 6],
  [[241, 207], 7], [[210, 184], 5],
]);
const rightLines = [
  opening([187, 158], [290, 165], -7, 2.4),
  opening([210, 164], [241, 144], 3),
  opening([237, 166], [266, 148], 4),
  opening([263, 166], [288, 151], 3),
  opening([240, 169], [275, 188], 6),
  opening([223, 168], [253, 199], 7),
];

const front = outline([
  [[155, 162], 4], [[186, 163], 7], [[224, 176], 6], [[241, 207], 6],
  [[240, 247], 3], [[228, 280], 7], [[197, 273], 5], [[176, 279], 6],
  [[142, 264], 7], [[117, 231], -4], [[112, 202], 5], [[120, 175], 9],
]);
const upperSpine = edge([157, 166], [177, 213], 1.5);
const lowerSpine = edge([177, 213], [219, 278], -5);
const frontLines = [
  band(upperSpine, 2.6), band(lowerSpine, 2.6), disc(point([177, 213]), 1.3),
  spineCut(upperSpine, [164, 181], [150, 229], -9),
  spineCut(upperSpine, [177, 205], [168, 252], -7),
  spineCut(lowerSpine, [185, 232], [188, 267], -5),
  spineCut(upperSpine, [169, 185], [213, 203], 5),
  spineCut(upperSpine, [180, 210], [220, 226], 4),
  spineCut(lowerSpine, [195, 238], [224, 250], 3),
  opening([136, 174], [126, 214], -7),
];

function lobedBud(foot: V, end: V, width = .31): Region {
  const start = point(foot);
  const tip = point(end);
  const along = vsub(tip, start);
  const length = vdist(tip, start);
  const radius = Math.min(3, width * length);
  const shape = vmul(vunit([-along[1], along[0]]), radius);
  const shoulder = vadd(start, vmul(along, 1 - radius / length));
  const a = vadd(shoulder, shape);
  const b = vsub(shoulder, shape);
  return [bowedArc(start, a, .7), arcTo({ c: shoulder, r: radius }, a, b, false), bowedArc(b, start, .7)];
}

export function midareKiriBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const mainRows: [V, V, V, V][] = [
    [[148, 44], [128, 39], [156, 44], [170, 37]],
    [[146, 58], [125, 60], [155, 58], [171, 51]],
    [[146, 73], [121, 75], [155, 72], [170, 68]],
    [[143, 88], [118, 89], [153, 87], [169, 86]],
    [[142, 103], [113, 104], [152, 101], [169, 103]],
    [[141, 118], [111, 122], [151, 117], [170, 118]],
    [[141, 134], [111, 137], [151, 132], [173, 135]],
    [[147, 150], [117, 153], [156, 149], [179, 151]],
  ];
  const sideBuds: [V, V][] = [
    [[27, 116], [16, 114]], [[41, 129], [17, 131]], [[55, 140], [29, 144]],
    [[70, 149], [46, 156]], [[86, 157], [63, 169]], [[101, 168], [83, 176]],
    [[30, 114], [17, 92]], [[41, 119], [47, 111]], [[55, 127], [62, 118]],
    [[68, 136], [77, 123]], [[82, 144], [93, 132]], [[97, 154], [111, 143]],
    [[190, 145], [181, 131]], [[202, 138], [190, 115]], [[213, 133], [218, 111]], [[226, 129], [243, 124]],
    [[256, 208], [275, 200]], [[266, 222], [288, 216]], [[278, 229], [306, 238]], [[269, 230], [279, 251]], [[256, 220], [258, 238]],
  ];
  const staff = edge([151, 35], [159, 166], -12);
  if (staff.t !== "A") throw new Error("Paulownia spike must be an arc");
  const flank = ([x, y]: V, side: number): V => {
    const near = point([x, y]);
    const [centre] = nearest(lineCircle([-96, near[1]], [96, near[1]], staff.c, staff.r), near);
    return [166 + centre / SCALE + 5.8 * side, y];
  };
  const upright = mainRows.flatMap(([a, b, d, e]) => [lobedBud(flank(a, -1), b), lobedBud(flank(d, 1), e)]);
  c.group(() => layerParts(c, () => {
    fillPart(c, "paulownia", carve([
      ...upright, ...sideBuds.map(([a, b]) => lobedBud(a, b, .24)),
      disc(point([151, 27]), 7),
      thickArc(staff.c, staff.r, 4, staff.a0, staff.a1),
      opening([26, 111], [118, 169], -5, 3.5),
      opening([181, 160], [226, 127], 6, 3),
      opening([244, 204], [287, 235], -4, 3),
    ], []), { k: 1 });
    fillPart(c, "paulownia", carve([left, lobedBud([50, 267], [14, 272], .12)], leftLines), { k: 1 }, 1.5);
    fillPart(c, "paulownia", carve([right, lobedBud([289, 137], [323, 125], .11)], rightLines), { k: 1 }, 1.5);
    fillPart(c, "paulownia", carve([front, lobedBud([195, 273], [246, 302], .13)], frontLines), { k: 1 }, 2);
  }, true));
}
