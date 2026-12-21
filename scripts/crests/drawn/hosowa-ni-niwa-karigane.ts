// 細ワニ二羽かりがね, frame 18, right page, first row, second cell from the right.
// A goose is measured in the cell's pixels from the foot of its collar, the point of the V between its wings: x to the right, y down the cell.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

/** The collars stand 62 pixels above and 59 below the ring's centre; the upper goose's wing tips are the farthest points, 135.3 pixels from it. */
const UPPER = 62;
const LOWER = -59;
const FARTHEST = Math.hypot(117.5, UPPER + 5);
const GAP = 4;

type Station = [x: number, y: number, bow?: number];
const at = ([x, y]: Station | V): V => [x, -y];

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

/** The two wings as one part: a hump from the collar to each tip, and a hollow edge from each tip in to the point of the tail. */
const wings = loop([[0, 0, 17], [117.5, -5, -19], [0, 62, -19], [-117.5, -5, 17]]);

/** The head looks left over the wings: crown, nape, a foot that lies under the wings, chin, beak and forehead. */
const skull = loop([[22.5, -49.5, 3.5], [44.5, -30], [50, -19], [40, 8], [-20, 8], [-23.5, -16], [-41.5, -31], [-18.5, -42, 6]]);

/** A white ring round the pupil. */
const eye = carve([disc(at([6.5, -32.5]), 8)], [disc(at([6.5, -32.5]), 3)]).flat();

/** The white line that parts the beak. */
const beak = thickSeg(at([-37, -30.3]), at([-20, -30.3]), 2.4);

/** The white arc of the cheek behind the eye. Its lean and its turn are whole degrees, so its square ends lean by whole degrees too. */
const cheek = ((): Region => {
  const [from, far, lean, turn] = [[30, -40.5] as V, 17.2, 107 * DEG, 38 * DEG];
  const to: V = [from[0] + far * Math.cos(lean), from[1] + far * Math.sin(lean)];
  const edge = bowedArc(at(from), at(to), (far / 2) * Math.tan(turn / 2));

  return edge.t === "A" ? thickArc(edge.c, edge.r, 2.4, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1)) : thickSeg(edge.a, edge.b, 2.4);
})();

const head = carve([skull], [eye, beak, cheek]);

/** Two equal geese, one over the other, in the package's thin ring; the wings lie over the head with a white line between them. */
export const hosowaNiNiwaKariganeBuild = (c: Builder): void => {
  c.precision(3);
  const k = (c.ring("ring-thin") - RING_GAP) / FARTHEST;
  layerParts(c, () => {
    for (const collar of [UPPER, LOWER]) {
      fillPart(c, "goose", head, { k, at: [0, collar * k] });
      fillPart(c, "goose", [wings], { k, at: [0, collar * k] }, GAP * k);
    }
  });
};
