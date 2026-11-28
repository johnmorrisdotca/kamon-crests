import { DEG, arcA, bowedArc, carve, disc, onCircle, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface OrnamentedOptions extends PartOptions {
  mirror?: boolean;
}

type Mark = readonly [x: number, y: number, bow: number];
const span = 50;
const mark = (x: number, y: number): V => [(x - 70) / span, (77.5 - y) / span];

function outline(stations: readonly Mark[]): Region {
  return stations.map(([x, y, bow], index) => {
    const [a, b] = stations[(index + 1) % stations.length];
    return bowedArc(mark(x, y), mark(a, b), bow / span);
  });
}

// The exposed wing and tail lie against the same circular bank in the cell.
const bank = mark(70, 65);
const bankRadius = 52.4 / span;
const bankFrom = 184 * DEG;
const bankTo = 266 * DEG;
const wingtip = onCircle(bank, bankRadius, bankFrom);
const tailtip = onCircle(bank, bankRadius, bankTo);
const body: Region = [
  ...outline([
    [70, 77.5, -.4], [62, 72.2, -.94], [55.2, 71.8, -2.15], [58.2, 59, -1.4], [70, 50.9, .82],
    [60.2, 51.6, .85], [49.7, 56.6, 1.12], [40.4, 64.3, 1.25], [35.6, 74.7, .92],
    [36.3, 79.2, .78], [30, 75.1, .75], [23, 70.5, .38],
  ]).slice(0, -1),
  bowedArc(mark(23, 70.5), wingtip, .35 / span),
  arcA(bank, bankRadius, bankFrom, bankTo),
  bowedArc(tailtip, mark(64, 106), -.8 / span),
  ...outline([[64, 106, -.82], [62.5, 95.2, -.8], [64.6, 86.6, -.39], [70, 77.5, 0]]).slice(0, -1),
];

const face = outline([
  [66.5, 78.7, -.53], [59.4, 74.3, -.81], [53.3, 73.9, -.91], [50.2, 77.9, -.48],
  [50.5, 84.4, -.45], [48.5, 92.1, -.55], [54.4, 94.4, -.92], [61.4, 90.8, -.83],
  [64.7, 84.9, -.43],
]);

function fan(pivot: V, angles: readonly number[], first: number, end: number, paper: number): Region[] {
  return angles.map((clock) => {
    const angle = (90 - clock) * DEG;
    return thickSeg(onCircle(pivot, first / span, angle), onCircle(pivot, end / span, angle), paper);
  });
}

const divisions = [
  [[22.1, 71.7], [37.9, 82.7]],
  [[23.1, 76.4], [38.9, 85.1]],
  [[24.9, 81.1], [39.9, 88.2]],
  [[26.6, 85.7], [41, 91.3]],
  [[28.8, 89.7], [42, 94.4]],
] as const;
const flecks = [
  [40.1, 75.5], [43.8, 75.2], [47.2, 73.2], [45.2, 79], [48, 77.1],
  [42.9, 81.8], [46.1, 82.5], [43.2, 85.7], [46.4, 86.7], [44.1, 89.4],
  [46.8, 91.6], [46.2, 94.8], [49.7, 95.2], [48.7, 98.1], [52.1, 97.8],
  [51.7, 101], [55.2, 100.1], [56, 103.4], [59, 102.1], [60.1, 105.7],
] as const;

/** The placement centre is the tip of the beak; size runs from the beak to the far wing. */
export const sparrowOrnamented = definePart<OrnamentedOptions>({
  id: "sparrow-ornamented",
  name: { en: "Ornamented facing sparrow", ja: "羽飾りのある向かい雀" },
  description: {
    en: "A light face sits inside ruled feather fans, with a row of small marks along the flank.",
    ja: "白く抜いた顔を定規で分けた羽で包み、脇に小さな印を並べます。",
  },
  families: ["suzume", "sasa"],
  sources: [{ frame: 38, page: "R", row: 4, col: 2, label: "米津ささ" }],
  stock: true,
  sampleSize: 94,
  sampleOptions: { motif: "sparrow" },
  build(c, at, turn, size, { motif, mirror, paper = PAPER, keyline }) {
    const line = paper / size;
    const upper = fan(mark(63, 80), [-70, -57, -44, -31, -18, -5], 14.5, 28.8, line);
    const lower = fan(mark(65, 92), [177, 191, 205, 219, 233, 247], 15, 24.2, line);
    const side = divisions.map(([[ax, ay], [bx, by]]) => thickSeg(mark(ax, ay), mark(bx, by), line));
    const spots = flecks.map(([x, y]) => disc(mark(x, y), line * .72));
    const carved = carve([body], [face, ...upper, ...lower, ...side, ...spots]);
    const eye = disc(mark(60.75, 79.1), 2.2 / span);

    fillPart(c, motif, [...carved, eye], { at, turn, k: size, mirror }, keyline);
  },
});

export default sparrowOrnamented;
