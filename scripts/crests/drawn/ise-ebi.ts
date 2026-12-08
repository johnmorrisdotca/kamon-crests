// 伊勢えび, frame 43, right page, third row, first cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = ([x, y]: V): V => [x - 179, 161 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const curve = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const inkLine = (a: V, m: V, b: V, width: number): Region => {
  const edge = curve(a, m, b);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, width) :
    thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};

export function iseEbiBuild(c: Builder): void {
  c.precision(4);
  const place = { k: 0.582 };
  const fill = (loops: Region[]): void => c.fill("spiny-lobster", toPath(loops, place), "evenodd");

  // The two edges of the outer feeler share the print's long circular sweep.
  const feelerCentre = at([169, 159]);
  c.group(() => {
    for (const radius of [146, 140.5]) {
      fill([reversedRun(thickArc(feelerCentre, radius, 3.2, 96 * DEG, 261 * DEG))]);
    }
  });

  // The shorter feelers keep their different lengths inside the outer pair.
  const antennae = [
    inkLine([154, 36], [103, 76], [72, 143], 8),
    inkLine([72, 143], [65, 197], [79, 246], 8),
    inkLine([164, 70], [107, 122], [102, 194], 7),
    inkLine([102, 194], [114, 228], [137, 251], 7),
    inkLine([155, 53], [98, 99], [82, 168], 5.5),
    inkLine([82, 168], [87, 229], [110, 274], 5.5),
  ];
  c.group(() => {
    for (const edge of antennae) fill([reversedRun(edge)]);
  });

  const head: Region = [
    line([131, 44], [145, 35]), line([145, 35], [130, 34]),
    line([130, 34], [147, 27]), line([147, 27], [131, 25]),
    line([131, 25], [149, 18]), line([149, 18], [142, 13]),
    curve([142, 13], [163, 9], [184, 12]),
    curve([184, 12], [229, 9], [265, 28]),
    curve([265, 28], [284, 41], [284, 66]),
    curve([284, 66], [268, 94], [237, 107]),
    curve([237, 107], [210, 111], [189, 95]),
    line([189, 95], [165, 98]), line([165, 98], [175, 89]),
    line([175, 89], [154, 91]), line([154, 91], [166, 80]),
    line([166, 80], [143, 83]), line([143, 83], [154, 72]),
    line([154, 72], [134, 76]), line([134, 76], [143, 65]),
    line([143, 65], [128, 65]), line([128, 65], [141, 55]),
    line([141, 55], [128, 56]), line([128, 56], [142, 47]),
    line([142, 47], [131, 44]),
  ];
  const spots: [x: number, y: number, halfLength: number, rise: number][] = [
    [146, 34, 3.4, 0.8], [164, 24, 4, 1.5], [180, 30, 3.7, 1.7],
    [197, 24, 3.8, 2.2], [208, 34, 3.5, 2.4], [230, 31, 4.1, 2.9],
    [245, 41, 4.3, 3.0], [259, 44, 3.8, 2.7], [270, 56, 3.4, 2.2],
    [145, 49, 3.3, 0.7], [166, 43, 3.3, 1.3], [181, 51, 4.3, 1.9],
    [207, 53, 4, 3.1], [225, 58, 3.6, 2.6], [245, 64, 3.2, 2.7],
    [263, 77, 3.4, 2.3], [158, 65, 3.3, 1.5], [185, 68, 3.5, 1.3],
    [208, 69, 3.9, 2.3], [226, 79, 3.4, 3.0], [244, 88, 3.5, 2.8],
    [216, 93, 4, 2.4],
  ];
  const eye = disc(at([145, 67]), 6.4);
  const headMarks = spots.map(([x, y, r, rise]) => thickSeg(at([x - r, y - rise]), at([x + r, y + rise]), r));
  const hatch: [V, V, V, number][] = [
    [[152, 19], [157, 20], [165, 22], 3],
    [[152, 30], [166, 28], [172, 33], 3.2],
    [[146, 38], [159, 36], [171, 41], 3.3],
    [[149, 50], [161, 47], [174, 52], 3.4],
    [[155, 58], [169, 56], [185, 61], 3.5],
    [[165, 71], [180, 66], [199, 68], 3.5],
    [[171, 83], [187, 75], [204, 79], 3.6],
    [[187, 91], [202, 84], [214, 85], 3.4],
    [[216, 61], [229, 71], [238, 87], 3.8],
    [[229, 26], [236, 33], [238, 39], 3.4],
    [[252, 49], [259, 53], [266, 60], 3.4],
    [[254, 74], [265, 80], [270, 85], 3.6],
  ];
  const cutHead = carve([head], [eye, ...headMarks, ...hatch.map(([a, m, b, w]) => inkLine(a, m, b, w))]);

  // Each shell segment follows its own bend, with rounded lines inset from the larger outline.
  const shells: { a: V; b: V; c: V; d: V; outer: V; inner: V; scallops: [V, V, V][]; marks: [V, V][] }[] = [
    { a: [287, 60], b: [310, 103], c: [307, 153], d: [245, 155], outer: [315, 133], inner: [239, 121], scallops: [[[307, 153], [296, 166], [285, 169]], [[285, 169], [271, 163], [260, 165]], [[260, 165], [249, 163], [245, 155]]],
      marks: [[[267, 108], [274, 140]], [[277, 103], [286, 140]], [[288, 99], [297, 132]], [[299, 102], [304, 121]], [[253, 113], [260, 140]]] },
    { a: [314, 110], b: [332, 151], c: [320, 207], d: [254, 198], outer: [338, 179], inner: [246, 167], scallops: [[[320, 207], [308, 224], [293, 221]], [[293, 221], [280, 217], [274, 203]], [[274, 203], [264, 207], [254, 198]]],
      marks: [[[254, 170], [263, 184]], [[266, 170], [274, 194]], [[277, 173], [284, 198]],
        [[290, 171], [290, 202]], [[306, 166], [299, 195]], [[319, 164], [311, 190]]] },
    { a: [320, 171], b: [328, 203], c: [298, 250], d: [245, 239], outer: [316, 229], inner: [243, 216], scallops: [[[298, 250], [290, 260], [277, 258]], [[277, 258], [269, 267], [257, 263]], [[257, 263], [249, 257], [245, 239]]],
      marks: [[[248, 208], [251, 229]], [[257, 212], [262, 237]], [[268, 215], [272, 241]],
        [[284, 215], [282, 242]], [[299, 214], [291, 239]], [[311, 210], [304, 229]]] },
    { a: [306, 221], b: [304, 255], c: [267, 282], d: [223, 250], outer: [290, 272], inner: [224, 231], scallops: [[[267, 282], [258, 289], [247, 285]], [[247, 285], [232, 283], [227, 273]], [[227, 273], [219, 262], [223, 250]]],
      marks: [[[233, 244], [229, 264]], [[242, 247], [235, 273]], [[253, 250], [244, 278]],
        [[263, 253], [253, 280]], [[276, 252], [265, 279]], [[287, 249], [278, 273]]] },
    { a: [274, 260], b: [275, 286], c: [234, 304], d: [211, 275], outer: [255, 302], inner: [216, 253], scallops: [[[234, 304], [222, 307], [214, 297]], [[214, 297], [209, 286], [211, 275]]],
      marks: [[[220, 275], [215, 289]], [[227, 280], [221, 296]], [[237, 282], [230, 298]],
        [[247, 283], [240, 301]], [[258, 283], [249, 298]]] },
  ];
  const cutShells = shells.map(({ a, b, c, d, outer, inner, scallops, marks }, index) => {
    const shell: Region = [
      curve(a, [b[0] - 3, a[1] + 20], b), curve(b, outer, c),
      ...scallops.map(([start, middle, end]) => curve(start, middle, end)), curve(d, inner, a),
    ];
    const ribs = marks.map(([start, end]) => {
      if (index === 0) return thickSeg(at(start), at(end), 3.8);
      const middle: V = [(start[0] + end[0]) / 2 + 2.8, (start[1] + end[1]) / 2];
      return inkLine(start, middle, end, 3.8);
    });
    return carve([shell], ribs);
  });

  // The legs curl into the open centre, inside the much longer feelers.
  const legs = [
    inkLine([195, 102], [168, 118], [155, 154], 6),
    inkLine([215, 106], [181, 124], [178, 159], 6),
    inkLine([228, 110], [203, 130], [197, 158], 6),
    inkLine([246, 155], [234, 156], [226, 169], 5),
    inkLine([245, 168], [232, 168], [223, 182], 5),
    inkLine([242, 181], [230, 178], [221, 193], 5),
    inkLine([238, 192], [226, 188], [216, 200], 5),
  ];
  c.group(() => {
    for (const leg of legs) fill([reversedRun(leg)]);
  });

  const tail: Region = [
    curve([216, 205], [181, 200], [163, 209]),
    curve([163, 209], [157, 222], [146, 235]),
    curve([146, 235], [134, 248], [130, 272]),
    curve([130, 272], [119, 289], [129, 296]),
    curve([129, 296], [140, 301], [147, 299]),
    curve([147, 299], [140, 310], [165, 314]),
    curve([165, 314], [174, 320], [195, 320]),
    curve([195, 320], [223, 315], [234, 290]),
    curve([234, 290], [220, 269], [219, 250]),
    curve([219, 250], [222, 229], [229, 218]),
    curve([229, 218], [225, 208], [216, 205]),
  ];
  const tailRibs: [V, V, V][] = [
    [[164, 221], [183, 220], [211, 224]],
    [[153, 237], [180, 233], [213, 237]],
    [[145, 249], [176, 241], [212, 249]],
    [[141, 263], [175, 253], [213, 259]],
    [[135, 277], [172, 268], [215, 267]],
    [[144, 287], [180, 280], [219, 273]],
    [[153, 295], [184, 291], [219, 279]],
    [[169, 305], [198, 297], [222, 286]],
    [[190, 314], [208, 305], [226, 291]],
  ];
  const cutTail = carve([tail], tailRibs.map(([a, m, b]) => inkLine(a, m, b, 5)));
  layerParts(c, () => {
    for (const shell of cutShells.slice().reverse()) {
      fillPart(c, "spiny-lobster", shell, place, 2);
    }
    fillPart(c, "spiny-lobster", cutHead, place, 2);
    fillPart(c, "spiny-lobster", cutTail, place, 2);
  }, true);
  fill([reversedRun(disc(at([145, 67]), 2.7))]);
}
