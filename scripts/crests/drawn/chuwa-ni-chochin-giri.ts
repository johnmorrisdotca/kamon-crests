import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, reversedRun, toPath, type V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { measuredBoundary } from "../../construct/measured-boundary.ts";

// Right-side arc stations in the frame 11 cell. Each missing half is the exact reflection.
const scale = 0.66;
const centre = [159, 175];
const at = ([x, y]: V): V => [(x - centre[0]) * scale, (centre[1] - y) * scale];
const boundary = (first: V, runs: [V, V][]) => measuredBoundary(at(first), runs.map(([mid, end]) => [at(mid), at(end)]));
const symmetric = (first: V, runs: [V, V][]) => {
  const half = boundary(first, runs);
  return [...half, ...reversedRun(half.map(mirrored))];
};

const body = symmetric([159, 52], [
  [[172, 67], [184, 82]], [[225, 83], [254, 94]], [[225, 100], [192, 123]],
  [[178, 140], [170, 158]], [[169, 178], [181, 188]], [[198, 187], [202, 176]],
  [[197, 170], [188, 166]], [[221, 151], [244, 156]], [[255, 165], [250, 180]],
  [[255, 192], [250, 200]], [[243, 204], [233, 200]], [[228, 214], [217, 218]],
  [[209, 218], [204, 215]], [[200, 236], [190, 243]], [[181, 242], [173, 237]],
  [[169, 258], [159, 263]],
]);

const robe = symmetric([159, 287], [
  [[180, 283], [193, 262]], [[210, 251], [221, 238]], [[239, 237], [251, 221]],
  [[269, 213], [273, 193]], [[280, 177], [278, 160]], [[271, 144], [250, 135]],
  [[217, 134], [189, 143]], [[180, 150], [177, 158]], [[215, 142], [250, 152]],
  [[261, 163], [255, 179]], [[262, 192], [253, 207]], [[243, 210], [237, 207]],
  [[225, 222], [208, 222]], [[199, 243], [189, 248]], [[181, 249], [176, 245]],
  [[170, 264], [159, 269]],
]);

const topOpening = symmetric([159, 74], [
  [[165, 86], [164, 95]], [[163, 100], [159, 100]],
]);
const lowerOpening = symmetric([159, 191], [
  [[167, 202], [169, 216]], [[167, 224], [159, 228]],
]);
const flankOpening = boundary([169, 108], [
  [[175, 97], [190, 94]], [[186, 100], [180, 108]], [[173, 112], [169, 108]],
]);

export function chuwaNiChochinGiriBuild(c: Builder): void {
  c.ring("ring-medium", R, 11);
  c.fill("paulownia", toPath([robe], { k: 1 }));
  const cuts = [topOpening, lowerOpening, flankOpening, flankOpening.map(mirrored)];
  c.fill("paulownia", toPath(carve([body], cuts), { k: 1 }), "evenodd");
}
