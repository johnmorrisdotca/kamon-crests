// 蛇の目鷹の羽: three hawk feathers bent round a circle inside a thin ring, measured from the mean of the three feathers of frame 25 of
// the 1891 crest book. Angles are clockwise from upright.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, carve, disc, reversedRun, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R, circle } from "../../construct/geo.ts";

const motif = "hawk-feather";
const W = 2;
const RIM = 90;
const SHAFT = 62;
const HOLE = 38;
const TIP = 70;
const LAG = { out: 13, in: 10, arm: 11 };
const BARS = [TIP - 82, TIP - 32];
const PITCH = 7.5;

const at = (r: number, clock: number): V => [r * Math.sin(clock * DEG), r * Math.cos(clock * DEG)];
const edge = [bowedArc(at(RIM, TIP - LAG.out), at(SHAFT, TIP), 4), bowedArc(at(SHAFT, TIP), at(HOLE, TIP - LAG.in), 3)];
/** The white line along a piece of the edge, run on a little at both ends. */
const band = (p: Piece): Region => {
  if (p.t === "L") return thickSeg(p.a, p.b, W);
  const past = (Math.sign(p.a1 - p.a0) * 2 * W) / p.r;

  return thickArc(p.c, p.r, W, p.a0 - past, p.a1 + past);
};
const before = (region: Region): Region => region.map((p) => rotated(p, 120 * DEG));

const feather = (): Region[] => {
  const rim = arcA([0, 0], RIM, (90 - TIP + LAG.out + 120) * DEG, (90 - TIP + LAG.out) * DEG);
  const hole = arcA([0, 0], HOLE, (90 - TIP + LAG.in) * DEG, (90 - TIP + LAG.in + 120) * DEG);
  const parting = [...edge.map(band), disc(at(SHAFT, TIP), W / 2)];
  const arms = BARS.flatMap((bar) => [-1, 0, 1].flatMap((j) => {
    const point = at(SHAFT, bar + j * PITCH);
    const middle = at(SHAFT, bar);
    const along = (r: number): V => {
      const end = at(r, bar - LAG.arm);
      return [point[0] + end[0] - middle[0], point[1] + end[1] - middle[1]];
    };

    return [thickSeg(point, along(RIM + 14), W), thickSeg(point, along(HOLE - 14), W)];
  }));

  return carve(
    [[rim, ...edge, hole, ...reversedRun(before(edge))]],
    [...parting, ...parting.map(before), ...arms, thickArc([0, 0], SHAFT, W, 0, 360 * DEG), thickArc([0, 0], RIM, W, 0, 360 * DEG)],
  );
};

export const janomeTakanohaBuild = (c: Builder): void => {
  const one = feather();
  c.guideCircle(C0, R);
  c.fill("frame", circle(C0, R).join(circle(C0, RIM + W / 2)), "evenodd");
  for (const turn of [0, 120, 240]) c.fill(motif, toPath(one, { k: 1, turn }));
};
