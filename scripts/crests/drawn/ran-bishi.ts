// 蘭菱: facing sprays inside a lozenge. Measured from frame 29 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, rotated, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { solid } from "./solid-parts.ts";

const side = smoothRun([[0,76,1],[96,0,1],[72,0,1],[57,11],[39,36],[19,56],[0,70,1]]);
const upper = [
  smoothRun([[-8,60,1],[-22,50],[-34,33],[-41,10],[-38,5],[-33,6],[-31,12],[-30,29],[-21,46],[-8,59,1]]),
  smoothRun([[0,65,1],[-18,50],[-25,34],[-25,24],[-20,20],[-15,23],[-13,35],[-11,51],[3,65,1]]),
  smoothRun([[8,58,1],[12,45],[16,28],[12,13],[7,10],[4,15],[6,25],[4,44],[5,57,1]]),
  smoothRun([[13,57,1],[27,41],[34,27],[36,8],[33,3],[28,4],[26,18],[21,38],[13,54,1]]),
  smoothRun([[3,65,1],[-9,48],[-13,28],[-8,5],[1,-7],[7,-7],[9,-3],[2,13],[-3,33],[-1,48],[6,64,1]]),
];
const lower = [
  smoothRun([[-7,-62,1],[-25,-46],[-41,-18],[-49,-3],[-46,1],[-38,-2],[-25,-17],[-16,-40],[-7,-59,1]]),
  smoothRun([[-2,-68,1],[-8,-54],[-9,-35],[-17,-7],[-14,-2],[-4,-7],[5,-23],[7,-42],[2,-62,1]]),
  smoothRun([[8,-60,1],[21,-50],[30,-34],[29,-18],[21,-5],[23,-1],[32,-4],[42,-22],[37,-39],[21,-54],[8,-62,1]]),
  smoothRun([[10,-57,1],[13,-47],[16,-37],[21,-39],[20,-49],[13,-56,1]]),
  smoothRun([[-2,-71,1],[0,-47],[9,-28],[19,-19],[25,-18],[27,-21],[24,-25],[13,-35],[6,-49],[3,-71,1]]),
];

export function ranBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const sides = [side,side.map(mirrored)];
  c.group(() => {
    for (const half of [sides,sides.map(run=>run.map(p=>rotated(p,Math.PI)))]) {
      c.fill("diamond",toPath(carve(half,[]),{k:1}),"evenodd");
    }
    for (const spray of [upper,lower]) {
      for (const ink of stacked(spray.map(part=>solid(part)),2)) c.fill("orchid",toPath(ink,{k:1}),"evenodd");
    }
  });
}
