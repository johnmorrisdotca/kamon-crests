// 三ッ組あわ (三つ組み粟), frame 35 of the 1892 crest book: three six-sided cells joined like a net, in a ring. The print is a figure
// of lines: the sloping sides are ruled, and each of the five upright sides is a chain of four small loops, two lines twisted together.
//
// The frame: the centre at (0, 0), where the three cells meet, x to the right, y up, in the page's own units.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { carveWhere, disc, seg, toPath } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";

export const MITSU_KUMI_AWA = { line: 2, loops: 4, bulge: 1.9 } as const;

export function mitsuKumiAwaBuild(c: Builder): void {
  const m = MITSU_KUMI_AWA;
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  const half = m.line / 2;
  // The three corners farthest from the centre are two sides away from it, and their round ends touch the ring's white.
  const side = (reach - half) / 2;
  const wide = (side * Math.sqrt(3)) / 2;
  c.guideCircle(C0, 2 * side);
  const cells: V[] = [[0, side], [wide, -side / 2], [-wide, -side / 2]];
  for (const [x, y] of cells) c.stepRound(side, [C0[0] + x, C0[1] - y]);
  const top: V = [0, 2 * side];
  const ruled: [V, V][] = [
    [[-wide, 1.5 * side], top],
    [top, [wide, 1.5 * side]],
    [[wide, side / 2], [0, 0]],
    [[0, 0], [-wide, side / 2]],
    ...[1, -1].flatMap((k): [V, V][] => [
      [[k * wide, side / 2], [2 * k * wide, 0]],
      [[2 * k * wide, -side], [k * wide, -1.5 * side]],
      [[k * wide, -1.5 * side], [0, -side]],
    ]),
  ];
  // The upright sides, each by its upper end.
  const twisted: V[] = [[wide, 1.5 * side], [-wide, 1.5 * side], [2 * wide, 0], [0, 0], [-2 * wide, 0]];
  const corners: V[] = [...ruled.flat(), ...twisted.flatMap(([x, y]): V[] => [[x, y], [x, y - side]])].filter((p, i, all) => all.findIndex((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-6) === i);
  // A loop is a lens: two arcs of one radius through its two ends, bulging to either side of the upright.
  const pitch = side / m.loops;
  const radius = (pitch * pitch / 4 + m.bulge * m.bulge) / (2 * m.bulge);
  const arcs = twisted.flatMap(([x, y]) => Array.from({ length: m.loops }, (_, i) => i).flatMap((i) => [1, -1].map((k) => {
    const from: V = [x, y - i * pitch];
    const to: V = [x, y - (i + 1) * pitch];
    const centre: V = [x + k * (radius - m.bulge), y - (i + 0.5) * pitch];
    return { from, to, centre };
  })));
  const cross = (u: V, v: V): number => u[0] * v[1] - u[1] * v[0];
  const onArc = (p: V): boolean => arcs.some(({ from, to, centre }) => {
    const w: V = [p[0] - centre[0], p[1] - centre[1]];
    if (Math.abs(Math.hypot(w[0], w[1]) - radius) > half) return false;
    const u: V = [from[0] - centre[0], from[1] - centre[1]];
    const v: V = [to[0] - centre[0], to[1] - centre[1]];
    const turn = Math.sign(cross(u, v));
    return cross(u, w) * turn >= 0 && cross(w, v) * turn >= 0;
  });
  const onRuled = (p: V): boolean => ruled.some(([a, b]) => {
    const d: V = [b[0] - a[0], b[1] - a[1]];
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1])));
    return Math.hypot(p[0] - a[0] - t * d[0], p[1] - a[1] - t * d[1]) <= half;
  });
  const over = 2;
  const pieces: Piece[] = [
    ...ruled.flatMap(([a, b]) => {
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const d: V = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
      return [1, -1].map((k) => seg([a[0] - d[0] * over - k * d[1] * half, a[1] - d[1] * over + k * d[0] * half], [b[0] + d[0] * over - k * d[1] * half, b[1] + d[1] * over + k * d[0] * half]));
    }),
    ...corners.flatMap((p) => disc(p, half)),
    ...arcs.flatMap(({ centre }) => [...disc(centre, radius + half), ...disc(centre, radius - half)]),
  ];
  c.fill("millet", toPath(carveWhere(pieces, (p) => onRuled(p) || onArc(p)), { k: 1 }), "evenodd");
}
