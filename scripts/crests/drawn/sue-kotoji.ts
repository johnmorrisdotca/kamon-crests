// 据え琴柱: the curved foot and three tips of a koto bridge. Measured from frame 36 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, reversedRun, toPath } from "../../construct/compass.ts";
import { C0,R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { solid } from "./solid-parts.ts";
import { line } from "./heart-tachibana.ts";

const bar = smoothRun([[-69,30,1],[-35,44],[0,47],[35,40],[57,27],[62,1,1],[34,16],[0,25],[-34,19],[-58,8,1]]);
const left = smoothRun([[-62,9,1],[-62,34],[-56,53],[-42,67],[-19,72],[0,65,1],[-14,58],[-20,44],[-22,23,1]]);
const right = smoothRun([[18,55,1],[36,61],[58,58],[74,45],[83,23],[84,-8],[82,-54,1],[52,-65],[18,-72],[-23,-71],[-60,-59],[-79,-39],[-85,-9],[-80,17],[-71,31],[-61,33,1],[-59,11,1],[-53,12,1],[-58,-1],[-58,-18],[-46,-33],[-18,-44,1],[8,-46],[37,-43],[54,-36,1],[56,2],[51,27],[36,46]]);
const middle = smoothRun([[-17,-48,1],[-15,8],[-9,24],[3,29],[21,24],[34,11],[42,-2,1],[30,6],[19,5],[10,-7],[8,-47,1]]);
export function sueKotojiBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0,R);
  const front = carve([right,middle],[]);
  const back = carve([bar],[...front,...line([[-14,10,1],[-8,24],[3,29],[21,24],[34,11],[42,-2,1]],4.6),...line([[54,-3,1],[52,26],[36,46,1]],4.6)]);
  const pieces = stacked([{ink:back}, {ink:front},solid(left)],2.4);
  c.group(()=>{
    for(const part of pieces.slice(0,-1)) c.fill("koto-bridge",toPath(part.map(reversedRun),{k:1}),"evenodd");
    c.fill("koto-bridge",toPath([left],{k:1}),"evenodd");
  });
}
