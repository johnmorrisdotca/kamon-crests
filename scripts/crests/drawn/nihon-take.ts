import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { arcA, bowedArc, carve, carveWhere, disc, inside, mirrored, moved, seg, thickSeg, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

// 二本竹, frame 37 L r3c2. The grid uses the full-resolution cell pixels, centred on the printed ring.
const CX = 176;
const CY = 172;
const foot = 139;
const point = ([x, y]: V): V => [x - CX, CY - y];
const line = (a: V, b: V) => seg(point(a), point(b));
const arc = (a: V, b: V, bow: number) => bowedArc(point(a), point(b), bow);

function leaf(base: V, tip: V, left: number, right: number): Region[] {
  const a = point(base);
  const b = point(tip);
  const along = vsub(b, a);
  const outline = [bowedArc(a, b, left), bowedArc(b, a, right)];
  const rib = thickSeg(vadd(a, vmul(along, 0.12)), vadd(a, vmul(along, 0.95)), 3.6);
  return carve([outline], [rib]);
}

function collar(left: V, right: V, sag: number): Region[] {
  return [[arc(left, right, sag), arc(right, left, 9 - sag)]];
}

function twig(base: V, tips: V[]): Region[] {
  return tips.map((p) => {
    const a = point(base);
    const b = point(p);
    return [bowedArc(a, b, 3.2), bowedArc(b, a, 2.1)];
  });
}

/** The lower internodes take the curved cut at the rim of the original field, with short slots in their feet. */
function bottom(left: V, right: V, slotCount: number, drop = 0): Region[] {
  const footY = (x: number) => CY + Math.sqrt(foot ** 2 - (x - CX) ** 2);
  const start: V = [left[0], footY(left[0])];
  const end: V = [right[0], footY(right[0])];
  const body: Region = [line(left, right), arc(right, end, 1.2), line(end, [end[0], 326]), line([end[0], 326], [start[0], 326]), line([start[0], 326], start), arc(start, left, 1.8)];
  const slots = Array.from({ length: slotCount }, (_, index) => {
    const x = left[0] + (right[0] - left[0]) * (index + 1) / (slotCount + 1);
    const y = footY(x);
    return thickSeg(point([x, y - 16 + drop]), point([x, y - 4 + drop]), 3);
  });
  const rim = disc([0, 0], foot);
  return carveWhere([...body, ...rim, ...slots.flat()], (p) => inside(body, p) && inside(rim, p) && !slots.some((slot) => inside(slot, p)));
}

export function nihonTakeBuild(c: Builder): void {
  const inner = c.ring("ring-medium");
  const placing = { k: (inner - RING_GAP) / foot };
  const gap = placing.k * 3.5;
  const part = "bamboo";

  // The left cane has the wider lower internode; both canes bend independently behind the leaf fans.
  const leftMid = [arc([99, 145], [107, 258], 10), arc([107, 258], [176, 259], -4),
    arc([176, 259], [155, 148], -14), line([155, 148], [99, 145])];
  const rightMid = [arc([206, 145], [210, 259], 7), arc([210, 259], [259, 264], -4),
    arc([259, 264], [251, 140], -7), line([251, 140], [206, 145])];
  const leftTop = [arc([99, 144], [139, 93], -9), line([139, 93], [151, 97]), arc([151, 97], [158, 147], -8), line([158, 147], [99, 144])];
  const rightTop = [arc([203, 142], [205, 100], -6), line([205, 100], [239, 101]), arc([239, 101], [251, 141], -8), line([251, 141], [203, 142])];
  const flutes = [
    thickSeg(point([130, 116]), point([130, 136]), 3.6),
    thickSeg(point([137, 108]), point([138, 132]), 3.6),
    thickSeg(point([243, 119]), point([244, 137]), 3.6),
    thickSeg(point([235, 117]), point([235, 135]), 3.6),
  ];
  const upperLeft = [...leaf([132, 71], [56, 121], -6, -13), ...leaf([158, 60], [98, 123], -7, -11)];
  const reflect = (shape: Region) => shape.map((edge) => moved(mirrored(edge), [2 * (165 - CX), 0]));
  const upperMiddle = carve([[
    arcA(point([165.5, 67]), 12.5, Math.PI, 0),
    arc([178, 67], [170, 128], 9),
    arc([170, 128], [153, 67], 6),
  ]], [thickSeg(point([165, 55]), point([169, 116]), 3.6)]);

  c.precision(3);
  c.group(() => layerParts(c, () => {
    fillPart(c, part, [...bottom([106, 263], [174, 267], 8), ...bottom([209, 263], [258, 264], 6, -1)], placing);
    fillPart(c, part, [leftMid, rightMid, ...carve([leftTop, rightTop], flutes)], placing);
    fillPart(c, part, [
      ...collar([94, 149], [158, 150], 5),
      ...collar([204, 146], [256, 142], 4),
      ...collar([104, 262], [176, 263], 4),
      ...collar([209, 263], [260, 265], 5),
    ], placing, gap);
    fillPart(c, part, [
      ...twig([81, 185], [[58, 177], [76, 156], [98, 172]]),
      ...twig([124, 179], [[108, 170], [124, 158], [143, 163]]),
      ...twig([177, 187], [[162, 169], [172, 180], [195, 181]]),
      ...twig([231, 180], [[216, 167], [231, 155], [248, 163]]),
      ...twig([263, 185], [[263, 168], [286, 161], [293, 179]]),
    ], placing);
    fillPart(c, part, [...upperLeft, ...upperLeft.map(reflect), ...upperMiddle], placing, gap);
    fillPart(c, part, [
      ...leaf([126, 185], [54, 227], -7, -12), ...leaf([128, 185], [194, 202], 6, 9), ...leaf([126, 175], [126, 242], -11, -11),
    ], placing, gap);
    fillPart(c, part, [
      ...leaf([231, 185], [175, 230], -8, -11), ...leaf([231, 185], [276, 226], 5, 10), ...leaf([231, 174], [229, 241], -11, -11),
    ], placing, gap);
  }, true));
}
