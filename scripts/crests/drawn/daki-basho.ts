// たきはせを, frame 8, right page, second row, second cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, carveWhere, disc, inside, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = ([x, y]: V): V => [x - 170, 164 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const curve = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const white = (a: V, m: V, b: V, width: number): Region => {
  const edge = curve(a, m, b);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, width) :
    thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};

export function dakiBashoBuild(c: Builder): void {
  c.precision(3);
  const place = { k: 0.58 };
  const leftBlade: Region = [
    curve([160, 303], [127, 294], [88, 295]),
    curve([88, 295], [62, 275], [40, 248]),
    line([40, 248], [70, 246]),
    curve([70, 246], [44, 241], [22, 228]),
    curve([22, 228], [14, 199], [14, 171]),
    line([14, 171], [61, 174]),
    curve([61, 174], [31, 160], [15, 140]),
    curve([15, 140], [24, 102], [49, 72]),
    line([49, 72], [87, 105]),
    curve([87, 105], [81, 77], [75, 47]),
    curve([75, 47], [116, 27], [170, 18]),
    curve([170, 18], [158, 45], [151, 77]),
    curve([151, 77], [145, 102], [137, 112]),
    line([137, 112], [127, 121]),
    line([127, 121], [141, 120]),
    curve([141, 120], [136, 157], [138, 191]),
    curve([138, 191], [145, 221], [159, 243]),
    line([159, 243], [151, 253]),
    curve([151, 253], [162, 272], [172, 291]),
    curve([172, 291], [169, 298], [160, 303]),
  ];

  // The right middle block starts lower, and its upper block ends sooner.
  const rightBlade: Region = [
    curve([177, 18], [236, 31], [286, 65]),
    curve([286, 65], [280, 89], [268, 110]),
    line([268, 110], [305, 93]),
    curve([305, 93], [325, 123], [327, 157]),
    curve([327, 157], [309, 178], [268, 198]),
    line([268, 198], [326, 196]),
    curve([326, 196], [319, 231], [307, 251]),
    curve([307, 251], [281, 260], [245, 257]),
    line([245, 257], [287, 270]),
    curve([287, 270], [269, 295], [242, 308]),
    curve([242, 308], [202, 301], [175, 294]),
    curve([175, 294], [164, 281], [174, 263]),
    line([174, 263], [197, 217]),
    line([197, 217], [210, 226]),
    curve([210, 226], [207, 211], [202, 199]),
    curve([202, 199], [208, 160], [206, 132]),
    line([206, 132], [231, 146]),
    curve([231, 146], [217, 126], [204, 116]),
    curve([204, 116], [194, 71], [177, 18]),
  ];

  // The ribs are in order from the top down, outside first and then inside.
  const leftRibs: [V, V][] = [
    [[83, 38], [94, 118]], [[93, 32], [101, 103]], [[103, 28], [111, 90]],
    [[112, 24], [118, 78]], [[120, 20], [123, 72]], [[129, 18], [133, 59]],
    [[137, 16], [141, 49]], [[144, 14], [147, 43]], [[151, 13], [153, 37]],
    [[159, 13], [160, 30]], [[164, 12], [165, 23]],
    [[37, 76], [100, 123]], [[30, 86], [91, 134]], [[25, 98], [87, 145]],
    [[20, 110], [84, 158]], [[16, 122], [83, 174]], [[12, 135], [85, 187]],
    [[12, 180], [90, 207]], [[13, 192], [94, 221]], [[16, 206], [100, 234]],
    [[20, 219], [109, 248]], [[30, 232], [115, 253]],
    [[40, 252], [123, 253]], [[44, 262], [134, 264]], [[54, 274], [144, 273]],
    [[64, 286], [152, 282]], [[77, 298], [165, 289]],
    [[142, 44], [166, 43]], [[136, 52], [165, 51]], [[130, 60], [161, 59]],
    [[124, 68], [158, 67]], [[117, 78], [157, 73]], [[111, 87], [154, 82]],
    [[103, 98], [151, 89]], [[98, 108], [150, 94]], [[92, 120], [144, 104]],
    [[88, 130], [144, 121]], [[86, 140], [143, 129]], [[84, 152], [142, 141]],
    [[82, 164], [141, 150]], [[82, 179], [141, 157]], [[83, 193], [141, 168]],
    [[86, 208], [142, 177]], [[90, 224], [142, 186]], [[96, 236], [144, 199]],
    [[104, 249], [148, 207]], [[113, 261], [150, 220]], [[123, 273], [159, 229]],
    [[136, 284], [163, 239]], [[147, 295], [170, 246]],
  ];
  const rightRibs: [V, V][] = [
    [[186, 14], [183, 35]], [[194, 14], [195, 40]], [[202, 14], [206, 45]],
    [[212, 15], [218, 60]], [[223, 19], [225, 69]], [[233, 22], [230, 80]],
    [[244, 25], [238, 92]], [[253, 29], [244, 105]], [[264, 33], [250, 124]],
    [[277, 46], [256, 132]],
    [[306, 96], [247, 137]], [[314, 104], [248, 153]], [[320, 116], [249, 166]],
    [[326, 127], [250, 181]], [[331, 141], [248, 194]], [[333, 155], [245, 208]],
    [[327, 202], [242, 212]], [[326, 214], [238, 224]], [[322, 225], [234, 233]],
    [[317, 237], [225, 244]], [[312, 247], [218, 255]],
    [[287, 278], [219, 253]], [[280, 282], [208, 260]], [[268, 291], [197, 269]],
    [[257, 301], [187, 278]], [[245, 310], [175, 285]],
    [[189, 42], [206, 47]], [[189, 50], [216, 56]], [[192, 60], [223, 68]],
    [[195, 69], [228, 80]], [[196, 78], [232, 91]], [[197, 89], [237, 103]],
    [[201, 100], [240, 119]], [[202, 109], [244, 131]], [[205, 120], [246, 142]],
    [[201, 132], [247, 155]], [[201, 143], [249, 166]], [[201, 155], [248, 178]],
    [[200, 166], [249, 190]], [[199, 177], [245, 201]], [[198, 188], [240, 212]],
    [[197, 198], [235, 223]], [[194, 214], [228, 237]], [[190, 220], [222, 247]],
    [[186, 227], [214, 254]], [[182, 234], [204, 264]], [[178, 241], [196, 273]],
    [[174, 247], [185, 280]], [[170, 255], [173, 289]],
  ];
  const leftRib: [V, V, V][] = [
    [[169, 18], [119, 68], [90, 125]],
    [[90, 125], [75, 184], [94, 228]],
    [[94, 228], [143, 291], [206, 316]],
  ];
  const rightRib: [V, V, V][] = [
    [[178, 18], [229, 70], [247, 126]],
    [[247, 126], [262, 184], [237, 226]],
    [[237, 226], [191, 289], [122, 314]],
  ];
  const band = (run: [V, V, V][], width: number): Region[] => [
    ...run.map(([a, m, b]) => white(a, m, b, width)),
    ...run.slice(1).map(([a]) => disc(at(a), width / 2)),
  ];
  const bladeInk = (blade: Region, ribs: [V, V][], spine: [V, V, V][], outsideCount: number, right: boolean): Region[] => {
    const top = spine[0][0];
    const foot = spine[spine.length - 1][2];
    const limit = right ? 342 : 2;
    const outside: Region = [
      ...spine.map(([a, m, b]) => curve(a, m, b)),
      line(foot, [limit, foot[1]]),
      line([limit, foot[1]], [limit, top[1]]),
      line([limit, top[1]], top),
    ];
    const cuts = ribs.flatMap(([a, b], index) => {
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const dx = (b[0] - a[0]) * 8 / length;
      const dy = (b[1] - a[1]) * 8 / length;
      const stripe = thickSeg(at([a[0] - dx, a[1] - dy]), at([b[0] + dx, b[1] + dy]), 3.5);
      return carveWhere([...stripe, ...outside], (p) => inside(stripe, p) && inside(outside, p) === (index < outsideCount));
    });
    return carve([blade], [...cuts, ...band(spine, 12)]);
  };
  const unite = (pieces: Region[]): Region[] => carve(pieces, []);

  layerParts(c, () => {
    fillPart(c, "basho-leaf", bladeInk(rightBlade, rightRibs, rightRib, 26, true), place);
    fillPart(c, "basho-leaf", bladeInk(leftBlade, leftRibs, leftRib, 27, false), place, 1.6);
    fillPart(c, "basho-leaf", carve(unite(band(leftRib, 7)), band(rightRib, 12)), place);
    fillPart(c, "basho-leaf", unite(band(rightRib, 7)), place);
  }, true);
}
