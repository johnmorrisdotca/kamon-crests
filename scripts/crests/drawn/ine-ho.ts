// いあわ: three ears rising from a bent stalk. Measured from frame 5 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { carve, reversedRun, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import { grainOutline } from "./chigai-ine-parts/rice-grain.ts";
import { line } from "./heart-tachibana.ts";

function ear(root: V, angle: number, bend: number, upright = false): Region[] {
  const rows = upright ? 6 : 5;
  const spacing = upright ? 8.4 : 9.3;
  const grains: Region[] = [];
  const point = (i: number): V => {
    const a = (angle + bend * i / 2) * Math.PI / 180;
    return [root[0] + spacing * i * Math.sin(a), root[1] + spacing * i * Math.cos(a)];
  };
  for (let i = 0; i < rows; i++) {
    const turn = angle + bend * i;
    for (const side of [-1, 1]) {
      const [x, y] = point(i);
      const a = turn * Math.PI / 180;
      grains.push(grainOutline([x + side * (upright ? 2.4 : 1.5) * Math.cos(a), y - side * (upright ? 2.4 : 1.5) * Math.sin(a)], turn + side * (upright ? 36 : 38), upright ? 11.2 : 12.6));
    }
  }
  if (upright) {
    for (let i = 1; i <= 4; i++) grains.push(grainOutline(point(i-.25),angle+bend*i,7.8));
  }
  grains.push(grainOutline(point(rows-.45), angle + rows * bend, 12));
  const stem = line([root, point(2), point(rows-.1)], upright ? 1.6 : 2.2);
  return carve([...grains, ...stem], []);
}

export function ineHoBuild(c: Builder): void {
  c.precision(5);
  c.guideCircle(C0, R);
  const leaves = [
    smoothRun([[-4,-14,1],[-19,1],[-34,25],[-41,47],[-56,60],[-77,59,1],[-60,64],[-40,54],[-29,30],[-22,9],[-12,-3],[-3.02,-13,1]]),
    smoothRun([[-2,-17,1],[-19,-14],[-36,2],[-53,14],[-71,19],[-88,20,1],[-69,25],[-47,16],[-36,7],[-14,-9],[-2,-14,1]]),
    smoothRun([[-4,-18,1],[3,5],[13,26],[34,42],[64,47,1],[41,49],[17,39],[2,18],[-3,-5],[-7,-17,1]]),
    smoothRun([[10,-33,1],[-10,-28],[-36,-25],[-64,-42,1],[-49,-26],[-24,-19],[-4,-22],[11,-30,1]]),
    smoothRun([[12,-37,1],[-5,-35],[-29,-43],[-47,-65,1],[-35,-43],[-15,-32],[5,-31],[14,-34,1]]),
    smoothRun([[49,-54,1],[40,-28],[43,-6],[56,15],[78,24,1],[61,25],[50,20],[37,-6],[38,-33],[46,-53,1]]),
  ];
  const stalks = [
    ...line([[-10,5,1],[-5,-8],[10,-33],[33,-48],[54,-58,1],[71,-55,1],[84,-42,1]],3.6),
    ...line([[33,-48,1],[27,-51],[19,-51,1]],3),
    ...line([[-36,-4,1],[-13,-10],[8,-31,1]],3),
    ...line([[28,9,1],[14,-4],[11,-23],[17,-38,1]],3),
  ];
  c.group(() => {
    const cut = [
      ...line([[-40,-2,1],[-53,-8,1]],16),
      ...line([[-12,10,1],[-16,26,1]],17),
      ...line([[33,9,1],[47,9],[63,2,1]],22),
    ];
    c.fill("rice",toPath(carve([...carve(leaves,cut),...stalks],[]).map(reversedRun),{k:1}),"evenodd");
    for (const head of [ear([-10,5],-15,4,true),ear([-36,-4],-104,-7),ear([27,9],80,11)]) c.fill("rice",toPath(head.map(reversedRun),{k:1}),"evenodd");
  });
}
