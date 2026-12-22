import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, carveWhere, disc, inside, mirrored, onCircle, reversedRun, seg, thickArc, thickSeg, vdist, type Region, type V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

type Mark = readonly [x: number, y: number, bow?: number];
const unit = .485;
const p = (x: number, y: number): V => [(x - 157) * unit, (174 - y) * unit];

function chain(marks:readonly Mark[], closed:boolean, point:(x:number, y:number)=>V, scale:number):Region {
 return marks.slice(0, closed?marks.length:-1).map(([x, y, bow], i)=>{
  const [u, v]=marks[(i + 1) % marks.length];
  return bowedArc(point(x, y), point(u, v), (bow ?? 0) * scale);
 });
}
const outline = (marks: readonly Mark[]): Region => chain(marks, true, p, unit);
function pipe(a:V, b:V, bow:number, width=PAPER):Region {
 const arc=bowedArc(a, b, bow);
 return arc.t === "A"
  ? thickArc(arc.c, arc.r, width, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1))
  : thickSeg(a, b, width);
}
// The outside arch and its inside line bound the waves printed in frame 25 L4 C1.
const arch: Region=[
  seg(p(25, 311), p(30, 128)),
  bowedArc(p(30, 128), p(274, 134), 59.2),
  seg(p(274, 134), p(290, 311)),
  seg(p(290, 311), p(25, 311)),
];
const inner:Region=[
  seg(p(29, 307), p(34, 130)),
  bowedArc(p(34, 130), p(270, 135), 57.5),
  seg(p(270, 135), p(286, 307)),
  seg(p(286, 307), p(29, 307)),
];
type Wave = readonly [tail: V, head: V, bow: number, width: number, curl: number];
const waves: readonly Wave[] = [
  [[-53, 54], [-9, 63], 6, 5, 6],
  [[-62, 35], [-16, 51], 4.5, 5, 6],
  [[-66, 20], [-18, 36], 5, 5, 5.6],
  [[-66, 8], [-33, 25.5], 6, 4.4, 5],
  [[-66, -3], [-46, 13], 4, 3.6, 4],
  [[-66, -14], [-47, -7], 2.5, 3.4, 3.6],
  [[-66, -28], [-47, -22], 2.5, 3.4, 3.6],
  [[-66, -46], [-33, -42], 4, 4.4, 4.6],
  [[43, 61], [2, 65], -8, 5, 6],
  [[57, 39], [9, 56], -9, 5, 6],
  [[60, 25], [25, 33], -6, 5, 5.6],
  [[66, 8], [19, 18], -8, 5, 5.6],
  [[66, -5], [38, 1], -4, 4.4, 5],
  [[66, -18], [47, -19], -2.5, 3.6, 4],
  [[-66, -59], [-43, -55], 3, 4, 4.2],
  [[-8, -62], [36, -52], 5, 4.4, 5],
];

const streaks: readonly (readonly [from: V, to: V, bow: number])[] = [
  [[41, -29], [64, -52], 3],
  [[46, -38], [64, -61], 3],
  [[-30, -44], [-15, -59], 2],
];

/** A falling streak of water: a plain band along a compass arc, round at its upper end. */
function streak([from, to, bow]: (typeof streaks)[number]): Region[] {
  const axis = bowedArc(from, to, bow);
  if (axis.t !== "A") throw new Error("A streak follows an arc");
  const band = thickArc(axis.c, axis.r, 3.2, Math.min(axis.a0, axis.a1), Math.max(axis.a0, axis.a1));
  return carveWhere([...band, ...disc(from, 1.6), ...disc(to, 1.6), ...inner], (point) =>
    inside(inner, point) && (inside(band, point) || vdist(point, from) < 1.6 || vdist(point, to) < 1.6));
}

