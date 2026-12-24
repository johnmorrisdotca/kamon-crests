// 麻の花: six petals of three round lobes about a disc, each lobe a compass circle, measured from the mean of the twelve half petals of
// frame 37 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { DEG, arcTo, carveWhere, circleCircle, disc, inside, lineCircle, mirrored, nearest, reversedRun, seg, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "hemp-flower";
const W = WEIGHT.thread;
const RING = 11.5;
const VEIN_END = 90;
const TIP: Circle = { c: [0, 82], r: 14 };
const SIDE: Circle = { c: [19, 63], r: 19 };

const petal = (): Region[] => {
  const spoke = (out: number): V => [out * Math.sin(30 * DEG), out * Math.cos(30 * DEG)];
  const corner = nearest(lineCircle([0, 0], spoke(100), SIDE.c, SIDE.r), spoke(76));
  const notch = nearest(circleCircle(TIP.c, TIP.r, SIDE.c, SIDE.r), [14, 81]);
  const right = [arcTo(TIP, [0, TIP.c[1] + TIP.r], notch, false), arcTo(SIDE, notch, corner, false), seg(corner, [0, 0])];
  const whole: Region = [...right, ...reversedRun(right.map(mirrored))];
  const paper = [thickSeg([0, 0], spoke(100), W), thickSeg([0, 0], [-spoke(100)[0], spoke(100)[1]], W), thickSeg([0, 0], [0, VEIN_END], W), disc([0, VEIN_END], W / 2), disc([0, 0], RING + W / 2)];

  return carveWhere([...whole, ...paper.flat()], (p) => inside(whole, p) && vdist(p, [0, 0]) > RING + W / 2 && !paper.some((loop) => inside(loop, p)));
};

export const asaNoHanaBuild = (c: Builder): void => {
  const one = petal();
  c.guideCircle(C0, R);
  for (let i = 0; i < 6; i += 1) c.fill(motif, toPath(one, { k: 1, turn: 60 * i }));
  c.fill(motif, toPath([disc([0, 0], RING - W / 2)], { k: 1 }));
};
