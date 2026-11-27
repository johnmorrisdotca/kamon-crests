import { CX, R } from "./geo.ts";
import type { CrestStats } from "../../src/manifest.types.ts";
import type { Shape } from "../../src/render.ts";
import type { Edge } from "./stats.ts";

type XY = Edge["a"];
type Outline = { shape: Pick<Shape, "kind" | "rule">; contours: Edge[][] };
type Guides = {
  circles: { r: number }[];
  lines: [XY, XY][];
  widths: number;
  widthChanges: number;
};

const FIELD = 2 * CX;
const DISC_AREA = Math.PI * R ** 2;
const FINE = FIELD * 0.03;
const TIMING_SECONDS = {
  circle: 8, // Mark the centre and strike the compass guide.
  line: 5, // Place the ruler and rule the guide.
  inkedArc: 9, // Locate the centre again, set the compass and ink the curved outline.
  inkedLine: 4.5, // Set the ruler over the guide and ink the straight outline.
  region: 6, // Start and finish shading one region.
  distance: 0.003, // Allow a little time for travel along each unit of guide or ink.
  discArea: 4, // Shade an area equal to the full layout disc.
  widthChange: 3.25, // Move the compass to a different setting between strikes.
} as const;

const subtract = ([x, y]: XY, [a, b]: XY): XY => [x - a, y - b];
const norm = ([x, y]: XY): number => Math.hypot(x, y);
const dot = ([x, y]: XY, [a, b]: XY): number => x * a + y * b;
const cross = ([x, y]: XY, [a, b]: XY): number => x * b - y * a;
const clamp = (value: number): number => Math.max(0, Math.min(1, value));
const median = (values: number[]): number => {
  const ordered = [...values].sort((a, b) => a - b);
  return values.length === 0 ? 0 : (ordered[Math.floor((ordered.length - 1) / 2)] + ordered[Math.floor(ordered.length / 2)]) / 2;
};

export const pointAt = (edge: Edge, t: number): XY => {
  if (edge.c !== undefined) return [edge.c[0] + edge.r! * Math.cos(edge.a0! + edge.da! * t), edge.c[1] + edge.r! * Math.sin(edge.a0! + edge.da! * t)];
  if (edge.via === undefined) return [edge.a[0] + (edge.b[0] - edge.a[0]) * t, edge.a[1] + (edge.b[1] - edge.a[1]) * t];
  const s = 1 - t;
  const weights = [s ** 3, 3 * s * s * t, 3 * s * t * t, t ** 3];
  return [0, 1].map((axis) => weights[0] * edge.a[axis] + weights[1] * edge.via![0][axis] + weights[2] * edge.via![1][axis] + weights[3] * edge.b[axis]) as XY;
};

const straight = (edge: Edge): boolean => edge.c === undefined && edge.via === undefined;
const distance = (a: XY, b: XY): number => norm(subtract(a, b));
const direction = (a: XY, b: XY): XY => {
  const delta = subtract(b, a);
  const length = norm(delta);
  return length === 0 ? [0, 0] : [delta[0] / length, delta[1] / length];
};

const pointsOn = (edge: Edge, count: number): XY[] => Array.from({ length: count }, (_, i) => pointAt(edge, i / count));
const lengthOf = (edge: Edge): number => {
  if (edge.r !== undefined) return edge.r * Math.abs(edge.da!);
  if (edge.via === undefined) return distance(edge.a, edge.b);
  const samples = [...pointsOn(edge, 16), edge.b];
  return samples.slice(1).reduce((length, point, i) => length + distance(samples[i], point), 0);
};

/** A pen run continues along the same circle or line, in the same direction. */
function joins(a: Edge, b: Edge, taken: ReadonlyMap<Edge, number>): boolean {
  if (distance(a.b, b.a) > 0.05) return false;
  if (a.c !== undefined && b.c !== undefined) {
    const first = taken.get(a) ?? -1;
    const next = taken.get(b) ?? -1;
    const sameCircle = first >= 0 || next >= 0 ? first === next : distance(a.c, b.c) < 0.15 && Math.abs(a.r! - b.r!) < 0.03;
    return sameCircle && Math.sign(a.da!) === Math.sign(b.da!);
  }

  return straight(a) && straight(b) && dot(direction(a.a, a.b), direction(b.a, b.b)) > 0.999999;
}

