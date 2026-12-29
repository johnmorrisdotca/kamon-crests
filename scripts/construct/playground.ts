import type { Shape } from "../../src/render.js";
import { lobedFrame } from "../crests/drawn/mokko-variants.ts";
import { Builder, RING_GAP, WEIGHT } from "./builder.ts";
import { arcTo, carveWhere, disc, inside, onCircle, pieceEnd, pieceStart, type Region, seg, thickArc, thickSeg, toPath, type V } from "./compass.ts";
import { C0, ngonPoints, poly, R } from "./geo.ts";
import type { PathSegment } from "./path-writer.ts";

export { RING_GAP, RING_WEIGHT } from "./builder.ts";

export const drawnFrame = (frame: string) => {
  const c = new Builder();
  let room = 65 - RING_GAP;
  let dy = 0;
  if (frame === "mokko") {
    c.precision(3);
    lobedFrame(c);
  } else if (frame === "iori") {
    // The roof rises half its span's half width. The posts stop at the lower corners.
    const roof = (half: number, top: number, bottom: number): V[] => [
      [100, top], [100 + half, top + half / 2], [100 + half, bottom],
      [100 - half, bottom], [100 - half, top + half / 2],
    ];
    const half = 72;
    const inset = WEIGHT.thin;
    c.guideCircle(C0, R);
    c.fill("frame", poly(roof(half, 20, 164)).join(poly(roof(half - inset, 20 + inset * Math.sqrt(1.25), 164 - inset))), "evenodd");
    dy = 16;
    room = 48 - inset - RING_GAP;
  } else {
    const sides = frame === "lozenge" ? 4 : 6;
    const apothem = Math.cos(Math.PI / sides);
    const insideRadius = R - WEIGHT.thin / apothem;
    if (sides === 6) c.stepRound(R);
    else c.guideCircle(C0, R);
    c.fill("frame", poly(ngonPoints(sides, R)).join(poly(ngonPoints(sides, insideRadius))), "evenodd");
    room = insideRadius * apothem - RING_GAP;
  }
  return { guides: c.laidOut(), shapes: c.shapes, room, dy };
};

const local = ([x, y]: V): V => [x - 100, 100 - y];

// The compass works with y up. Only a book contour's cubic needs subdivision.
export const edgesOf = (path: PathSegment[]): Region => {
  const edges: Region = [];
  let start: V = [0, 0];
  let at = start;
  const line = (p: V) => {
    if (Math.hypot(p[0] - at[0], p[1] - at[1]) > 1e-7) edges.push(seg(at, p));
    at = p;
  };
  for (const s of path) {
    if (s.c === "M") at = start = local(s.p);
    else if (s.c === "Z") line(start);
    else if (s.c === "L") line(local(s.p));
    else if (s.c === "C") {
      const from = at;
      const a = local(s.a);
      const b = local(s.b);
      const end = local(s.p);
      for (let i = 1; i <= 32; i += 1) {
        const t = i / 32;
        const u = 1 - t;
        const coord = (k: number) => u ** 3 * from[k] + 3 * u * u * t * a[k] + 3 * u * t * t * b[k] + t ** 3 * end[k];
        line([coord(0), coord(1)]);
      }
    } else {
      const end = local(s.p);
      const dx = end[0] - at[0];
      const dy = end[1] - at[1];
      const chord = Math.hypot(dx, dy);
      if (chord < 1e-7) continue;
      const r = Math.max(s.r, chord / 2);
      const h = Math.sqrt(Math.max(0, r * r - chord * chord / 4)) / chord * (s.large === s.sweep ? -1 : 1);
      const c: V = [(at[0] + end[0]) / 2 - dy * h, (at[1] + end[1]) / 2 + dx * h];
      edges.push(arcTo({ c, r }, at, end, s.sweep === 0));
      at = end;
    }
  }
  return edges;
};

type ReadPath = (d: string) => PathSegment[];

// Include the four extrema of an arc only when they lie on its sweep.
const bounds = (edges: Region) => {
  const points = edges.flatMap((edge) => {
    const ends = [pieceStart(edge), pieceEnd(edge)];
    if (edge.t === "L") return ends;
    const first = Math.min(edge.a0, edge.a1);
    const last = Math.max(edge.a0, edge.a1);
    const quarter = Math.PI / 2;
    for (let i = Math.ceil(first / quarter); i * quarter < last; i += 1) {
      ends.push(onCircle(edge.c, edge.r, i * quarter));
    }
    return ends;
  });
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  return { left: Math.min(...xs), right: Math.max(...xs), bottom: Math.min(...ys), top: Math.max(...ys) };
};

export const centrePart = (shapes: Shape[], read: ReadPath) => {
  const box = bounds(shapes.flatMap((shape) => edgesOf(read(shape.d))));
  return { dx: -(box.left + box.right) / 2, dy: (box.top + box.bottom) / 2 };
};

const clipped = (shape: Shape, edges: Region, boundary: Region, keep: (p: V) => boolean): Shape[] => {
  const loops = carveWhere([...edges, ...boundary], (p) => inside(edges, p) && keep(p));
  if (!loops.length) return [];
  return [{ part: shape.part, group: shape.group, unit: 0, kind: "fill", rule: "evenodd", d: toPath(loops, { k: 1 }).d(4) }];
};

export const halfOf = (shapes: Shape[], side: "left" | "right" | "top", read: ReadPath) => {
  const horizontal = side === "top";
  const boundary = horizontal ? seg([-100, 0], [100, 0]) : seg([0, -100], [0, 100]);
  const keep = ([x, y]: V) => horizontal ? y > 0 : side === "left" ? x < 0 : x > 0;
  return shapes.flatMap((shape) => {
    const edges = edgesOf(read(shape.d));
    const box = bounds(edges);
    const low = horizontal ? box.bottom : box.left;
    const high = horizontal ? box.top : box.right;
    if (side === "left" ? high <= 0 : low >= 0) return [shape];
    if (side === "left" ? low >= 0 : high <= 0) return [];
    return clipped(shape, edges, [boundary], keep);
  });
};

// Keep a narrow paper gap wherever the front copy passes over the back one.
export const behind = (back: Shape[], front: Shape[], read: ReadPath) => {
  const gap = 1.25;
  const ink = front.map((shape) => {
    const edges = edgesOf(read(shape.d));
    return { edges, box: bounds(edges) };
  });
  return back.flatMap((shape) => {
    const edges = edgesOf(read(shape.d));
    const box = bounds(edges);
    const nearby = ink.filter(({ box: other }) =>
      other.left <= box.right + gap && other.right >= box.left - gap &&
      other.bottom <= box.top + gap && other.top >= box.bottom - gap
    );
    if (!nearby.length) return [shape];
    const covers = nearby.map((one) => one.edges);
    const margins = covers.flat().flatMap((edge) => {
      const cap = disc(pieceStart(edge), gap);
      if (edge.t === "L") return [cap, thickSeg(edge.a, edge.b, 2 * gap)];
      if (edge.r <= gap) return [cap, disc(edge.c, edge.r + gap)];
      return [cap, thickArc(edge.c, edge.r, 2 * gap, edge.a0, edge.a1)];
    });
    const cut = (regions: Region[]) => clipped(shape, edges, regions.flat(), (p) => !regions.some((region) => inside(region, p)));
    try {
      return cut([...covers, ...margins]);
    } catch {
      // A narrow gap can meet itself at a sharp corner. Cut to the front outline there.
      return cut(covers);
    }
  });
};
