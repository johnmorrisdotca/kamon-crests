// 中ワ切込 (中輪切り込み), frame 41 of the 1892 crest book: a medium ring round a hexagonal band and six shell panels, parted by white lines.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP, WEIGHT } from "../../construct/builder.ts";
import { DEG, carveWhere, seg, toPath, vadd, vmul } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";

export const CHUWA_KIRIKOMI = { window: 36, stub: 64, white: WEIGHT.thread } as const;

export function chuwaKirikomiBuild(c: Builder): void {
  const s = CHUWA_KIRIKOMI;
  c.precision(3);
  const inner = c.ring("ring-medium");
  c.stepRound(inner);
  const reach = inner - RING_GAP;
  c.guideCircle(C0, reach);
  // The two triangles through the six marks cross at the corners of the middle hexagon.
  const corner = inner / Math.sqrt(3);
  // A panel's outer corners stand on the circle the motif reaches: stub² + stub × side + side² = reach².
  const side = (Math.sqrt(4 * reach * reach - 3 * s.stub * s.stub) - s.stub) / 2;
  const far = 400;
  const half = s.white / 2;
  const dir = (deg: number): V => [Math.cos(deg * DEG), Math.sin(deg * DEG)];
  const dot = (u: V, p: V): number => u[0] * p[0] + u[1] * p[1];
  // The full-length line square to the direction `deg`, `off` from the centre.
  const across = (deg: number, off: number): Piece => {
    const n = dir(deg);
    const p = vmul(n, off);
    const u: V = [-n[1], n[0]];
    return seg(vadd(p, vmul(u, -far)), vadd(p, vmul(u, far)));
  };
  // The six faces of a hexagon with corners left and right, clockwise from the top.
  const faces = [90, 30, -30, -90, -150, 150];
  const spokes = [0, 60, 120];
  const flat = (r: number): number => r * Math.cos(30 * DEG);
  const within = (apothem: number, p: V): boolean => faces.every((a) => dot(dir(a), p) <= apothem);
  const [outer, shoulder, middle, window] = [flat(s.stub + side), flat(s.stub), flat(corner), flat(s.window)];
  const lines = [
    ...faces.flatMap((a) => [outer, shoulder, middle + half, middle - half, window].map((off) => across(a, off))),
    ...spokes.flatMap((a) => [across(a + 90, half), across(a + 90, -half)]),
  ];
  const faceOf = (p: V): number => faces.reduce((best, a) => (dot(dir(a), p) > dot(dir(best), p) ? a : best));
  const inPanel = (a: number, p: V): boolean =>
    faceOf(p) === a && dot(dir(a), p) <= outer && dot(dir(a + 60), p) <= shoulder && dot(dir(a - 60), p) <= shoulder
    && !within(middle + half, p) && spokes.every((spoke) => Math.abs(dot(dir(spoke + 90), p)) >= half);

  c.fill("snow-ring", toPath(carveWhere(lines, (p) => within(middle - half, p) && !within(window, p)), { k: 1 }), "evenodd");
  for (const a of faces) c.fill("snow-ring", toPath(carveWhere(lines, (p) => inPanel(a, p)), { k: 1 }), "evenodd");
}
