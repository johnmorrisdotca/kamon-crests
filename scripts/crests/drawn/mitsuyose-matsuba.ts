// 三ッよせ松葉, 1892 crest book, frame 31, right page, second row, fourth column.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, circleThrough, disc, inside, mirrored, onCircle, reversedRun, rotated, shortArc, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const centre: V = [0, 47];
const loop: Circle = { c: centre, r: 41.5 };
const loopTip: V = [0, centre[1] + loop.r];
const shoulder = onCircle(centre, loop.r, -22 * DEG);
const windowShoulder: V = [24, 18.5];
const hookTip: V = [13, 25];
const throat: V = [14.8, 12];
const eye: V = [0, 2.8];

const bend = (from: V, to: V, radius: number, hint: V) => shortArc(circleThrough(from, to, radius, hint), from, to);

// The shoulder and the narrower curve to the hooked foot share a normal.
const dx = windowShoulder[0] - shoulder[0];
const dy = windowShoulder[1] - shoulder[1];
const nx = shoulder[0] - loop.c[0];
const ny = shoulder[1] - loop.c[1];
const offset = (dx * dx + dy * dy) / (2 * (dx * nx + dy * ny));
const shoulderJoin: Circle = { c: [shoulder[0] + offset * nx, shoulder[1] + offset * ny], r: Math.abs(offset) * loop.r };
const right = [
  shortArc(loop, loopTip, shoulder),
  shortArc(shoulderJoin, shoulder, windowShoulder),
  bend(windowShoulder, hookTip, 12, [22, 30]),
  bend(hookTip, throat, 13.8, [3, 15]),
  bend(throat, eye, 27, [-5, 26]),
];
const opening = [...right, ...reversedRun(right.map(mirrored))];

// The central feet have flared tips and an open notch between the two lower banks.
const foot = (tip: V, brow: V, flare: V, heel: V, notch: V, inset: number): Region => {
  const half = [
    bend(tip, brow, 15 - inset, [11, -4]),
    bend(brow, flare, 25 - inset, [24, -1]),
    bend(flare, heel, 16 - inset, [15, -6]),
    bend(heel, notch, 23 - inset, [8, -2]),
  ];
  return [...half, ...reversedRun(half.map(mirrored))];
};
const footInk = foot([0, -1.8], [8, -9.6], [24, -17.3], [12, -23], [0, -18.4], 0);
const footPaper = foot([0, -6.6], [5, -12.2], [16.5, -17.9], [11, -20.2], [0, -14.9], 3);

const repeats = (region: Region): Region[] => [0, 120, 240].map((angle) => region.map((piece) => rotated(piece, angle * DEG)));

/** One round lobe and its hooked opening, repeated by exact thirds. */
export function mitsuyoseMatsubaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const field = repeats(disc(centre, 46));
  const windows = repeats(opening);
  const feet = repeats(footInk);
  const eyes = repeats(footPaper);
  const has = (regions: Region[], point: V) => regions.some((region) => inside(region, point));
  const ink = carveWhere(
    [...field.flat(), ...windows.flat(), ...feet.flat(), ...eyes.flat()],
    (p) => (has(feet, p) || (has(field, p) && !has(windows, p))) && !has(eyes, p),
  );
  c.fill("pine", toPath(ink, { k: 1 }), "evenodd");
}
