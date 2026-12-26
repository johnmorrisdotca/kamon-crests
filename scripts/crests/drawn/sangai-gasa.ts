// 三蓋笠: three hats seen from below. Measured from frame 18 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, moved, reversedRun, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";

const brim = both([[0,40],[26,36],[50,23],[68,0,1],[45,11],[0,18]]);
const back: Region = [bowedArc([-68,0],[68,0],-18), bowedArc([68,0],[-68,0],15)];
const crown = disc([0,35],21);
const cords = pair(line([[31,15,1],[19,4],[0,-3]],4.6));
const ends = pair([smoothRun([[35,18,1],[40,1],[58,-19,1],[47,-19,1],[31,-2],[27,18,1]])]);
const lower = [[-64,5,1],[-35,-2],[-13,-2],[7,4],[22,19,1]] as const;
const tie = stripRun(lower,5);
const crossing = [[-27,18,1],[-16,3],[12,-5],[36,-4],[60,7,1]] as const;
const across = stripRun(crossing,5);

export function sangaiGasaBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0,R);
  const cap = carve([brim,...carve([crown],[thickSeg([-40,8],[40,8],26)])],[]);
  const rear: Region = [bowedArc([-68,0],[68,0],-13), bowedArc([68,0],[-68,0],10)];
  const behind = carve([rear,...ends],[...stripRun(crossing,9),...stripRun(lower,9)]);
  const bottom = [...behind,...carve(tie,stripRun(crossing,9)),...across];
  const below = [brim,disc([0,35],23)].map(run=>run.map(p=>moved(p,[0,-50])));
  const upper = carve([back,...cords],below);
  c.group(() => {
    for (const y of [32,-18,-68]) {
      const at: [number,number] = [0,y*.9];
      const under = y === -68 ? bottom : upper;
      const ink = carve([...under,...cap],[]);
      c.fill("conical-hat",toPath(ink.map(reversedRun),{k:.9,at}),"evenodd");
    }
  });
}
