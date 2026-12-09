// 梅枝丸 from frame 25 R r3c3. The round trunk carries two frontal blooms, one side view and several buds.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, carveWhere, disc, inside, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const origin: V = [0, 0];
const point = ([x, y]: V): V => [(x - 172) * .59, (147 - y) * .59];
type Mark = [number, number, number?];
function contour(marks: Mark[]): Region {
  return marks.map(([x, y, bow = 0], i) => {
    const [nx, ny] = marks[(i + 1) % marks.length];
    return bowedArc(point([x, y]), point([nx, ny]), bow * .59);
  });
}
function stroke(from: V, to: V, bow: number, width: number): Region {
  const a = bowedArc(point(from), point(to), bow * .59);
  return a.t === "A" ? thickArc(a.c, a.r, width, a.a0, a.a1) : thickSeg(a.a, a.b, width);
}
const at = ([x, y]: V, radius: number, angle: number): V => [
  x + radius * Math.sin(angle * DEG), y + radius * Math.cos(angle * DEG),
];

const stems = [
  contour([[28, 90], [45, 129, 5], [62, 148, 4], [54, 160, 4], [38, 143, -2], [26, 110]]),
  contour([[76, 32, 5], [95, 53, 3], [119, 51, 9], [136, 66, 5], [127, 78, 5], [110, 77, -1], [95, 61], [106, 98, 7], [146, 143, -3], [114, 130], [111, 136, -5], [96, 89, -3], [88, 109, -2], [72, 113, 3], [81, 95, 5], [84, 54, 3], [79, 38]]),
  stroke([213, 46], [258, 51], 2.4, 3.65),
  stroke([256, 51], [286, 62], 1.6, 3.65),
  stroke([284, 61], [311, 81], 2.3, 3.65),
  stroke([18, 177], [47, 177], 0, 4.6),
  stroke([47, 176], [52, 228], -7, 4.7),
  stroke([51, 226], [80, 250], -7, 4.1),
  stroke([78, 249], [124, 237], -4, 4.4),
  stroke([104, 273], [136, 290], -3.2, 3.65),
  stroke([104, 273], [170, 260], 4, 4.35),
  stroke([168, 261], [231, 237], 4, 4.35),
  contour([[237, 282, 3], [265, 226, 1], [270, 211], [276, 215, -2], [259, 259, -2], [249, 276]]),
  stroke([233, 189], [246, 155], -6, 4.4),
  stroke([246, 156], [240, 134], -3, 3.6),
  stroke([236, 184], [275, 151], 5.2, 3.4),
  contour([[234, 111, 8], [246, 141, 10]]),
  stroke([257, 155], [280, 109], .6, 3),
  stroke([278, 115], [281, 87], -1.4, 2.3),
  stroke([274, 120], [286, 111], -1.4, 2.2),
];
const budCut = stroke([231, 119], [237, 128], 1.3, 1.8);
const treeEdge = disc(origin, 92.5);
const treeInside = disc(origin, 87);
const branch = carveWhere(
  [...treeEdge, ...treeInside, ...stems.flat(), ...budCut],
  (p) => inside(treeEdge, p) && (!inside(treeInside, p) || stems.some((stem) => inside(stem, p))) && !inside(budCut, p),
);

function frontFlower(pixelCentre: V, scale: number, count: number, phase: number): Region[] {
  const centre = point(pixelCentre);
  const petals = [36, 108, 180, 252, 324].map((turn) => disc(at(centre, 19.3 * scale, turn), 15.6 * scale));
  const rays: Region[] = [];
  for (let i = 0; i < count; i++) {
    const angle = phase + i * 360 / count;
    rays.push(thickSeg(at(centre, 5.25 * scale, angle), at(centre, 12.5 * scale, angle), 1.55 * scale));
  }
  return carve([...petals, disc(centre, 11 * scale)], rays);
}

const sideFan = contour([[175, 25], [198, 39], [205, 54], [195, 89, 5], [169, 76, 4], [160, 51, 4]]);
const sideRays: [V, V][] = [
  [[185, 45], [171, 43]], [[185, 50], [168, 49]], [[185, 54], [169, 56]],
  [[187, 57], [173, 64]], [[189, 60], [178, 70]],
];
const fanInk = carve([sideFan], sideRays.map(([a, b]) => stroke(a, b, 0, 1.55)));
const sideUpper = disc(point([186, 24]), 11.4);
const sideLower = contour([[202, 59, 16], [204, 101, 16]]);
const rear = frontFlower([212, 216], .83, 12, 11);
const front = frontFlower([140, 210], .96, 13, -5);

export function umeEdaMaruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  layerParts(c, () => {
    fillPart(c, "plum", branch, { k: 1 });
    fillPart(c, "plum", fanInk, { k: 1 }, 1.6);
    fillPart(c, "plum", [sideUpper, sideLower], { k: 1 }, 1.8);
    fillPart(c, "plum", [disc(point([201, 49]), 8.25)], { k: 1 }, 1.7);
    fillPart(c, "plum", rear, { k: 1 }, 2);
    fillPart(c, "plum", front, { k: 1 }, 2);
  }, true);
}
