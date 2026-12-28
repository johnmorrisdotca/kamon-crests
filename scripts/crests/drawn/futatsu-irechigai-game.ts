// 二つ入れ違い亀: two turtles passing each other. Measured from frame 23 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, carveWhere, disc, inside, pieceStart, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { turtlePlateOutline } from "../library/turtle-shell-plate.ts";
import { line } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

const rim = disc([0,0],R);
const shell = smoothRun([[55,83,1],[29,71],[18,55],[13,42],[29,23],[57,-8],[92,-36,1],[109,36],[83,78]]);
const field = smoothRun([[57,79,1],[37,65],[27,54],[23,43],[36,26],[63,-1],[92,-28,1],[106,34],[85,77]]);
const head = smoothRun([[17,40,1],[12,54],[8,61],[1,63],[-2,66],[2,72],[6,80],[10,83,1],[16,90,1],[20,84,1],[25,84,1],[30,88,1],[31,79,1],[34,72],[30,66],[24,59,1]]);
const claw = smoothRun([[18,48,1],[10,44],[3,39,1],[8,39,1],[3,29,1],[9,34,1],[8,25,1],[13,31,1],[13,21,1],[18,27],[25,32,1]]);
const tail = smoothRun([[29,22,1],[20,0],[17,-27],[16,-66,1],[35,-45],[47,-24,1],[39,-60],[15,-99,1],[52,-90],[80,-65],[99,-35,1],[60,-9]]);

function hair(): Region[] {
  const cuts: Region[] = [];
  for (let i=0;i<7;i++) {
    cuts.push(...line([[31+2.8*i,15-2.7*i,1],[23+3*i,-10-2.6*i],[20+3.1*i,-55+3.3*i,1]],1.15));
  }
  for (let i=0;i<8;i++) {
    const arc = bowedArc([52+4.1*i,-13-3.7*i],[29+5.3*i,-83+4.3*i],5-.6*i);
    if (arc.t === "A") cuts.push(thickArc(arc.c,arc.r,1.15,arc.a0,arc.a1));
  }
  const channel = line([[19,34,1],[48,2],[74,-23],[96,-42,1]],6);
  return carveWhere([...rim,...tail,...cuts.flat(),...channel.flat()],p=>
    inside(rim,p) && inside(tail,p) && !cuts.some(cut=>inside(cut,p)) && !channel.some(cut=>inside(cut,p))
  );
}

function armour(): Region[] {
  const tiles: Region[] = [];
  const marks: Region[] = [];
  const angle = Math.PI / 6;
  const radius = 11;
  const plate = turtlePlateOutline([0,0],radius-1.25);
  const corners = plate.map(p=>pieceStart(p));
  const tilt = ([x,y]: V): V => [1.18*x*Math.cos(angle)-.78*y*Math.sin(angle),1.18*x*Math.sin(angle)+.78*y*Math.cos(angle)];
  for(let col=-2;col<=4;col++) {
    for(let row=-3;row<=6;row++) {
      const [x,y] = tilt([col*1.5*radius,-(row+Math.abs(col%2)*.5)*Math.sqrt(3)*radius]);
      const centre: V = [45+x,49+y];
      const points = corners.map(point=>tilt(point)).map(([u,v]):V=>[centre[0]+u,centre[1]+v]);
      if(!points.some(p=>inside(field,p) && inside(rim,p))) continue;
      tiles.push(points.map((p,i)=>seg(p,points[(i+1)%6])));
      const [a,b,c,d] = corners.slice(2,6).map(([u,v])=>tilt([.64*u,.64*v])).map(([u,v]):V=>[centre[0]+u,centre[1]+v]);
      if ([a,b,c,d].every(p=>inside(field,p) && Math.hypot(...p)<R-2)) {
        marks.push(thickSeg(a,b,1.25),thickSeg(b,c,1.25),thickSeg(c,d,1.25),disc(b,.625),disc(c,.625));
      }
    }
  }
  return carveWhere([...rim,...shell,...field,...tiles.flat(),...marks.flat()],p=>
    inside(rim,p) && inside(shell,p) && (!inside(field,p) || tiles.some(tile=>inside(tile,p))) &&
    !(inside(field,p) && marks.some(mark=>inside(mark,p)))
  );
}

export function futatsuIrechigaiGameBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const face = carve([head,claw],[
    disc([13,76],2.6),...line([[3,65,1],[8,70,1]],1.8),
    ...line([[8,63,1],[13,68,1]],1.8),...line([[13,61,1],[18,65,1]],1.8),
  ]);
  const parts = [hair(),face,armour()];
  c.fill("turtle",toPath([rim,disc([0,0],94)].map(clockwiseOutline),{k:1}),"evenodd");
  for(const turn of [0,180]) {
    c.group(()=>{
      for(const part of parts) c.fill("turtle",toPath(part.map(clockwiseOutline),{k:1,turn}),"evenodd");
    });
  }
}
