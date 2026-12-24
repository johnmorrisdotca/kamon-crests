// Two round bells in a medium ring, from frame 45 of the 1891 crest book. One bell is built upright and set down twice.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, bowedArc, carve, circleThrough, disc, moved, onCircle, rotated, seg, shortArc, thickArc, thickSeg, toPath, touch, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";

const WHITE = 2;
const BODY: Circle = { c: [0, 0], r: 52 };
const KNOB: Circle = { c: [0, 49], r: 7.5 };
const COLLAR: Circle = { c: [0, 64], r: 23.2 };
const HOLE: Circle = { c: [0, -37.5], r: 5.7 };
const NECK = 2.5;
/** The foot of a bell on the far side of its slot, which the left bell does not show. */
const BEYOND: Region = [seg([0, HOLE.c[1]], [0, -60]), seg([0, -60], [25, -60]), seg([25, -60], [25, HOLE.c[1]]), seg([25, HOLE.c[1]], [0, HOLE.c[1]])];

const line = (a: V, b: V, bow: number): Region => {
  const arc = bowedArc(a, b, bow);
  if (arc.t !== "A") return thickSeg(a, b, WHITE);

  return thickArc(arc.c, arc.r, WHITE, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
};

/** The rim from one side of the slot round to the other, and the keyhole slot itself with its two rounded lips. */
const bodyOutline = (): Region => {
  const lip = 2.7;
  const neck = 3.5;
  const side = (s: 1 | -1): { rim: V; low: V; high: V; hole: V; lip: Circle; neck: Circle } => {
    const x = NECK + lip;
    const lipCircle: Circle = { c: [s * x, -Math.sqrt((BODY.r - lip) ** 2 - x ** 2)], r: lip };
    const nx = NECK + neck;
    const neckCircle: Circle = { c: [s * nx, HOLE.c[1] - Math.sqrt((HOLE.r + neck) ** 2 - nx ** 2)], r: neck };

    return { rim: vmul(lipCircle.c, BODY.r / (BODY.r - lip)), low: [s * NECK, lipCircle.c[1]], high: [s * NECK, neckCircle.c[1]], hole: touch(HOLE, neckCircle), lip: lipCircle, neck: neckCircle };
  };
  const [right, left] = [side(1), side(-1)];

  return [
    arcTo(BODY, right.rim, left.rim, true),
    shortArc(left.lip, left.rim, left.low),
    seg(left.low, left.high),
    shortArc(left.neck, left.high, left.hole),
    arcTo(HOLE, left.hole, right.hole, false),
    shortArc(right.neck, right.hole, right.high),
    seg(right.high, right.low),
    shortArc(right.lip, right.low, right.rim),
  ];
};

/** The knob, or the paper round it: its foot is a shallow arc, and `grow` moves its whole edge out by the same amount. */
const dome = (grow: number): Region => {
  const half = Math.sqrt(KNOB.r ** 2 - 1);
  const ends: V[] = [[-half, KNOB.c[1] - 1], [half, KNOB.c[1] - 1]];
  const foot = circleThrough(ends[0], ends[1], 28, [0, 100]);
  if (grow === 0) return [arcTo(foot, ends[0], ends[1], true), arcTo(KNOB, ends[1], ends[0], true)];
  const [low, high] = [foot, KNOB].map((circle) => ends.map((end) => vadd(circle.c, vmul(vsub(end, circle.c), 1 + grow / circle.r))));

  return [
    arcTo({ c: foot.c, r: foot.r + grow }, low[0], low[1], true),
    arcTo({ c: ends[1], r: grow }, low[1], high[1], true),
    arcTo({ c: KNOB.c, r: KNOB.r + grow }, high[1], high[0], true),
    arcTo({ c: ends[0], r: grow }, high[0], low[0], true),
  ];
};

const bell = (): Region[] => {
  const scallops: V[] = [[-30.3, 42.2], [-18.7, 35.3], [-7.2, 31.7], [7.2, 31.7], [18.7, 35.3], [30.3, 42.2]];
  const bows = [-2.8, -3.2, -2.8, -3.2, -2.8];
  const cuts: Region[] = [
    dome(WHITE),
    thickArc(COLLAR.c, COLLAR.r, WHITE, -150 * DEG, -30 * DEG),
    ...[124, 116].map((y) => thickArc([0, y], 124, WHITE, -117 * DEG, -63 * DEG)),
    ...bows.map((bow, i) => line(scallops[i], scallops[i + 1], bow)),
    ...scallops.slice(1, 5).map((end, i) => thickSeg(onCircle(COLLAR.c, COLLAR.r, [-130.5, -103, -77, -49.5][i] * DEG), end, WHITE)),
    ...scallops.map((point) => disc(point, WHITE / 2)),
  ];

  return [dome(0), ...carve([bodyOutline()], cuts)];
};

const placed = (loops: Region[], lean: number, at: V): Region[] => loops.map((loop) => loop.map((piece) => moved(rotated(piece, -lean * DEG), at)));

export const chuwaNiFutatsuSuzuBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-medium");
  const one = bell();
  const right: V = [22, 7];
  const left: V = [-23, -3];
  c.fill("bell", toPath(placed(one, 5, right), { k: 1 }));
  c.fill("bell", toPath(carve(placed(one, -20, left), [disc(right, BODY.r + WHITE), ...placed([BEYOND], -20, left)]), { k: 1 }));
};