type Run = { edges: Edge[]; length: number; contour: Edge[]; corner: boolean };
function runsOf(edges: Edge[], taken: ReadonlyMap<Edge, number>): Run[] {
  const first = edges.findIndex((edge, i) => !joins(edges[(i + edges.length - 1) % edges.length], edge, taken));
  const start = Math.max(0, first);
  const runs: Run[] = [];
  for (let offset = 0; offset < edges.length; offset += 1) {
    const i = (start + offset) % edges.length;
    const edge = edges[i];
    if (offset === 0 || !joins(edges[(i + edges.length - 1) % edges.length], edge, taken)) {
      runs.push({ edges: [], length: 0, contour: edges, corner: first >= 0 });
    }
    const run = runs[runs.length - 1];
    run.edges.push(edge);
    run.length += lengthOf(edge);
  }
  return runs;
}

const contains = (polygon: XY[], [x, y]: XY): boolean => {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const [ax, ay] = polygon[i];
    const [bx, by] = polygon[j];
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
  }
  return inside;
};

function signedArea(edge: Edge): number {
  if (edge.c !== undefined) return (cross(edge.c, subtract(edge.b, edge.a)) + edge.r! ** 2 * edge.da!) / 2;
  if (edge.via === undefined) return cross(edge.a, edge.b) / 2;
  const samples = [...pointsOn(edge, 16), edge.b];
  return samples.slice(1).reduce((area, p, i) => area + cross(samples[i], p) / 2, 0);
}

/** Shaded regions are connected outlines under the path's fill rule, with the area of holes removed. */
function regionsOf({ contours, shape }: Outline): { area: number; extent: number }[] {
  if (shape.kind !== "fill") return [];
  const boundaries = contours.map((edges) => ({
    area: edges.reduce((total, edge) => total + signedArea(edge), 0),
    polygon: edges.flatMap((edge) => pointsOn(edge, straight(edge) ? 1 : Math.max(3, Math.ceil(lengthOf(edge) / 3)))),
    probe: pointAt(edges[0], 0.5),
  })).sort((a, b) => Math.abs(b.area) - Math.abs(a.area));
  const regions = new Map<typeof boundaries[number], { area: number; extent: number }>();
  for (const [index, boundary] of boundaries.entries()) {
    const area = Math.abs(boundary.area);
    const parents = boundaries.slice(0, index).filter((parent) => Math.abs(parent.area) > area + 0.02 && contains(parent.polygon, boundary.probe));
    const previous = shape.rule === "evenodd" ? parents.length % 2 : parents.reduce((total, parent) => total + Math.sign(parent.area), 0);
    const next = shape.rule === "evenodd" ? 1 - previous : previous + Math.sign(boundary.area);
    if (previous === 0 && next !== 0) regions.set(boundary, { area, extent: area });
    if (previous !== 0 && next === 0) {
      const parent = parents.reverse().find((candidate) => regions.has(candidate));
      if (parent !== undefined) regions.get(parent)!.area -= area;
    }
  }
  return [...regions.values()].filter((region) => region.area > 0.02);
}

type Sample = { point: XY; tangent: XY; run: number };
/** Find sustained narrow bands and channels. A tapered tip alone does not qualify as a narrow band. */
function fineSpacing(runs: Run[]): number {
  const grid = new Map<number, Sample[]>();
  const widthsByPair = new Map<number, number[]>();
  const keyOf = (x: number, y: number): number => x * 1000 + y;
  for (const [index, run] of runs.entries()) {
    for (const edge of run.edges) {
      const count = Math.max(1, Math.ceil(lengthOf(edge) / 2));
      for (let i = 0; i < count; i += 1) {
        const t = (i + 0.5) / count;
        const point = pointAt(edge, t);
        const tangent = direction(pointAt(edge, t - 0.01 / count), pointAt(edge, t + 0.01 / count));
        const x = Math.floor(point[0] / FINE);
        const y = Math.floor(point[1] / FINE);
        const nearest = new Map<number, number>();
        for (let column = x - 1; column <= x + 1; column += 1) {
          for (let row = y - 1; row <= y + 1; row += 1) {
            for (const other of grid.get(keyOf(column, row)) ?? []) {
              if (other.run === index || Math.abs(dot(tangent, other.tangent)) < 0.96) continue;
              const delta = subtract(point, other.point);
              const width = Math.abs(cross(delta, tangent));
              if (width < 0.4 || width >= FINE || Math.abs(dot(delta, tangent)) > 1.15 || Math.abs(dot(delta, other.tangent)) > 1.15) continue;
              nearest.set(other.run, Math.min(width, nearest.get(other.run) ?? Infinity));
            }
          }
        }
        for (const [other, width] of nearest) {
          const key = index * runs.length + other;
          const previous = widthsByPair.get(key) ?? [];
          if (previous.length === 0) widthsByPair.set(key, previous);
          previous.push(width);
        }
        const key = keyOf(x, y);
        const samples = grid.get(key) ?? [];
        if (samples.length === 0) grid.set(key, samples);
        samples.push({ point, tangent, run: index });
      }
    }
  }
  const sustained: number[] = [];
  for (const [pair, widths] of widthsByPair) {
    const shorter = Math.min(runs[Math.floor(pair / runs.length)].length, runs[pair % runs.length].length);
    const measured = median(widths);
    const repeat = widths.filter((width) => Math.abs(measured - width) <= Math.max(0.35, measured * 0.18)).length;
    if (repeat >= Math.max(3, Math.ceil(shorter * 0.08))) sustained.push(measured);
  }
  return median(sustained);
}

