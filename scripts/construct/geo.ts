// The geometry every crest is built from: points, paths with exact transforms, and the few constructions a
// compass and a ruler give (circles, arcs, polygons, lenses, smooth curves through points). A dev-only tool: the
// package itself carries only the strings this makes.
//
// The page is 200 by 200 with the crest's centre at (100, 100). Angles are clock angles: 0 is straight up and 90 is
// to the right, so "rotate by 120" turns a motif a third of the way clockwise, as a kamon is turned.

import { writePath } from "../../demo/path-writer.js";
import type { PathSegment } from "../../demo/path-writer.js";

export type Pt = [number, number];

export const CX = 100;
export const CY = 100;
export const C0: Pt = [CX, CY];
/** The radius of the circle every crest is laid out in: a ring's outer edge, and the reach of an unringed crest. */
export const R = 96;

const RAD = Math.PI / 180;

/** A point at clock angle `deg` and distance `r` from `c`. */
export const polar = (r: number, deg: number, c: Pt = C0): Pt => [c[0] + r * Math.sin(deg * RAD), c[1] - r * Math.cos(deg * RAD)];
export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
export const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const dist = (a: Pt, b: Pt): number => Math.hypot(b[0] - a[0], b[1] - a[1]);
/** The clock angle of the direction from `a` to `b`. */
export const bearing = (a: Pt, b: Pt): number => Math.atan2(b[0] - a[0], -(b[1] - a[1])) / RAD;
/** `p` turned by `deg` clockwise about `c`. */
export const turn = (p: Pt, deg: number, c: Pt = C0): Pt => {
  const s = Math.sin(deg * RAD);
  const k = Math.cos(deg * RAD);
  const x = p[0] - c[0];
  const y = p[1] - c[1];

  return [c[0] + x * k - y * s, c[1] + x * s + y * k];
};
/** `p` reflected across the vertical line x = `x`. */
export const flipX = (p: Pt, x = CX): Pt => [2 * x - p[0], p[1]];

/** A path of lines, cubic curves and circular arcs, kept as numbers so that it can be turned, mirrored and repeated exactly. */
export class Path {
  cmds: PathSegment[] = [];
  private cur: Pt = [0, 0];
  private start: Pt = [0, 0];

  M(p: Pt): this {
    this.cmds.push({ c: "M", p });
    this.cur = p;
    this.start = p;

    return this;
  }

  L(p: Pt): this {
    this.cmds.push({ c: "L", p });
    this.cur = p;

    return this;
  }

  C(a: Pt, b: Pt, p: Pt): this {
    this.cmds.push({ c: "C", a, b, p });
    this.cur = p;

    return this;
  }

  /** A quadratic curve, written as the cubic that is the same curve. */
  Q(a: Pt, p: Pt): this {
    const from = this.cur;

    return this.C(lerp(from, a, 2 / 3), lerp(p, a, 2 / 3), p);
  }

  /** A circular arc of radius `r` to `p`; `sweep` 1 goes clockwise on the page. */
  A(r: number, large: 0 | 1, sweep: 0 | 1, p: Pt): this {
    this.cmds.push({ c: "A", r, large, sweep, p });
    this.cur = p;

    return this;
  }

  Z(): this {
    this.cmds.push({ c: "Z" });
    this.cur = this.start;

    return this;
  }

  get at(): Pt {
    return this.cur;
  }

  /** Every point and arc run through `f` (a similarity: turning, mirroring, moving or scaling alike in x and y). */
  private mapped(f: (p: Pt) => Pt, scale: number, mirror: boolean): Path {
    const out = new Path();
    for (const c of this.cmds) {
      if (c.c === "M") out.M(f(c.p));
      else if (c.c === "L") out.L(f(c.p));
      else if (c.c === "C") out.C(f(c.a), f(c.b), f(c.p));
      else if (c.c === "A") out.A(c.r * scale, c.large, mirror ? ((1 - c.sweep) as 0 | 1) : c.sweep, f(c.p));
      else out.Z();
    }

    return out;
  }

  rotate(deg: number, c: Pt = C0): Path {
    return this.mapped((p) => turn(p, deg, c), 1, false);
  }

  move(dx: number, dy: number): Path {
    return this.mapped((p) => [p[0] + dx, p[1] + dy], 1, false);
  }

