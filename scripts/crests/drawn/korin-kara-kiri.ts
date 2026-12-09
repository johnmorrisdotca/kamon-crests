// 光琳唐桐 from frame 38, left page, first cell on the bottom row at the left edge.
// The marks below are pixels on the cell crop, with y down. The cell has three separately cut branches.
import type { Builder } from "../../construct/builder.ts";
import { angleOf, bowedArc, carve, disc, onCircle, thickArc, thickSeg, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const SCALE = .51;
const point = ([x, y]: V): V => [(x - 170) * SCALE, (172 - y) * SCALE];
const outline = (marks: [V, number][]): Region => marks.map(([from, bow], i) =>
  bowedArc(point(from), point(marks[(i + 1) % marks.length][0]), bow * SCALE));

const leftLeaf = outline([
  [[96, 139], 5], [[150, 156], 9], [[158, 218], 15],
  [[121, 251], 2], [[84, 256], 4], [[51, 257], 7], [[33, 235], 6],
  [[52, 199], 4], [[65, 162], 5],
]);
const leftHole = outline([
  [[90, 187], 5], [[119, 185], 10], [[121, 207], 5],
  [[91, 222], 14], [[77, 208], 5],
]);
const middleLeaf = outline([
  [[155, 154], 3], [[193, 164], 5], [[227, 161], 10], [[246, 181], -3],
  [[248, 214], 11], [[239, 248], 5], [[220, 276], 4], [[184, 295], 3],
  [[147, 278], 7], [[124, 247], 1], [[124, 216], -3], [[124, 174], 7],
]);
const middleHole = outline([
  [[164, 209], 4], [[190, 207], 12], [[194, 226], 2], [[178, 248], 9],
]);
const rightLeaf = outline([
  [[285, 130], 13], [[318, 146], 8], [[326, 165], -2], [[320, 192], 8],
  [[327, 225], 10], [[310, 245], 3], [[271, 241], 5], [[240, 224], 8], [[235, 163], 7],
]);
const rightHole = outline([
  [[277, 171], 8], [[285, 190], -2], [[293, 207], 8], [[279, 211], 2],
  [[268, 197], 11], [[257, 190], 5],
]);
const leftTail = outline([[[49, 252], -5], [[15, 258], -3], [[18, 265], -2], [[47, 261], -2]]);
const middleTail = outline([[[188, 287], -3], [[156, 304], -2], [[157, 309], -2], [[186, 298], -2]]);
const rightTail = outline([[[315, 235], 2], [[327, 247], 3], [[324, 271], 3], [[318, 268], 2]]);

const narrowLeaf = (base: V, tip: V, fraction: number): Region => {
  const a = point(base);
  const b = point(tip);
  const bow = vdist(a, b) * fraction;
  return [bowedArc(a, b, bow), bowedArc(b, a, bow)];
};
const sprays: { from: V; to: V; bow: number; buds: [V, V, V][] }[] = [
  {
    from: [108, 145], to: [71, 44], bow: 6,
    buds: [
      [[100, 130], [72, 129], [52, 124]], [[102, 131], [108, 122], [126, 113]],
      [[93, 113], [68, 111], [45, 97]], [[92, 111], [98, 103], [110, 93]],
      [[83, 93], [50, 86], [35, 70]], [[84, 93], [94, 85], [106, 71]],
      [[75, 79], [87, 65], [101, 44]], [[71, 61], [58, 56], [45, 35]], [[73, 54], [76, 43], [85, 25]],
    ],
  },
  {
    from: [186, 151], to: [187, 56], bow: 3,
    buds: [
      [[186, 146], [201, 149], [221, 141]], [[185, 143], [162, 140], [142, 126]],
      [[186, 139], [200, 134], [221, 120]], [[187, 125], [161, 118], [147, 101]],
      [[186, 116], [200, 111], [221, 102]], [[185, 110], [165, 92], [155, 70]],
      [[183, 96], [201, 89], [225, 76]], [[181, 81], [162, 69], [160, 50]],
      [[182, 78], [204, 70], [232, 57]], [[186, 61], [177, 50], [174, 22]],
      [[185, 62], [201, 50], [227, 23]],
    ],
  },
  {
    from: [260, 143], to: [279, 86], bow: 1,
    buds: [
      [[260, 133], [247, 128], [230, 124]], [[264, 128], [295, 119], [315, 107]],
      [[268, 117], [253, 111], [242, 95]], [[274, 105], [296, 95], [316, 84]],
      [[277, 98], [264, 95], [250, 73]], [[281, 92], [271, 81], [262, 57]], [[280, 94], [286, 79], [297, 59]],
    ],
  },
];

export function korinKaraKiriBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    for (const { from, to, bow, buds } of sprays) {
      const stem = bowedArc(point(from), point(to), bow * SCALE);
      if (stem.t !== "A") throw new Error("Paulownia stalk must be an arc");
      const branches = buds.flatMap(([at, base, tip]) => {
        const join = onCircle(stem.c, stem.r, angleOf(stem.c, point(at)));
        const foot = point(base);
        const twigEnd = vadd(foot, vmul(vsub(point(tip), foot), .12));
        return [thickSeg(join, twigEnd, 2), disc(join, 1), narrowLeaf(base, tip, .24)];
      });
      fillPart(c, "paulownia", carve([thickArc(stem.c, stem.r, 2.7, stem.a0, stem.a1), ...branches], []), { k: 1 });
    }
    fillPart(c, "paulownia", carve([leftLeaf, leftTail], [leftHole]), { k: 1 });
    fillPart(c, "paulownia", carve([rightLeaf, rightTail], [rightHole]), { k: 1 });
    fillPart(c, "paulownia", carve([middleLeaf, middleTail], [middleHole]), { k: 1 }, 2);
  }, true));
}
