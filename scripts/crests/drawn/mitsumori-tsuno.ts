// Three horns bent into loops round a disc, from frame 28 of the 1891 crest book. Every curve is an arc of a circle that touches the next.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleCircle, disc, mirrored, nearest, onCircle, reversedRun, seg, shortArc, thickSeg, toPath, touch, vadd, vmul } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const WHITE = 2;
const HALF = WHITE / 2;
/** The middle of the printed line round the disc. */
const HEART: Circle = { c: [0, 0], r: 14.5 };
const HEAD: Circle = { c: [0, 53], r: 43 };
const HOLLOW: Circle = { c: [0, 51], r: 28 };
/** How far out neighbouring loops lie side by side. */
const SIDE = 31;
const MARKS = [-40, -30, -20, -10, 0, 10, 20, 30, 40];

/** The circle of radius `r` through a point that holds another circle inside it and touches it, and where they touch. */
const flank = (from: V, inner: Circle, r: number): { circle: Circle; end: V } => {
  const c = nearest(circleCircle(inner.c, r - inner.r, from, r), [-R, R]);

  return { circle: { c, r }, end: touch({ c, r }, inner) };
};

const loop = (): Region[] => {
  const along = onCircle([0, 0], 1, 30 * DEG);
  const beside = (far: number): V => vadd(vmul(along, far), [-along[1] * HALF, along[0] * HALF]);
  const root = HEART.r + HALF;
  const [foot, side] = [beside(Math.sqrt(root ** 2 - HALF ** 2)), beside(SIDE)];
  const toe = onCircle([0, 0], root, 57 * DEG);
  const outside = flank(side, HEAD, 90);
  const inside = flank(toe, HOLLOW, 70);
  const [shoulder, waist] = [outside.end, inside.end];
  const half: Region = [
    seg(foot, side),
    shortArc(outside.circle, side, shoulder),
    arcTo(HEAD, shoulder, [0, HEAD.c[1] + HEAD.r], true),
  ];
  const hollow: Region = [
    arcTo(HOLLOW, [0, HOLLOW.c[1] + HOLLOW.r], waist, false),
    shortArc(inside.circle, waist, toe),
    arcTo({ c: [0, 0], r: root }, toe, foot, false),
  ];
  const other = [half, hollow].map((run) => reversedRun(run.map(mirrored)));
  const horn: Region = [...half, ...other[0], ...other[1], ...hollow];

  return carve([horn], MARKS.map((angle) => thickSeg(onCircle(HOLLOW.c, HOLLOW.r - 3, (90 - angle) * DEG), onCircle(HOLLOW.c, HOLLOW.r + 11.5, (90 - angle) * DEG), WHITE)));
};

export const mitsumoriTsunoBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const horn = loop();
  for (const turn of [0, 120, 240]) c.fill("horn", toPath(horn, { k: 1, turn }));
  c.fill("horn", toPath([disc([0, 0], HEART.r - HALF)], { k: 1 }));
};
