// 五用梅, frame 25, right page, third row, second column. Five petal caps surround a field of stamens and dots.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, bowedArc, carveWhere, circleCircle, disc, inside, nearest, reversed, rotated, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = (radius: number, turn: number): V => [radius * Math.sin(turn * DEG), radius * Math.cos(turn * DEG)];
const turns = [0, 72, 144, 216, 288];
const cap: Circle = { c: [0, 49], r: 44 };
const right = nearest(circleCircle(cap.c, cap.r, at(49, 72), cap.r), [42, 58]);
const left: V = [-right[0], right[1]];
const seam = bowedArc(right, left, 15);
const petal = [arcTo(cap, left, right, false), seam];

export function goyoUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  if (seam.t !== "A") throw new Error("Plum petal seam must be an arc.");
  const field = turns.map((turn) => rotated(reversed(seam), -turn * DEG));
  const margins = turns.map((turn) => thickArc(seam.c, seam.r, 3.8, seam.a0, seam.a1)
    .map((piece) => rotated(piece, -turn * DEG)));
  const paper: Region[] = [disc([0, 0], 15.9), ...margins];
  for (let turn = 0; turn < 360; turn += 12) paper.push(thickSeg(at(14, turn), at(40, turn), 1.7), disc(at(40, turn), 1.15));
  for (const turn of turns) {
    paper.push(disc(at(53, turn + 36), 1.9), disc(at(47, turn + 30), 1.9), disc(at(47, turn + 42), 1.9));
  }
  const ink = carveWhere([...field, ...paper.flat()], (p) => inside(field, p) && !paper.some((gap) => inside(gap, p)));
  layerParts(c, () => {
    for (const turn of turns) fillPart(c, "plum", [petal], { k: 1, turn });
    fillPart(c, "plum", ink, { k: 1 });
    fillPart(c, "plum", [disc([0, 0], 14.3)], { k: 1 });
  }, true);
}
