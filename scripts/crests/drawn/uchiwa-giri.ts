import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

const motif = "round-fan";
const white = 2;
const placing = { k: 0.983, at: [0, -12.5] as V };

const front: V = [0, -22.3];
const frontRadius = 45.2;
const side: V = [56.6, -11.2];
const sideRadius = 41;

/** Marks scaled by `k`, turned clockwise by `turn` degrees about their origin and moved to `to`. */
const placed = (marks: readonly Mark[], to: V, turn = 0, k = 1): Mark[] => {
  const [s, c] = [Math.sin((turn * Math.PI) / 180) * k, Math.cos((turn * Math.PI) / 180) * k];
  return marks.map(([x, y, corner]) => [to[0] + x * c + y * s, to[1] - x * s + y * c, corner]);
};
const whole = (half: readonly Mark[]): Mark[] => [...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()];

// The three-lobed flower at the end of a handle, from its neck up. Its handle is 5.6 wide.
const stem = 2.8;
const flower = whole([
  [0, 32.4], [4.4, 29.6], [7, 23.6, 1], [11, 24.8], [15.2, 23.2], [18.2, 18.6], [17.6, 12.6], [12.6, 6.6], [stem, 0, 1],
]);
// The collar where the handle joins the fan, measured from the middle of the fan.
const collar = ((half: readonly Mark[]): Mark[] => [...half.slice(1).map(([x, y, corner]): Mark => [-x, y, corner]).reverse(), ...half])(
  [[0, 26.2], [9.5, 26.6], [15.8, 28.6, 1], [11.6, 34.6, 1], [19, 36.2], [30, 36.8, 1]],
);

const flip = (loops: readonly Region[]): Region[] => loops.map((loop) => loop.map(mirrored));

export const uchiwaGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const slope = Math.tan((28 * Math.PI) / 180);
  const along = (x: number): V => [x, 30.8 + x * slope];
  const run = stripRun([[...along(-31), 1], [...along(28), 1]], 2 * stem);
  const middle = carve([disc(front, frontRadius), smoothRun(placed(flower, [0, 63.2])), ...stripRun([[0, 10, 1], [0, 64, 1]], 2 * stem)], stripRun(placed(collar, front), white));
  const gap = [disc(front, frontRadius + white), ...stripRun([[0, 10, 1], [0, 66, 1]], 2 * stem + 2 * white)];
  // The left fan with its handle, which passes behind the middle one and flowers on the right.
  const left = carve(
    [disc([-side[0], side[1]], sideRadius), ...run, smoothRun(placed(flower, along(26.6), 56, 0.82))],
    [...gap, ...stripRun(placed(collar, [-side[0] - 4, side[1] - 3.8], 47), white)],
  );
  c.group(() => {
    c.fill(motif, toPath(middle, placing), "evenodd");
    c.fill(motif, toPath(left, placing), "evenodd");
    c.fill(motif, toPath(flip(left), placing), "evenodd");
  });
};
