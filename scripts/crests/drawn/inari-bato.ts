import type { Builder } from "../../construct/builder.ts";
import type { Region, V } from "../../construct/compass.ts";
import { bowedArc, carve, disc, moved, thickArc, thickSeg } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

type Station = [x: number, y: number, bow?: number];
const at = ([x, y]: Station): V => [x - 355, 387 - y];
const outline = (stations: Station[]): Region =>
  stations.map((point, i) => bowedArc(at(point), at(stations[(i + 1) % stations.length]), -(point[2] ?? 0)));

const PAPER = 8.2;
const cut = (a: Station, b: Station, bow: number): Region => {
  const arc = bowedArc(at(a), at(b), bow);

  return arc.t === "A" ? thickArc(arc.c, arc.r, PAPER, arc.a0, arc.a1) : thickSeg(arc.a, arc.b, PAPER);
};

const wing = carve([
  outline([[220, 255, -16], [332, 219, -8], [422, 295, -5], [494, 383, 12], [617, 506, -20], [414, 495, -20], [245, 397, -19]]),
], [
  cut([311, 257], [431, 299], -24),
  cut([249, 275], [345, 293], -23),
  cut([216, 292], [287, 310], -17),
  cut([357, 318], [467, 349], -19),
  cut([294, 330], [393, 350], -24),
  cut([235, 332], [323, 351], -20),
  cut([286, 366], [431, 377], -39),
  cut([353, 423], [444, 392], -28),
  cut([367, 435], [478, 433], -28),
  cut([425, 453], [478, 433], -14),
  cut([460, 389], [477, 431], -4),
]);

const foot = outline([
  [192, 532], [205, 543], [184, 568], [177, 564], [186, 545, -2], [153, 551],
  [130, 584], [123, 581, -2], [143, 547, -2], [117, 537, -1], [101, 555], [94, 550, -5],
  [124, 530, -2], [165, 538, -2],
]);

const body = carve([
  outline([
    [49, 146, -4], [112, 95, -5], [212, 25, -13], [293, 55, -12], [325, 151, -5],
    [319, 222, -5], [470, 473, -4], [561, 559, 2], [648, 606, -3], [624, 638, -13],
    [626, 667, -5], [550, 673, -12], [486, 678, -5], [363, 615, -3], [299, 570],
    [186, 533, -12], [99, 447, -11], [86, 329, -9], [134, 244, -5], [137, 180, 2], [119, 154, 2],
  ]),
  foot,
  foot.map((piece) => moved(piece, [114, -39])),
], [
  carve([disc(at([193, 88]), 23)], [disc(at([193, 88]), 7)]).flat(),
  cut([45, 146], [105, 129], 0),
  cut([401, 511], [635, 643], -11),
  cut([363, 539], [556, 676], -6),
  cut([229, 502], [296, 566], 0),
]);

export const inariBatoBuild = (c: Builder): void => {
  c.precision(3);
  layerParts(c, () => {
    const placing = { k: 0.243 };
    fillPart(c, "dove", body, placing);
    fillPart(c, "dove", wing, placing, PAPER * placing.k);
  });
};
