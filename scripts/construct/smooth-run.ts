import { arcA, carveWhere, disc, inside, pieceEnd, pieceStart, seg, thickArc, thickSeg, vunit, vsub } from "./compass.ts";
import type { Piece, Region, V } from "./compass.ts";

/** A measured point. A third value of 1 makes it a corner; without it the arcs on both sides share a tangent there. */
export type Mark = readonly [x: number, y: number, corner?: 0 | 1];

/** The direction, at `b`, of the circle through three points. */
function tangentAt(a: V, b: V, c: V): V {
  const [u, w] = [vsub(b, a), vsub(c, b)];
  const [p, q] = [u[0] ** 2 + u[1] ** 2, w[0] ** 2 + w[1] ** 2];
  return vunit([u[0] * q + w[0] * p, u[1] * q + w[1] * p]);
}

/** The arc that leaves `a` along `t` and ends at `b`. */
function arcFrom(a: V, t: V, b: V): Piece {
  const w = vsub(b, a);
  const across = w[1] * t[0] - w[0] * t[1];
  const along = w[0] * t[0] + w[1] * t[1];
  if (Math.abs(across) < 1e-5 * Math.hypot(...w)) return seg(a, b);
  const r = (w[0] ** 2 + w[1] ** 2) / (2 * across);
  const c: V = [a[0] - t[1] * r, a[1] + t[0] * r];
  const from = Math.atan2(a[1] - c[1], a[0] - c[0]);
  return arcA(c, Math.abs(r), from, from + 2 * Math.atan2(across, along));
}

const back = (p: Piece): Piece => (p.t === "L" ? seg(p.b, p.a) : arcA(p.c, p.r, p.a1, p.a0));

/** The direction a piece is drawn in, at its start or its end. */
function headingAt(p: Piece, end: boolean): V {
  if (p.t === "L") return vunit(vsub(p.b, p.a));
  const a = end ? p.a1 : p.a0;
  const way = Math.sign(p.a1 - p.a0);
  return [-Math.sin(a) * way, Math.cos(a) * way];
}

/** Compass arcs through measured points, tangent to each other at every point that is not a corner. */
export function smoothRun(marks: readonly Mark[], closed = true): Region {
  const n = marks.length;
  const at = (i: number): V => { const m = marks[(i + n) % n]; return [m[0], m[1]]; };
  const tangent = (i: number): V | undefined => {
    const j = (i + n) % n;
    if (marks[j][2] === 1 || (!closed && (j === 0 || j === n - 1))) return undefined;
    return tangentAt(at(j - 1), at(j), at(j + 1));
  };
  const run: Region = [];
  for (let i = 0; i < (closed ? n : n - 1); i += 1) {
    const [a, b, s, e] = [at(i), at(i + 1), tangent(i), tangent(i + 1)];
    if (s === undefined && e === undefined) run.push(seg(a, b));
    else if (e === undefined) run.push(arcFrom(a, s as V, b));
    else if (s === undefined) run.push(back(arcFrom(b, [-e[0], -e[1]], a)));
    else {
      const v = vsub(b, a);
      const sum = v[0] * (s[0] + e[0]) + v[1] * (s[1] + e[1]);
      const bend = 2 * (1 - s[0] * e[0] - s[1] * e[1]);
      const square = v[0] ** 2 + v[1] ** 2;
      const d = bend < 1e-6 ? square / (2 * sum) : (Math.sqrt(sum ** 2 + bend * square) - sum) / bend;
      const middle: V = [(a[0] + b[0] + d * (s[0] - e[0])) / 2, (a[1] + b[1] + d * (s[1] - e[1])) / 2];
      run.push(arcFrom(a, s, middle), back(arcFrom(b, [-e[0], -e[1]], middle)));
    }
  }
  return run;
}

/** The strip `width` wide along a run: one band a piece, and a disc at each corner. Tangent pieces already share their ends. */
function strips(run: Region, width: number, closed: boolean): Region[] {
  return run.flatMap((p, i): Region[] => {
    const half = width / 2;
    let strip: Region;
    if (p.t === "L") strip = thickSeg(p.a, p.b, width);
    else if (p.r > half + 1e-6) strip = thickArc(p.c, p.r, width, Math.min(p.a0, p.a1), Math.max(p.a0, p.a1));
    else {
      const outer = arcA(p.c, p.r + half, p.a0, p.a1);
      strip = [outer, seg(pieceEnd(outer), p.c), seg(p.c, pieceStart(outer))];
    }
    if (i === 0 && !closed) return [strip];
    const before = headingAt(run[(i + run.length - 1) % run.length], true);
    const after = headingAt(p, false);
    const turned = before[0] * after[0] + before[1] * after[1] < 1 - 1e-9;
    return turned ? [strip, disc(pieceStart(p), half)] : [strip];
  });
}

/** The strip of one width along an open run, as paper to cut away or as a line of ink. */
export const stripRun = (marks: readonly Mark[], width: number): Region[] => strips(smoothRun(marks, false), width, false);

export interface Part {
  ink: Region[];
  /** The part's outline, when it leaves paper round itself on the parts behind it. */
  edge?: Region;
}

/** The parts laid from back to front as ink outlines, each part with an edge leaving `gap` of paper round it on those behind. */
export function stacked(parts: readonly Part[], gap: number): Region[][] {
  const papers = parts.map(({ edge }) => (edge === undefined ? [] : [edge, ...strips(edge, 2 * gap, true)]));
  return parts.map(({ ink }, i) => {
    const paper = papers.slice(i + 1).flat();
    if (paper.length === 0) return ink;
    return carveWhere(
      [...ink.flat(), ...paper.flat()],
      (q) => ink.filter((loop) => inside(loop, q)).length % 2 === 1 && !paper.some((loop) => inside(loop, q)),
    );
  }).filter((ink) => ink.length > 0);
}
