import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, carveWhere, disc, onCircle, reversedRun, thickSeg, vdist } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

// りやうの瓜, frame 14 R r3c1, in the page's units about the crest's centre (y up): the band between circles of 90 and 70, a heart
// of three round lobes (17.5 about a point 8.5 out, half way between two tongues), a cap of three round lobes (15 about points 20 either side of the axis and 72 out, 16 about a point 80 out), and a tongue
// that is a circle of 18 about a point 49 out with a ruled side from each flank to the centre, stopped 3 short of it.
export const RYO_NO_MOKKO = { band: [90, 70], heart: [8.5, 17.5], lobe: [20, 72, 15], dome: [80, 16], tongue: [49, 18], hub: 3, vein: [11, 61, 3], white: 2 } as const;

/** The band lies under the caps, and each tongue lies over its cap and the heart. */
export function ryoNoMokkoBuild(c: Builder): void {
  const { band, heart, lobe, dome, tongue, hub, vein, white } = RYO_NO_MOKKO;
  const centre: V = [0, 0];
  const lobes: Circle[] = [{ c: [-lobe[0], lobe[1]], r: lobe[2] }, { c: [0, dome[0]], r: dome[1] }, { c: [lobe[0], lobe[1]], r: lobe[2] }];
  const cap = carveWhere(lobes.flatMap((one) => disc(one.c, one.r)), (p) => lobes.some((one) => vdist(p, one.c) < one.r));

  const end: Circle = { c: [0, tongue[0]], r: tongue[1] };
  const lean = Math.asin(tongue[1] / tongue[0]);
  const flank = (side: 1 | -1): V => onCircle(centre, Math.sqrt(tongue[0] ** 2 - tongue[1] ** 2), 90 * DEG - side * lean);
  const foot = (side: 1 | -1): V => onCircle(centre, hub, 90 * DEG - side * lean);
  const outline: Region = [
    { t: "L", a: foot(1), b: flank(1) },
    arcTo(end, flank(1), flank(-1), true),
    { t: "L", a: flank(-1), b: foot(-1) },
    arcTo({ c: centre, r: hub }, foot(-1), foot(1), false),
  ];
  const leaf = carve([outline], [thickSeg([0, vein[0]], [0, vein[1]], vein[2])]).map(reversedRun);

  const places = [0, 120, 240].map((turn) => ({ k: 1, turn }));
  layerParts(c, () => {
    fillPart(c, "quince-lobes", [disc(centre, band[0]), disc(centre, band[1])], { k: 1 });
    for (const place of places) fillPart(c, "quince-lobes", [disc(onCircle(centre, heart[0], 30 * DEG), heart[1])], place);
    for (const place of places) fillPart(c, "quince-lobes", cap, place, white);
    for (const place of places) fillPart(c, "quince-lobes", leaf, place, white);
  }, true);
}
