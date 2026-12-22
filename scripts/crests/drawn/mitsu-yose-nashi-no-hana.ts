import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import {
  DEG, arcTo, carve, circleCircle, disc, mirrored, nearest, onCircle, reversedRun, rotated, thickSeg, toPath, touch,
} from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const ORIGIN: V = [0, 0];
const HEART = 8.5;
const MOTIF = "pear-blossom";
const PAPER = WEIGHT.hair;
const HEART_EDGE: Circle = { c: ORIGIN, r: HEART + PAPER };

function petal(reach: number, radius: number, flankRadius: number, margin = 0): Region {
  const cap: Circle = { c: [0, reach - radius], r: radius + margin };
  const flank: Circle = {
    c: nearest(circleCircle(ORIGIN, flankRadius, cap.c, flankRadius - radius), [-flankRadius, 0]),
    r: flankRadius + margin,
  };
  const join = touch(flank, cap);
  const heel = { ...HEART_EDGE, r: HEART_EDGE.r - margin };
  const foot = nearest(circleCircle(flank.c, flank.r, heel.c, heel.r), [0, heel.r]);
  const right = [arcTo(cap, [0, reach + margin], join, false), arcTo(flank, join, foot, false)];
  const base = arcTo(heel, foot, [-foot[0], foot[1]], true);

  return [...right, base, ...reversedRun(right.map(mirrored))];
}

const turnRegion = (region: Region, turn: number): Region => region.map((edge) => rotated(edge, -turn * DEG));

export function mitsuYoseNashiNoHanaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const petals = (margin: number) => {
    const short = petal(38, 13, 78, margin);
    const long = petal(70, 14, 160, margin);

    return [short, turnRegion(long, 90), turnRegion(short, 180), turnRegion(long, 270)];
  };
  const front = petals(0);
  const rear = [-19, 19].flatMap((x) => [-15, 15].map((y) => disc([x, y], 15)));
  const rays = [25, 41, 25, 41].map((end, i) => {
    const ray = thickSeg([0, HEART], [0, end], PAPER);
    return turnRegion(ray, i * 90);
  });
  const clearHeart = disc(ORIGIN, HEART_EDGE.r);
  const backs = carve(rear, [clearHeart, ...petals(PAPER)]).map(reversedRun);
  const faces = front.map((outline, i) => carve([outline], [rays[i]]).map(reversedRun));

  for (const turn of [0, 120, 240]) {
    const at = onCircle(ORIGIN, 54, (90 - turn) * DEG);
    const placing = { k: 1, at, turn };
    c.group(() => {
      c.fill(MOTIF, toPath(backs, placing), "evenodd");
      for (const face of faces) c.fill(MOTIF, toPath(face, placing), "evenodd");
      c.fill(MOTIF, toPath([disc(ORIGIN, HEART)], placing));
    });
  }
}
