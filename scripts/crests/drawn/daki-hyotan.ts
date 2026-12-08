// だきひようたん, frame 44, right page, second row, fourth column from the right.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { bowedArc, carveWhere, inside, mirrored, reversedRun, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const AXIS = 189;
const at = ([x, y]: V): V => [x - AXIS, 177 - y];
type Station = [x: number, y: number, bow?: number];

const outline = (stations: Station[]): Region => stations.map(([x, y, bow], i) => {
  const [nx, ny] = stations[(i + 1) % stations.length];
  return bowedArc(at([x, y]), at([nx, ny]), bow ?? 0);
});

// One gourd, from the top of the inner shoulder around the large bulb and across the stalk.
// The two long arcs either side of the crossing carry on into the fruit and the free stalk end.
const gourd = outline([
  [191, 86, 54], [330, 94, 9], [320, 173, -7], [309, 238, 22], [223, 297, 2],
  [167, 323, 4], [131, 320, 0], [130, 313, -2], [145, 316, -6], [215, 285, 9],
  [224, 238, -16], [232, 167, -6], [191, 103, -1],
]);

const left = gourd.map(mirrored);
const crossingGap = gourd.slice(4, 10).flatMap((edge) =>
  edge.t === "A" ? [thickArc(edge.c, edge.r, 7, edge.a0, edge.a1)] : [],
);
const under = carveWhere([...left, ...gourd, ...crossingGap.flat()], (p) =>
  inside(left, p) && !inside(gourd, p) && !crossingGap.some((gap) => inside(gap, p)),
).map(reversedRun);

const leafRight = outline([
  [AXIS, 158, 3], [212, 176, 2], [216, 185, 4], [241, 193, 4],
  [220, 215, -2], [225, 235, 3], [AXIS, 226],
]).slice(0, -1);
const leaf = [...leafRight, ...reversedRun(leafRight.map(mirrored))];

const vein = (a: V, b: V, bow: number): Region => {
  const p = bowedArc(at(a), at(b), bow);
  return p.t === "A" ? thickArc(p.c, p.r, 3.5, p.a0, p.a1) : thickSeg(p.a, p.b, 3.5);
};
const leafStalk = outline([[AXIS - 8, 226], [AXIS + 8, 226], [AXIS + 8, 301, 2], [AXIS - 8, 296]]);
const upperVein = vein([AXIS, 211], [226, 200], 3);
const lowerVein = vein([AXIS, 210], [212, 220], 3);
const veins = [vein([AXIS, 187], [AXIS, 212], 0), upperVein, lowerVein, upperVein.map(mirrored), lowerVein.map(mirrored)];
const sprout = carveWhere([...leaf, ...leafStalk, ...veins.flat()], (p) =>
  (inside(leaf, p) || inside(leafStalk, p)) && !veins.some((v) => inside(v, p)),
).map(reversedRun);

export const dakiHyotanBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const placing = { k: 0.6 };
  c.fill("bottle-gourd", toPath([gourd], placing));
  c.fill("bottle-gourd", toPath(under, placing));
  c.fill("bottle-gourd", toPath(sprout, placing), "evenodd");
};
