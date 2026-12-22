import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, carveWhere, circleThrough, disc, inside, mirrored, reversedRun, seg, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

type Arc = Extract<Piece, { t: "A" }>;

const origin: V = [0, 0];
const heart: V = [0, 95];

function vein(from: V, to: V, radius: number, hint: V, width = 1.9): Region {
  const circle = circleThrough(from, to, radius, hint);
  const arc = shortArc(circle, from, to) as Arc;
  return thickArc(circle.c, radius, width, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
}

export function build(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const angle = 58.5 * DEG;
  const rim: V = [R * Math.sin(angle), R * Math.cos(angle)];
  const opposite: V = [-rim[0], rim[1]];
  const steps: V[] = [
    [0, 3], [4, 7], [9, 7.5], [12, 13], [17, 13], [18, 18],
    [24, 17], [26, 23], [33, 22], [35, 27.5], [42, 27], [44, 33],
    [52, 33], [54, 37], [62, 38], [63, 43], [73, 44], [74, 49], rim,
  ];
  const right = steps.slice(1).map((point, i) => seg(steps[i], point));
  const fan: Region = [arcTo({ c: origin, r: R }, rim, opposite, true), ...reversedRun(right.map(mirrored)), ...right];
  const cuts = [
    vein([4, 81], [27, 36], 80, [79, 83]),
    vein([9, 86], [52, 52], 71, [77, 117]),
    vein([12, 90], [66, 62], 105, [91, 159]),
    vein([12, 84], [51, 26], 170, [163, 120], 2.7),
  ];
  const ink = carve([fan], [disc(heart, 18), thickSeg([0, 79], [0, 23], 1.9), ...cuts, ...cuts.map((cut) => cut.map(mirrored))]);
  const heartDisc = disc(heart, 15.5);
  const trim = disc(origin, R);
  const rimHeart = carveWhere([...heartDisc, ...trim], (p) => inside(heartDisc, p) && inside(trim, p));
  for (const turn of [0, 120, 240]) {
    c.fill("dianthus", toPath(ink, { k: 1, turn }), "evenodd");
    c.fill("dianthus", toPath(rimHeart, { k: 1, turn }), "evenodd");
  }
}
