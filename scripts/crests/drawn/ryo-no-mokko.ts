// りやうの瓜, frame 14 R r3c1. The cell shows a circular band, three lobed caps
// and three hooked tongues. Dimensions are the cell's pixels about the centre,
// with x to the right and y up.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carveWhere, disc, inside, reversedRun, seg, vdist } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const OUTER = 139;
const INNER = 112;
const HEART = 38;
const K = 96 / 151;
const GAP = 1.7;

export function ryoNoMokkoBuild(c: Builder): void {
  // Keep the short arcs at the band and cap joins on their compass centres after rounding.
  c.precision(4);
  const cap: Region = [
    bowedArc([-23, 134], [23, 134], 16),
    bowedArc([23, 134], [51, 124], 3),
    bowedArc([51, 124], [23, 83], 17),
    bowedArc([23, 83], [-23, 83], -5),
    bowedArc([-23, 83], [-51, 124], 17),
    bowedArc([-51, 124], [-23, 134], 3),
  ];
  const tongue: Region = [
    bowedArc([0, 108], [3, 5], 17),
    bowedArc([3, 5], [0, 108], 30),
  ];
  const slit: Region = [
    bowedArc([-1.5, 103], [0, 12], 3),
    seg([0, 12], [-2.5, 12]),
    bowedArc([-2.5, 12], [-4, 103], -3),
    seg([-4, 103], [-1.5, 103]),
  ];
  const leaf = carveWhere([...tongue, ...slit], (p) => inside(tongue, p) && !inside(slit, p));
  const band = carveWhere([...disc([0, 0], OUTER), ...disc([0, 0], INNER)], (p) => {
    const r = vdist(p, [0, 0]);
    return r < OUTER && r > INNER;
  });
  const places = [0, 120, 240].map((turn) => ({ k: K, turn }));
  layerParts(c, () => {
    fillPart(c, "quince-lobes", band, { k: K });
    fillPart(c, "quince-lobes", [reversedRun(disc([0, 0], HEART))], { k: K });
    for (const place of places) fillPart(c, "quince-lobes", [cap], place, GAP);
    for (const place of places) fillPart(c, "quince-lobes", leaf, place, GAP);
  }, true);
}