  scale(k: number, c: Pt = C0): Path {
    return this.mapped((p) => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k], Math.abs(k), k < 0);
  }

  /** Reflected across the vertical line x = `x`. */
  mirror(x = CX): Path {
    return this.mapped((p) => flipX(p, x), 1, true);
  }

  /** Reflected across the horizontal line y = `y`. */
  mirrorY(y = CY): Path {
    return this.mapped((p) => [p[0], 2 * y - p[1]], 1, true);
  }

  /** Reflected across the line through `c` at clock angle `deg`. */
  reflect(deg: number, c: Pt = C0): Path {
    return this.rotate(-deg, c).mirror(c[0]).rotate(deg, c);
  }

  /** This path's subpaths and `other`'s, as one path (for even-odd holes and for one stroke through several parts). */
  join(...others: Path[]): Path {
    const out = new Path();
    out.cmds = [...this.cmds, ...others.flatMap((o) => o.cmds)];

    return out;
  }

  /**
   * The path with each outline going clockwise on the page (rule 11), its holes the other way. A subpath that goes the wrong way is
   * run backwards from the same start.
   */
  clockwise(evenOdd = false, decimals = 2): Path {
    const loops: PathSegment[][] = [];
    for (const c of this.cmds) {
      if (c.c === "M") loops.push([c]);
      else loops.at(-1)?.push(c);
    }
    // Measured on the points as they are written, so the written path reads the same way round.
    const k = 10 ** decimals;
    const n = (v: number): number => Math.round(v * k) / k;
    const rounded = (p: Pt): Pt => [n(p[0]), n(p[1])];
    const ends = (loop: PathSegment[]): Pt[] => loop.flatMap((c) => (c.c === "Z" ? [] : [rounded(c.p)]));
    const cross = (a: Pt, b: Pt): number => a[0] * b[1] - b[0] * a[1];
    const area = (loop: PathSegment[]): number => {
      const at = ends(loop);
      let sum = cross(at.at(-1) ?? [0, 0], at[0] ?? [0, 0]);
      loop.forEach((c, i) => {
        if (i === 0 || c.c === "Z" || c.c === "M") return;
        const a = at[i - 1];
        if (c.c === "C") sum += cross(a, rounded(c.a)) + cross(rounded(c.a), rounded(c.b)) + cross(rounded(c.b), rounded(c.p));
        else sum += cross(a, rounded(c.p));
        if (c.c === "A") {
          const r = c.r;
          const half = Math.asin(Math.min(1, dist(a, rounded(c.p)) / (2 * r)));
          const angle = c.large === 1 ? 2 * Math.PI - 2 * half : 2 * half;
          sum += (c.sweep === 1 ? 1 : -1) * r * r * (angle - Math.sin(angle));
        }
      });

      return sum;
    };
    // Loops whose boxes meet are one outline with its holes: they turn round together, so the fill never changes. Each group goes
    // the way its largest loop should, and loops apart from it (the halves of a mirrored part) are set on their own.
    const box = (loop: PathSegment[]): [number, number, number, number] => {
      const at = ends(loop);
      const pts: Pt[] = [...at];
      loop.forEach((c, i) => {
        if (c.c === "C") pts.push(c.a, c.b);
        if (c.c !== "A" || i === 0) return;
        const a = at[i - 1];
        const h = dist(a, c.p) / 2;
        const k = (Math.sqrt(Math.max(0, c.r * c.r - h * h)) / (h || 1)) * (c.large === c.sweep ? -1 : 1);
        const m = mid(a, c.p);
        const o: Pt = [m[0] - (k * (c.p[1] - a[1])) / 2, m[1] + (k * (c.p[0] - a[0])) / 2];
        const a0 = Math.atan2(a[1] - o[1], a[0] - o[0]);
        let sweep = Math.atan2(c.p[1] - o[1], c.p[0] - o[0]) - a0;
        if (c.sweep === 1 && sweep < 0) sweep += 2 * Math.PI;
        if (c.sweep === 0 && sweep > 0) sweep -= 2 * Math.PI;
        for (let t = 1; t < 64; t += 1) pts.push([o[0] + c.r * Math.cos(a0 + (sweep * t) / 64), o[1] + c.r * Math.sin(a0 + (sweep * t) / 64)]);
      });
      const xs = pts.map((q) => q[0]);
      const ys = pts.map((q) => q[1]);

      return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map((v) => Math.round(v * 100) / 100) as [number, number, number, number];
    };
    const boxes = loops.map(box);
    const group = loops.map((_, i) => i);
    const root = (i: number): number => (group[i] === i ? i : (group[i] = root(group[i])));
    boxes.forEach((p, i) => boxes.forEach((q, j) => {
      if (j > i && p[0] <= q[2] + 1 && q[0] <= p[2] + 1 && p[1] <= q[3] + 1 && q[1] <= p[3] + 1) group[root(j)] = root(i);
    }));
    const areas = loops.map(area);
    const flip = new Set<number>();
    // With the even-odd rule the way round never changes the fill, so each loop is set by how many loops hold it: none or two, an outline.
    const inside = (i: number): number => boxes.filter((q, j) => j !== i && q[0] <= boxes[i][0] && q[1] <= boxes[i][1] && q[2] >= boxes[i][2] && q[3] >= boxes[i][3]).length;
    if (evenOdd) loops.forEach((_, i) => (areas[i] < 0) === (inside(i) % 2 === 0) && flip.add(i));
    else for (const r of new Set(loops.map((_, i) => root(i)))) {
      const members = loops.map((_, i) => i).filter((i) => root(i) === r);
      const largest = members.reduce((best, i) => (Math.abs(areas[i]) > Math.abs(areas[best]) * (1 + 1e-6) ? i : best), members[0]);
      if (areas[largest] < 0) for (const i of members) flip.add(i);
    }
    if (flip.size === 0) return this;
    const out = new Path();
    loops.forEach((loop, n) => {
      if (!flip.has(n)) {
        out.cmds.push(...loop);
        return;
      }
      const at = ends(loop);
      const first = at[0];
      const last = at.at(-1) ?? first;
      out.M(first);
      if (dist(first, last) > 1e-9) out.L(last);
      for (let i = loop.length - 1; i >= 1; i -= 1) {
        const c = loop[i];
        if (c.c === "Z" || c.c === "M") continue;
        const to = at[i - 1];
        if (c.c === "C") out.C(c.b, c.a, to);
        else if (c.c === "A") out.A(c.r, c.large, (1 - c.sweep) as 0 | 1, to);
        else out.L(to);
      }
      out.Z();
    });

    return out;
  }

  /** The same path run backwards: the first subpath's way round reversed. Needed to cut a hole with the non-zero rule. */
  get points(): Pt[] {
    return this.cmds.flatMap((c) => (c.c === "Z" ? [] : [c.p]));
  }

  /** The path as compact relative SVG path data, from the points rounded first so that rounding never drifts. */
  d(decimals = 2): string {
    if (this.cmds.length === 1 && this.cmds[0].c === "M") return "";
    return writePath(this.cmds, decimals);
  }
}

