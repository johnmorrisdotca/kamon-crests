// 三つ割り鉄線: three pointed petals and nine curls. Measured from frame 36 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, inside, rotated, disc, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";

const petal = both([[0,3,1],[11,31],[29,51,1],[9,69],[0,92,1]]);
const cup = both([[0,94,1],[13,92,1],[12,89],[0,83]]);
const curls = [
  ...line([[-7,85,1],[-2,72],[3,62],[4,54],[0,48],[-5,48],[-9,52],[-8,56],[-4,57,1]],5),
  ...line([[-10,87,1],[-24,80],[-31,73],[-37,70],[-43,72],[-45,77],[-43,80],[-39,77,1]],5),
  ...line([[10,87,1],[22,84],[31,84],[38,82],[40,78],[37,74],[32,74],[30,77],[33,79,1]],5),
];

export function mitsuwariTessenBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const slice = smoothRun([[0,0,1],[-100,100/Math.sqrt(3),1],[0,118,1],[100,100/Math.sqrt(3),1]]);
  const field = carveWhere([...disc([0,0],R),...slice],p=>inside(slice,p)&&Math.hypot(...p)<R);
  const holes = [petal.map(p=>rotated(p,Math.PI/3)),petal.map(p=>rotated(p,-Math.PI/3)),cup,...curls];
  const part = carve(field,holes);
  for(const turn of [0,120,240]) c.fill("clematis",toPath(part,{k:1,turn}),"evenodd");
}
