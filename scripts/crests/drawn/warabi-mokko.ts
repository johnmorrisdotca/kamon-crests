// 蕨木瓜: four pairs of curled bracken tips. Measured from frame 16 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0,R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";

const curl = smoothRun([[6,10,1],[18,22],[34,36],[44,49],[40,63],[28,70],[0,74],[-28,70],[-40,63],[-44,49],[-34,36],[-18,22],[-6,10,1]]);
const inner = smoothRun([[3,14,1],[18,28],[27,37,1],[22,39],[19,46],[21,51],[26,54],[32,50,1],[31,57],[21,63],[0,65],[-21,63],[-31,57],[-32,50,1],[-26,54],[-21,51],[-19,46],[-22,39],[-27,37,1],[-18,28],[-3,14,1]]);
const pair = carve([curl],[inner,disc([0,0],15)]);
const wider = [smoothRun([[13,10,1],[25,24],[38,35],[54,42],[72,38],[86,26],[94,0],[86,-26],[72,-38],[54,-42],[38,-35],[25,-24],[13,-10,1],[16,-7,1],[29,-17],[46,-30,1],[50,-21],[57,-17],[64,-19],[67,-25],[66,-30,1],[72,-31],[81,-20],[85,0],[81,20],[72,31],[66,30,1],[67,25],[64,19],[57,17],[50,21],[46,30,1],[29,17],[16,7,1]])];
const bar = thickSeg([0,15],[0,28],9);
export function warabiMokkoBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0,R);
  for(const turn of [0,90,180,270]) {
    c.group(()=>{
      const lobe = turn%180===0 ? pair : wider;
      c.fill("bracken",toPath(lobe,{k:1,turn:turn%180===0?turn:turn-90}),"evenodd");
      c.fill("bracken",toPath([bar],{k:1,turn}));
    });
  }
  c.fill("bracken",toPath([disc([0,0],13)],{k:1}));
}
