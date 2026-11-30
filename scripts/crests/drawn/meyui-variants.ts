// Further knot eyes measured from frames 19 and 20 of the 1892 crest book.
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { DEG, carve, carveWhere, seg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { diamond, eye, eyesOnAxes, layout } from "./meyui.ts";

const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));
const turns = [0, 90, 180, 270];

export const kakeYotsumeBuild = (c: Builder): void => {
  layout(c);
  for (const at of eyesOnAxes(53)) {
    const nested = eye(at, R - 53, 34).join(diamond(at, 17)).join(diamond(at, 8));
    c.fill("knot-eye", nested, "evenodd");
  }
};

export const yotsumeKuzushiBuild = (c: Builder): void => {
  c.precision(3);
  layout(c);
  const upright = polygon([[0, 3], [0, R], [46, 49]]);
  const side = R * Math.SQRT1_2;
  const crosswise = polygon([[3, 0], [side, 0], [side, side - 3]]);
  const uprightOpening = polygon([[-3, 37], [17, 53], [-3, 69]]);
  const crosswiseOpening = polygon([[27, 30], [47, 49], [47, 32]]);
  const blades = [...carve([upright], [uprightOpening]), ...carve([crosswise], [crosswiseOpening])];

  for (const turn of turns) c.fill("knot-eye", toPath(blades, { k: 1, turn }));
};

const lozenge = ([x, y]: V, halfWidth: number, halfHeight: number): Region => polygon([
  [x, y + halfHeight], [x + halfWidth, y], [x, y - halfHeight], [x - halfWidth, y],
]);

export const kaseFourEyesBuild = (c: Builder): void => {
  c.precision(3);
  layout(c);
  const squash = 0.81;
  const shaft = 4.7;
  const end = 84.5;
  const cap = 31.5;
  const shoulder = end - 8;
  const arm: V[] = [
    [-shaft, shaft], [-shaft, shoulder], [-cap, shoulder], [-cap, end],
    [cap, end], [cap, shoulder], [shaft, shoulder],
  ];
  const shackle = turns.flatMap((turn) => {
    const angle = (45 - turn) * DEG;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    return arm.map(([x, y]): V => [x * cos - y * sin, (x * sin + y * cos) * squash]);
  });
  c.fill("skein-frame", toPath([polygon(shackle)], { k: 1 }));
  for (const [x, y] of eyesOnAxes(54)) {
    const centre: V = [x, -y * squash];
    c.fill("knot-eye", toPath([lozenge(centre, 42, 42 * squash), lozenge(centre, 10, 10 * squash)], { k: 1 }), "evenodd");
  }
};

export const threeFourEyeLozengesBuild = (c: Builder): void => {
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  const middle = reach / 2;
  const halfWidth = 25;
  const centres: V[] = [[0, middle * 1.5], [halfWidth / 2, middle], [0, middle / 2], [-halfWidth / 2, middle]];
  const eyeHalfWidth = 11.7;
  // Adjacent eyes share the same ruled side where their centres lie on a slope.
  const eyeHalfHeight = eyeHalfWidth * middle / halfWidth;
  const eyes = centres.flatMap((centre) => [
    lozenge(centre, eyeHalfWidth, eyeHalfHeight),
    lozenge(centre, 3.4, 4.8),
  ]);

  for (const turn of [0, 120, 240]) c.fill("knot-eye", toPath(eyes, { k: 1, turn }), "evenodd");
};

/**
 * One broad cord tied into four square loops, each loop's hole a small eye, round a small square hole in the middle, in a ring.
 * The cord's edges all run at 45 degrees. At each loop's neck the side that rises to the right lies over.
 */
export const hosowaNiMusubiYotsumeBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin", R, 9.8);
  const [band, gap, offset, loop] = [20.5, 1.2, 15, 34];
  const half = band / 2;
  const neck = offset * Math.SQRT2;
  const reach = loop / Math.SQRT2;
  // The middle lines of the top loop and of the side that leads into it: corners of the cord, in order.
  const right: V = [reach, neck + reach];
  const top: V = [0, neck + 2 * reach];
  const left: V = [-reach, neck + reach];
  const runs: [V, V][] = [[[-neck, 0], right], [right, top], [top, left], [left, [0, neck]]];
  const turn = ([x, y]: V, quarter: number): V => {
    const a = (quarter * Math.PI) / 2;

    return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  };
  // How far a point stands from a run's middle line, or Infinity past the run's ends and their square corners.
  const across = (p: V, [a, b]: [V, V]): number => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [ux, uy] = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
    const along = (p[0] - a[0]) * ux + (p[1] - a[1]) * uy;

    return along < -half || along > length + half ? Infinity : Math.abs((p[0] - a[0]) * uy - (p[1] - a[1]) * ux);
  };
  const inked = (p: V): boolean => {
    for (let q = 0; q < 4; q += 1) {
      const [x, y] = turn(p, q);
      const off = Math.abs(y - x - neck) / Math.SQRT2;
      if (Math.hypot(x, y - neck) < band - 4 && off <= half + gap) return off <= half;
    }

    return [0, 1, 2, 3].some((q) => runs.some((run) => across(turn(p, q), run) <= half));
  };
  const far = 2 * R;
  const lineAt = ([a, b]: [V, V], shift: number): [V, V] => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [ux, uy] = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];

    return [[a[0] - uy * shift - ux * far, a[1] + ux * shift - uy * far], [a[0] - uy * shift + ux * far, a[1] + ux * shift + uy * far]];
  };
  const unit = [...runs.flatMap((run) => [lineAt(run, half), lineAt(run, -half)]), lineAt(runs[0], half + gap), lineAt(runs[0], -half - gap)];
  // The same line can come from two runs (a side of the middle hole runs on into the next loop); it is ruled once.
  const lines = new Map(
    [0, 1, 2, 3].flatMap((q) => unit.map(([a, b]): [string, Piece] => {
      const [p, r] = [turn(a, q), turn(b, q)];
      const angle = (Math.atan2(r[1] - p[1], r[0] - p[0]) + Math.PI) % Math.PI;
      const shift = p[0] * Math.sin(angle) - p[1] * Math.cos(angle);

      return [`${angle.toFixed(4)} ${shift.toFixed(4)}`, seg(p, r)];
    })),
  );
  c.fill("knot-eye", toPath(carveWhere([...lines.values()], inked), { k: 1 }));
};
