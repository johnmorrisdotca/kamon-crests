import { DEG, arcA, bowedArc, carve, moved, onCircle, rotated, seg, thickArc, thickSeg } from "../../construct/compass.ts";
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

// The feather ranks are distinct closed shapes. The bank is shared by the outer wing and tail stations.
const bank = mark(70, 65);
const bankRadius = 52.4 / span;
const head = outline([
  [70, 77.5, -.42], [62, 71.6, -.74], [54.3, 71.7, -.82], [49.4, 75.8, -.55],
  [48.6, 81.2, -.41], [46.9, 88.4, -.39], [47.5, 94.1, -.42], [53.9, 96.2, -.61],
  [62.7, 91.7, -.68], [65.7, 85.4, -.49],
]);

const face = outline([
  [66.5, 78.7, -.53], [59.4, 74.3, -.81], [53.3, 73.9, -.91], [50.2, 77.9, -.48],
  [50.5, 84.4, -.45], [48.5, 92.1, -.55], [54.4, 94.4, -.92], [61.4, 90.8, -.83],
  [64.7, 84.9, -.43],
]);

const brow = mark(57.7, 77.6);
const eyeCorner = mark(64.3, 78.15);
const eyeBase = mark(60.4, 81.8);
const eye: Region = [
  seg(brow, eyeCorner),
  bowedArc(eyeCorner, eyeBase, .9 / span),
  bowedArc(eyeBase, brow, .4 / span),
];

const upperField = outline([
  [69, 50.9, .69], [60, 51.7, .66], [50, 56.1, .7], [40.4, 64.4, .92],
  [35.8, 73.5, .85], [36.5, 79.3, .64], [43.4, 76.9, .45], [49.4, 72.6, .64],
  [54.5, 72, -.82], [57.4, 62.4, -1.2], [62.6, 55.7, -.75],
]);

const sideField: Region = [
  ...outline([
    [37.9, 80.9, .55], [31.6, 76.1, .53], [25.1, 71.5, .51], [21.5, 68.6, .14],
  ]).slice(0, -1),
  bowedArc(mark(21.5, 68.6), onCircle(bank, bankRadius, 185 * DEG), .29 / span),
  arcA(bank, bankRadius, 185 * DEG, 221 * DEG),
  bowedArc(onCircle(bank, bankRadius, 221 * DEG), mark(38.4, 101), .45 / span),
  ...outline([[38.4, 101, .61], [40.7, 94.1, .54], [41.2, 86.9, .46], [37.9, 80.9, 0]]).slice(0, -1),
];

const lowerField: Region = [
  ...outline([
    [39.9, 95.6, .45], [45.9, 98.15, .59], [52.2, 97.7, .63],
    [57.4, 95.6, -.49], [62.1, 94.9, -.47], [63.1, 104.6, -.62],
  ]).slice(0, -1),
  bowedArc(mark(63.1, 104.6), onCircle(bank, bankRadius, 270 * DEG), -.7 / span),
  arcA(bank, bankRadius, 270 * DEG, 219 * DEG),
  bowedArc(onCircle(bank, bankRadius, 219 * DEG), mark(39.9, 95.6), .58 / span),
];

