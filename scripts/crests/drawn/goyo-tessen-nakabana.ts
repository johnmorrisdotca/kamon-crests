// 五葉鉄線: five pointed petals and a smaller flower. Measured from frame 36 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, DEG, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0,R } from "../../construct/geo.ts";
import { line, pair } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

const ring = (count: number, tip: number, notch: number, bow: number): Region => {
  const points: V[] = Array.from({length:2*count},(_,i)=>{
    const angle = i*Math.PI/count;
    const radius = i%2===0 ? tip : notch;
    return [radius*Math.sin(angle),radius*Math.cos(angle)];
  });
  return points.map((point,i)=>bowedArc(point,points[(i+1)%points.length],bow));
};
const cuts = [
  ...line([[1,80,1],[3,68],[1,53],[2,40,1]],2.4),
  ...line([[2,59,1],[-4,48],[-7,39,1]],2.4),
];
const marks = pair(line([[10,14,1],[6,7],[6,-7],[10,-14,1]],2.5));
export function goyoTessenNakabanaBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0,R);
  const veins = [0,72,144,216,288].flatMap(turn=>cuts.map(run=>run.map(p=>rotated(p,turn*DEG))));
  const outer = carve([ring(5,96,62,8)],[...veins,ring(6,37.5,27,1.7)]);
  c.fill("clematis",toPath(outer.map(clockwiseOutline),{k:1}),"evenodd");
  c.fill("clematis",toPath(carve([ring(6,35,25,1.6)],marks).map(clockwiseOutline),{k:1}),"evenodd");
}
