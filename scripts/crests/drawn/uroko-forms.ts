import type { Builder } from "../../construct/builder.ts";
import { C0, R, poly, polar, turn } from "../../construct/geo.ts";
import type { Path } from "../../construct/geo.ts";
import { carveWhere, seg, toPath, vadd, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import type { Pt } from "../../construct/geo.ts";

export function chuwaNiFutatsuUrokoBuild(c: Builder): void {
  c.ring("ring-medium");
  const upper: Pt[] = [[46, 49], [154, 49], [100, 98.5]];
  for (const angle of [0, 180]) c.fill("scale", poly(upper.map((point) => turn(point, angle))));
}

export function hosowaNiItsutsuUrokoBuild(c: Builder): void {
  c.ring("ring-thin");
  const ray = 82;
  c.guideCircle(C0, ray);
  c.guideCircle(C0, 54);
  c.guideSpokes(5, 90, ray);
  const vane: Pt[] = [C0, polar(ray, 90), polar(54, 126)];
  for (const angle of [0, 72, 144, 216, 288]) c.fill("scale", poly(vane.map((point) => turn(point, angle))));
}

export function seimeiUrokoBuild(c: Builder): void {
  c.stepRound(R);
  const notch = R / Math.sqrt(3);
  c.guideCircle(C0, notch);
  const point: Pt[] = [polar(R, 0), polar(notch, 30), polar(notch, -30)];
  for (const angle of [0, 60, 120, 180, 240, 300]) c.fill("scale", poly(point.map((corner) => turn(corner, angle))));
}

/**
 * りょう三つ鱗: three equal crown-shaped scales, one in front with its foot on the line of the two behind it. Each scale is cut from
 * ruled lines: a foot, two flaring sides, and a top edge from each corner down to a dip and up to the apex. Inside, a white
 * upright triangle and three white ribs on each side that point to one spot below the foot. Measured in the print's pixels
 * (`P`), folded so each scale is exactly symmetric and the three are equal; the lower pair's corners meet under the front one.
 */
export function ryoMitsuUrokoBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  // Half-widths at the corners and the foot, height, the apex above the corners and the dips below them, the dips out from
  // the middle; the inner triangle's apex and half-base; the ribs' point of convergence, their places at their top, and ends.
  const [A, B, H, P, Q, D] = [69, 50, 80, 24, 8, 32];
  const [TA, TB] = [3, 12];
  const [VX, RIB, R1, R2] = [-155, [27, 40, 53], -22, -66];
  const W = 3;
  // The centre of the smallest circle that holds the three, from the corner line of the lower pair.
  const c0 = (P + H) / 2 - (A + A) ** 2 / (2 * (P + H));
  const k = R / Math.hypot(2 * A, c0);
  const units: V[] = [[0, H - c0], [-A, -c0], [A, -c0]];
  const far = 400;
  const line = (a: V, b: V, o = 0): Piece => {
    const d = vunit(vsub(b, a));
    const n: V = [-d[1] * o, d[0] * o];
    return seg(vadd(vadd(a, n), [-d[0] * far, -d[1] * far]), vadd(vadd(b, n), [d[0] * far, d[1] * far]));
  };
  // Signed distance of q from the line through a and b, positive to its left.
  const side = (a: V, b: V, q: V): number => {
    const d = vunit(vsub(b, a));
    return d[0] * (q[1] - a[1]) - d[1] * (q[0] - a[0]);
  };
  const lines: Piece[] = [];
  const levels = new Set<number>();
  const level = (y: number): void => {
    const key = Math.round(y * 1e6);
    if (!levels.has(key)) lines.push(seg([-far, y], [far, y]));
    levels.add(key);
  };
  const shape = (u: V) => {
    const at = (x: number, y: number): V => [u[0] + x, u[1] + y];
    const foot = [at(-B, -H), at(B, -H)] as const;
    const left = [at(-B, -H), at(-A, 0)] as const;
    const right = [at(B, -H), at(A, 0)] as const;
    const edge = [[at(-A, 0), at(-D, -Q)], [at(-D, -Q), at(0, P)], [at(0, P), at(D, -Q)], [at(D, -Q), at(A, 0)]] as const;
    const tri = [[at(-TB, -H), at(0, TA)], [at(0, TA), at(TB, -H)]] as const;
    const v = at(0, VX);
    const ribs = [...RIB.map((x) => [v, at(-x, R1)] as const), ...RIB.map((x) => [v, at(x, R1)] as const)];
    const inside = (q: V): boolean => {
      const y = q[1] - u[1];
      const x = Math.abs(q[0] - u[0]);
      if (y < -H || side(...left, q) > 0 || side(...right, q) < 0) return false;
      return x <= D ? y <= P - ((P + Q) * x) / D : y <= -Q + (Q * (x - D)) / (A - D);
    };
    const white = (q: V): boolean => {
      const inOuter = side(...tri[0], q) <= W / 2 && side(...tri[1], q) <= W / 2;
      const inInner = side(...tri[0], q) < -W / 2 && side(...tri[1], q) < -W / 2;
      const y = q[1] - u[1];
      if (inOuter && !inInner && y <= TA + W / 2) return true;
      return y < R1 && y > R2 && ribs.some(([a, b]) => Math.abs(side(a, b, q)) < W / 2);
    };
    const grown = (q: V): boolean => q[1] - u[1] > -H - W && side(...left, q) < W && side(...right, q) > -W;
    level(u[1] - H);
    lines.push(line(...left), line(...right), ...edge.map(([a, b]) => line(a, b)));
    for (const [a, b] of tri) lines.push(line(a, b, W / 2), line(a, b, -W / 2));
    for (const [a, b] of ribs) lines.push(line(a, b, W / 2), line(a, b, -W / 2));
    level(u[1] + TA + W / 2);
    level(u[1] + R1);
    level(u[1] + R2);
    return { inside, white, grown, foot, left, right };
  };
  const [front, ...behind] = units.map(shape);
  const f = front;
  level(f.foot[0][1] - W);
  lines.push(line(...f.left, W), line(...f.right, -W));
  const scale = (loops: Region[]): Path => toPath(loops, { k });
  c.fill("scale", scale(carveWhere(lines, (q) => f.inside(q) && !f.white(q))));
  for (const b of behind) c.fill("scale", scale(carveWhere(lines, (q) => b.inside(q) && !b.white(q) && !f.grown(q))));
}
