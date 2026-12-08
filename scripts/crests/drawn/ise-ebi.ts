// 伊勢えび, frame 43, right page, third row, first cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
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

  // The antennae curve around the open field at the left. Their different lengths are retained.
  const antennae = [
    inkLine([175, 13], [94, 56], [43, 110], 6),
    inkLine([43, 110], [26, 176], [45, 238], 6),
    inkLine([45, 238], [81, 279], [134, 294], 6),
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
    curve([128, 42], [155, 16], [184, 12]),
    curve([184, 12], [229, 9], [265, 28]),
    curve([265, 28], [284, 41], [284, 66]),
    curve([284, 66], [268, 94], [237, 107]),
    curve([237, 107], [210, 111], [189, 95]),
    line([189, 95], [167, 92]), line([167, 92], [171, 81]), line([171, 81], [150, 85]),
    line([150, 85], [155, 73]), line([155, 73], [135, 74]),
    curve([135, 74], [123, 60], [128, 42]),
  ];
  const spots: [number, number, number][] = [
    [146, 34, 3.4], [164, 24.6, 4], [180, 30, 3.7], [197, 24, 3.8], [208, 34, 3.5],
    [230, 31, 4.1], [245, 41, 4.3], [259, 44, 3.8], [270, 56, 3.4],
    [145, 49, 3.3], [166, 43.6, 3.3], [181, 51, 4.3], [207, 53, 4], [225, 58, 3.6],
    [245, 64, 3.2], [263, 77, 3.4], [158, 65, 3.3], [185, 68, 3.5],
    [208, 69, 3.9], [226, 79, 3.4], [244, 88.65, 3.5], [216, 93, 4],
  ];
  const eye = disc(at([145, 67]), 6.4);
  const headMarks = spots.map(([x, y, r]) => thickSeg(at([x - r, y - r / 2]), at([x + r, y + r / 2]), r));
  const cutHead = carve([head], [eye, ...headMarks]);

  // Each shell segment follows its own bend, with rounded lines inset from the larger outline.
  const shells: { a: V; b: V; c: V; d: V; outer: V; inner: V; marks: [V, V][] }[] = [
    { a: [287, 60], b: [310, 103], c: [307, 153], d: [245, 155], outer: [315, 133], inner: [239, 121],
      marks: [[[267, 108], [274, 140]], [[277, 103], [286, 140]], [[288, 99], [297, 132]], [[299, 102], [304, 121]], [[253, 113], [260, 140]]] },
    { a: [314, 110], b: [332, 151], c: [320, 207], d: [254, 198], outer: [338, 179], inner: [246, 167],
      marks: [[[258, 170], [270, 192]], [[271, 165], [284, 195]], [[284, 166], [295, 194]], [[300, 165], [307, 186]], [[313, 159], [318, 176]]] },
    { a: [320, 171], b: [328, 203], c: [298, 250], d: [245, 239], outer: [316, 229], inner: [243, 216],
      marks: [[[251, 207], [254, 231]], [[267, 209], [271, 239]], [[282, 211], [285, 240]], [[296, 211], [295, 230]], [[309, 206], [306, 223]]] },
    { a: [306, 221], b: [304, 255], c: [267, 282], d: [223, 250], outer: [290, 272], inner: [224, 231],
      marks: [[[235, 237], [233, 258]], [[249, 239], [248, 263]], [[263, 244], [261, 270]], [[278, 247], [276, 270]], [[290, 243], [287, 259]]] },
    { a: [274, 260], b: [275, 286], c: [234, 304], d: [211, 275], outer: [255, 302], inner: [216, 253],
      marks: [[[222, 268], [224, 287]], [[235, 272], [238, 294]], [[246, 275], [252, 294]], [[261, 278], [263, 290]]] },
  ];
  const cutShells = shells.map(({ a, b, c, d, outer, inner, marks }) => {
    const shell: Region = [
      curve(a, [b[0] - 3, a[1] + 20], b), curve(b, outer, c),
      curve(c, [(c[0] + d[0]) / 2, c[1] + 10], d), curve(d, inner, a),
    ];
    const ribs = marks.map(([start, end]) => thickSeg(at(start), at(end), 3.8));
    return carve([shell], ribs);
  });

  // The legs curl into the open centre, inside the much longer feelers.
  const legs = [
    inkLine([195, 102], [168, 118], [155, 154], 6),
    inkLine([215, 106], [181, 124], [178, 159], 6),
    inkLine([228, 110], [203, 130], [197, 158], 6),
    inkLine([246, 155], [234, 156], [226, 170], 5),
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
    curve([130, 272], [128, 290], [146, 300]),
    curve([146, 300], [168, 313], [195, 315]),
    curve([195, 315], [224, 308], [234, 290]),
    curve([234, 290], [220, 269], [219, 250]),
    curve([219, 250], [222, 229], [229, 218]),
    curve([229, 218], [225, 208], [216, 205]),
  ];
  const tailRibs: [V, V, V][] = [
    [[164, 221], [183, 220], [211, 224]],
    [[153, 237], [180, 233], [213, 237]],
    [[145, 251], [177, 246], [212, 249]],
    [[139, 264], [176, 259], [213, 259]],
    [[139, 278], [173, 273], [214, 270]],
    [[150, 291], [183, 285], [220, 282]],
    [[171, 303], [198, 299], [224, 291]],
  ];
  const cutTail = carve([tail], tailRibs.map(([a, m, b]) => inkLine(a, m, b, 5)));
  c.group(() => {
    layerParts(c, () => {
      for (const shell of cutShells.slice().reverse()) {
        fillPart(c, "spiny-lobster", shell, place, 2);
      }
      fillPart(c, "spiny-lobster", cutHead, place, 2);
      fillPart(c, "spiny-lobster", cutTail, place, 2);
    }, true);
  });
  fill([reversedRun(disc(at([145, 67]), 2.7))]);
}
