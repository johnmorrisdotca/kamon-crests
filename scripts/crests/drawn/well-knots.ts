import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, carveWhere, rotated, seg, shortArc, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, CX, CY, R } from "../../construct/geo.ts";

const quarters = [0, 90, 180, 270];
const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));

const archedBand = (gap: number): Region => {
  const centreOfArc = (halfSpan: number, sagitta: number, level: number): Circle => {
    const r = (halfSpan * halfSpan + sagitta * sagitta) / (2 * sagitta);
    return { c: [0, level + sagitta - r], r };
  };
  const level = 1.8 - gap;
  const outer = R - 1.7 + gap;
  const inner = R * 0.735 - gap;
  const outerCircle = centreOfArc(outer, 43 + 2 * gap, level);
  const innerCircle = centreOfArc(inner, 25 - 2 * gap, level);
  const outerLeft: V = [-outer, level];
  const outerRight: V = [outer, level];
  const innerLeft: V = [-inner, level];
  const innerRight: V = [inner, level];
  return [shortArc(outerCircle, outerLeft, outerRight), seg(outerRight, innerRight),
    shortArc(innerCircle, innerRight, innerLeft), seg(innerLeft, outerLeft)];
};

/** Four compass bands, each covered at the left crossing by the next band. */
export const wachigaiIBuild = (c: Builder): void => {
  c.precision(3);
  const cover = archedBand(1.25).map((piece) => rotated(piece, 90 * DEG));
  const top = carve([archedBand(0)], [cover]);
  for (const angle of quarters) {
    const bands = top.map((loop) => loop.map((piece) => rotated(piece, angle * DEG)));
    c.fill("well-frame", toPath(bands, { k: 1 }), "evenodd");
  }
};

/** Four rounded quarters share a solid centre. A radial slot reaches each small outer eye. */
export const chuwaNiMusubiIBuild = (c: Builder): void => {
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  const halfGap = 3.1;
  const radiusFromCentre = (reach + halfGap) / (Math.SQRT2 + 1);
  const r = radiusFromCentre - halfGap;
  const o = radiusFromCentre;
  const depth = reach * 0.30;
  const topLeft: Region = [
    seg([-halfGap, depth], [-halfGap, o]),
    arcA([-o, o], r, 0, 270 * DEG),
    seg([-o, halfGap], [-depth, halfGap]),
    seg([-depth, halfGap], [-depth, -halfGap]),
  ];
  const outlines = quarters.flatMap((angle) => topLeft.map((piece) => rotated(piece, angle * DEG)));
  const eye = reach * 0.59;
  const keyhole = (offset: number, width: number): V => {
    const along = eye + offset;
    return [(-along + width) / Math.SQRT2, (along + width) / Math.SQRT2];
  };
  const stem = 1.55;
  const notch = polygon([
    keyhole(reach - eye + 2, -stem), keyhole(7, -stem), keyhole(3, -7), keyhole(-4, -7),
    keyhole(-10, 0), keyhole(-4, 7), keyhole(3, 7), keyhole(7, stem), keyhole(reach - eye + 2, stem),
  ]);
  const outerEyes = quarters.map((angle) => notch.map((piece) => rotated(piece, angle * DEG)));
  const centre = polygon([[-3.15, -3.15], [3.15, -3.15], [3.15, 3.15], [-3.15, 3.15]]);
  c.fill("well-frame", toPath(carve([outlines], [centre, ...outerEyes]), { k: 1 }), "evenodd");
};

/**
 * One cord tied into four equal loops: the four sides of a square on its corners, each run on past the corners, bent outward
 * through a small circle and opening a little to a half circle. At each corner the side that rises to the right lies over.
 */
