// うちは, frame 26, right page, third row, second cell from the right.
// The coordinates are the printed cell's pixels with the blade's axis at x = 162.
import type { Builder } from "../../construct/builder.ts";
import { arcA, bowedArc, carve, carveWhere, inside, mirrored, onCircle, pieceStart, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 162, 154 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const arc = (a: V, b: V, bow: number): Piece => bowedArc(at(a), at(b), bow);
const narrow = (a: V, b: V, w: number): Region => thickSeg(at(a), at(b), w);
const curved = (a: V, b: V, bow: number, w: number): Region => {
  const edge = arc(a, b, bow);
  if (edge.t === "L") return narrow(a, b, w);

  return thickArc(edge.c, edge.r, w, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};

/** Trace every contour clockwise from its highest join, including the leaf cutouts. */
const clockwiseFromTop = (loop: Region): Region => {
  const points = loop.flatMap((edge) => edge.t === "L" ? [edge.a] :
    [0, 0.25, 0.5, 0.75].map((t) => onCircle(edge.c, edge.r, edge.a0 + (edge.a1 - edge.a0) * t)));
  const area = points.reduce((sum, point, i) => {
    const next = points[(i + 1) % points.length];

    return sum + point[0] * next[1] - next[0] * point[1];
  }, 0);
  const ordered = area < 0 ? loop : reversedRun(loop);
  const top = ordered.reduce((best, edge, i) => pieceStart(edge)[1] > pieceStart(ordered[best])[1] ? i : best, 0);

  return [...ordered.slice(top), ...ordered.slice(0, top)];
};

export function tsuruUchiwaBuild(c: Builder): void {
  c.precision(3);
  const side: Region = [
    arc([162, 3], [232, 11], 2), arc([232, 11], [282, 49], 5), arc([282, 49], [295, 113], 5),
    arc([295, 113], [281, 179], 4), arc([281, 179], [237, 221], 6), arc([237, 221], [174, 236], 2),
    line([174, 236], [174, 296]),
  ];
  const outline = [...side, arcA(at([162, 296]), 12, 0, -Math.PI), ...reversedRun(side.map(mirrored))];
  const firstLeaf: Region = [
    arc([123, 61], [179, 55], 3), arc([179, 55], [208, 77], 10),
    arc([208, 77], [175, 103], 6), arc([175, 103], [147, 130], 8),
    arc([147, 130], [128, 108], 11), arc([128, 108], [123, 61], -1),
  ];
  const secondLeaf: Region = [
    arc([270, 76], [282, 112], 3), arc([282, 112], [279, 143], 9),
    arc([279, 143], [246, 132], 10), arc([246, 132], [220, 126], 7),
    arc([220, 126], [218, 94], 7), arc([218, 94], [248, 84], 4),
    arc([248, 84], [270, 76], -2),
  ];
  const originTail: Region = [
    arc([58, 149], [113, 143], -8), line([113, 143], [94, 163]),
    line([94, 163], [101, 184]), arc([101, 184], [58, 159], 5), line([58, 159], [58, 149]),
  ];

  const plant = [
    firstLeaf, secondLeaf, originTail,
    curved([91, 163], [183, 160], -11, 7),
    curved([181, 160], [247, 123], -5, 7),
    curved([182, 159], [173, 101], -10, 6),
  ];
  const leafRibs: Region[] = [
    ...([[126, 62], [144, 54], [165, 52], [183, 52], [200, 60], [211, 77], [124, 91], [124, 108], [136, 127]] as V[])
      .map((tip) => curved([173, 102], tip, tip[1] < 89 ? 2.5 : -2.5, 3.2)),
    ...([[269, 77], [255, 80], [237, 80], [221, 88], [211, 108], [276, 99], [284, 115], [287, 134], [265, 151]] as V[])
      .map((tip) => curved([245, 123], tip, tip[0] > 246 ? -2 : 1.5, 3.2)),
  ];
  const socket: Region[] = [
    curved([87, 226], [141, 215], 3, 3.7),
    curved([141, 215], [162, 192], -1.2, 3.7),
    curved([162, 192], [183, 215], -1.2, 3.7),
    curved([183, 215], [237, 226], 3, 3.7),
  ];
  const openings = carveWhere(plant.flat(), (p) => plant.some((loop) => inside(loop, p)));
  const foliage = carve(openings, leafRibs);
  const socketLine = carveWhere(socket.flat(), (p) => socket.some((loop) => inside(loop, p)));
  const paper = toPath(carve([outline], [...foliage, ...socketLine]).map(clockwiseFromTop), { k: 0.61 });
  c.fill("round-fan", paper, "evenodd");
}
