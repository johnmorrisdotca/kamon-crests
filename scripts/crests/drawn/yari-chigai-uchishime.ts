// 槍違い打ち締め, frame 27, right page, fourth row, first cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { DEG, arcTo, circleCircle, disc, lineCircle, lineLine, mirrored, nearest, seg, touch, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = ([x, y]: V): V => [x - 158.3, 158 - y];
const foot = (p: V, a: V, b: V): V => lineLine(a, b, p, vadd(p, [a[1] - b[1], b[0] - a[0]]));
const mid = (a: V, b: V): V => vmul(vadd(a, b), 0.5);

export function yariChigaiUchishimeBuild(c: Builder): void {
  c.precision(3);

  // The front member, head at the upper right: the mean of the two printed members, in crop pixels.
  const jaw: Circle = { c: at([244.3, 72.45]), r: 32.4 };
  const mouth = 35.5 * DEG;
  const along: V = [Math.cos(mouth), Math.sin(mouth)];
  const across: V = [-along[1], along[0]];
  const bite: Circle = { c: vadd(jaw.c, vmul(along, 4.6)), r: 18.2 };
  const lip = (side: number, circle: Circle): V => {
    const from = vadd(jaw.c, vmul(across, side * 2.75));
    return nearest(lineCircle(from, vadd(from, along), circle.c, circle.r), vadd(circle.c, vmul(along, circle.r)));
  };

  const outerA: [V, V] = [at([139.46, 120]), at([31.02, 250])];
  const innerA: [V, V] = [at([160.44, 120]), at([43.82, 250])];
  const innerB: [V, V] = [at([222.78, 120]), at([75.04, 250])];
  const outerB: [V, V] = [at([252.33, 120]), at([94.91, 250])];
  const tipA = at([39.5, 245.3]);
  const tipB = at([61.1, 270.4]);

  const shoulderAt = at([194.8, 115]);
  const shoulderEnd = foot(shoulderAt, ...outerA);
  const shoulder: Circle = { c: shoulderAt, r: vdist(shoulderAt, shoulderEnd) };
  const crownAt = at([195.26, 116.65]);
  const crownEnd = foot(crownAt, ...innerB);
  const crown: Circle = { c: crownAt, r: vdist(crownAt, crownEnd) };
  const slotTop = lineLine(...innerA, at([0, 113.35]), at([1, 113.35]));
  const inward = vunit(vsub(crownAt, foot(crownAt, ...innerA)));
  const reach = vsub(slotTop, crownAt);
  const easeR = (crown.r ** 2 - reach[0] ** 2 - reach[1] ** 2) / (2 * (reach[0] * inward[0] + reach[1] * inward[1] + crown.r));
  const ease: Circle = { c: vadd(slotTop, vmul(inward, easeR)), r: easeR };
  const crownStart = touch(crown, { c: vadd(crown.c, vsub(crown.c, ease.c)), r: 0 });
  const flankAt = at([208, 116.2]);
  const flankStart = foot(flankAt, ...outerB);
  const flank: Circle = { c: flankAt, r: vdist(flankAt, flankStart) };

  const neck = nearest(circleCircle(jaw.c, jaw.r, shoulder.c, shoulder.r), at([214, 74]));
  const heel = nearest(circleCircle(jaw.c, jaw.r, flank.c, flank.r), at([240, 103]));
  const endA: [V, V] = [foot(tipA, ...outerA), foot(tipA, ...innerA)];
  const endB: [V, V] = [foot(tipB, ...innerB), foot(tipB, ...outerB)];

  const outer: Region = [
    arcTo(jaw, lip(1, jaw), neck, true),
    arcTo(shoulder, neck, shoulderEnd, true),
    seg(shoulderEnd, endA[0]),
    arcTo({ c: mid(...endA), r: vdist(...endA) / 2 }, endA[0], endA[1], true),
    seg(endA[1], slotTop),
    arcTo(ease, slotTop, crownStart, false),
    arcTo(crown, crownStart, crownEnd, false),
    seg(crownEnd, endB[0]),
    arcTo({ c: mid(...endB), r: vdist(...endB) / 2 }, endB[0], endB[1], true),
    seg(endB[1], flankStart),
    arcTo(flank, flankStart, heel, true),
    arcTo(jaw, heel, lip(-1, jaw), true),
    seg(lip(-1, jaw), lip(-1, bite)),
    arcTo(bite, lip(-1, bite), lip(1, bite), false),
    seg(lip(1, bite), lip(1, jaw)),
  ];
  const unit = [outer, disc(at([222.35, 91.7]), 4.5)];
  const back = unit.map((loop) => loop.map(mirrored));

  layerParts(c, () => {
    fillPart(c, "nail-puller", back, { k: 0.62 });
    fillPart(c, "nail-puller", unit, { k: 0.62 }, WEIGHT.hair);
  }, true);
}
