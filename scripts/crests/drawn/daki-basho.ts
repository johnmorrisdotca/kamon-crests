// たきはせを, frame 8, right page, second row, second cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, mirrored, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = ([x, y]: V): V => [x - 171, 165 - y];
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
  const blade: Region = [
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

  const midrib = [
    white([166, 25], [123, 65], [94, 115], 8),
    white([94, 115], [80, 153], [83, 197], 8),
    white([83, 197], [109, 257], [164, 300], 8),
  ];
  const ribs: [V, V][] = [
    [[154, 21], [151, 55]], [[142, 22], [138, 64]], [[130, 25], [125, 78]],
    [[117, 27], [116, 89]], [[106, 30], [105, 102]], [[94, 35], [93, 107]],
    [[84, 42], [85, 114]],
    [[48, 80], [99, 118]], [[40, 90], [94, 128]], [[34, 102], [90, 140]],
    [[28, 115], [87, 154]], [[23, 128], [83, 167]], [[17, 140], [82, 178]],
    [[14, 175], [86, 194]], [[16, 187], [89, 206]], [[18, 201], [94, 219]],
    [[21, 214], [102, 234]], [[25, 227], [111, 247]],
    [[47, 253], [121, 257]], [[53, 265], [131, 269]], [[64, 277], [144, 281]], [[78, 287], [148, 290]],
    [[116, 86], [152, 62]], [[105, 102], [147, 81]], [[97, 118], [141, 101]],
    [[89, 134], [138, 124]], [[86, 145], [139, 136]], [[84, 157], [139, 148]],
    [[83, 168], [137, 160]], [[83, 179], [137, 173]], [[85, 191], [138, 183]],
    [[91, 205], [140, 196]], [[96, 217], [144, 209]], [[104, 232], [149, 223]],
    [[111, 244], [155, 236]], [[119, 256], [156, 249]], [[130, 268], [162, 263]], [[142, 280], [169, 277]],
  ];
  const cuts = ribs.map(([a, b]) => thickSeg(at(a), at(b), 3.6));
  const leaves = carve([blade], [...midrib, ...cuts]);
  const stalk = [thickSeg(at([137, 289]), at([185, 309]), 7)];
  const reflectedStalk = stalk.map((loop) => reversedRun(loop.map(mirrored)));
  c.fill("basho-leaf", toPath(reflectedStalk, place), "evenodd");
  c.fill("basho-leaf", toPath(stalk.map(reversedRun), place), "evenodd");
  layerParts(c, () => {
    fillPart(c, "basho-leaf", leaves, { ...place, mirror: true });
    fillPart(c, "basho-leaf", leaves, place, 1.6);
  }, true);
}
