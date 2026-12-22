import { edgesOf, pointAt } from "../../src/path-geometry.ts";
import { placeKey } from "../../src/render.ts";
import type { Shape, Step } from "../../src/render.ts";

type Point = [number, number];
type Segment = [Point, Point];
type Bounds = { left: number; right: number; top: number; bottom: number };

// Path coordinates are rounded. Ignore the fringe where two edges only meet.
const CLEARANCE = 0.15;
const SAMPLE = 0.2;

function segments(d: string, close: boolean): Segment[] {
  const edges = edgesOf(d, 0);
  const lines: Segment[] = [];
  let start = edges[0]?.a;
  edges.forEach((edge, i) => {
    // Limit the sagitta of an arc chord to about 0.005 units.
    const { da, r, via } = edge;
    const count = da === undefined || r === undefined ? (via === undefined ? 1 : 32) : Math.max(1, Math.ceil(Math.abs(da) * Math.sqrt(r / 0.04)));
    let from = edge.a;
    for (let j = 1; j <= count; j += 1) {
      const to = j === count ? edge.b : pointAt(edge, j / count);
      if (from[0] !== to[0] || from[1] !== to[1]) lines.push([from, to]);
      from = to;
    }
    if (edge.sub === edges[i + 1]?.sub) return;
    if (close && (from[0] !== start[0] || from[1] !== start[1])) lines.push([from, start]);
    start = edges[i + 1]?.a;
  });

  return lines;
}

function boundsOf(lines: Segment[]): Bounds {
  const bounds = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
  for (const line of lines) {
    for (const [x, y] of line) {
      bounds.left = Math.min(bounds.left, x);
      bounds.right = Math.max(bounds.right, x);
      bounds.top = Math.min(bounds.top, y);
      bounds.bottom = Math.max(bounds.bottom, y);
    }
  }

  return bounds;
}

function fillOf(shape: Shape): { bounds: Bounds; contains: (p: Point) => boolean } {
  const lines = segments(shape.d, true);
  const bounds = boundsOf(lines);
  const rows = new Map<number, Segment[]>();
  for (const line of lines) {
    const [[, ay], [, by]] = line;
    for (let y = Math.floor(Math.min(ay, by) - CLEARANCE); y <= Math.floor(Math.max(ay, by) + CLEARANCE); y += 1) {
      const row = rows.get(y) ?? [];
      row.push(line);
      rows.set(y, row);
    }
  }
  const contains = ([x, y]: Point): boolean => {
    if (x <= bounds.left || x >= bounds.right || y <= bounds.top || y >= bounds.bottom) return false;
    let winding = 0;
    for (const [[ax, ay], [bx, by]] of rows.get(Math.floor(y)) ?? []) {
      const [dx, dy] = [bx - ax, by - ay];
      if ((ay > y) !== (by > y) && x < ax + (dx * (y - ay)) / dy) winding += dy > 0 ? 1 : -1;
      if (x < Math.min(ax, bx) - CLEARANCE || x > Math.max(ax, bx) + CLEARANCE) continue;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
      if ((x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2 < CLEARANCE ** 2) return false;
    }

    return shape.rule === "evenodd" ? winding % 2 !== 0 : winding !== 0;
  };

  return { bounds, contains };
}

/** Samples across the interior of the strip, with flat ends like the ruled edges. */
function samplesOf(lines: Segment[], half: number): Point[] {
  const points: Point[] = [];
  const width = 2 * Math.max(0, half - CLEARANCE);
  const across = Math.max(1, Math.ceil(width / SAMPLE));
  for (const [[ax, ay], [bx, by]] of lines) {
    const [dx, dy] = [bx - ax, by - ay];
    const length = Math.hypot(dx, dy);
    const along = Math.ceil(length / SAMPLE);
    for (let i = 0; i < along; i += 1) {
      const t = (i + 0.5) / along;
      for (let j = 0; j < across; j += 1) {
        const offset = (((j + 0.5) / across - 0.5) * width) / length;
        points.push([ax + t * dx - offset * dy, ay + t * dy + offset * dx]);
      }
    }
  }

  return points;
}

const fills = (step: Step): step is Extract<Step, { op: "draw" | "turn" }> =>
  step.op === "draw" || (step.op === "turn" && step.outlineOnly !== true);

/** For each early fill step, the index of the last white line that still needs to be ruled across it. */
export function lateWhiteLines(shapes: readonly Shape[], steps: readonly Step[]): Map<number, number> {
  const lastWhite = steps.map((step) => step.op).lastIndexOf("white");
  const earlier: { index: number; shape: number }[] = [];
  const geometry = new Map<number, ReturnType<typeof fillOf>>();
  const wait = new Map<number, number>();
  steps.slice(0, lastWhite + 1).forEach((step, i) => {
    if (fills(step)) {
      for (const shape of step.shapes) if (shapes[shape].kind === "fill") earlier.push({ index: i, shape });
    }
    if (step.op !== "white" || earlier.length === 0) return;
    const line = shapes[step.shape].white?.[step.line];
    if (line === undefined) throw new Error(`Missing white line ${step.line} of shape ${step.shape}`);
    const [d, width] = line;
    const lines = segments(d, false);
    const strip = boundsOf(lines);
    const half = width / 2;
    let points: Point[] | undefined;
    for (const { index, shape } of earlier) {
      if (wait.get(index) === i) continue;
      const fill = geometry.get(shape) ?? fillOf(shapes[shape]);
      geometry.set(shape, fill);
      const b = fill.bounds;
      if (strip.left - half >= b.right || strip.right + half <= b.left || strip.top - half >= b.bottom || strip.bottom + half <= b.top) continue;
      points ??= samplesOf(lines, half);
      if (points.some(fill.contains)) wait.set(index, i);
    }
  });

  return wait;
}

/** A turn that waits, a place at a time: its outlines, which stay where they were, and its fills, which wait. */
function split(shapes: readonly Shape[], turn: Step & { op: "turn" }): { outlines: Step[]; draws: Step[] } {
  const clockwise = ([i]: number[]): number => (((shapes[i].turn ?? 0) % 360) + 360) % 360;
  const places = [...new Set(turn.shapes.map((i) => placeKey(shapes[i])))]
    .map((key) => turn.shapes.filter((i) => placeKey(shapes[i]) === key))
    .sort((a, b) => clockwise(a) - clockwise(b));

  return {
    outlines: places.map((place) => ({ op: "turn", shapes: place, outlineOnly: true })),
    draws: places.map((place) => ({ op: "draw", part: shapes[place[0]].part, shapes: place })),
  };
}

/** Keep the ruling order, the clockwise order of places and the relative order of fills. Only a fill waits, never an outline. */
export function orderFills(shapes: readonly Shape[], steps: Step[]): Step[] {
  const wait = lateWhiteLines(shapes, steps);
  if (wait.size === 0) return steps;
  const result: Step[] = [];
  const pending: Step[] = [];
  let after = -1;
  steps.forEach((step, i) => {
    if (fills(step) && (after > i || wait.has(i))) {
      if (step.op === "turn") {
        const { outlines, draws } = split(shapes, step);
        result.push(...outlines);
        pending.push(...draws);
      } else pending.push(step);
      after = Math.max(after, wait.get(i) ?? i);
    } else result.push(step);
    if (i === after) result.push(...pending.splice(0));
  });

  return result;
}