export const musubiIgetaBuild = (c: Builder): void => {
  c.precision(3);
  const [band, gap, offset, tip, cap, bend, lean] = [10, 1.2, 15, 90, 15.5, 20, 10 * DEG];
  const corner = offset * Math.SQRT2;
  const half = band / 2;
  const capCentre: V = [0, tip - cap];
  const rise: V = [Math.SQRT1_2, Math.SQRT1_2];
  const open: V = [Math.sin(lean), Math.cos(lean)];
  const touch: V = [capCentre[0] + cap * Math.cos(lean), capCentre[1] - cap * Math.sin(lean)];
  // The bend's centre stands `bend` inside both the side's line and the opening line.
  const inside = (p: V, d: V): V => [p[0] - d[1] * bend, p[1] + d[0] * bend];
  const meetLines = (p: V, d: V, q: V, e: V): V => {
    const t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / (d[0] * e[1] - d[1] * e[0]);

    return [p[0] + d[0] * t, p[1] + d[1] * t];
  };
  const bendCentre = meetLines(inside([0, corner], rise), rise, inside(touch, open), open);
  const leave: V = [bendCentre[0] + rise[1] * bend, bendCentre[1] - rise[0] * bend];
  const upright: V = [bendCentre[0] + open[1] * bend, bendCentre[1] - open[0] * bend];
  const turn = (p: V, quarter: number): V => {
    const a = (quarter * Math.PI) / 2;

    return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
  };
  const toLine = (p: V, a: V, b: V): number => {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)));

    return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t);
  };
  const toArc = (p: V, centre: V, r: number, from: number, to: number): number => {
    const turned = Math.atan2(p[1] - centre[1], p[0] - centre[0]);
    const a = turned < from - 1e-9 ? turned + 2 * Math.PI : turned;

    return a >= from - 1e-9 && a <= to + 1e-9 ? Math.abs(Math.hypot(p[0] - centre[0], p[1] - centre[1]) - r) : Infinity;
  };
  const bendFrom = Math.atan2(leave[1] - bendCentre[1], leave[0] - bendCentre[0]);
  const bendTo = Math.atan2(upright[1] - bendCentre[1], upright[0] - bendCentre[0]);
  // The side that rises to the right through the top corner, and on round the right half of the top loop.
  const rising = ([x, y]: V): number => Math.min(toLine([x, y], [-corner, 0], leave), toArc([x, y], bendCentre, bend, bendFrom, bendTo));
  // The top loop and the side that leads into it, with the crest turned so that the loop stands upright.
  const toCord = ([x, y]: V): number => {
    const ax = Math.abs(x);

    return Math.min(
      rising([x, y]),
      toLine([x, y], [-leave[0], leave[1]], [0, corner]),
      toArc([ax, y], bendCentre, bend, bendFrom, bendTo),
      toLine([ax, y], upright, touch),
      toArc([x, y], capCentre, cap, -lean, Math.PI + lean),
    );
  };
  const inked = (p: V): boolean => {
    for (let q = 0; q < 4; q += 1) {
      const [x, y] = turn(p, q);
      const off = rising([x, y]);
      if (Math.hypot(x, y - corner) < band && off <= half + gap) return off <= half;
    }

    return [0, 1, 2, 3].some((q) => toCord(turn(p, q)) <= half);
  };
  const far = 2 * R;
  const lineAt = (a: V, d: V, shift: number): [V, V] => [
    [a[0] - d[1] * shift - d[0] * far, a[1] + d[0] * shift - d[1] * far],
    [a[0] - d[1] * shift + d[0] * far, a[1] + d[0] * shift + d[1] * far],
  ];
  const unit = [
    ...[half, -half, half + gap, -half - gap].map((d) => lineAt([0, corner], rise, d)),
    ...[half, -half].flatMap((d) => [lineAt(touch, open, d), lineAt([-touch[0], touch[1]], [-open[0], open[1]], d)]),
  ];
  const lines = [0, 1, 2, 3].flatMap((q) => unit.map(([a, b]) => seg(turn(a, q), turn(b, q))));
  const circles = [0, 1, 2, 3].flatMap((q) => [
    ...[bend + half, bend - half, bend + half + gap, bend - half - gap].flatMap((r) => [arcA(turn(bendCentre, q), r, 0, 2 * Math.PI), arcA(turn([-bendCentre[0], bendCentre[1]], q), r, 0, 2 * Math.PI)]),
    ...[cap + half, cap - half].map((r) => arcA(turn(capCentre, q), r, 0, 2 * Math.PI)),
  ]);
  c.guideCircle(C0, R);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  c.guideLine([CX - R, CY], [CX + R, CY]);
  c.fill("well-frame", toPath(carveWhere([...lines, ...circles], inked), { k: 1 }));
};