/**
 * A path from absolute path data of moves, lines, cubic curves and closes only (`M x y`, `L x y`, `C x y x y x y`, `Z`), as the
 * vectorised crests are stored: a shape traced from a period crest book and cleaned, written once on the 200 page.
 */
export const parsePath = (data: string): Path => {
  const path = new Path();
  const tokens = data.match(/[MLCZ]|-?\d+(?:\.\d+)?/g) ?? [];
  let i = 0;
  const pt = (): Pt => {
    const p: Pt = [Number(tokens[i]), Number(tokens[i + 1])];
    i += 2;

    return p;
  };
  while (i < tokens.length) {
    const command = tokens[i];
    i += 1;
    if (command === "M") path.M(pt());
    else if (command === "L") path.L(pt());
    else if (command === "C") path.C(pt(), pt(), pt());
    else if (command === "Z") path.Z();
    else throw new Error(`parsePath: unexpected ${command}`);
  }

  return path;
};

/** A path through the points with straight lines. */
export const poly = (points: Pt[], close = true): Path => {
  const path = new Path();
  points.forEach((p, i) => (i === 0 ? path.M(p) : path.L(p)));
  if (close) path.Z();

  return path;
};

/** A full circle, as two arcs. */
export const circle = (c: Pt, r: number): Path => new Path().M([c[0] + r, c[1]]).A(r, 1, 1, [c[0] - r, c[1]]).A(r, 1, 1, [c[0] + r, c[1]]).Z();

