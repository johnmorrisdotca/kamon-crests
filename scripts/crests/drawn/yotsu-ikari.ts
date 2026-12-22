import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carveWhere, inside, mirrored, onCircle, reversedRun, rotated, seg, thickArc, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { flow } from "./mitsu-wari-ikari.ts";

const motif = "anchor";
const white = 2;
const band = 90.5;
const bar = 70.6;
const hub = 12.2;

const below = (piece: Piece): Piece => rotated(mirrored(piece), Math.PI);
const both = (run: Piece[]): Region => [...run, ...reversedRun(run.map(below))];
const square = (half: number, corner: number): Region =>
  [0, 90, 180, 270].flatMap((turn) => [seg([half, 0], [half, half - corner]), arcA([half - corner, half - corner], corner, 0, Math.PI / 2), seg([half - corner, half], [0, half])].map((piece) => rotated(piece, turn * DEG)));

const crownSide = flow([-R, 0], onCircle([0, 0], R, 150 * DEG), [onCircle([0, 0], R, 112 * DEG), [0, 81]]);
const outline: Region = [...crownSide, ...reversedRun(crownSide.map(mirrored)), ...crownSide.map((piece) => rotated(piece, Math.PI)), ...reversedRun(crownSide.map(below))];

const gapTip: V = [-9, 57];
const armTip: V = [-bar, 7];
const armGap = both([
  ...flow([-band, 0], onCircle([0, 0], band, 160 * DEG), [onCircle([0, 0], band, 142 * DEG), [-41, 71], [-25.5, 70.2], gapTip]),
  ...flow(gapTip, [-22.3, 61.4], [[-36.1, 62.5], [-61.2, 51.4], [-72.3, 26.3], [armTip[0] - white / 2, armTip[1]]]),
  seg([armTip[0] - white / 2, armTip[1]], [-bar - white / 2, 0]),
]);

const opening: V = [-14.6, 23.6];
const round = 20;
const beside = (degrees: number): V => onCircle(opening, round + white, degrees * DEG);
const corner = onCircle(opening, round, 85 * DEG);
const hole: Region = [
  arcA(opening, round, 85 * DEG, 270 * DEG),
  seg([opening[0], opening[1] - round], [-9, opening[1] - round]),
  seg([-9, opening[1] - round], [-5, 9]),
  ...flow([-5, 9], [-8.6, 30], [corner]),
];

const wedge: V = [-44.5, 10];
const hornTip: V = [-46.7, 37.6];
const field = both([
  seg([white / 2 - bar, 0], [armTip[0] + white / 2, armTip[1]]),
  ...flow([armTip[0] + white / 2, armTip[1]], [-66, 24], [[-51.7, 43.4], [-29.3, 50.7], beside(88)]),
  ...flow(beside(88), beside(100), [beside(115), [-41.1, 27.6], wedge]),
  ...flow(wedge, [-47.5, 23], [hornTip]),
  ...flow(hornTip, [-55, 31.8], [[-59.6, 21.7], [-59, 10.4], [-54.3, 0]]),
]);

const fourfold = (region: Region): Region[] => [region, region.map(mirrored), region.map(below), region.map((piece) => rotated(piece, Math.PI))];
const rib = flow([-52, 8], [-53.6, 21], [[-51.2, 32]])[0];
const hornLine: Region = rib.t === "A" ? thickArc(rib.c, rib.r, white, rib.a0, rib.a1) : [];
const paper = [armGap, armGap.map(mirrored), field, field.map(mirrored), ...fourfold(hole), ...fourfold(hornLine), square(hub + white / 2, 5.5)];
const lap = 0.5;
const quadrant: Region = [seg([-110, -lap], [lap, -lap]), seg([lap, -lap], [lap, 110]), seg([lap, 110], [-110, 110]), seg([-110, 110], [-110, -lap])];
const quarter = carveWhere([...outline, ...paper.flat(), ...quadrant], (p) => inside(quadrant, p) && inside(outline, p) && !paper.some((gap) => inside(gap, p)));

export const yotsuIkariBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(4, 0, R);
  for (const placing of [{ k: 1 }, { k: 1, mirror: true }, { k: 1, turn: 180 }, { k: 1, mirror: true, turn: 180 }]) {
    c.group(() => c.fill(motif, toPath(quarter, placing), "evenodd"));
  }
  c.fill(motif, toPath([square(hub - white / 2, 3.5)], { k: 1 }));
};
