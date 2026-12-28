// 霞に帆: a sail rising above mist. Measured from frame 11 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, reversedRun, disc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { line, pair } from "./heart-tachibana.ts";

const cloth = smoothRun([[-50,50,1],[50,50,1],[52,23],[49,3],[41,-10,1],[-41,-10,1],[-49,3],[-52,23]]);
const seams = pair([
  ...line([[31,53,1],[32,22],[25,-13,1]],2.4),
  ...line([[11,53,1],[12,22],[9,-13,1]],2.4),
]);
const mark = disc([0,22],16);
const spar = [
  thickSeg([-66,53.5],[66,53.5],7),
  thickSeg([0,56],[0,74],9),
  thickSeg([-25,74],[25,74],7),
];
const mist = [
  [-84,63],[-90,52],[-90,53],[-80,80],[-75,95],[-72,87],[-75,78],
  [-79,65],[-75,72],[-79,75],[-77,79],[-84,69],[-72,86],
];

export function kasumiNiHoBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0,R);
  const k = .83;
  const at: [number,number] = [0, 2];
  c.group(()=>{
    c.fill("sail",toPath(carve([cloth],[...seams,mark]).map(reversedRun),{k,at}),"evenodd");
    c.fill("sail",toPath(carve(spar,[]).map(reversedRun),{k,at}),"evenodd");
    const bands = mist.map(([a,b],i)=>thickSeg([a,-11-i*5.6],[b,-11-i*5.6],2.5));
    c.fill("cloud",toPath(bands,{k,at}),"evenodd");
  });
}
