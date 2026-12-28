import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, carveWhere, disc, onCircle, reversedRun, shortArc, thickArc, vdist } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

// りやうの瓜, frame 14 R r3c1, in the page's units about the crest's centre (y up): the band between circles of 90 and 70, a heart
// of three round lobes (18 about a point 8 out, half way between two tongues), a cap of three round lobes (15 about points 20 either side of the axis and 72 out, 16 about a point 80 out), and a tongue
// that is a circle of 18 about a point 49.5 out, 6 degrees left of the axis, with an arc from each flank to the centre that leaves
// it as far to the right, stopped 3 short of it.
export const RYO_NO_MOKKO = { band: [90, 70], heart: [8, 18], lobe: [20, 72, 15], dome: [80, 16], tongue: [49.5, 18], bend: 6, hub: 3, vein: [11, 61, 3], white: 2 } as const;

/** The band lies under the caps, and each tongue lies over its cap and the heart. */
export function ryoNoMokkoBuild(c: Builder): void {
  const { band, heart, lobe, dome, tongue, bend, hub, vein, white } = RYO_NO_MOKKO;
  const centre: V = [0, 0];
  const lobes: Circle[] = [{ c: [-lobe[0], lobe[1]], r: lobe[2] }, { c: [0, dome[0]], r: dome[1] }, { c: [lobe[0], lobe[1]], r: lobe[2] }];
  const cap = carveWhere(lobes.flatMap((one) => disc(one.c, one.r)), (p) => lobes.some((one) => vdist(p, one.c) < one.r));

  // Each tongue curls the one way, as both books draw it: its middle is an arc that leaves the centre a little to the right of the
  // axis and reaches the middle of the round end as far to the left.
  const end: Circle = { c: onCircle(centre, tongue[0], (90 + bend) * DEG), r: tongue[1] };
  const start = (90 - bend) * DEG;
  /** The circle through `from` that touches, at `to`, the line whose left normal is at the bearing `normal`. */
  const touching = (from: V, to: V, normal: number): Circle => {
    const [dx, dy] = [from[0] - to[0], from[1] - to[1]];
    const n: V = [Math.cos(normal), Math.sin(normal)];
    const s = (dx * dx + dy * dy) / (2 * (dx * n[0] + dy * n[1]));

    return { c: [to[0] + s * n[0], to[1] + s * n[1]], r: Math.abs(s) };
  };
  /** The left normal of the middle arc where it reaches the round end. */
  const across = (90 + 3 * bend + 90) * DEG;
  const lean = Math.asin(tongue[1] / tongue[0]);
  const flank = (side: 1 | -1): V => onCircle(end.c, tongue[1], across + (side === 1 ? Math.PI : 0));
  const foot = (side: 1 | -1): V => onCircle(centre, hub, start - side * lean);
  const outline: Region = [
    shortArc(touching(foot(1), flank(1), across), foot(1), flank(1)),
    arcTo(end, flank(1), flank(-1), true),
    shortArc(touching(foot(-1), flank(-1), across), flank(-1), foot(-1)),
    arcTo({ c: centre, r: hub }, foot(-1), foot(1), false),
  ];
  // The vein runs along the middle arc.
  const middle = touching(centre, end.c, across);
  const bearing = (point: V): number => Math.atan2(point[1] - middle.c[1], point[0] - middle.c[0]);
  const from = bearing(centre) + vein[0] / middle.r;
  let to = bearing(end.c) + (vein[1] - tongue[0]) / middle.r;
  while (to < from) to += 2 * Math.PI;
  while (to > from + 2 * Math.PI) to -= 2 * Math.PI;
  const leaf = carve([outline], [thickArc(middle.c, middle.r, vein[2], from, to)]).map(reversedRun);

  const places = [0, 120, 240].map((turn) => ({ k: 1, turn }));
  layerParts(c, () => {
    fillPart(c, "dragon", [disc(centre, band[0]), disc(centre, band[1])], { k: 1 });
    for (const place of places) fillPart(c, "dragon", [disc(onCircle(centre, heart[0], 30 * DEG), heart[1])], place);
    for (const place of places) fillPart(c, "dragon", cap, place, white);
    for (const place of places) fillPart(c, "dragon", leaf, place, white);
  }, true);
}
