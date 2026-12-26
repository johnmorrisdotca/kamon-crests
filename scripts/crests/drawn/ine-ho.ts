// 稲穂: three ears rising from a bent stalk. Measured from frame 5 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { grainOutline } from "./chigai-ine-parts/rice-grain.ts";
import { line } from "./heart-tachibana.ts";

function ear(root: V, angle: number, bend: number): Region[] {
  const grains: Region[] = [];
  const point = (i: number): V => {
    const a = (angle + bend * i / 2) * Math.PI / 180;
    return [root[0] + 9.3 * i * Math.sin(a), root[1] + 9.3 * i * Math.cos(a)];
  };
  for (let i = 0; i < 5; i++) {
    const turn = angle + bend * i;
    for (const side of [-1, 1]) {
      const [x, y] = point(i);
      const a = turn * Math.PI / 180;
      grains.push(grainOutline([x + side * 1.7 * Math.cos(a), y - side * 1.7 * Math.sin(a)], turn + side * 38, 12.6));
    }
  }
  grains.push(grainOutline(point(4.8), angle + 5 * bend, 12));
  return carve([...grains, ...line([root, point(2), point(4.9)], 2.2)], []);
}

export function ineHoBuild(c: Builder): void {
  c.precision(5);
  c.guideCircle(C0, R);
  const leaves = [
    smoothRun([[-4,-14,1],[-18,3],[-30,25],[-38,47],[-56,60],[-77,59,1],[-60,64],[-38,54],[-25,30],[-14,9],[-3,-13,1]]),
    smoothRun([[-2,-17,1],[-19,-15],[-39,-2],[-63,17],[-88,20,1],[-69,25],[-47,15],[-38,1],[-14,-9],[-2,-14,1]]),
    smoothRun([[-4,-18,1],[1,5],[13,26],[34,42],[64,47,1],[41,49],[17,39],[1,18],[-5,-5],[-7,-17,1]]),
    smoothRun([[10,-33,1],[-10,-28],[-37,-25],[-64,-42,1],[-47,-27],[-24,-20],[-4,-22],[11,-30,1]]),
    smoothRun([[12,-37,1],[-5,-35],[-29,-43],[-47,-65,1],[-35,-43],[-15,-32],[5,-31],[14,-34,1]]),
    smoothRun([[49,-54,1],[40,-28],[43,-6],[56,15],[78,24,1],[61,25],[50,20],[37,-6],[38,-33],[46,-53,1]]),
  ];
  const stalks = [
    ...line([[-11,8,1],[-5,-8],[10,-33],[33,-48],[54,-58,1],[71,-55,1],[84,-42,1]],3.6),
    ...line([[-38,-1,1],[-13,-10],[8,-31,1]],3),
    ...line([[29,9,1],[14,-4],[11,-23],[17,-38,1]],3),
  ];
  c.group(() => {
    const cut = line([[32,11,1],[46,12],[61,5,1]], 12);
    c.fill("rice",toPath(carve([...leaves,...stalks],cut),{k:1}),"evenodd");
    for (const head of [ear([-10,5],-15,4),ear([-35,0],-102,-7),ear([26,9],80,11)]) c.fill("rice",toPath(head,{k:1}),"evenodd");
  });
}
