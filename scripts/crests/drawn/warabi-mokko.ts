// 蕨木瓜: four pairs of curled bracken tips. Measured from frame 16 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, reversedRun, rotated, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { both } from "./heart-tachibana.ts";

const upright = both([
  [0,79],[28,75],[43,65],[47,51],[43,40],[34,33],[9,9,1],[1,6,1],
]);
const uprightGap = both([
  [1,8,1],[18,24],[31,36,1],[26,37],[23,41],[24,48],[28,52],[33,52],[36,48,1],
  [37,54],[32,63],[20,67],[0,69],
]);
const wide = both([
  [0,94],[25,86],[40,68],[42,52],[39,40],[31,31],[9,9,1],[1,6,1],
]);
const wideGap = both([
  [1,9,1],[17,24],[31,39,1],[25,39],[21,43],[21,49],[24,53],[29,54],[33,51,1],
  [32,59],[26,72],[16,81],[0,85],
]);
const bar = thickSeg([0,15],[0,28],8.5);
export function warabiMokkoBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0,R);
  const lobes = [upright,wide,upright,wide].map((lobe,i)=>lobe.map(p=>rotated(p,-i*Math.PI/2)));
  const spokes = [0,1,2,3].map(i=>bar.map(p=>rotated(p,-i*Math.PI/2)));
  const gaps = [uprightGap,wideGap,uprightGap,wideGap].map((lobe,i)=>lobe.map(p=>rotated(p,-i*Math.PI/2)));
  const divisions = [0,1,2,3].flatMap(i=>[thickSeg([0,0],[39,39],2.4),disc([39,39],1.2)].map(run=>run.map(p=>rotated(p,-i*Math.PI/2))));
  const frame = carve(lobes,[disc([0,0],15),...gaps,...divisions]);
  c.fill("bracken",toPath(frame.map(reversedRun),{k:1}),"evenodd");
  c.fill("bracken",toPath(spokes,{k:1}));
  c.fill("bracken",toPath([reversedRun(disc([0,0],13))],{k:1}));
}
