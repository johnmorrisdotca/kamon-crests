// 星兜, frame 19, left page, third row, second cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const centre = 174;
const at = ([x, y]: V): V => [x - centre, 143 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const curve = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const seam = (a: V, m: V, b: V, width: number): Region => {
  const edge = curve(a, m, b);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, width) :
    thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};
const mirror = (loop: Region): Region => reversedRun(loop.map(mirrored));

export function hoshiKabutoBuild(c: Builder): void {
  c.precision(3);
  const place = { k: 0.532 };
  const fill = (loops: Region[]): void => c.fill("kabuto-helmet", toPath(loops, place), "evenodd");

  // The large turned-back flaps behind the neck guard, and the paired crest horns.
  const flap: Region = [
    line([61, 80], [105, 75]), line([105, 75], [113, 86]),
    line([113, 86], [78, 92]), line([78, 92], [83, 124]),
    line([83, 124], [71, 130]), line([71, 130], [61, 80]),
  ];
  const horn: Region = [
    curve([51, 29], [79, 18], [101, 30]),
    curve([101, 30], [126, 12], [152, 19]),
    curve([152, 19], [132, 37], [121, 59]),
    curve([121, 59], [115, 76], [121, 94]),
    line([121, 94], [106, 104]),
    curve([106, 104], [97, 73], [77, 48]),
    curve([77, 48], [66, 34], [51, 29]),
  ];
  const hornCut = [
    seam([101, 30], [108, 37], [114, 32], 4),
    seam([101, 30], [103, 39], [96, 38], 4),
  ];
  const cutHorn = carve([horn], hornCut).map(reversedRun);
  fill([mirror(flap)]);
  fill([flap]);
  fill(cutHorn.map(mirror));
  fill(cutHorn);

  const apron: Region = [
    curve([17, 195], [174, 244], [331, 195]),
    curve([331, 195], [282, 247], [174, 270]),
    curve([174, 270], [66, 247], [17, 195]),
  ];
  fill([apron]);

  // Three rows of small lamellae follow the curve of the guard. Each row spreads from the crown.
  const rows: { outer: [number, number, number]; inner: [number, number, number]; seams: number }[] = [
    { outer: [24, 189, 239], inner: [45, 163, 209], seams: 24 },
    { outer: [47, 160, 204], inner: [72, 143, 177], seams: 20 },
    { outer: [75, 132, 172], inner: [98, 118, 145], seams: 16 },
  ];
  for (const { outer: [left, y, low], inner: [insideLeft, insideY, insideLow], seams } of rows) {
    const right = 2 * centre - left;
    const insideRight = 2 * centre - insideLeft;
    const band = [
      curve([left, y], [centre, low], [right, y]),
      curve([right, y], [right - 8, y - 15], [insideRight, insideY]),
      curve([insideRight, insideY], [centre, insideLow], [insideLeft, insideY]),
      curve([insideLeft, insideY], [left + 8, y - 15], [left, y]),
    ];
    const gaps: Region[] = [];
    for (let index = 1; index <= seams; index += 1) {
      const angle = (index / (seams + 1) - 0.5) * 1.86;
      const distance = 240;
      const end: V = [centre + distance * Math.sin(angle), 52 + distance * Math.cos(angle)];
      gaps.push(thickSeg(at([centre, 50]), at(end), 4));
    }
    fill(carve([band], gaps).map(reversedRun));
  }

  const bowl: Region = [
    curve([105, 111], [131, 70], [174, 55]),
    curve([174, 55], [217, 70], [243, 111]),
    curve([243, 111], [174, 140], [105, 111]),
  ];
  const cuts: Region[] = [
    seam([156, 57], [131, 95], [130, 131], 3.6),
    seam([168, 55], [150, 96], [151, 138], 3.6),
    seam([180, 55], [198, 96], [197, 138], 3.6),
    seam([192, 57], [217, 95], [218, 131], 3.6),
    disc(at([174, 57]), 9.5),
  ];
  const leftRivets: V[] = [[137, 80], [127, 95], [119, 110], [156, 80], [151, 95], [147, 110], [145, 124]];
  const pegs = leftRivets.map((p) => disc(at(p), 4.1));
  const centreRivets = [74, 88, 102, 116, 130].map((y) => disc(at([174, y]), 4.1));
  fill(carve([bowl], [...cuts, ...pegs, ...pegs.map(mirror), ...centreRivets]).map(reversedRun));
  fill([reversedRun(disc(at([174, 54]), 6))]);
}
