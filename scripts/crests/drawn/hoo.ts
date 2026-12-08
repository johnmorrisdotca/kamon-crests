// 鳳凰, frame 10, left page, first row, first cell from the right.
// The paired tall plumes are set out about x = 171 in the native crop.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 171, 155 - y];
const rule = (a: V, b: V): Piece => seg(at(a), at(b));

const curve = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const white = (a: V, m: V, b: V, w: number): Region => {
  const edge = curve(a, m, b);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, w) :
    thickArc(edge.c, edge.r, w, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};

const mirror = (loop: Region): Region => reversedRun(loop.map(mirrored));

export function hooBuild(c: Builder): void {
  c.precision(3);
  const place = { k: 0.61 };
  const fill = (loops: Region[]): void => c.fill("phoenix", toPath(loops, place), "evenodd");

  // The two upright trains of four long plumes. The ends rise by different amounts.
  const trains: [V, V, V, V][] = [
    [[152, 17], [46, 72], [34, 194], [52, 97]],
    [[140, 38], [62, 83], [51, 194], [77, 103]],
    [[137, 61], [81, 101], [70, 195], [97, 117]],
    [[131, 80], [99, 116], [91, 194], [112, 132]],
  ];
  const plumes = trains.map(([tip, outside, foot, inside]) => {
    const plume = [curve(tip, inside, foot), curve(foot, outside, tip)];
    const ribAt: V = [(outside[0] + inside[0]) / 2, (outside[1] + inside[1]) / 2];
    const rib = white([tip[0] - 17, tip[1] + 8], ribAt, [foot[0] + 5, foot[1] - 6], 2.6);
    const ribs: Region[] = [rib];
    for (const fraction of [0.34, 0.47, 0.60, 0.73, 0.86]) {
      const centre: V = [tip[0] + fraction * (foot[0] - tip[0]), tip[1] + fraction * (foot[1] - tip[1])];
      const stem: V = [(centre[0] + ribAt[0]) / 2, (centre[1] + ribAt[1]) / 2 + (fraction - 0.6) * 38];
      ribs.push(thickSeg(at([stem[0] - 9, stem[1] + 7]), at([stem[0] + 4, stem[1] - 4]), 2.1));
    }

    return carve([plume], ribs).map(reversedRun);
  });
  c.group(() => {
    for (const plume of plumes) fill(plume.map(mirror));
    for (const plume of plumes) fill(plume);
  });

  // The lower fans differ: the left feathers have level flattened tips, and the right sweep up.
  const leftEnds: V[] = [[35, 201], [45, 215], [54, 229], [61, 242], [73, 255], [88, 269], [101, 282], [121, 294]];
  c.group(() => {
    for (const [index, tip] of leftEnds.entries()) {
      const root: V = [146 + index * 4, 204 + index * 11];
      const upper: V = [(root[0] + tip[0]) / 2, tip[1] - 3];
      const lower: V = [(root[0] + tip[0]) / 2, tip[1] + 9];
      fill([[curve(tip, upper, root), curve(root, lower, tip)]]);
    }
  });
  const rightEnds: V[] = [[308, 197], [303, 214], [294, 229], [283, 245], [271, 261], [256, 275], [242, 285], [224, 292]];
  c.group(() => {
    for (const [index, tip] of rightEnds.entries()) {
      const root: V = [218 - index * 3, 221 + index * 10];
      const upper: V = [(root[0] + tip[0]) / 2, tip[1] + 8];
      const lower: V = [(root[0] + tip[0]) / 2, tip[1] + 20];
      const feather = [curve(tip, lower, root), curve(root, upper, tip)];
      const rib = white([tip[0] - 10, tip[1] + 6], [upper[0], upper[1] + 5], [root[0] + 11, root[1] + 2], 2.4);
      fill(carve([feather], [rib]).map(reversedRun));
    }
  });

  // Shorter shoulder feathers curl under the head and cover the long flight feathers.
  const coverts: [V, V, V, V][] = [
    [[111, 178], [119, 170], [130, 169], [121, 181]],
    [[109, 189], [117, 181], [133, 178], [123, 189]],
    [[107, 200], [118, 190], [135, 186], [123, 201]],
    [[110, 212], [119, 204], [138, 199], [127, 211]],
    [[116, 224], [124, 216], [139, 210], [131, 224]],
    [[122, 234], [129, 228], [142, 222], [138, 232]],
    [[219, 192], [246, 186], [265, 169], [242, 193]],
    [[211, 205], [243, 198], [276, 181], [246, 206]],
    [[213, 218], [244, 210], [272, 198], [247, 218]],
    [[209, 231], [238, 223], [268, 215], [245, 230]],
    [[210, 245], [227, 233], [251, 234], [235, 246]],
    [[205, 257], [225, 245], [243, 250], [229, 257]],
    [[212, 270], [225, 262], [239, 265], [230, 273]],
  ];
  c.group(() => {
    for (const [tip, upper, root, lower] of coverts) {
      const feather = [curve(tip, upper, root), curve(root, lower, tip)];
      fill([tip[0] < 171 ? feather : reversedRun(feather)]);
    }
  });

  // The upright comb arches over the head from the left and closes beside the brow.
  const comb: Region = [
    curve([125, 149], [108, 131], [114, 114]),
    curve([114, 114], [118, 104], [126, 102]),
    curve([126, 102], [132, 88], [144, 91]),
    curve([144, 91], [156, 87], [168, 89]),
    curve([168, 89], [178, 90], [182, 99]),
    curve([182, 99], [191, 107], [195, 117]),
    curve([195, 117], [206, 128], [209, 151]),
    curve([209, 151], [189, 135], [172, 131]),
    curve([172, 131], [146, 143], [125, 149]),
  ];
  const teeth: Region[] = [
    white([116, 112], [123, 133], [137, 142], 3.7),
    white([128, 102], [137, 125], [149, 136], 3.7),
    white([144, 94], [149, 114], [159, 129], 3.7),
    white([166, 90], [160, 111], [163, 128], 3.7),
    white([182, 102], [174, 115], [172, 130], 3.7),
    white([194, 116], [185, 123], [181, 135], 3.7),
    white([203, 132], [194, 136], [191, 143], 3.7),
  ];
  fill(carve([comb], teeth).map(reversedRun));

  // The head turns right over the breast, with a curled brow and a long narrow beak.
  const head: Region = [
    curve([125, 151], [141, 137], [164, 131]),
    curve([164, 131], [180, 137], [192, 150]),
    curve([192, 150], [205, 166], [225, 166]),
    curve([225, 166], [235, 162], [243, 160]),
    curve([243, 160], [235, 172], [221, 176]),
    curve([221, 176], [204, 173], [193, 173]),
    curve([193, 173], [214, 180], [237, 177]),
    curve([237, 177], [223, 189], [206, 194]),
    curve([206, 194], [203, 208], [195, 213]),
    curve([195, 213], [192, 235], [198, 253]),
    curve([198, 253], [206, 272], [220, 288]),
    curve([220, 288], [193, 297], [167, 288]),
    curve([167, 288], [147, 278], [139, 260]),
    curve([139, 260], [135, 239], [140, 211]),
    curve([140, 211], [142, 197], [144, 180]),
    curve([144, 180], [139, 166], [128, 159]),
    rule([128, 159], [119, 156]), rule([119, 156], [125, 151]),
  ];
  const neckCuts: Region[] = [];
  for (const [row, spots] of [
    [0, [[148, 206], [155, 209], [162, 209], [169, 208], [176, 207], [183, 207], [191, 204]]],
    [1, [[145, 237], [152, 239], [159, 239], [175, 237], [182, 234], [189, 230]]],
    [2, [[146, 256], [154, 258], [163, 258], [171, 257], [180, 254], [188, 251]]],
    [3, [[155, 270], [164, 273], [173, 274], [181, 273], [190, 270], [197, 268]]],
    [4, [[174, 284], [183, 286], [191, 285], [201, 284], [209, 282]]],
  ] as [number, V[]][]) {
    for (const [x, y] of spots) neckCuts.push(thickSeg(at([x - row, y - 4]), at([x + row, y + 4]), 3));
  }
  const headCuts = [
    disc(at([183, 172]), 9.2),
    white([158, 142], [166, 143], [175, 149], 3.8),
    white([145, 173], [158, 181], [171, 188], 4.2),
    white([193, 180], [201, 185], [207, 188], 2.8),
    white([192, 187], [198, 192], [203, 194], 2.8),
    ...neckCuts,
  ];
  const body = carve([head], headCuts).map(reversedRun);
  fill(body);
  fill([reversedRun(disc(at([183, 172]), 5.2))]);
  fill([reversedRun(disc(at([204, 156]), 9)), reversedRun(disc(at([204, 156]), 5.1))]);
}
