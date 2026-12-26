// 杉の丸: a cedar with seven pointed tiers. Measured from frame 44 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, disc, inside, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stripRun, type Mark } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { clockwiseOutline } from "../library/layers.ts";

const outer = disc([0,0],R);
const inset = disc([0,8],88);
const crown = disc([0,10],87.6);
const tiers = [[94,81,8],[78,65,9],[62,47,10],[44,25,11],[22,5,13],[2,-13,15],[-16,-33,14]];
const stems = tiers.map(([top,base,half]) =>
  both([[0,top,1],[half*.35,(top+base)/2],[half,base,1],[0,base+2]]),
);
const trunk = both([[0,-35,1],[4,-54],[11,-68],[24,-79,1],[0,-82]]);
const twig = (marks: Mark[]) => {
  const [x,y] = marks[marks.length-1];
  return [...stripRun(marks,2.8),disc([x,y],1.4)];
};
const cuts = pair([
  ...line([[29,94,1],[27,76],[23,69,1],[35,74,1],[32,65],[23,55,1],[34,55,1],[31,46],[24,37,1]],2.8),
  ...line([[59,79,1],[56,62],[48,50,1]],2.8),
  ...twig([[53,56,1],[56,48],[51,41],[43,36,1]]),
  ...twig([[51,41,1],[49,30],[36,12,1]]),
  ...line([[85,42,1],[74,31],[62,25,1]],2.8),
  ...twig([[73,30,1],[70,20],[56,13,1]]),
  ...twig([[62,14,1],[58,6],[37,-4,1]]),
  ...line([[92,7,1],[78,0],[65,-2,1]],2.8),
  ...twig([[76,-0.5,1],[70,-12],[56,-19,1]]),
  ...twig([[60,-18,1],[53,-29],[36,-36,1]]),
  ...line([[81,-35,1],[68,-39],[57,-39,1]],2.8),
  ...twig([[68,-39,1],[58,-47],[47,-48,1]]),
  ...twig([[57,-48,1],[49,-55],[38,-57,1]]),
  ...twig([[45,-56.5,1],[37,-63],[23,-63,1]]),
]);

export function sugiNoMaruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0,R);
  const crescent = carveWhere([...inset,...crown],p=>inside(inset,p) && !inside(crown,p));
  const branches = carveWhere([...inset,...cuts.flat()],p=>inside(inset,p) && cuts.some(cut=>inside(cut,p)));
  const foot = carveWhere([...inset,...trunk],p=>inside(inset,p) && inside(trunk,p));
  const ink = carve([outer],[...branches,...crescent,...stems,...foot]);
  c.fill("cedar",toPath(ink.map(clockwiseOutline),{k:1}),"evenodd");
}
