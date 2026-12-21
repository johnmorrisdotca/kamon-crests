// しゆろびし (棕櫚菱), frame 42 of the 1892 crest book: a lozenge made of two palm leaves, one above and one below, each spread
// from a small cap at its own corner of the lozenge, with a narrow eye of white between their rounded ends. The print is in
// outline; the blades and caps are filled, and its inner lines are white.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. The four quarters are the same.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, seg, toPath } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/**
 * `high` is the lozenge's half height (its half width is the page's reach). `cap` is how far below the corner the cap's bowed
 * foot lies, and its bow's radius. `parts` are the angles at the corner, from the upright, of the lines between blades, and
 * `ribs` of the ribs, which run between the heights `rib`. The blades' round ends meet at height `meet` and dip `dip` below it;
 * the eye of white closes `eye` from the centre.
 */
export const SHURO_BISHI = { high: 85, cap: [22.5, 68], parts: [7.5, 22.5, 37.5], ribs: [0, 15, 30, 43], rib: [15, 54], meet: 9, dip: 5, eye: 90, white: WEIGHT.thread } as const;

export function shuroBishiBuild(c: Builder): void {
  const s = SHURO_BISHI;
  c.precision(3);
  c.guideCircle(C0, R);
  const half = s.white / 2;
  const far = 150;
  const [capDrop, capRadius] = s.cap;
  const capAt: V = [0, s.high - capDrop + capRadius];
  // Where the lines between blades cross the height at which the round ends meet.
  const meets = s.parts.map((angle) => (s.high - s.meet) * Math.tan(angle * DEG));
  const ends = [-1, 0, 1].map((i) => {
    const [from, to] = i < 0 ? [-(meets[0] as number), meets[0] as number] : [meets[i] as number, meets[i + 1] as number];
    const radius = (((to - from) / 2) ** 2 + s.dip * s.dip) / (2 * s.dip);
    return { centre: [(from + to) / 2, s.meet + radius - s.dip] as V, radius };
  });
  const last = meets[meets.length - 1] as number;
  const off = (p: V, q: V): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const inked = (p: V): boolean => {
    const [x, y] = [Math.abs(p[0]), Math.abs(p[1])];
    if (x / R + y / s.high > 1) return false;
    const fromCap = off([x, y], capAt);
    if (fromCap <= capRadius) return true;
    if (fromCap < capRadius + s.white) return false;
    const reach = Math.hypot(x, s.high - y);
    const angle = Math.atan2(x, s.high - y) / DEG;
    if (s.parts.some((part) => Math.abs(reach * Math.sin((angle - part) * DEG)) < half)) return false;
    if (y > s.rib[0] && y < s.rib[1] && s.ribs.some((rib) => Math.abs(reach * Math.sin((angle - rib) * DEG)) < half)) return false;
    if (y >= s.meet) return true;
    const blade = s.parts.findIndex((part) => angle < part);
    if (blade >= 0) return off([x, y], (ends[blade] as { centre: V }).centre) <= (ends[blade] as { radius: number }).radius;
    return x >= s.eye || y >= (s.meet * (s.eye - x)) / (s.eye - last);
  };
  const ray = (angle: number, shift: number, fold: number): Piece => {
    const along: V = [Math.sin(angle * DEG), -Math.cos(angle * DEG)];
    const from: V = [along[1] * -shift, s.high + along[0] * shift];
    return seg([from[0], fold * from[1]], [from[0] + along[0] * far, fold * (from[1] + along[1] * far)]);
  };
  const pieces: Piece[] = [1, -1].flatMap((fold): Piece[] => [
    ...[1, -1].map((k) => seg([0, fold * s.high], [k * R, 0])),
    ...disc([0, fold * capAt[1]], capRadius),
    ...disc([0, fold * capAt[1]], capRadius + s.white),
    ...s.rib.map((height) => seg([-far, fold * height], [far, fold * height])),
    ...[1, -1].flatMap((k): Piece[] => [
      ...s.parts.flatMap((angle) => [ray(k * angle, half, fold), ray(k * angle, -half, fold)]),
      ...s.ribs.filter((angle) => k > 0 || angle > 0).flatMap((angle) => [ray(k * angle, half, fold), ray(k * angle, -half, fold)]),
      ...ends.filter((_, i) => k > 0 || i > 0).flatMap(({ centre, radius }) => disc([k * centre[0], fold * centre[1]], radius)),
      seg([k * last, fold * s.meet], [k * s.eye, 0]),
    ]),
  ]);
  c.fill("palm", toPath(carveWhere(pieces, inked), { k: 1 }), "evenodd");
}
