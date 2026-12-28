// 三つ帆の丸: three turning sails. Measured from frame 11 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, disc, inside, seg, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

const rim = disc([0,0],R);
const yard = thickSeg([0,0],[R+2,0],6.6);
const rigging = [
  thickSeg([26,24],[54,24],6.5),
  thickSeg([40,2],[40,23],7),
  thickSeg([15,2],[37,22],3.4),
  thickSeg([69,2],[44,22],3.4),
];
const start: [number, number] = [6.2,0];
const end: [number, number] = [6.2-100/Math.sqrt(3),100];
const side = seg(start,end);
const cloth = carveWhere([...rim, side, seg([0,5.5],[98,5.5])],
  ([x,y]) => inside(rim,[x,y]) && y>5.5 && x>6.2-y/Math.sqrt(3));
const seams = [
  ...line([[-48,71,1],[-10,83],[25,80],[55,62],[78,34],[91,4,1]],2.3),
  ...line([[-36,46,1],[-6,64],[24,66],[55,53],[72,33],[86,4,1]],2.3),
];
const hollow = smoothRun([[-14,33,1],[5,47],[30,50],[53,41],[69,26],[81,4,1],[-10,4,1]]);
export function mitsuHoNoMaruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const sail = carve(cloth,[...seams,hollow]);
  const spars = carveWhere([...rim,...yard,...rigging.flat()],p=>inside(rim,p) && [yard,...rigging].some(run=>inside(run,p)));
  const unit = [...sail,...spars].map(clockwiseOutline);
  for (const turn of [232,-8,112]) {
    c.fill("sail",toPath(unit,{k:1,turn}),"evenodd");
  }
}
