// 違いいてふ, frame 5, left page, third row, second column from the right.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { bowedArc, carveWhere, disc, inside, reversedRun, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 159, 168 - y];
type Station = [x: number, y: number, bow?: number];

/** One fan and its curled basal edge. Each pair is laid out around the same centre. */
const edge: Station[] = [
  [14, 164, 3], [30, 132, 6], [45, 117, 4], [60, 115, 6], [85, 99, 5], [114, 98, 5],
  [141, 97, 3], [151, 109, 4], [178, 128, 5], [193, 157, -4], [156, 151, -5],
  [124, 179, -6], [132, 209, -5], [155, 226, -3], [181, 231, 3],
  [164, 241, 6], [111, 225, 4], [77, 174, 4], [53, 159, -5],
];

const fan = edge.map(([x, y, bow], i) => {
  const [nx, ny] = edge[(i + 1) % edge.length];
  return bowedArc(at([x, y]), at([nx, ny]), bow ?? 0);
});

// The stalk curves away from the fan and ends on the print's short, level cut.
const foot: Station[] = [[68, 162, 0], [77, 169, -3], [68, 205, 0], [56, 205, 2]];
const stalk: Region = foot.map(([x, y, bow], i) => {
  const [nx, ny] = foot[(i + 1) % foot.length];
  return bowedArc(at([x, y]), at([nx, ny]), bow ?? 0);
});

const cut = (a: V, b: V, bow: number): Region => {
  const p = bowedArc(at(a), at(b), bow);
  return p.t === "A" ? thickArc(p.c, p.r, 4, p.a0, p.a1) : thickSeg(p.a, p.b, 4);
};

const paper: Region[] = [
  cut([91, 156], [53, 138], 7),
  cut([105, 157], [104, 114], 0),
  cut([117, 158], [143, 134], 2),
  cut([90, 166], [121, 160], 8),
  cut([117, 205], [157, 233], -7),
  disc(at([65, 118]), 6),
  cut([62, 110], [65, 115], 0),
  disc(at([143, 116]), 6),
  cut([143, 102], [143, 112], 2),
];

const fanInk = carveWhere([...fan, ...stalk, ...paper.flat()], (p) => (inside(fan, p) || inside(stalk, p)) && !paper.some((white) => inside(white, p))).map(reversedRun);

export const chigaiIchoBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, 96);
  c.fill("ginkgo", toPath(fanInk, { k: 0.646 }), "evenodd");
  c.fill("ginkgo", toPath(fanInk, { k: 0.646, turn: 180 }), "evenodd");
};
