import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, inside, moved, rotated, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLobedChrysanthemum } from "../library/leaf-lobed-chrysanthemum.ts";
import { chrysanthemumPetal } from "./kiku.ts";

const kiku = "chrysanthemum";
const water = "stream";
const K = 0.95;
const RISE = 8;
const PLACING: Placing = { k: K, at: [0, RISE * K] };
const KEYLINE = 1.4;
const RAIL = 2.2;
const place = ([x, y]: V): V => [x * K, (y + RISE) * K];
const union = (regions: Region[]): Region[] => carveWhere(regions.flat(), (p) => regions.some((region) => inside(region, p)));
const rail = (from: V, to: V): Region => thickSeg(from, to, RAIL);
const rounded = (from: V, to: V, width: number): Region[] => [thickSeg(from, to, width), disc(to, width / 2)];

const BLOCK = { left: -91, right: -52, top: 4.6, pitch: 5.42, lines: 6 };
const block = (): Region[] => {
  const bottom = BLOCK.top - BLOCK.pitch * (BLOCK.lines - 1);
  return [
    ...Array.from({ length: BLOCK.lines }, (_, i) => rail([BLOCK.left, BLOCK.top - BLOCK.pitch * i], [BLOCK.right, BLOCK.top - BLOCK.pitch * i])),
    rail([BLOCK.left, BLOCK.top + RAIL / 2], [BLOCK.left, bottom - RAIL / 2]),
  ];
};

const EDDY: V = [71, -12.2];
const eddy = (): Region[] => [
  ...[14.3, 8.3].flatMap((radius) => [
    rail([12, EDDY[1] + radius], [EDDY[0], EDDY[1] + radius]),
    thickArc(EDDY, radius, RAIL, -90 * DEG, 90 * DEG),
    rail([EDDY[0], EDDY[1] - radius], [18, EDDY[1] - radius]),
  ]),
  rail([20, EDDY[1] + 2.7], [57, EDDY[1] + 2.7]),
  thickArc([57, EDDY[1]], 2.7, RAIL, -90 * DEG, 90 * DEG),
  rail([57, EDDY[1] - 2.7], [20, EDDY[1] - 2.7]),
  thickArc([62.5, EDDY[1]], 5.2, RAIL, -55 * DEG, 55 * DEG),
];

/** The lower water: four bands that turn back on the left, each inside the last, over two ruled bands. */
const TURNS: readonly [left: number, top: number, bottom: number, reach: number][] = [
  [-79.5, -29.75, -60.25, -44],
  [-72, -33.25, -55.5, -44],
  [-64.5, -36.75, -50.75, -42],
  [-57, -40.25, -46, -42],
];
const CUT: readonly [V, V] = [[73, -46], [79, -69.75]];
const cutAt = (y: number): number => CUT[0][0] + ((CUT[0][1] - y) * (CUT[1][0] - CUT[0][0])) / (CUT[0][1] - CUT[1][1]);
const pool = (): Region[] => [
  ...TURNS.flatMap(([left, top, bottom, reach], i) => {
    const radius = (top - bottom) / 2;
    const centre: V = [left + radius, (top + bottom) / 2];
    return [
      ...(i < 2 ? [rail([centre[0], top], [reach, top])] : rounded([centre[0], top], [reach, top], RAIL)),
      thickArc(centre, radius, RAIL, 90 * DEG, 270 * DEG),
      rail([centre[0], bottom], [cutAt(bottom), bottom]),
    ];
  }),
  ...[-65, -69.75].map((y) => rail([-57, y], [cutAt(y), y])),
  rail([-57, -60.25], [-57, -69.75 - RAIL / 2]),
  rail([cutAt(-46 + RAIL / 2), -46 + RAIL / 2], [cutAt(-69.75 - RAIL / 2), -69.75 - RAIL / 2]),
  rail([-34, -34.5], [-6, -34.5]),
  thickArc([-34, -37.75], 3.25, RAIL, 90 * DEG, 270 * DEG),
  rail([-34, -41], [-6, -41]),
];

const branch = (): Region[] => union([
  thickSeg([-25, 0], [-31, 74], 5.5),
  disc([-31, 73], 3.25),
  ...rounded([-31, 73], [-31, 85], 6.5),
  ...rounded([-29.5, 58], [-20, 65.5], 4.5),
  ...rounded([-31, 49.5], [-50.5, 54.5], 5),
  ...rounded([-28, 26.5], [-43.5, 27.5], 4.5),
  thickSeg([-19, 4], [-21, 40], 5.5),
]);

const FLOWER: V = [-15, -9];
const PETALS = 16;
const flower = (): Region[] => {
  const petal = chrysanthemumPetal(5.6, 24, 180 / PETALS, 0.7).region;
  return [
    ...Array.from({ length: PETALS }, (_, i) => petal.map((piece) => moved(rotated(piece, (-360 / PETALS) * i * DEG), FLOWER))),
    disc(FLOWER, 4.2),
  ];
};

/** Each leaf: its foot, the point its tip reaches, and its blade. */
const LEAVES: readonly [foot: V, tip: V, profile: "broad" | "narrow"][] = [
  [[6, 4], [28, 45], "narrow"],
  [[4, 0], [46, 18], "narrow"],
  [[-23, 35], [8, 60], "narrow"],
  [[-2, 2], [0, 39], "narrow"],
  [[-20, -10], [-70, -10], "broad"],
  [[-15, -9], [-46, -42], "broad"],
  [[-8, -16], [31, -43], "narrow"],
  [[-5, -10], [31, -13], "narrow"],
];

export const kikuNiMizuBuild = (c: Builder): void => {
  c.precision(3);
  layerParts(c, () => {
    fillPart(c, water, union(block()), PLACING);
    fillPart(c, water, union(eddy()), PLACING);
    fillPart(c, water, union(pool()), PLACING);
    fillPart(c, kiku, branch(), PLACING, KEYLINE);
    for (const [foot, tip, profile] of LEAVES) {
      const [dx, dy] = [tip[0] - foot[0], tip[1] - foot[1]];
      leafLobedChrysanthemum.build(c, place(foot), Math.atan2(dx, dy) / DEG, Math.hypot(dx, dy) * K, { motif: kiku, keyline: KEYLINE, profile });
    }
    fillPart(c, kiku, [thickSeg([-13, -27], [0.5, -47.5], 5)], PLACING, KEYLINE);
    fillPart(c, kiku, flower(), PLACING, KEYLINE);
  });
};
