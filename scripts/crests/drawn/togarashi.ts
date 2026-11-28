import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcTo, carve, disc, rotated, seg, thickArc, thickSeg, toPath, vdist, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";

const chili = "chili-pepper";
const origin: V = [0, 0];
type Arc = Extract<Piece, { t: "A" }>;

/** The circle through three points: its centre is where the bisectors of two chords cross. */
function circleOf(p: V, q: V, s: V): Circle {
  const d = 2 * (p[0] * (q[1] - s[1]) + q[0] * (s[1] - p[1]) + s[0] * (p[1] - q[1]));
  const pp = p[0] * p[0] + p[1] * p[1];
  const qq = q[0] * q[0] + q[1] * q[1];
  const ss = s[0] * s[0] + s[1] * s[1];
  const c: V = [(pp * (q[1] - s[1]) + qq * (s[1] - p[1]) + ss * (p[1] - q[1])) / d, (pp * (s[0] - q[0]) + qq * (p[0] - s[0]) + ss * (q[0] - p[0])) / d];

  return { c, r: vdist(c, p) };
}

/** The arc that goes on from the end of `last` without a corner and reaches `to`: its centre lies on the radius through that end. */
function goOn(last: Arc, to: V): Arc {
  const end: V = [last.c[0] + last.r * Math.cos(last.a1), last.c[1] + last.r * Math.sin(last.a1)];
  const n: V = [(last.c[0] - end[0]) / last.r, (last.c[1] - end[1]) / last.r];
  const reach = vsub(to, end);
  const s = (reach[0] * reach[0] + reach[1] * reach[1]) / (2 * (n[0] * reach[0] + n[1] * reach[1]));
  const circle: Circle = { c: [end[0] + n[0] * s, end[1] + n[1] * s], r: Math.abs(s) };

  return arcTo(circle, end, to, s > 0 === last.a1 > last.a0) as Arc;
}

/** A curve from the first point through the second to the third, then on through each further point without a corner. */
function curve(from: V, by: V, to: V, ...more: V[]): Arc[] {
  const circle = circleOf(from, by, to);
  let turn = angleOf(circle.c, by) - angleOf(circle.c, from);
  while (turn > Math.PI) turn -= 2 * Math.PI;
  while (turn < -Math.PI) turn += 2 * Math.PI;
  const run = [arcTo(circle, from, to, turn > 0) as Arc];
  for (const point of more) run.push(goOn(run[run.length - 1], point));

  return run;
}

const startOf = (p: Piece): V => (p.t === "L" ? p.a : [p.c[0] + p.r * Math.cos(p.a0), p.c[1] + p.r * Math.sin(p.a0)]);
const endOf = (p: Piece): V => (p.t === "L" ? p.b : [p.c[0] + p.r * Math.cos(p.a1), p.c[1] + p.r * Math.sin(p.a1)]);
/** A point part of the way along an arc. */
const along = (p: Arc, t: number): V => [p.c[0] + p.r * Math.cos(p.a0 + (p.a1 - p.a0) * t), p.c[1] + p.r * Math.sin(p.a0 + (p.a1 - p.a0) * t)];
const lineOf = (run: Arc[], width: number): Region[] => run.map((p) => thickArc(p.c, p.r, width, p.a0, p.a1));

/** The way a piece runs at one of its ends, as an angle. */
function heading(p: Piece, end: boolean): number {
  if (p.t === "L") return Math.atan2(p.b[1] - p.a[1], p.b[0] - p.a[0]);

  return (end ? p.a1 : p.a0) + (p.a1 > p.a0 ? Math.PI / 2 : -Math.PI / 2);
}

/** The paper kept clear around an outline: a band along each edge, and a round at each corner between the hub and the ring. */
function margin(loop: Region, gap: number): Region[] {
  const corners = loop.flatMap((edge, i) => {
    const next = loop[(i + 1) % loop.length];
    const bend = Math.abs(Math.atan2(Math.sin(heading(next, false) - heading(edge, true)), Math.cos(heading(next, false) - heading(edge, true))));
    const at = endOf(edge);

    return bend > 0.05 && vdist(at, origin) > HUB + 2 * LINE && vdist(at, origin) < 94 ? [disc(at, gap)] : [];
  });

  return [...loop.map((edge) => (edge.t === "A" ? thickArc(edge.c, edge.r, 2 * gap, edge.a0, edge.a1) : thickSeg(edge.a, edge.b, 2 * gap))), ...corners];
}

interface Pod {
  /** The outline, from the hub along the inner edge to the tail's tip and back along the outer edge. */
  edge: Piece[];
  /** The foot's corners, from the outer edge's end back to the hub. */
  foot: V[];
  /** The three white lines: the two sides of the inner shape, which meet at its point, and the line between them. */
  ribs: Arc[][];
}

const LINE = 2.2;
const HUB = 9.5;

function podOutline(pod: Pod): Region {
  const corners: V[] = [endOf(pod.edge[pod.edge.length - 1]), ...pod.foot, startOf(pod.edge[0])];

  return [...pod.edge, ...corners.slice(1).map((p, i) => seg(corners[i], p))];
}

/** One pod and one leaf, turned a third of a turn three times about a round hub, each tail's tip on the thread ring. */
export function mitsuTogarashiBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-thread");
  const k = 0.96;
  const side = curve([-11, 0], [-28, 5], [-47, 14], [-76, 8]);
  const pod: Pod = {
    edge: [...curve([-11, -3], [-40, 4], [-64, 8]), ...curve([-64, 8], [-83, -8], [-89, -40]), ...curve([-89, -40], [-89, 6], [-64, 32], [-30, 38])],
    foot: [[-2, 11]],
    ribs: [side, curve([-9, 5], [-28, 21], [-47, 23], [-57, 20]), curve([-3, 10], [-37, 31], along(side[1], 0.55))],
  };
  const corners: V[] = [[0, 0], [-70, 10], [-82, -1], [-61, -6], [-62, -39], [-56, -27], [-42, -26], [-31, -46]];
  const outline = podOutline(pod);
  const hubRoom = disc(origin, HUB + LINE);
  const leafRoom = disc(origin, HUB + 2 * LINE);
  const kept = [0, 120, 240].flatMap((deg) => {
    const loop = outline.map((piece) => rotated(piece, deg * DEG));

    return [loop, ...margin(loop, LINE)];
  });
  const leaf = carve([corners.map((p, i) => seg(p, corners[(i + 1) % corners.length]))], [leafRoom, ...kept]);
  const body = carve([outline], [hubRoom, ...pod.ribs.flatMap((rib) => lineOf(rib, LINE))]);

  for (const turn of [0, 120, 240]) {
    c.group(() => {
      c.fill(chili, toPath(leaf, { k, turn }), "evenodd");
      c.fill(chili, toPath(body, { k, turn }), "evenodd");
    });
  }
  c.fill(chili, toPath([disc(origin, HUB), disc(origin, 2.2)], { k }), "evenodd");
}
