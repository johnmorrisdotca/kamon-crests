// 一つ槌: a mallet head with three rings of wood. Measured from frame 27 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, carveWhere, inside, thickArc, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

const body = both([[0,81],[46,75],[66,62],[90,29],[96,4],[92,-33],[71,-59],[47,-75],[0,-81]]);
const cap = both([[0,94],[38,91],[60,84,1],[45,71,1],[0,77]]);
const foot = both([[0,-94],[39,-92],[54,-90,1],[43,-74,1],[0,-77]]);
const edge = [[-65,73,1],[-37,47],[-21,6],[-26,-37],[-53,-74,1]] as const;
const face = line(edge,2.4);
const panel = smoothRun([...edge,[-110,-74,1],[-110,73,1]]);
const oval = (r: number) => {
  const h = Math.sqrt(r*r-3*3);
  const top: [number, number] = [-60,48+h];
  const bottom: [number, number] = [-60,48-h];
  return [
    arcTo({c:[-63,48],r},top,bottom,false),
    arcTo({c:[-57,48],r},bottom,top,false),
  ];
};
const outer = oval(14.2);
const inner = oval(11.8);
const rings = [
  thickArc([-63,37],28,2.4,Math.PI,2.2*Math.PI),
  thickArc([-62,19],42,2.4,Math.PI,2*Math.PI),
];
export function hitotsuTsuchiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const ink = carveWhere([...body,...outer,...inner,...face.flat(),...panel,...rings.flat()],
    p=>inside(body,p) && (!inside(outer,p) || inside(inner,p)) &&
      !face.some(run=>inside(run,p)) && !(inside(panel,p) && rings.some(run=>inside(run,p))));
  const seams = both([[0,83.4],[46,77.4],[66,64],[90,29],[96,4],[92,-33],[71,-59],[47,-77.4],[0,-83.4]]);
  c.group(()=>{
    c.fill("mallet",toPath(carve([cap,foot],[seams]).map(clockwiseOutline),{k:.90}),"evenodd");
    c.fill("mallet",toPath(ink.map(clockwiseOutline),{k:.90}),"evenodd");
  });
}
