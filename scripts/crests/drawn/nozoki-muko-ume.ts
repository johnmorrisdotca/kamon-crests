// 覗き向こう梅 from frame 25, right page, first row, second column. Only the upper half of the flower is visible.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, inside, thickSeg, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const FIELD = R - 6.4 - 1.5;
const HEART: V = [0, -87];
const FRONT = [
  { at: [0, -38] as V, r: 36 },
  { at: [-56, -73] as V, r: 44 },
  { at: [56, -73] as V, r: 44 },
];
const BACK = [
  { at: [-38, -43] as V, r: 32 },
  { at: [38, -43] as V, r: 32 },
];

export function nozokiMukoUmeBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-thin", R, 6.4);
  const field = disc([0, 0], FIELD);
  const oldFront = FRONT.flatMap(({ at, r }) => disc(at, r + 1.7));
  const back = carveWhere(
    [...field, ...BACK.flatMap(({ at, r }) => disc(at, r)), ...oldFront],
    (p) => vdist([0, 0], p) < FIELD
      && BACK.some(({ at, r }) => vdist(at, p) < r)
      && !FRONT.some(({ at, r }) => vdist(at, p) < r + 1.7),
  );
  const white: Region[] = [disc(HEART, 17.6)];
  for (let degrees = -66; degrees <= 66; degrees += 11) {
    const at = (radius: number): V => [radius * Math.sin(degrees * DEG), HEART[1] + radius * Math.cos(degrees * DEG)];
    white.push(thickSeg(at(16), at(46), 1.7), disc(at(46), 1.25));
  }
  const front = carveWhere(
    [...field, ...FRONT.flatMap(({ at, r }) => disc(at, r)), ...white.flat()],
    (p) => vdist([0, 0], p) < FIELD
      && FRONT.some(({ at, r }) => vdist(at, p) < r)
      && !white.some((gap) => inside(gap, p)),
  );
  const heart = carveWhere(
    [...field, ...disc(HEART, 16)],
    (p) => vdist([0, 0], p) < FIELD && vdist(HEART, p) < 16,
  );
  layerParts(c, () => {
    fillPart(c, "plum", back, { k: 1 });
    fillPart(c, "plum", front, { k: 1 });
    fillPart(c, "plum", heart, { k: 1 });
  }, true);
}
