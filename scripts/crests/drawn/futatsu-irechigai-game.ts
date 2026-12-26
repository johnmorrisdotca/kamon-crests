// 二つ入れ違い亀: two turtles passing each other. Measured from frame 23 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, disc, inside, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { turtlePlateOutline } from "../library/turtle-shell-plate.ts";
import { line } from "./heart-tachibana.ts";

const rim = disc([0,0],R);
const shell = smoothRun([[55,83,1],[29,71],[18,55],[15,42],[30,23],[57,-8],[92,-36,1],[109,36],[83,78]]);
const plateField = smoothRun([[57,82,1],[34,67],[24,55],[21,43],[38,23],[63,-4],[93,-30,1],[106,34],[85,77]]);
const head = smoothRun([[15,48,1],[8,58],[-1,63,1],[3,71],[8,81],[12,83,1],[16,90,1],[20,84,1],[25,84,1],[30,88,1],[31,79,1],[35,72],[30,66],[25,59,1]]);
const claw = smoothRun([[18,44,1],[10,44],[4,39,1],[8,39,1],[4,31,1],[9,34,1],[8,27,1],[13,31,1],[13,23,1],[18,28],[24,33,1]]);
const tail = smoothRun([[31,20,1],[23,0],[18,-26],[17,-59,1],[34,-44],[50,-23,1],[44,-58],[12,-99,1],[52,-90],[80,-65],[99,-35,1],[60,-9]]);
const strands = [
  ...line([[34,14,1],[24,-12],[23,-46,1]],1.9),
  ...line([[42,6,1],[32,-20],[28,-43,1]],1.9),
  ...line([[48,0,1],[41,-19],[31,-39,1]],1.9),
  ...line([[59,-11,1],[55,-38],[32,-86,1]],1.9),
  ...line([[68,-19,1],[60,-52],[42,-83,1]],1.9),
  ...line([[78,-26,1],[68,-53],[54,-74,1]],1.9),
];
function clip(part: Region): Region[] {
  return carveWhere([...part,...rim],p=>inside(rim,p)&&inside(part,p));
}

function plates(c: Builder): Region[] {
  const radius = 10;
  const tiles: Region[] = [];
  for(let col=0;col<6;col++) {
    for(let row=0;row<7;row++) {
      const centre: V = [21+col*15, 75-(row+col%2*.5)*Math.sqrt(3)*radius];
      const plate = turtlePlateOutline(centre,radius-1.2);
      if(!plate.some(p=>p.t==='L' && inside(plateField,p.a) && inside(rim,p.a))) continue;
      c.guideCircle([100+centre[0],100-centre[1]],radius-1.2);
      tiles.push(plate);
    }
  }
  return carveWhere([...plateField,...rim,...tiles.flat()],p=>inside(plateField,p)&&inside(rim,p)&&tiles.some(tile=>inside(tile,p)));
}
export function futatsuIrechigaiGameBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const hair = carve(clip(tail),[...strands,...line([[29,19,1],[60,-12],[89,-35,1]],7)]);
  const eye = disc([15,76],2.6);
  const face = carve([head],[eye,thickSeg([0,64],[9,69],2),thickSeg([5,60],[13,67],2)]);
  const armour = carve(clip(shell),[plateField]);
  const tiles = plates(c);
  c.fill("turtle",toPath([rim,disc([0,0],94)],{k:1}),"evenodd");
  for(const turn of [0,180]) {
    c.group(()=>{
      for(const part of [hair,face,[claw],armour,tiles]) c.fill("turtle",toPath(part,{k:1,turn}),"evenodd");
    });
  }
}
