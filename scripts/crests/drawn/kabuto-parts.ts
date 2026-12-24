// The lines the helmets of the 1891 book share: the lacing of a neck guard, a stud, and a white line with round ends.
import { arcA, disc, onCircle, pieceEnd, pieceStart, seg, thickArc, thickSeg, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

/** A straight line with round ends. */
export const bar = (a: V, b: V, width: number): Region => {
  const r = width / 2;
  const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const q = Math.PI / 2;
  return [seg(onCircle(a, r, t - q), onCircle(b, r, t - q)), arcA(b, r, t - q, t + q), seg(onCircle(b, r, t + q), onCircle(a, r, t + q)), arcA(a, r, t + q, t + 3 * q)];
};

/** A line with round ends along an open run. */
export const vein = (marks: readonly Mark[], width: number): Region[] => [...stripRun(marks, width), ...[marks[0], marks[marks.length - 1]].map(([x, y]) => disc([x, y], width / 2))];

/** A stud: the ring round it. */
export const stud = (at: V, r: number, width: number): Region => thickArc(at, r, width, 0, 2 * Math.PI);

/** `n` points at equal steps along an open run, its two ends among them. */
export const steps = (marks: readonly Mark[], n: number): V[] => {
  const run = smoothRun(marks, false);
  const long = run.map((p) => (p.t === "L" ? vdist(p.a, p.b) : p.r * Math.abs(p.a1 - p.a0)));
  const whole = long.reduce((sum, l) => sum + l, 0);
  return Array.from({ length: n }, (_, i) => {
    let left = (whole * i) / (n - 1);
    const at = run.findIndex((_p, j) => {
      if (left <= long[j] + 1e-9) return true;
      left -= long[j];
      return false;
    });
    const p = run[at];
    const f = left / long[at];
    if (p.t === "A") return onCircle(p.c, p.r, p.a0 + (p.a1 - p.a0) * f);
    const [a, b] = [pieceStart(p), pieceEnd(p)];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  });
};

/** The lacing of one row of a neck guard: `n` lines whose upper ends stand at equal steps on one run and whose lower ends stand on another. */
export const lacing = (upper: readonly Mark[], lower: readonly Mark[], n: number, width: number): Region[] => {
  const foot = steps(lower, n);
  return steps(upper, n).map((top, i) => thickSeg(top, foot[i], width));
};

/** The white line between two rows: an arc of radius `r` about a centre right above its lowest point, `left` and `right` units to its two sides. */
export const seam = ([x, y]: V, r: number, left: number, right: number, width: number): Region => thickArc([x, y + r], r, width, -Math.PI / 2 - Math.asin(left / r), -Math.PI / 2 + Math.asin(right / r));
