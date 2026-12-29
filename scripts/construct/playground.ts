import type { Shape } from "../../src/render.js";
import { lobedFrame } from "../crests/drawn/mokko-variants.ts";
import { Builder, RING_GAP, WEIGHT } from "./builder.ts";
import { arcTo, boxesMeet, boxOf, carveWhere, disc, inside, onCircle, pieceEnd, pieceStart, type Region, seg, thickArc, thickSeg, toPath, type V } from "./compass.ts";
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
      // Enough lines to stay within 0.005 of the curve.
      const bend = Math.max(Math.hypot(from[0] - 2 * a[0] + b[0], from[1] - 2 * a[1] + b[1]), Math.hypot(a[0] - 2 * b[0] + end[0], a[1] - 2 * b[1] + end[1]));
      const steps = Math.min(32, Math.max(2, Math.ceil(Math.sqrt(bend * 150))));
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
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
      const h = Math.sqrt(Math.max(0, r * r - chord * chord / 4)) / chord * (s.large === s.sweep ? 1 : -1);
      const c: V = [(at[0] + end[0]) / 2 - dy * h, (at[1] + end[1]) / 2 + dx * h];
      edges.push(arcTo({ c, r }, at, end, s.sweep === 0));
      at = end;
    }
  }
  return edges;
};

type ReadPath = (d: string) => PathSegment[];

const bounds = (edges: Region) => {
  const boxes = edges.map(boxOf);
  const ends = (side: number) => boxes.map((box) => box[side]);
  return { left: Math.min(...ends(0)), right: Math.max(...ends(1)), bottom: Math.min(...ends(2)), top: Math.max(...ends(3)) };
};

export const centrePart = (shapes: Shape[], read: ReadPath) => {
  const box = bounds(shapes.flatMap((shape) => edgesOf(read(shape.d))));
  return { dx: -(box.left + box.right) / 2, dy: (box.top + box.bottom) / 2 };
};

// Whether a point is inside an outline, asked many times: a level ray only meets the edges at its own height.
const within = (edges: Region) => {
  const rows = new Map<number, Region>();
  for (const edge of edges) {
    const [, , bottom, top] = boxOf(edge);
    for (let y = Math.floor((bottom - 1e-5) * 8); y <= Math.floor((top + 1e-5) * 8); y += 1) {
      const row = rows.get(y);
      if (row) row.push(edge);
      else rows.set(y, [edge]);
    }
  }
  // A hair above the point: a ray level with a corner, which circles drawn as three arcs often have there, would count it wrongly.
  return ([x, y]: V) => inside(rows.get(Math.floor((y + 1.7e-6) * 8)) ?? [], [x, y + 1.7e-6]);
};

const clipped = (shape: Shape, edges: Region, boundary: Region, keep: (p: V) => boolean, open = false): Shape[] => {
  const own = within(edges);
  const loops = carveWhere([...edges, ...boundary], (p) => own(p) && keep(p), open);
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
    try {
      return clipped(shape, edges, [boundary], keep);
    } catch {
      return clipped(shape, edges, [boundary], keep, true);
    }
  });
};

const fits = (points: V[]) => {
  const [ax, ay] = points[0];
  const [bx, by] = points[points.length - 1];
  const length = Math.hypot(bx - ax, by - ay);
  return length > 1e-6 && points.every(([x, y]) => {
    const along = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / length;
    return along > -0.1 && along < length + 0.1 && Math.abs((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / length < 0.1;
  });
};

// Short lines and arcs in a row, taken together while none of their points is more than 0.1 from the one line. Only the gap follows them.
const coarser = (edges: Region): Region => {
  const out: Region = [];
  let run: V[] = [];
  const flush = () => {
    let from = 0;
    while (from < run.length - 1) {
      let to = from + 1;
      while (to < run.length - 1 && fits(run.slice(from, to + 2))) to += 1;
      out.push(seg(run[from], run[to]));
      from = to;
    }
    run = [];
  };
  for (const edge of edges) {
    const sweep = edge.t === "A" ? Math.abs(edge.a1 - edge.a0) : 0;
    if (edge.t === "A" && sweep * edge.r > 8) {
      flush();
      out.push(edge);
      continue;
    }
    const at = pieceStart(edge);
    const last = run.at(-1);
    if (!last || Math.hypot(last[0] - at[0], last[1] - at[1]) > 1e-4) {
      flush();
      run = [at];
    }
    if (edge.t === "A") {
      const steps = Math.ceil(sweep * Math.sqrt(edge.r) * 2);
      for (let i = 1; i < steps; i += 1) run.push(onCircle(edge.c, edge.r, edge.a0 + ((edge.a1 - edge.a0) * i) / steps));
    }
    run.push(pieceEnd(edge));
  }
  flush();
  return out;
};

// Keep a narrow paper gap wherever the front copy passes over the back one.
export const behind = (back: Shape[], front: Shape[], read: ReadPath) => {
  const gap = 1.25;
  const ink = front.map((shape) => {
    const edges = edgesOf(read(shape.d));
    return { edges, coarse: coarser(edges), box: bounds(edges) };
  });
  return back.flatMap((shape) => {
    const edges = edgesOf(read(shape.d));
    const box = bounds(edges);
    const nearby = ink.filter(({ box: other }) =>
      other.left <= box.right + gap && other.right >= box.left - gap &&
      other.bottom <= box.top + gap && other.top >= box.bottom - gap
    );
    if (!nearby.length) return [shape];
    const covers = nearby.map((one) => one.coarse);
    const own: [number, number, number, number] = [box.left, box.right, box.bottom, box.top];
    const near = covers.flat().filter((edge) => boxesMeet(boxOf(edge), own, 2 * gap));
    const margins = (gap: number) => near.flatMap((edge) => {
      const cap = disc(pieceStart(edge), gap);
      if (edge.t === "L") return [cap, thickSeg(edge.a, edge.b, 2 * gap)];
      if (edge.r <= gap) return [cap, disc(edge.c, edge.r + gap)];
      return [cap, thickArc(edge.c, edge.r, 2 * gap, edge.a0, edge.a1)];
    });
    const cut = (regions: Region[], open = false) => {
      const held = regions.map((region) => ({ box: bounds(region), contains: within(region) }));
      const cells = new Map<number, typeof held>();
      for (const one of held) {
        for (let x = Math.floor(one.box.left * 2); x <= one.box.right * 2; x += 1) {
          for (let y = Math.floor(one.box.bottom * 2); y <= one.box.top * 2; y += 1) {
            const cell = cells.get(x * 1000 + y);
            if (cell) cell.push(one);
            else cells.set(x * 1000 + y, [one]);
          }
        }
      }
      return clipped(shape, edges, regions.flat(), (p) => !cells.get(Math.floor(p[0] * 2) * 1000 + Math.floor(p[1] * 2))?.some((one) => one.contains(p)), open);
    };
    // Edges that only just touch can leave an outline open. A gap a hair wider or narrower parts them.
    for (const width of [gap, 1.243, 1.258]) {
      try {
        return cut([...covers, ...margins(width)]);
      } catch {
        // The next width.
      }
    }
    return cut([...covers, ...margins(gap)], true);
  });
};
