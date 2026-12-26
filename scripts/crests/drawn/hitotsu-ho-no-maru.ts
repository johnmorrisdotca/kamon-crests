// 一つ帆の丸: a single sail curled into a disc. Measured from frame 11 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

const field = disc([0,0],R);
const opening = smoothRun([[-72,28,1],[-56,50],[-35,63],[-7,70],[21,64],[37,51],[44,34],[45,17],[42,5],[34,-5],[16,-6],[3,-3],[-3,4],[-3,22,1],[-72,22,1]]);
const seams = [
  ...line([[-81,25,1],[-64,53],[-40,71],[-11,81],[20,77],[48,60],[61,32],[61,0],[53,-20],[32,-36],[4,-40],[-20,-32],[-33,-16],[-37,3],[-37,23,1]],2.5),
  ...line([[-89,25,1],[-70,57],[-42,79],[-11,88],[28,82],[55,65],[74,39],[80,5],[73,-26],[48,-52],[16,-67],[-24,-66],[-49,-53],[-63,-28],[-67,-1],[-65,23,1]],2.5),
 ];
const hatching = [
  ...line([[5,20,1],[25,-3,1]],2.1),
  ...line([[16,20,1],[36,0,1]],2.1),
  ...line([[28,20,1],[41,7,1]],2.1),
];
const rigging = [
  thickSeg([-46,49],[3,49],9),
  thickSeg([-27,23],[-27,47],10),
  thickSeg([-62,25],[-33,47],6),
  thickSeg([-17,47],[10,25],6),
  thickSeg([-91,24],[41,24],8),
];

export function hitotsuHoNoMaruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  c.group(()=>{
    const sail = carve([field],[opening,...seams,thickSeg([-96,24],[41,24],12)]);
    c.fill("sail",toPath(sail.map(clockwiseOutline),{k:1}),"evenodd");
    c.fill("sail",toPath(carve([...rigging,...hatching],[]).map(clockwiseOutline),{k:1}),"evenodd");
  });
}
