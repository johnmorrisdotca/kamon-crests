// 浮線打板, frame 12 of the 1891 crest book. The round opening rests on the pointed crown between the curls.
import type { Builder } from "../../construct/builder.ts";
import { carve, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";

const plate = both([
  [0, 96], [29, 91], [46, 80], [55, 65, 1], [74, 58], [87, 45], [92, 25], [86, 5, 1],
  [93, -10], [93, -28], [84, -43], [73, -50, 1], [70, -69], [57, -81], [43, -84], [30, -81, 1],
  [16, -92], [0, -96],
]);
const opening = both([
  [0, 80], [18, 76], [32, 65], [38, 49], [36, 30], [28, 15, 1], [12, 15, 1], [7, 25], [0, 29, 1],
]);
const scroll = line([
  [29, 15, 1], [44, 10, 1], [28, 10], [14, 4], [7, -6], [7, -17], [14, -23], [25, -22], [31, -15],
  [29, -11], [24, -10], [20, -14, 1], [14, -12], [14, -6], [19, 0], [29, 4], [40, 2], [47, -5],
  [49, -19], [46, -34], [36, -46], [22, -51],
], 2.3);

export function fusenChobanBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("gong-plate", toPath(carve([plate], [opening, ...pair(scroll)]).map(clockwiseOutline), { k: 1 }), "evenodd");
}
