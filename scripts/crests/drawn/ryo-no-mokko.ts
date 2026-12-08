import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, reversedRun, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

/** Frame 14 R r3c1: the band sits under the caps, and the tongues cross the caps and heart. */
export function ryoNoMokkoBuild(c: Builder): void {
  c.precision(4);
  const k = 0.63;
  const at = ([x, y]: V): V => [x - 169, 160 - y];
  const outline = (stations: [V, number][]): Region => stations.map(([p, bow], i) => bowedArc(at(p), at(stations[(i + 1) % stations.length][0]), bow));
  const cap = outline([
    [[138, 26], 7], [[161, 11], 5], [[185, 16], 3], [[192, 26], 3],
    [[214, 29], 8], [[214, 58], 8], [[189, 75], 4], [[163, 74], 3],
    [[136, 82], 6], [[111, 69], 8], [[110, 34], 3],
  ]);
  const tongue = outline([
    [[163, 55], 7], [[181, 76], 4], [[173, 114], 2], [[165, 156], 4],
    [[143, 122], 6], [[128, 90], 6], [[137, 65], 4],
  ]);
  const seam = bowedArc(at([159, 59]), at([162, 147]), -2.8);
  const midrib = seam.t === "A" ? thickArc(seam.c, seam.r, 4.2, seam.a0, seam.a1) : thickSeg(seam.a, seam.b, 4.2);
  const leaf = carve([tongue], [midrib]).map(reversedRun);
  const ring = [disc([0, 0], 141), disc([0, 0], 115)];
  const places = [0, 120, 240].map((turn) => ({ k, turn }));
  layerParts(c, () => {
    fillPart(c, "quince-lobes", ring, { k });
    fillPart(c, "quince-lobes", [disc([0, 0], 37)], { k });
    for (const place of places) fillPart(c, "quince-lobes", [cap], place, 1.6);
    for (const place of places) fillPart(c, "quince-lobes", leaf, place, 1.6);
  }, true);
}