function featherCut(a: V, b: V, bow: number, paper: number): Region {
  const edge = bowedArc(a, b, bow / span);
  if (edge.t === "L") return thickSeg(a, b, paper);
  return thickArc(edge.c, edge.r, paper, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
}

function rank(pivot: V, clocks: readonly number[], start: number, end: number, bow: number, paper: number): Region[] {
  return clocks.map((clock) => {
    const angle = (90 - clock) * DEG;
    return featherCut(onCircle(pivot, start / span, angle), onCircle(pivot, end / span, angle), bow, paper);
  });
}

const sideStations = [
  [[21.7, 72.9], [38.4, 82.4]], [[22.1, 77.4], [40.4, 85.9]],
  [[23.6, 82.6], [41.2, 89.3]], [[25.2, 87.0], [41.9, 92.7]],
  [[27.0, 91.3], [42.6, 96.0]],
] as const;

const covertField = outline([
  [39, 73.6, .45], [43.2, 70.9, .51], [50.7, 71.2, .42], [52.1, 75.9, .46],
  [49.7, 84.2, -.75], [51.5, 93.8, -.68], [58.8, 95.2, -.34], [63.9, 102.1, .74],
  [63.2, 107.2, .77], [55.1, 107.4, .78], [46.2, 103.4, .75], [41.4, 98.1, .61],
  [37.8, 87.1, .72], [38.2, 79.2, .7],
]);

const shieldRows = [
  [72.6, 47.2, 3], [76.1, 43.825, 4],
  [79.7, 42.65, 4], [83.3, 42.275, 4],
  [86.9, 42.5, 4], [90.5, 43.675, 4],
  [94.1, 45.5, 4], [97.6, 50.22, 5],
  [101.1, 53.26, 5], [104.5, 55.7, 4],
] as const;

function bodyFeathers(paper: number): Region[] {
  const cheek = mark(59, 80);
  const radius = (3.8 / span - paper) / 2;
  const root = -.9 * radius;
  const left: V = [-radius, root];
  const right: V = [radius, root];
  const tile: Region = [
    arcA([0, 0], radius, 0, Math.PI),
    seg([-radius, 0], left),
    bowedArc(left, right, .4 * radius),
    seg(right, [radius, 0]),
  ];
  return shieldRows.flatMap(([y, middle, count]) => (
    Array.from({ length: count }, (_, index) => {
      const centre = mark(middle + (index - (count - 1) / 2) * 3.6, y);
      const outside = Math.atan2(centre[1] - cheek[1], centre[0] - cheek[0]);
      return tile.map((side) => moved(rotated(side, outside - Math.PI / 2), centre));
    })
  ));
}

/** The placement centre is the tip of the beak; size runs from the beak to the far wing. */
export const sparrowOrnamented = definePart<OrnamentedOptions>({
  id: "sparrow-ornamented",
  name: { en: "Ornamented facing sparrow", ja: "羽飾りのある向かい雀" },
  description: {
    en: "A pale face sits between two tiers of flight feathers and staggered rows of small rounded body feathers.",
    ja: "白く抜いた顔のまわりに、二段の風切羽と、段をずらした小さな丸い羽を並べます。",
  },
  families: ["suzume", "sasa"],
  sources: [{ frame: 38, page: "R", row: 4, col: 2, label: "米津ささ" }],
  stock: true,
  sampleSize: 85,
  sampleOptions: { motif: "sparrow" },
  build(c, at, turn, size, { motif, mirror, paper = PAPER, keyline }) {
    const line = paper / size;
    const upper = mark(64, 82);
    const lower = mark(64.5, 91.5);
    const small = bodyFeathers(line);
    const upperClocks = [-68, -57, -46, -35, -24, -13, -2];
    const lowerClocks = [185, 198, 211, 224, 237, 250];
    const upperTiers = [
      thickArc(upper, 21.2 / span, line, 92 * DEG, 169 * DEG),
      ...rank(upper, upperClocks, 21, 35, 1.25, line),
      ...rank(upper, upperClocks.map((clock) => clock + 5.5), 6.5, 21.4, .82, line),
    ];
    const lowerTiers = [
      thickArc(lower, 20.65 / span, line, 190 * DEG, 275 * DEG),
      ...rank(lower, lowerClocks, 20.45, 33, -1.15, line),
      ...rank(lower, lowerClocks.map((clock) => clock + 6.5), 8.5, 20.85, -.81, line),
    ];
    const outerCuts = sideStations.map(([[ax, ay], [bx, by]]) =>
      featherCut(mark(ax, ay), mark(bx, by), .93, line),
    );
    const layers = [
      carve([upperField], [covertField, ...upperTiers]),
      carve([sideField], [covertField, ...outerCuts]),
      carve([lowerField], [covertField, ...lowerTiers]),
      small,
      [...carve([head], [face]), eye],
    ];
    const placing = { at, turn, k: size, mirror };
    for (const feather of layers) fillPart(c, motif, feather, placing, keyline);
  },
});

export default sparrowOrnamented;
