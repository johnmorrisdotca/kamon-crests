// Pieces of a drawing set out with the compass and the ruler: each names the circles and lines its outline is taken from and says
// whether a point is in it, so that pieces can be joined, crossed and cut before the outline is carved from the circles and lines.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { angleOf, carveWhere, circleCircle, disc, inside, mirrored, nearest, seg, thickArc, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";

/** A piece of the drawing: the circles and lines its outline is taken from, and whether a point is in it. */
export interface Area {
  edges: Piece[];
  has: (p: V) => boolean;
}

/** The width of a white line that parts two pieces. */
export const W = WEIGHT.thread;
export const round = (c: V, r: number): Area => ({ edges: disc(c, r), has: (p) => vdist(p, c) < r });
export const within = (region: Region): Area => ({ edges: region, has: (p) => inside(region, p) });
export const all = (...areas: Area[]): Area => ({ edges: areas.flatMap((a) => a.edges), has: (p) => areas.every((a) => a.has(p)) });
export const any = (...areas: Area[]): Area => ({ edges: areas.flatMap((a) => a.edges), has: (p) => areas.some((a) => a.has(p)) });
export const less = (area: Area, ...cuts: Area[]): Area => ({ edges: [area, ...cuts].flatMap((a) => a.edges), has: (p) => area.has(p) && !cuts.some((a) => a.has(p)) });
export const flipped = (area: Area): Area => ({ edges: area.edges.map(mirrored), has: (p) => area.has([-p[0], p[1]]) });
export const pair = (area: Area): Area => any(area, flipped(area));
/** Everything above the level line at `y`, ruled from `-reach` to `reach`. */
export const above = (y: number, reach: number): Area => ({ edges: [seg([-reach, y], [reach, y])], has: (p) => p[1] > y });
/** A white line along the middle circle of its band, from one point to another, the shorter way round. */
export const line = (circle: Circle, from: V, to: V): Area => {
  const a0 = angleOf(circle.c, from);
  let turn = angleOf(circle.c, to) - a0;
  while (turn > Math.PI) turn -= 2 * Math.PI;
  while (turn < -Math.PI) turn += 2 * Math.PI;

  return within(thickArc(circle.c, circle.r, W, a0, a0 + turn));
};
export const cross = (a: Circle, b: Circle, near: V): V => nearest(circleCircle(a.c, a.r, b.c, b.r), near);
/** A drop: a round head and the two ruled lines that touch it from a point. */
export const drop = (head: V, r: number, point: V): Area => {
  const [a, b] = circleCircle(point, Math.sqrt(vdist(point, head) ** 2 - r * r), head, r);

  return { edges: [...disc(head, r), seg(point, a), seg(b, point)], has: (p) => vdist(p, head) < r || inside([seg(point, a), seg(a, b), seg(b, point)], p) };
};
/** Inks a piece: its outline carved from its circles and lines, on the page as it stands or mirrored across the axis. */
export const ink = (c: Builder, part: string, area: Area, mirror = false): void => c.fill(part, toPath(carveWhere(area.edges, area.has), { k: 1, mirror }), "evenodd");
