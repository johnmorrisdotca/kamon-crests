// 三枚かしは, from frame 16, left page, second row, fourth column from the right. The stations are in the cell's pixels.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { bowedArc, carveWhere, inside, mirrored, reversedRun, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 176, 166 - y];
const SCALE = 0.61;
type Station = [x: number, y: number, bow?: number];

const profile = (stations: Station[]): Region => stations.map(([x, y, bow], i) => {
  const [nx, ny] = stations[(i + 1) % stations.length];
  return bowedArc(at([x, y]), at([nx, ny]), bow ?? 0);
});

const vein = (root: V, tip: V, bow: number): Region => {
  const arc = bowedArc(at(root), at(tip), bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, 3.5, arc.a0, arc.a1) : thickSeg(arc.a, arc.b, 3.5);
};

const ink = (blade: Region, veins: Region[]): Region[] =>
  carveWhere([...blade, ...veins.flat()], (p) => inside(blade, p) && !veins.some((slit) => inside(slit, p)));

// The wide side leaf curves over the narrow upright. Its outer scallops and the inner scallops
// are different; the other side leaf is the mirror of the whole blade.
const side = profile([
  [178, 22, 10], [253, 44, 12], [290, 80, 16], [320, 140, 12], [314, 212, 15],
  [279, 263, 18], [208, 287, 6], [187, 294], [187, 281, 3], [206, 274, 4],
  [209, 240, 6], [231, 223, 14], [244, 164, 13], [230, 112, 11], [209, 57, 5],
]);
const sideVeins = [
  vein([207, 284], [191, 30], -78),
  vein([207, 284], [185, 292], -1),
  vein([238, 259], [240, 224], 6),
  vein([238, 259], [307, 210], -9),
  vein([262, 225], [249, 170], 6),
  vein([262, 225], [307, 135], -12),
  vein([277, 169], [248, 120], 5),
  vein([277, 169], [285, 82], -8),
  vein([274, 131], [237, 97], 7),
  vein([274, 131], [247, 53], -9),
];

// Each side stalk descends under the axial stalk and shows its turned-out foot on the far side.
const tail = profile([[165, 298, -1], [124, 307, -4], [165, 309]]);

const uprightHalf = profile([
  [176, 40, 10], [193, 81, 12], [206, 117, 6], [215, 164, 6], [211, 211, 1], [184, 259],
  [184, 315], [176, 315],
]);
const uprightEdge = [...uprightHalf.slice(0, -1), ...reversedRun(uprightHalf.slice(0, -1).map(mirrored))];
const uprightBranches = [
  vein([176, 125], [187, 68], -7),
  vein([176, 163], [199, 101], -7),
  vein([176, 194], [204, 130], -8),
  vein([176, 225], [204, 157], -9),
];
const upright = ink(uprightEdge, [
  vein([176, 250], [176, 50], 0),
  ...uprightBranches, ...uprightBranches.map((run) => run.map(mirrored)),
]);

export const sanmaiGashiwaBuild = (c: Builder): void => {
  const wing = [...ink(side, sideVeins), tail];
  c.guideCircle(C0, 96);
  c.fill("oak", toPath(wing.map(reversedRun), { k: SCALE }), "evenodd");
  c.fill("oak", toPath(wing.map((run) => run.map(mirrored)), { k: SCALE }), "evenodd");
  c.fill("oak", toPath(upright.map(reversedRun), { k: SCALE }), "evenodd");
};
