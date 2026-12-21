// 五ッあふぎ (五つ扇), frame 35 of the 1892 crest book: five open folding fans laid round the centre like a pinwheel, each lying
// over the next. The print is in outline; the fans' paper, sticks and cord knots are filled, and a white line parts each fan from
// the one that lies over it.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. A fan's pivot stands `reach` from the centre and
// its paper's outer edge is the circle about the pivot through the centre, so the five edges meet there; it opens 108 degrees,
// which puts its far corner on the page's outer circle. One fan is drawn and turned to the other four places.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/** `sticks` is where the paper begins, from the pivot; `guard` the width of the end stick; `rib` of the others; `step` the angle between sticks, the first standing two steps from the end stick and the last lying along the far edge; `rivet` the round at the pivot; `knot` the cord knots beside it, as how far out, how round and how far to each side in degrees; `white` the line that parts a fan from the one over it. */
export const ITSUTSU_OGI = { open: 108, sticks: 25, guard: 4.4, rib: 2, step: 13.5, rivet: 3.5, knot: [6, 3, 40], white: WEIGHT.thread } as const;

export function itsutsuOgiBuild(c: Builder): void {
  const s = ITSUTSU_OGI;
  c.precision(3);
  c.guideCircle(C0, R);
  const reach = R / (2 * Math.sin((s.open / 2) * DEG));
  c.guideCircle(C0, reach);
  const at = (radius: number, angle: number): V => [radius * Math.cos(angle * DEG), radius * Math.sin(angle * DEG)];
  const place = 108;
  const pivot = at(reach, place);
  // The fan that lies over this one is the next one clockwise.
  const over = at(reach, place - 72);
  const far = reach + 5;
  const off = (p: V, q: V): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
  // The end stick runs from the pivot to the paper's far corner; the fan opens anticlockwise from it.
  const edge = place + 180 - s.open;
  const ribs = [...Array.from({ length: Math.round(s.open / s.step) - 2 }, (_, i) => (i + 2) * s.step)];
  const [knotOut, knotRound, knotSpread] = s.knot;
  const knots = [knotSpread, -knotSpread].map((turn) => at(knotOut, place + turn)).map(([x, y]): V => [pivot[0] + x, pivot[1] + y]);
  const along = (p: V, angle: number): [number, number] => {
    const [ex, ey] = at(1, edge + angle);
    const [dx, dy] = [p[0] - pivot[0], p[1] - pivot[1]];
    return [dx * ex + dy * ey, dy * ex - dx * ey];
  };
  const inked = (p: V): boolean => {
    if (off(p, over) <= reach + s.white) return false;
    const out = off(p, pivot);
    if (out > reach) return false;
    if (out <= s.rivet || knots.some((knot) => off(p, knot) <= knotRound)) return true;
    const [t, side] = along(p, 0);
    if (t >= 0 && side >= 0 && side <= s.guard) return true;
    if (out >= s.sticks && side >= s.guard + s.white && Math.atan2(side, t) <= s.open * DEG) return true;
    if (out > s.sticks) return false;
    const [farRun, farSide] = along(p, s.open);
    if (farRun >= 0 && farSide <= 0 && farSide >= -s.rib) return true;
    return ribs.some((angle) => {
      const [run, across] = along(p, angle);
      return run >= 0 && Math.abs(across) <= s.rib / 2;
    });
  };
  const ray = (angle: number, shift: number): Piece => {
    const [ex, ey] = at(1, edge + angle);
    const from: V = [pivot[0] - ey * shift - ex * 5, pivot[1] + ex * shift - ey * 5];
    return seg(from, [from[0] + ex * (far + 5), from[1] + ey * (far + 5)]);
  };
  const pieces: Piece[] = [
    ...disc(pivot, reach),
    ...disc(pivot, s.sticks),
    ...disc(pivot, s.rivet),
    ...knots.flatMap((knot) => disc(knot, knotRound)),
    ...disc(over, reach + s.white),
    ray(0, 0),
    ray(0, s.guard),
    ray(0, s.guard + s.white),
    ray(s.open, 0),
    ray(s.open, -s.rib),
    ...ribs.flatMap((angle) => [ray(angle, s.rib / 2), ray(angle, -s.rib / 2)]),
  ];
  const fan = carveWhere(pieces, inked);
  const turned = (regions: Region[], angle: number): Region[] => regions.map((loop) => loop.map((piece) => rotated(piece, angle * DEG)));
  for (const angle of [0, -72, -144, -216, -288]) c.fill("fan", toPath(turned(fan, angle), { k: 1 }), "evenodd");
}
