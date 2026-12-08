// うちは, frame 26, right page, third row, second cell from the right.
// The coordinates are the printed cell's pixels with the blade's axis at x = 162.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, carveWhere, inside, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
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

export function tsuruUchiwaBuild(c: Builder): void {
  c.precision(3);
  const capRise = 12 * (1 - Math.SQRT1_2);
  const outline: Region = [
    arc([162, 3], [247, 24], 7), arc([247, 24], [295, 95], 9), arc([295, 95], [280, 185], 9),
    arc([280, 185], [245, 220], 3), arc([245, 220], [174, 236], 6),
    line([174, 236], [174, 296]), arc([174, 296], [162, 308], capRise),
    arc([162, 308], [150, 296], capRise), line([150, 296], [150, 236]),
    arc([150, 236], [79, 220], 6), arc([79, 220], [44, 185], 3),
    arc([44, 185], [29, 95], 9), arc([29, 95], [77, 24], 9), arc([77, 24], [162, 3], 7),
  ];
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
    arc([58, 151], [104, 146], -9), line([104, 146], [91, 164]),
    line([91, 164], [99, 186]), arc([99, 186], [58, 159], 5), line([58, 159], [58, 151]),
  ];

  const plant = [
    firstLeaf, secondLeaf, originTail,
    curved([88, 164], [176, 166], -11, 7),
    curved([174, 166], [246, 124], -7, 7),
    curved([175, 161], [173, 101], -12, 6),
  ];
  const leafRibs: Region[] = [
    ...([[137, 70], [148, 63], [165, 59], [184, 58], [197, 70], [197, 87], [143, 94], [137, 108], [145, 119]] as V[])
      .map((tip) => curved([173, 102], tip, tip[1] < 89 ? 2.5 : -2.5, 3.2)),
    ...([[264, 87], [254, 89], [237, 91], [225, 100], [225, 113], [265, 113], [276, 123], [274, 137], [259, 144]] as V[])
      .map((tip) => curved([245, 123], tip, tip[0] > 246 ? -2 : 1.5, 3.2)),
  ];
  const socket: Region[] = [
    curved([93, 223], [141, 218], 3, 3.7),
    curved([141, 218], [162, 197], -2, 3.7),
    curved([162, 197], [183, 218], -2, 3.7),
    curved([183, 218], [231, 223], 3, 3.7),
  ];
  const openings = carveWhere(plant.flat(), (p) => plant.some((loop) => inside(loop, p)));
  const foliage = carve(openings, leafRibs);
  const socketLine = carveWhere(socket.flat(), (p) => socket.some((loop) => inside(loop, p)));
  const paper = toPath([outline, ...foliage.map(reversedRun), ...socketLine.map(reversedRun)], { k: 0.61 });
  c.fill("round-fan", paper, "evenodd");
}
