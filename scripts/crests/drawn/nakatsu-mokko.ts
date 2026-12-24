// The Nakatsu quince from frame 44 of the 1891 crest book: straight-edged lobes in a cross round the curled bands and the flower of 木瓜.
import type { Builder } from "../../construct/builder.ts";
import { carve, circleCircle, disc, nearest, seg, thickSeg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { MOKKO_HEART, SIDE, UPRIGHT, mokkoUnit } from "./mokko.ts";
import { curledBand } from "./quince-band.ts";

const WHITE = 2;
/** The flower is drawn at this part of its size in the plain quince. */
const FLOWER = 0.87;
/** The inside corner of the cross where an upright lobe meets a side one. */
const CORNER: V = [46, 33];

interface Arm {
  /** The middle of the printed line between the lobe and its band. */
  line: Circle;
  bulb: V;
  half: number;
  foot: number;
  reach: number;
}

const TOP: Arm = { line: { c: [0, 6], r: 35.5 }, bulb: [24, 25.4], half: CORNER[0], foot: CORNER[1], reach: 71 };
const FLANK: Arm = { line: { c: [0, 29], r: 24.5 }, bulb: [19.5, 32.6], half: CORNER[1], foot: CORNER[0], reach: 90 };

const swapped = ([x, y]: V): V => [y, x];
const mirrored = ([x, y]: V): V => [-x, y];

const armBuild = ({ line, bulb, half, foot, reach }: Arm, other: Arm): Region[] => {
  const join = nearest(circleCircle(line.c, line.r, swapped(other.line.c), other.line.r), [half, foot]);
  const corner: V = [half, foot];
  const slant = vsub(corner, join);
  const inside = vsub(join, slant);
  const outside = vadd(corner, vmul(slant, 0.5));
  const edges: V[] = [[-half, reach], [half, reach], corner, inside, mirrored(inside), mirrored(corner)];
  const face = edges.map((point, i) => seg(point, edges[(i + 1) % edges.length]));
  const lobe = carve([face], [disc(line.c, line.r + WHITE / 2), thickSeg(inside, outside, WHITE), thickSeg(mirrored(inside), mirrored(outside), WHITE)]);
  const outer = { c: line.c, r: line.r - WHITE / 2 };

  return [...lobe, ...curledBand(outer, { c: line.c, r: outer.r - 4.5 }, { c: bulb, r: 3.9 }, 5, 2.4)];
};

export const nakatsuMokkoBuild = (c: Builder): void => {
  c.precision(3);
  const arms = [armBuild(TOP, FLANK), armBuild(FLANK, TOP)];
  const petals = [UPRIGHT, { ...SIDE, petalShoulder: { c: [11, 26] as V, r: 9 } }].map((lobe) => mokkoUnit(lobe).flower);
  for (const turn of [0, 90, 180, 270]) c.fill("quince-lobes", toPath(arms[(turn / 90) % 2], { k: 1, turn }));
  for (const turn of [0, 90, 180, 270]) c.fill("karahana", toPath(petals[(turn / 90) % 2], { k: FLOWER, turn }));
  c.fill("karahana", toPath([disc([0, 0], MOKKO_HEART)], { k: FLOWER }));
};
