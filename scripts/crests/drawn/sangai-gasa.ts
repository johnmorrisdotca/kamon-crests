// 三蓋笠: three hats seen from below. Measured from frame 18 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";

const brim = both([[0,40],[26,36],[50,23],[68,0,1],[45,11],[0,18]]);
const back: Region = [bowedArc([-68,0],[68,0],-11.5), bowedArc([68,0],[-68,0],8.5)];
const crown = disc([0,35],21);
const cords = pair(line([[31,15,1],[19,4],[0,-3]],4.6));
const ends = pair([smoothRun([[26,15,1],[35,4],[59,-19,1],[48,-19,1],[29,1],[20,15,1]])]);
const tie = line([[-63,1,1],[-33,-3],[-12,-3],[6,4],[18,15,1]],5);
const crossing = [[-30,15,1],[-14,2],[11,-4],[35,-4],[63,4,1]] as const;
const across = line(crossing,5);
const lowerEdge = pair(line([[66,0,1],[57,-6],[43,-11,1]],3.5));

export function sangaiGasaBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0,R);
  const cap = carve([brim,...carve([crown],[thickSeg([-40,8],[40,8],26)])],[]);
  const bottom = carve(
    [...carve([back,...cords, ...ends, ...tie], line([[-30,15,1],[-14,2],[11,-4],[35,-4],[65,3,1]], 9)), ...across],
    [brim],
  );
  const upper = carve([back,...cords],[brim]);
  c.group(() => {
    for (const y of [32,-18,-68]) {
      const at: [number,number] = [0,y*.9];
      const under = y === -68 ? bottom : upper;
      c.fill("conical-hat",toPath(under,{k:.9,at}),"evenodd");
      c.fill("conical-hat",toPath(cap,{k:.9,at}),"evenodd");
    }
  });
}
