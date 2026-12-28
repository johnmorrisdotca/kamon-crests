// 三つ割り鉄線: three pointed petals and nine curls. Measured from frame 36 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, inside, rotated, disc, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

const petal = both([[0,0,1],[11,31],[29,51,1],[11,69],[0,94,1]]);
const cup = both([[0,99,1],[8,98,1],[12,94],[12,89],[9,85],[0,83]]);
const curls = [
  ...line([[-7,85,1],[-2,72],[3,62],[4,54],[0,48],[-5,48],[-9,52],[-8,56],[-4,57,1]],5),
  ...line([[-10,88,1],[-23,80],[-31,73],[-37,70],[-43,72],[-45,77],[-42,81],[-38,78,1]],4.2),
  ...line([[10,88,1],[22,83],[30,82],[37,80],[40,77],[37,72],[32,72],[29,76],[32,79,1]],4.2),
];

export function mitsuwariTessenBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const slice = smoothRun([[0,0,1],[-100,100/Math.sqrt(3),1],[0,118,1],[100,100/Math.sqrt(3),1]]);
  const rim = disc([0,0],R);
  const edge = disc([0,0],R-2);
  const field = carveWhere([...edge,...slice],p=>inside(slice,p)&&inside(edge,p));
  const holes = [petal.map(p=>rotated(p,Math.PI/3)),petal.map(p=>rotated(p,-Math.PI/3)),cup,...curls];
  const part = carve(field,holes).map(clockwiseOutline);
  c.fill("clematis",toPath(carve([rim],[disc([0,0],R-2.5)]).map(clockwiseOutline),{k:1}),"evenodd");
  for(const turn of [0,120,240]) c.fill("clematis",toPath(part,{k:1,turn}),"evenodd");
}
