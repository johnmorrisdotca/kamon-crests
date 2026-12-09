// 香い向こう梅 from frame 24 L r3c4. Five round lobes hold one field of rays and dots.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const CENTRE: V = [0, 0];
const at = (radius: number, turn: number): V => [radius * Math.sin(turn * DEG), radius * Math.cos(turn * DEG)];
const turns = [0, 72, 144, 216, 288];
const lobes = turns.map((turn) => disc(at(53, turn), 40));
const paper: Region[] = [disc(CENTRE, 16)];
for (let turn = 0; turn < 360; turn += 12) {
  const tip = at(48.5, turn);
  paper.push(thickSeg(at(14, turn), tip, 1.65), disc(tip, 1.47));
}
for (const turn of turns) {
  paper.push(disc(at(70, turn), 1.9), disc(at(63, turn - 6.7), 1.9), disc(at(63, turn + 6.7), 1.9));
}
const ink = carve(lobes, paper);

export function kaoiMukoUmeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 53);
  c.guideSpokes(5, 0, R);
  layerParts(c, () => {
    fillPart(c, "plum", ink, { k: 1 });
    fillPart(c, "plum", [disc(CENTRE, 14)], { k: 1 });
  }, true);
}
