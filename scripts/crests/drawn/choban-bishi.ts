import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, mirrored, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "gong-plate";
const white = 1.8;
const k = R / 87.6;
const p = (x: number, y: number): V => [x * k, (y + 6.7) * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const both = (half: readonly Mark[]): Region => smoothRun(place([...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()]));

const plate = both([
  [0, 59, 1], [10.4, 53.2], [14.8, 48.6], [17.6, 42.3, 1], [26.2, 41.5], [35.3, 37.4], [41.6, 31.6, 1], [24, 28.6], [16.2, 22.5],
  [12.8, 14.4], [13.6, 7], [17.3, 1.9], [22.4, -0.3], [27.3, 0.3], [30.9, 3.2], [32.4, 7.2], [31.7, 11], [29.6, 13.5], [27, 14.5],
  [24.5, 13.9], [22.9, 12], [22.6, 9.4], [24.4, 6.6, 1], [22.2, 4.8], [20.1, 5], [18.1, 6.5], [16.8, 9.6], [17.3, 14.4],
  [20.8, 20.1], [29.6, 25.5], [40.8, 27.1], [52.2, 23.3], [60.2, 16.2], [62.8, 8.6, 1], [76.7, 5.6], [84.8, 0.3], [87, -3.3],
  [87, -7.3], [84.9, -11.5], [79.8, -14.9], [69.3, -17.2, 1], [65.1, -23.5], [59.1, -27.6], [52, -29.2, 1], [49.4, -35.1],
  [44.3, -39.9], [37, -43.2, 1], [33.3, -49.9], [26.5, -55.2], [17, -58.8, 1], [11, -66.1], [0, -72.5, 1],
]);
const heart = both([[0, 49.5, 1], [6.4, 43.5], [7.7, 41.1], [7.5, 38.3], [6.4, 36.4], [4.8, 35.5], [2.8, 35.7], [0, 37.2, 1]]);

const scroll = (marks: readonly Mark[]): Region[] => {
  const [x, y] = marks[marks.length - 1];
  const run = stripRun(place(marks), white);
  return [...run, disc(p(x, y), white / 2)];
};
const curl = scroll([[0.5, 34.4, 1], [0.8, 38], [1.8, 39.7], [2.8, 39.4]]);
const opening = carve([heart], [...curl, ...curl.map((loop) => loop.map(mirrored))]);
const core: V = [0, -33];
const petal = (tip: number, wide: number, turn: number): Region[] => {
  const [cx, cy] = p(...core);
  const marks: Mark[] = [[wide * 0.4, 3, 1], [wide * 0.84, 8], [wide, tip * 0.62], [wide * 0.5, tip - 1.6], [0, tip, 1]];
  const side = stripRun(marks.map(([x, y, corner]): Mark => [x * k, y * k, corner]), white);
  return [...side, ...side.map((loop) => loop.map(mirrored)), disc([0, tip * k], white / 2)]
    .map((loop) => loop.map((piece) => rotated(piece, -turn * DEG)).map((piece) => (piece.t === "L" ? { ...piece, a: [piece.a[0] + cx, piece.a[1] + cy] as V, b: [piece.b[0] + cx, piece.b[1] + cy] as V } : { ...piece, c: [piece.c[0] + cx, piece.c[1] + cy] as V })));
};
const right = [
  ...scroll([[0, -3.9, 1], [5.7, -2.5], [9, -3.2], [10.8, -4.7], [11.4, -6.5], [11.2, -8.1], [10.3, -9.1], [8.9, -9.5], [7.6, -9.2],
  [6.7, -8.2], [6.4, -6.6]]),
  ...scroll([[11, -5.2, 1], [17.4, -5.8], [27, -3.2]]),
  ...scroll([[16.5, -33, 1], [22.3, -33.7], [27.2, -31.5], [35.5, -27.4], [39.3, -27.2], [41.3, -28.3], [42.2, -29.8], [42.3, -31.3],
  [41.5, -32.5], [40, -33.2], [38.4, -33.1], [36.8, -31.8]]),
  ...scroll([[35, -27.6, 1], [35, -24.8], [33.8, -22.4], [32, -21], [29.8, -20.7], [27.9, -21.4], [26.8, -22.5], [26.5, -23.6], [26.9, -24.7],
  [28, -25.6]]),
  ...scroll([[31.4, -20.9, 1], [32.4, -17], [31.8, -13.4]]),
  ...scroll([[0, -54.4, 1], [2.1, -57.9], [5.3, -59.9], [8.5, -60.1], [11.2, -58.8], [12.8, -56.6], [13.1, -54.6], [12.4, -53.1],
  [11.2, -52.1], [9.9, -52.1], [8.7, -52.7], [8, -54.2]]),
  ...scroll([[12.7, -53.2, 1], [15.6, -51.7], [20.4, -51.9]]),
  ...petal(18.8, 3.6, 47), ...petal(16.6, 3.4, 92), ...petal(18.6, 3.4, 134),
];
const middle = [...scroll([[0, -14, 1], [0, -3.6, 1]]), ...petal(18.8, 3.8, 0), ...petal(21.4, 3.8, 180)];

export const chobanBishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const ink = carve([plate], [...opening, ...right, ...right.map((loop) => loop.map(mirrored)), ...middle, disc(p(...core), 5.2 * k)]);
  c.group(() => {
    c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
    c.fill(motif, toPath([disc(p(...core), 3.4 * k)], { k: 1 }));
  });
};
