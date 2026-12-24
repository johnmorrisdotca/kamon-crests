import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, onCircle, seg, thickSeg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const part = "hemp-leaf";
const paper = 2;
const long = 60.4;
const short = long / Math.sqrt(3);
const apart = 71.2;
const toward = (from: V, turn: number, reach: number): V => vadd(from, onCircle([0, 0], reach, (90 - turn) * DEG));
const lower: V = toward([0, 0], 240, apart / 2);
const upper: V = toward([0, 0], 60, apart / 2);

/** The white line from a heart, run on past the corner so that no ink is left beside its end. */
const line = (heart: V, to: V): Region => thickSeg(heart, vadd(heart, vmul(vsub(to, heart), 1.1)), paper);
/** Half a leaf: from the heart to its side corner and its tip. Both edges at the heart keep half a white line. */
const half = (heart: V, side: V, tip: V): Region[] =>
  carve([[seg(heart, side), seg(side, tip), seg(tip, heart)]], [line(heart, tip), line(heart, side)]);
const leafHalf = (heart: V, side: number, tip: number): Region[] => half(heart, toward(heart, side, short), toward(heart, tip, long));

const lowerHalves: [side: number, tip: number][] = [[330, 0], [150, 180], [210, 180], [270, 240], [330, 300]];
const upperHalves: [side: number, tip: number][] = [[330, 0], [30, 0], [30, 60], [90, 120], [150, 120], [210, 180], [270, 300]];

/** The half leaf between the two hearts, cut from both. */
const corner = toward(upper, 270, short);
const shared = carve([[seg(lower, corner), seg(corner, upper), seg(upper, lower)]], [line(lower, upper), line(lower, corner), line(upper, corner)]);

export const yabureAsaNoHaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const [side, tip] of upperHalves) c.fill(part, toPath(leafHalf(upper, side, tip), { k: 1 }));
  for (const [side, tip] of lowerHalves) c.fill(part, toPath(leafHalf(lower, side, tip), { k: 1 }));
  c.fill(part, toPath(shared, { k: 1 }));
  c.fill(part, toPath([thickSeg(toward(lower, 120, 2.4), toward(lower, 120, long * 0.9), 2.4)], { k: 1 }));
};
