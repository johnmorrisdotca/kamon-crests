import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, carve, carveWhere, circleThrough, disc, inside, mirrored, reversedRun, rotated, seg, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { curledBand } from "./quince-band.ts";

const sword = (gap: number): Region => {
  const shoulder: V = [16 + gap, 81];
  const root: V = [1.5 + gap, 9];
  const tip: V = [0, R];
  const edge = shortArc(circleThrough(root, shoulder, 127, [135, 23]), root, shoulder);
  const point = shortArc(circleThrough(shoulder, tip, 84, [55, 155]), shoulder, tip);
  const right = [edge, point];
  return [...right, ...reversedRun(right.map(mirrored)), seg([-root[0], root[1]], root)];
};

const petal = (): Region[] => {
  const lobes = [disc([0, 0], 33), disc([0, 40], 11), disc([-12, 33], 10), disc([12, 33], 10)];
  const foot = disc([0, 0], 13.5);
  const stamen = thickSeg([0, 0], [0, 25], 4.5);
  const end = disc([0, 25], 2.25);
  const sides = [-1, 1].map((side) => thickSeg([0, 0], [side * 42, 60], 2));
  return carveWhere([...lobes.flat(), ...foot, ...stamen, ...end, ...sides.flat()],
    (p) => p[1] > Math.abs(p[0]) * 60 / 42 && !inside(foot, p) && lobes.some((lobe) => inside(lobe, p))
      && !inside(stamen, p) && !inside(end, p) && !sides.some((side) => inside(side, p)));
};

export const kenUriNukiBuild = (c: Builder): void => {
  const blade = sword(0);
  const cuts = [-36, 36].map((angle) => sword(1.8).map((piece) => rotated(piece, angle * DEG)));
  const band = carve(curledBand({ c: [0, 30], r: 35 }, { c: [0, 30], r: 27 }, { c: [22, 50], r: 6 }, 3, 0), cuts);
  const flower = carve(petal(), cuts);
  const swords = carve([blade], [disc([0, 0], 13.5)]);
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(5);
  const turns = [0, 72, 144, 216, 288];
  const round = (loops: Region[]): Region[] => turns.flatMap((turn) =>
    loops.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))));
  for (const turn of turns) c.fill("quince-lobes", toPath(band.map(clockwiseOutline), { k: 1, turn }));
  c.fill("karahana", toPath([...round(flower), disc([0, 0], 12)].map(clockwiseOutline), { k: 1 }));
  c.fill("sword", toPath(round(swords).map(clockwiseOutline), { k: 1, turn: 36 }));
};
