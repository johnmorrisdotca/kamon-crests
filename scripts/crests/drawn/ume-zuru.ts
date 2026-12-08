// 梅鶴 from frame 24 L r3c3. Match the flower's paired panels and preserve the direction of the bird.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const SCALE = .525;
const readPoint = ([x, y]: V): V => [(x - 184) * SCALE, (142 - y) * SCALE];
type Mark = [number, number, number?];
function panel(marks: Mark[]): Region {
  return marks.map(([x, y, bow = 0], i) => {
    const [nx, ny] = marks[(i + 1) % marks.length];
    return bowedArc(readPoint([x, y]), readPoint([nx, ny]), bow * SCALE);
  });
}
function band(a: V, b: V, bow: number, width: number): Region {
  const p = bowedArc(readPoint(a), readPoint(b), bow * SCALE);
  return p.t === "A" ? thickArc(p.c, p.r, width, p.a0, p.a1) : thickSeg(p.a, p.b, width);
}

const wing = panel([
  [143, 124, -6], [82, 106, -44], [82, 198, -5], [137, 195, -10],
]);
const crown = panel([
  [182.5, 75, -7], [125, 61, -10], [72, 106, 8], [126, 133, 5], [182.5, 123],
]);
const rays: [V, V][] = [
  [[137, 121], [121, 102]], [[146, 115], [129, 96]], [[156, 110], [143, 91]],
  [[167, 109], [154, 85]], [[176, 109], [169, 82]],
];
const crownInk = carve([crown], rays.flatMap(([a, b]) => [band(a, b, 0, 1.8), disc(readPoint(b), 1.7)]));

const face = panel([
  [184, 108, 5], [231, 118, 8], [254, 150, 8], [233, 194, 1], [208, 194],
  [184, 178], [160, 194, 1], [135, 194, 8], [114, 150, 8], [137, 118, 5],
]);

const neck = panel([
  [123, 190.7], [160, 191], [184, 176], [208, 195], [240, 197, 4], [202, 221, 6],
  [180, 245, 6], [111, 245, 0], [47, 258, 0], [101, 233, 6], [123, 222, 4],
  [162, 230, 8], [154, 211, -4],
]);
const bird = carve([neck], [disc(readPoint([120, 232]), 1.7), band([100, 232], [112, 246], 1.8, 1.9)]);

const rightLeg = [
  band([234, 65], [303, 44], -.5, 2.4), band([303, 45], [317, 21], -3, 2.2),
  band([284, 50], [287, 36], 2, 2.05), band([269, 54], [269, 36], -1.2, 2.05),
];
const leftLeg = [
  band([254, 78], [310, 66], .8, 2.35), band([308, 67], [333, 50], 3, 2.2),
  band([295, 69], [308, 54], -1, 2.05), band([281, 72], [292, 56], -1, 2.05),
];

export function umeZuruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  layerParts(c, () => {
    fillPart(c, "crane", carve(rightLeg, []), { k: 1 });
    fillPart(c, "crane", carve(leftLeg, []), { k: 1 });
    for (const mirror of [false, true]) fillPart(c, "plum", crownInk, { k: 1, mirror });
    for (const mirror of [false, true]) fillPart(c, "plum", [wing], { k: 1, mirror }, 1.8);
    fillPart(c, "plum", [face], { k: 1 }, 2);
    fillPart(c, "crane", bird, { k: 1 }, 2);
  }, true);
}