function difficultyOf(runs: Run[], regions: { extent: number }[], widths: number): number {
  if (runs.length === 0) return 0;
  const lines = runs.filter((run) => straight(run.edges[0]));
  const slant = Math.sin((2 * Math.PI) / 180);
  const diagonal = lines.filter(({ edges: [edge] }) => Math.min(...direction(edge.a, edge.b).map(Math.abs)) > slant);
  const short = runs.filter((run) => run.length < FIELD * 0.08).length / runs.length;
  const tight = runs.filter(({ edges: [edge] }) => (edge.r ?? Infinity) < FIELD * 0.025).length / runs.length;
  const size = median(regions.map((region) => Math.sqrt(region.extent) / FIELD));
  const crowding = runs.filter((run) => run.corner && runs.some((other) => {
    if (run === other || run.contour !== other.contour || !other.corner) return false;
    const gap = distance(run.edges[0].a, other.edges[0].a);
    return gap > 0.3 && gap < FINE;
  })).length / runs.length;
  const spacing = fineSpacing(runs);
  const narrow = spacing === 0 ? 0 : 3 * clamp((FINE - spacing) / 1.5);
  const small = regions.length === 0 ? 0 : 3 * clamp((0.32 - size) / 0.12);
  const compass = 2 * clamp((widths - 1) / 10);
  return Math.round(4 * short + 4 * tight + small + crowding + narrow + compass + (lines.length === 0 ? 0 : 2 * diagonal.length / lines.length));
}

export function workStats(outlines: Outline[], guides: Guides, taken: ReadonlyMap<Edge, number>): Pick<CrestStats, "inkedLines" | "inkedArcs" | "regionsFilled" | "workSteps" | "estimatedSeconds" | "difficulty"> {
  const runs = outlines.flatMap(({ contours }) => contours.flatMap((contour) => runsOf(contour, taken)));
  const inkedLines = runs.filter((run) => straight(run.edges[0])).length;
  const inkedArcs = runs.length - inkedLines;
  const regions = outlines.flatMap(regionsOf);
  const length = guides.circles.reduce((sum, circle) => sum + 2 * Math.PI * circle.r, 0)
    + guides.lines.reduce((sum, [a, b]) => sum + distance(a, b), 0)
    + runs.reduce((sum, run) => sum + run.length, 0);
  const fillArea = regions.reduce((sum, region) => sum + region.area, 0);
  const seconds = TIMING_SECONDS.circle * guides.circles.length
    + TIMING_SECONDS.line * guides.lines.length
    + TIMING_SECONDS.inkedArc * inkedArcs
    + TIMING_SECONDS.inkedLine * inkedLines
    + TIMING_SECONDS.region * regions.length
    + TIMING_SECONDS.distance * length
    + TIMING_SECONDS.discArea * fillArea / DISC_AREA
    + TIMING_SECONDS.widthChange * guides.widthChanges;
  return {
    inkedLines,
    inkedArcs,
    regionsFilled: regions.length,
    workSteps: guides.circles.length + guides.lines.length + runs.length + regions.length,
    estimatedSeconds: Number(seconds.toFixed(2)),
    difficulty: difficultyOf(runs, regions, guides.widths),
  };
}
