// 一つ槌: a mallet head with three rings of wood. Measured from frame 27 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { both, line } from "./heart-tachibana.ts";

const body = both([[0,81],[46,75],[66,62],[90,29],[96,4],[92,-33],[71,-59],[47,-75],[0,-81]]);
const cap = both([[0,94],[38,91],[60,84,1],[45,71,1],[0,77]]);
const foot = both([[0,-94],[39,-92],[54,-90,1],[43,-74,1],[0,-77]]);
const face = line([[-65,73,1],[-37,47],[-21,6],[-26,-37],[-53,-74,1]],2.4);
const rings = [[-63,54,12],[-62,35,27],[-62,15,40]].map(([x,y,r])=>[disc([x,y],r+1.2),disc([x,y],r-1.2)]);
export function hitotsuTsuchiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const paper = rings.flatMap(([outer,inner],i)=>carve([outer],[inner,...rings.slice(0,i).map(pair=>pair[0])]));
  const ink = carve([body],[...face,...paper]);
  const seams = both([[0,83.4],[46,77.4],[66,64],[90,29],[96,4],[92,-33],[71,-59],[47,-77.4],[0,-83.4]]);
  c.group(()=>{
    c.fill("mallet",toPath(carve([cap,foot],[seams]),{k:.90}),"evenodd");
    c.fill("mallet",toPath(ink,{k:.90}),"evenodd");
  });
}
