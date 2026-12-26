// 五葉鉄線: five pointed petals and a smaller flower. Measured from frame 36 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, rotated, toPath } from "../../construct/compass.ts";
import { C0,R } from "../../construct/geo.ts";
import { both, line, pair } from "./heart-tachibana.ts";

const petal = both([[0,96,1],[8,85],[25,73],[36.44,50.16,1],[0,0,1]]);
const centre = both([[0,35,1],[8,28],[12.5,21.65,1],[0,0,1]]);
const cuts = [
  ...line([[1,80,1],[3,68],[1,53],[2,39,1]],2.4),
  ...line([[2,59,1],[-4,48],[-7,39,1]],2.4),
];
const marks = pair(line([[10,14,1],[6,7],[6,-7],[10,-14,1]],2.5));
export function goyoTessenNakabanaBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0,R);
  const middle = carve(Array.from({length:6},(_,i)=>centre.map(p=>rotated(p,i*60*DEG))),[]);
  const all = [0,72,144,216,288].map(turn=>petal.map(p=>rotated(p,turn*DEG)));
  const veins = [0,72,144,216,288].flatMap(turn=>cuts.map(run=>run.map(p=>rotated(p,turn*DEG))));
  const paper = both([[0,37.5,1],[8.6,30],[13.39,23.2,1],[0,0,1]]);
  const field = Array.from({length:6},(_,i)=>paper.map(p=>rotated(p,i*60*DEG)));
  const outer = carve(all,[...veins,...field]);
  c.fill("clematis",toPath(outer,{k:1}),"evenodd");
  c.fill("clematis",toPath(carve(middle,marks),{k:1}),"evenodd");
}
