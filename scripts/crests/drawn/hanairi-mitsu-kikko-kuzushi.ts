import type { Builder } from "../../construct/builder.ts";
import { carveWhere, DEG, disc, inside, onCircle, rotated, seg, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const side = Math.sqrt(3) * 24;
const paper = 1.65;
const turn = (loop: Region, degrees: number): Region => loop.map((edge) => rotated(edge, degrees * DEG));
const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));
const boundary = (inset: number): Region => {
  const slopeInset = inset / Math.sqrt(3);
  const unit: V[] = [[0, 96 - 2 * slopeInset], [side - inset, 72 - slopeInset], [side - inset, 24 - slopeInset], [2 * side - inset, -slopeInset]];
  const points = [0, 120, 240].flatMap((angle) =>
    unit.map(([x, y]): V => [x * Math.cos(angle * DEG) + y * Math.sin(angle * DEG), y * Math.cos(angle * DEG) - x * Math.sin(angle * DEG)]));
  return polygon(points);
};

// Each petal is one round lobe between two others. The two side lobes just reach the seams, so a deep notch parts it from the next petal.
const hub = 5.5;
const lobes = [
  { at: [0, 0] as V, radius: 20 },
  { at: [0, 24] as V, radius: 8.5 },
  { at: [-13.2, 16.6] as V, radius: 7.8 },
  { at: [13.2, 16.6] as V, radius: 7.8 },
];
const tips = [-60, 60].map((angle): V => [40 * Math.sin(angle * DEG), 40 * Math.cos(angle * DEG)]);
const stamen = 2.4;
const cuts = [
  ...tips.map((p) => thickSeg([0, 0], p, paper)), thickSeg([0, hub], [0, 14], stamen), disc([0, 14], stamen / 2),
];
const petal = carveWhere(
  [...lobes.flatMap(({ at, radius }) => disc(at, radius)), ...disc([0, 0], hub + paper), ...cuts.flat()],
  (p) => p[1] > Math.abs(p[0]) / Math.sqrt(3) && vdist(p, [0, 0]) > hub + paper &&
    lobes.some(({ at, radius }) => vdist(p, at) < radius) && !cuts.some((cut) => inside(cut, p)),
);

export function build(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const angle of [90, -30, 210]) {
    const [x, y] = onCircle([0, 0], 48, angle * DEG);
    c.stepRound(48, [100 + x, 100 - y]);
  }
  c.guideSpokes(6);
  c.fill("tortoise-shell", toPath([boundary(0), boundary(17)], { k: 1 }), "evenodd");
  c.fill("karahana", toPath([disc([0, 0], hub)], { k: 1 }));
  for (const angle of [0, 120, 240]) c.fill("karahana", toPath(petal.map((loop) => turn(loop, -angle)), { k: 1 }), "evenodd");
}