/** A wave: a band along a compass arc from the wall, ending in a round head that hooks back under it. */
function wave([tail, head, bow, width, curl]: Wave): Region[] {
  const axis = bowedArc(tail, head, bow);
  if (axis.t !== "A") throw new Error("A wave follows an arc");
  const way = Math.sign(axis.a1 - axis.a0);
  const outside = axis.r + width / 2;
  const lobe = onCircle(axis.c, outside - curl, axis.a1);
  const eye = onCircle(axis.c, outside - width - curl * .4 + .3, axis.a1 - way * curl * .85 / axis.r);
  const band = thickArc(axis.c, axis.r, width, Math.min(axis.a0, axis.a1), Math.max(axis.a0, axis.a1));
  const foam = thickArc(axis.c, axis.r, PAPER, Math.min(axis.a0 + way * .12, axis.a1 - way * .05), Math.max(axis.a0 + way * .12, axis.a1 - way * .05));
  const parts = [band, disc(lobe, curl), disc(eye, curl * .4), foam, inner];
  return carveWhere(parts.flat(), (point) =>
    inside(inner, point) && (inside(band, point) || vdist(point, lobe) < curl) && vdist(point, eye) > curl * .4 && !inside(foam, point));
}

const swell = bowedArc([-68, -64.5], [68, -64.5], 4) as Extract<ReturnType<typeof bowedArc>, { t: "A" }>;
const body=outline([
 [64, 230, 2], [56, 211, 3], [67, 181, 2], [85, 156, 2], [103, 145, 1], [119, 126, 1],
 [111, 149, 1], [127, 148, 3], [139, 167, 2], [144, 180, 2], [160, 175, 1],
 [174, 155, 0], [193, 171, 3], [207, 184, 2], [212, 208, 2], [199, 226, 3],
 [173, 247, 2], [141, 251, 2], [116, 233, 1], [91, 235, 2],
]);
const shoulder=pipe(p(75, 182), p(121, 151), -4);
const raised=pipe(p(143, 183), p(175, 162), 2.2);
const headOrigin = 177;
const headPoint=(x:number, y:number):V=>[(x - headOrigin) * unit, (236 - y) * unit];
const headHalf=chain([
 [177, 207, 0], [192, 201, 1], [214, 194, 2], [241, 187, 0], [235, 197, 1],
 [216, 210, -2], [221, 219, 1], [230, 230, 2], [226, 242, 2], [211, 254, 2], [193, 264, 1], [177, 257],
], false, headPoint, unit);
const face=[...headHalf, ...reversedRun(headHalf.map(mirrored))];
const oneSide=[
 pipe(headPoint(209, 209), headPoint(220, 195), -1.1),
 pipe(headPoint(208, 217), headPoint(215, 230), 2.2),
 pipe(headPoint(195, 245), headPoint(208, 238), -1),
 disc(headPoint(193, 232), 2.45),
];
const mouth=[
 pipe(headPoint(177, 244), headPoint(191, 249), 1.65),
 pipe(headPoint(177, 244), headPoint(163, 249), -1.65),
];
const nose=chain([[173, 241, 1], [177, 237, 1], [181, 241, 1], [177, 245, 1]], true, headPoint, unit);

export function hanaUsagiBuild(c: Builder): void {
 c.precision(3);
 c.guideCircle([100, 100], 96);
 c.group(()=>layerParts(c, ()=>{
  for (const each of waves) fillPart(c, "wave", wave(each), { k: 1 });
  for (const each of streaks) fillPart(c, "wave", streak(each), { k: 1 });
  fillPart(c, "wave", carveWhere([...thickArc(swell.c, swell.r, 4, swell.a1, swell.a0), ...inner], (point) => inside(inner, point) && inside(thickArc(swell.c, swell.r, 4, swell.a1, swell.a0), point)), { k: 1 });
  fillPart(c, "wave", carve([arch], [inner]), { k: 1 });
  fillPart(c, "rabbit", carve([body], [shoulder, raised]), { k: 1 }, PAPER);
  fillPart(c, "rabbit", carve([face], [
   ...oneSide, ...oneSide.map(loop => loop.map(mirrored)), ...mouth, nose,
  ]), { k: 1, at: p(headOrigin, 236) }, PAPER);
 }));
}
