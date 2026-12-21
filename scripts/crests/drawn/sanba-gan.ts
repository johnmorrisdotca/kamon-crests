// 三羽雁, frame 18, right page, first row, fourth cell from the right.
// One goose is measured in the cell's pixels, from the middle goose of the three: x across the cell, y down it.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

/** The three geese fit a circle 152.24 pixels in radius about this point of the cell. */
const MIDDLE: V = [184, 155.5];
const K = 95 / 152.24;
/** Where the top and the lowest goose stand from the middle one, as printed: across the cell and down it. */
const PLACES: V[] = [[-62, -65], [0, 0], [25, 78]];
const GAP = 4;

type Station = [x: number, y: number, bow?: number];
const at = ([x, y]: Station | V): V => [x - MIDDLE[0], MIDDLE[1] - y];

/** The outline through the stations, clockwise, each side bowed by its first station's bow. A straight side is turned to the nearest whole degree. */
const loop = (given: Station[]): Region => {
  const stations = given.map((station): Station => [...station]);
  for (let i = 0; i < stations.length - 1; i += 1) {
    if ((stations[i][2] ?? 0) !== 0) continue;
    const [a, b] = [stations[i], stations[i + 1]];
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const lean = Math.round(Math.atan2(b[1] - a[1], b[0] - a[0]) / DEG) * DEG;
    stations[i + 1] = [a[0] + far * Math.cos(lean), a[1] + far * Math.sin(lean), b[2]];
  }

  return stations.map((station, i): Piece => bowedArc(at(station), at(stations[(i + 1) % stations.length]), station[2] ?? 0));
};

/** The far wing, a curved blade that rises behind the neck: from its tip down its hollow edge, across its root under the body, and up its full edge. */
const farWing = loop([[311, 86, -13], [226, 166], [210, 155, 17]]);

/** The body with the near wing: crown, the back of the neck, back and rump, the wing's hollow lower edge out to its tip, its full upper edge, the underside of the neck, and the long beak. */
const body = loop([
  [170, 139.5, 3], [194, 136.5, -2], [230, 160.5, 1.5], [239, 176, 4], [224, 192, -16.5], [94, 212, 10], [197, 160], [170, 147.5], [137, 152, 1],
]);

/** The white eye. */
const eye = disc(at([185, 140.3]), 2.2);

/** The short white line where the breast meets the root of the near wing. */
const breast = ((): Region => {
  const [from, far, lean] = [[196, 157] as V, 13, 67 * DEG];

  return thickSeg(at(from), at([from[0] + far * Math.cos(lean), from[1] + far * Math.sin(lean)]), 2.4);
})();

const goose = carve([body], [eye, breast]);

/** Three equal geese fly up to the left, each standing where the print has it; each body lies over its far wing with a white line round it. */
export const sanbaGanBuild = (c: Builder): void => {
  c.precision(3);
  layerParts(c, () => {
    for (const [across, down] of PLACES) {
      const placing = { k: K, at: [across * K, -down * K] as V };
      fillPart(c, "goose", [farWing], placing);
      fillPart(c, "goose", goose, placing, GAP * K);
    }
  });
};