/** An open arc of the circle (`c`, `r`) from clock angle `a0` to `a1`, going clockwise when `a1 > a0`. */
export const arc = (c: Pt, r: number, a0: number, a1: number): Path => {
  const span = a1 - a0;
  const path = new Path().M(polar(r, a0, c));
  const pieces = Math.max(1, Math.ceil(Math.abs(span) / 180));
  for (let i = 1; i <= pieces; i += 1) path.A(r, 0, span > 0 ? 1 : 0, polar(r, a0 + (span * i) / pieces, c));

  return path;
};

const KAPPA = 0.5522847498;

/** An ellipse centred at `c`, `rx` across and `ry` up, turned by `deg`. */
export const ellipse = (c: Pt, rx: number, ry: number, deg = 0): Path => {
  const p = new Path()
    .M([c[0] + rx, c[1]])
    .C([c[0] + rx, c[1] + ry * KAPPA], [c[0] + rx * KAPPA, c[1] + ry], [c[0], c[1] + ry])
    .C([c[0] - rx * KAPPA, c[1] + ry], [c[0] - rx, c[1] + ry * KAPPA], [c[0] - rx, c[1]])
    .C([c[0] - rx, c[1] - ry * KAPPA], [c[0] - rx * KAPPA, c[1] - ry], [c[0], c[1] - ry])
    .C([c[0] + rx * KAPPA, c[1] - ry], [c[0] + rx, c[1] - ry * KAPPA], [c[0] + rx, c[1]])
    .Z();

  return deg === 0 ? p : p.rotate(deg, c);
};

/** A regular polygon of `n` corners on the circle (`c`, `r`), the first at clock angle `a0`. */
export const ngon = (n: number, r: number, a0 = 0, c: Pt = C0): Path => poly(Array.from({ length: n }, (_, i) => polar(r, a0 + (360 * i) / n, c)));

export const ngonPoints = (n: number, r: number, a0 = 0, c: Pt = C0): Pt[] => Array.from({ length: n }, (_, i) => polar(r, a0 + (360 * i) / n, c));

/** A shape of two circular arcs between `p` and `q`, `bulge` (a fraction of the chord) out at its widest on each side: a petal or a slit. */
export const lens = (p: Pt, q: Pt, bulge: number): Path => {
  const chord = dist(p, q);
  const sagitta = chord * bulge;
  const radius = (chord * chord) / 8 / sagitta + sagitta / 2;

  return new Path().M(p).A(radius, 0, 1, q).A(radius, 0, 1, p).Z();
};

/** A smooth closed or open curve through the points: Catmull-Rom splines written as cubic curves. */
export const smooth = (points: Pt[], closed = true, tension = 1): Path => {
  const n = points.length;
  const at = (i: number): Pt => (closed ? points[((i % n) + n) % n] : points[Math.min(n - 1, Math.max(0, i))]);
  const path = new Path().M(points[0]);
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i += 1) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    path.C(add(p1, mul(sub(p2, p0), tension / 6)), sub(p2, mul(sub(p3, p1), tension / 6)), p2);
  }
  if (closed) path.Z();

  return path;
};

/** Continues `path` (which stands at the first point) with a smooth open curve through `points`. */
export const curveThrough = (path: Path, points: Pt[], tension = 1): Path => {
  const n = points.length;
  const at = (i: number): Pt => points[Math.min(n - 1, Math.max(0, i))];
  for (let i = 0; i < n - 1; i += 1) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    path.C(add(p1, mul(sub(p2, p0), tension / 6)), sub(p2, mul(sub(p3, p1), tension / 6)), p2);
  }

  return path;
};

/**
 * Points along a polar outline: `radius(t)` for t from 0 to 1 across the angles `a0` to `a1` about `c`, `steps` apart.
 * The outline of a scalloped leaf is one of these, smoothed.
 */
export const outline = (radius: (t: number) => number, a0: number, a1: number, steps: number, c: Pt = C0): Pt[] =>
  Array.from({ length: steps + 1 }, (_, i) => polar(radius(i / steps), a0 + ((a1 - a0) * i) / steps, c));

/** Round a number as the output does, for tests and notes. */
export const round2 = (n: number): number => Math.round(n * 100) / 100;
