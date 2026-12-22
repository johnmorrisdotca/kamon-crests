import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcTo, carve, carveWhere, disc, inside, lineLine, mirrored, onCircle, seg, thickArc, thickSeg, vdist, vsub } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";
import { cordBand } from "../library/cord-band.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

const motif = "anchor";
const rim = 92;
const cord = 6.5;
const twist = { pitch: 6.5, angle: 32 };
const eye: V = [0, -29.5];
const hole = 11.5;
const bow: V = [31.5, -24.5];
const bowRadius = 17;
const foot = 6.01;

const half: Region = [
  ...measuredBoundary([0, 50], [
    [[30, 58.5], [66.5, 44]],
    [[40, 49.5], [20, 47]],
    [[12.5, 40.5], [8.5, 30]],
    [[30, 37.5], [67, 20.5]],
    [[42, 27], [23.5, 25]],
    [[12.5, 17.5], [7, 2]],
    [[7, -8], [7, -18]],
  ]),
  seg([7, -18], [-1, -18]),
  seg([-1, -18], [-1, 48]),
  seg([-1, 48], [0, 50]),
];
const anchor = carve([half, half.map(mirrored), disc(eye, 16)], [disc(eye, hole)]);

function bisector(a: V, b: V): [V, V] {
  const mid: V = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return [mid, [mid[0] - b[1] + a[1], mid[1] + b[0] - a[0]]];
}

/** A rope from `from` through `via` to the first of `to`, then on to each next point along an arc that leaves the last without a kink. */
function rope(c: Builder, from: V, via: V, to: V[], keyline: number, plain = false, width = cord): void {
  const centre = lineLine(...bisector(from, via), ...bisector(via, to[0]));
  const left = (via[0] - from[0]) * (to[0][1] - from[1]) - (via[1] - from[1]) * (to[0][0] - from[0]) > 0;
  const first = arcTo({ c: centre, r: vdist(centre, from) }, from, to[0], left);
  if (first.t !== "A") throw new Error("A rope starts on an arc");
  let heading = first.a0 + Math.sign(first.a1 - first.a0) * Math.PI / 2;
  const start = heading;
  const runs = [{ length: first.r * Math.abs(first.a1 - first.a0), bend: -(first.a1 - first.a0) / DEG }];
  heading += first.a1 - first.a0;
  for (let i = 1; i < to.length; i += 1) {
    const chord = vsub(to[i], to[i - 1]);
    let turn = angleOf([0, 0], chord) - heading;
    while (turn > Math.PI) turn -= 2 * Math.PI;
    while (turn < -Math.PI) turn += 2 * Math.PI;
    const span = Math.hypot(...chord);
    runs.push(Math.abs(turn) < 1e-6 ? { length: span, bend: 0 } : { length: span * Math.abs(turn) / Math.sin(Math.abs(turn)), bend: -2 * turn / DEG });
    heading += 2 * turn;
  }
  cordBand.build(c, from, 90 - start / DEG, runs.reduce((sum, run) => sum + run.length, 0), {
    motif, width, paper: PAPER, keyline, runs, ...(plain ? {} : { twist }),
  });
}

/** A bow of the knot: a round loop whose two ends meet behind the eye, `side` -1 on the left. */
function loop(c: Builder, side: 1 | -1): void {
  const open = 24;
  const from = (side === 1 ? 180 : 0) + open / 2;
  const start = onCircle([side * bow[0], bow[1]], bowRadius, from * DEG);
  cordBand.build(c, start, -from, bowRadius * (360 - open) * DEG, {
    motif, width: cord, paper: PAPER, keyline: PAPER, twist, runs: [{ length: 1, bend: open / 2 - 180 }, { length: 1, bend: open / 2 - 180 }],
  });
}

/** The rope through the eye, kept inside its opening: one twisted strand rising to the right and two short returns curving off its left. */
function threaded(): Region[] {
  const opening = disc(eye, hole - PAPER);
  const along: V = [Math.cos(38 * DEG), Math.sin(38 * DEG)];
  const across: V = [-along[1], along[0]];
  const at = (t: number, s = 0): V => [eye[0] + t * along[0] + s * across[0], eye[1] + t * along[1] + s * across[1]];
  const cuts = [-10, -5, 0, 5, 10].map((t) => thickSeg(at(t - 1.6, -cord / 2 + PAPER), at(t + 1.6, cord / 2 - PAPER), PAPER));
  const strand = carve([thickSeg(at(-14), at(14), cord)], cuts);
  const returns = [thickArc(eye, 7.5, 3, 70 * DEG, 145 * DEG), thickArc(eye, 7.5, 3, 160 * DEG, 206 * DEG)];
  return carveWhere(
    [...strand.flat(), ...returns.flat(), ...opening],
    (p) => inside(opening, p) && (strand.filter((loop) => inside(loop, p)).length % 2 === 1 || returns.some((loop) => inside(loop, p))),
  );
}

/** One end of the rope: it leaves the ring beside the foot, crosses the upright and rises straight to the knot on the far side. */
function end(c: Builder, side: 1 | -1): void {
  const runs = [{ length: 8 * 57 * DEG, bend: side * 57 }, { length: 17.7 }, { length: 12 * 42 * DEG, bend: side * 42 }, { length: 11 }];
  cordBand.build(c, onCircle([0, 0], rim, (-90 + side * foot) * DEG), -side * 97, runs.reduce((sum, run) => sum + run.length, 0), {
    motif, width: cord, paper: PAPER, keyline: PAPER, twist, runs,
  });
}

export const hitotsuTsunaIkariBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    cordBand.build(c, onCircle([0, 0], rim, (foot - 90) * DEG), 90 - foot, (360 - 2 * foot) * DEG * rim, {
      motif, width: 6, paper: PAPER, twist: { pitch: 6.85, angle: 32 },
      runs: [{ length: 1, bend: foot - 180 }, { length: 1, bend: foot - 180 }],
    });
    end(c, 1);
    end(c, -1);
    rope(c, [-42, -31], [-28, -25.8], [[-14, -22.5]], PAPER, true, 4);
    rope(c, [-38, -35.5], [-26, -30.5], [[-13, -27.5]], PAPER, true, 4);
    loop(c, 1);
    rope(c, [4, -42], [15, -45], [[27, -41.5]], PAPER);
    rope(c, [-39, -42], [-31, -54.5], [[-14, -59.5], [12, -58.5], [26.5, -49], [27, -37], [13, -27]], PAPER);
    loop(c, -1);
    fillPart(c, motif, anchor, { k: 1 }, PAPER);
    fillPart(c, motif, threaded(), { k: 1 });
  }));
};
