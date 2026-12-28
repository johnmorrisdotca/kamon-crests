// 三つ割り玉: a disc of three jewels, each with its round end lying along the next one's tail. Measured from frame 26 of the 1891 crest book,
// 1.8 print pixels to the unit; every circle here is the mean of the three printed jewels.
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, carveWhere, circleCircle, disc, inside, nearest, onCircle, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { belt } from "./solid-parts.ts";

const RIM: Circle = { c: [0, 0], r: 95 };
const HEAD: Circle = { c: [28.2, 61.7], r: 47.1 };
const WHITE = 2.6;
const THIRD = 120 * DEG;
/** The curved lines across the jewel at the top: a circle and the angles its arc runs between, from past the rim to past the jewel's edge. */
const BANDS: [Circle, number, number][] = [[{ c: [-66.8, 59.1], r: 21.5 }, -68, 75], [{ c: [-51.1, 64.1], r: 32.3 }, -78, 65], [{ c: [-37.1, 70.7], r: 46.3 }, -78, 45]];

const turned = (region: Region, a: number): Region => region.map((piece) => rotated(piece, a));
const strip = (p: Piece): Region => (p.t === "L" ? thickSeg(p.a, p.b, WHITE) : thickArc(p.c, p.r, WHITE, Math.min(p.a0, p.a1), Math.max(p.a0, p.a1)));

export const mitsuwariTamaBuild = (c: Builder): void => {
  const meet = nearest(circleCircle(RIM.c, RIM.r, HEAD.c, HEAD.r), [76, 56]);
  const past: V = onCircle(HEAD.c, HEAD.r, angleOf(HEAD.c, meet) + 0.1);
  const next = (p: V): V => onCircle([0, 0], Math.hypot(...p), angleOf([0, 0], p) + THIRD);
  const [start, before] = [next(past), next(HEAD.c)];
  // The inner edge: over the next jewel's round end, along the line that touches both, and round this jewel's own end to the rim.
  const edge = belt([[...start, 0], [...before, -HEAD.r], [...HEAD.c, HEAD.r], [...past, 0]], false);
  const above: Region = [...edge, seg(past, [150, 200]), seg([150, 200], [-150, 200]), seg([-150, 200], start)];
  const rim = disc(RIM.c, RIM.r);
  const white = [...[THIRD, -THIRD].flatMap((a) => edge.map((piece) => turned(strip(piece), a))), ...BANDS.map(([{ c: at, r }, from, to]) => thickArc(at, r, WHITE, from * DEG, to * DEG))];
  const jewel = carveWhere([...rim, ...edge, ...white.flat()], (p) => inside(rim, p) && inside(above, p) && !white.some((loop) => inside(loop, p)));
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("sacred-jewel", toPath(jewel, { k: R / RIM.r, turn }), "evenodd");
};
