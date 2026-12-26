// 登り亀の丸: the two points on the head and the five central plates. Measured from frame 23 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, carveWhere, disc, inside, pieceStart, seg, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { turtlePlateOutline } from "../library/turtle-shell-plate.ts";
import { line, pair } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

const rim = disc([0,0],R);
const opening = smoothRun([[8,93,1],[28,82],[45,54],[47,33],[55,20],[52,-11],[33,-40],[-3,-69,1],[-29,-48],[-46,-20],[-51,13],[-38,48],[-18,83]]);
const head = smoothRun([[2,28,1],[-7,36],[-4,41,1],[6,38,1],[6,45,1],[-5,47],[-17,44],[-21,47],[-17,50],[-2,52],[-1,56],[-15,56],[-20,61],[-14,65],[8,68,1],[15,80,1],[18,68,1],[27,73,1],[23,63,1],[27,53],[21,42],[22,30,1]]);
const shell = smoothRun([[0,29],[-21,32],[-40,26],[-49,10],[-43,-18],[-28,-43],[-3,-66,1],[21,-49],[41,-25],[52,2],[52,21],[39,32],[23,33]]);
const field = smoothRun([[0,23],[-19,25],[-34,20],[-39,8],[-34,-16],[-22,-37],[0,-53,1],[18,-39],[34,-20],[41,4],[39,17],[29,24],[18,25]]);
const foot = smoothRun([[-35,24,1],[-44,30],[-47,39,1],[-40,36,1],[-40,43,1],[-34,37,1],[-32,42,1],[-27,35],[-24,29,1]]);
const lower = line([[-14,-49,1],[0,-58,1],[14,-49,1]],2);

function plates(): Region[] {
  const tiles: Region[] = [];
  const cell = turtlePlateOutline([0,0],10);
  for (const col of [-1,0,1]) {
    for (let row=0;row<(col===0?4:3);row++) {
      const corners = cell.map(pieceStart).map(([x,y]):V=>[2+col*24+1.49*x,15-16.5*(row+Math.abs(col)/2)+.84*y]);
      tiles.push(corners.map((p,i)=>seg(p,corners[(i+1)%6])));
    }
  }
  tiles.push(smoothRun([[-9,-44,1],[10,-44,1],[7,-47,1],[0,-50,1],[-7,-47,1]]));
  return tiles;
}

function strands(): Region[] {
  const cuts: Region[] = [];
  for (let i=0;i<12;i++) {
    cuts.push(thickArc([9,8],66+i*3.05,1.15,(125+i)*DEG,(250-i*.8)*DEG));
    cuts.push(thickArc([-7,13],68+i*3,1.15,(-52+i)*DEG,(56-i)*DEG));
  }
  for (let i=0;i<6;i++) {
    cuts.push(thickArc([8,15],87+i*3.3,1.15,(254+i*1.5)*DEG,(301+i*1.1)*DEG));
  }
  const edge = disc([0,0],R-2.5);
  return carveWhere([...rim,...edge,...opening,...cuts.flat()],p=>
    inside(rim,p) && !inside(opening,p) && (!inside(edge,p) || !cuts.some(cut=>inside(cut,p)))
  );
}

export function noboriKameNoMaruNihonZunoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const eye = disc([5,61],3);
  const face = carve([head],[eye,...line([[18,56,1],[18,49],[21,46,1]],1.6)]);
  const tiles = plates();
  const feet = pair([foot]);
  const body = carveWhere([...shell,...field,...tiles.flat(),...lower.flat(),...feet.flat()],p=>
    feet.some(f=>inside(f,p)) || (inside(shell,p) && !lower.some(cut=>inside(cut,p)) &&
      (!inside(field,p) || tiles.some(tile=>inside(tile,p))))
  );
  c.group(()=>{
    for (const part of [strands(),face,body]) c.fill("turtle",toPath(part.map(clockwiseOutline),{k:1}),"evenodd");
  });
}
