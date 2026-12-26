// 浮線帆: a sail under a pointed arch. Measured from frame 11 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, inside, disc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";

const cloth = both([[0,-17,1],[43,-17,1],[42,-45],[35,-70],[26,-94,1],[0,-99,1]]);
const seams = pair(line([[15,-16,1],[15,-53],[8,-96,1]],2.4));
const arch = both([[0,91,1],[27,66],[43,35],[44,4],[40,-16,1],[38,-16,1],[36,18],[23,51],[0,81,1]]);
const bands = pair([
  smoothRun([[33,60,1],[60,41],[76,12],[75,-18],[64,-49],[44,-77],[24,-90,1],[36,-74],[52,-50],[61,-19],[59,5],[39,25,1]]),
  smoothRun([[11,49,1],[26,33],[34,9],[35,-16,1],[28,-16,1],[23,6],[12,31,1]]),
  thickSeg([8,31],[8,53],8),
]);
const inner = disc([0,0],94);
const joints = pair(stripRun([[31,64,1],[42,35],[44,15],[40,-16,1]],2.3));
const yard = [
  thickSeg([-53,-17],[53,-17],7),
  thickSeg([-17,10],[17,10],6),
  thickSeg([0,-16],[0,9],7),
  ...pair([thickSeg([0,11],[29,-16],4)]),
];

export function fusenHoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const rim = disc([0,0],R);
  const frame = carve([arch,...bands],joints);
  const edges = [...rim,...inner,...cloth,...seams.flat(),...frame.flat(),...yard.flat()];
  const outline = carveWhere(edges,p=>inside(rim,p) && (
    !inside(inner,p) || (inside(cloth,p) && !seams.some(run=>inside(run,p))) ||
    inside(frame.flat(),p) || yard.some(run=>inside(run,p))
  ));
  c.fill("sail",toPath(outline.map(clockwiseOutline),{k:1}),"evenodd");
}
