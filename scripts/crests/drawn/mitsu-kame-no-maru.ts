import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";
import { turtleMantle } from "../library/turtle-mantle.ts";
import { roundTurtleShell } from "../library/turtle-shell-rounded.ts";
import { turtleClaw, turtleHead } from "./oikake-futatsu-kame.ts";

const motif = "turtle";
const turned = ([x, y]: V, turn: number): V => {
  const a = -turn * DEG;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const ear = (a: V, tip: V, b: V): Region => [bowedArc(a, tip, .6), bowedArc(tip, b, .6), bowedArc(b, a, 0)];
const ears: Region[] = [ear([-13, 38], [-9, 47], [-5, 39]), ear([-3, 36], [4, 43], [4, 29])];

export function mitsuKameNoMaruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    for (const turn of [0, 120, 240]) turtleMantle.build(c, [0, 0], turn + 21, R, { motif, depth: .48, sweep: 150, fibres: 11, mirror: true });
    for (const turn of [0, 120, 240]) {
      fillPart(c, motif, [...turtleHead, ...ears], { k: .68, at: turned([45, 9], turn), turn: turn - 7 }, PAPER);
      fillPart(c, motif, turtleClaw, { k: .6, at: turned([22, -2], turn), turn: turn - 75 }, PAPER);
      fillPart(c, motif, turtleClaw, { k: .5, at: turned([72, 6], turn), turn: turn + 40 }, PAPER);
      roundTurtleShell.build(c, turned([51, -34], turn), turn - 10, 74, { motif, paper: PAPER, keyline: PAPER });
    }
  }));
}
