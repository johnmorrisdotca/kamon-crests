// 裏花葵, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, second row, second column
// from the right: うら花あふひ) and drawn with compass and ruler. Units are the cell's: the petals' tips stand 92 from the middle.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcTo, carve, circleThrough, disc, lineCircle, mirrored, reversedRun, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";

const PART = "hollyhock";
const RIM = 92;
const K = R / RIM;

// A front petal, upright: its edge is struck from its tip on the rim to its shoulder and ruled from the shoulder to the corner of
// the calyx, a sixth of a turn to the side.
const TIP: V = [0, RIM];
const SHOULDER: V = [35.5, 69];
const EDGE = 100;
const CALYX = 50;
const CORNER: V = [CALYX * Math.sin(60 * DEG), CALYX * Math.cos(60 * DEG)];
// The calyx: a triangle through the three corners, a low point ruled on the middle of each side, three pointed sepals from the round
// middle to the corners, and a short mark under each low point.
const POINT: V = [0, 43];
const FOOT: V = [27.6, CORNER[1]];
const HUB = 11.5;
const SEPAL = { low: 4, high: CALYX, half: 6, line: 42 };
const MARK = { low: 15, high: 26, half: 1.9 };
// The middle rib of a front petal and of a back petal, and their veins: a front petal's are ruled from the calyx, a back petal's
// run beside its middle line from the front petal's edge to a circle.
const FRONT_RIB = { low: 47, high: 88, half: 4 };
const BACK_RIB = { low: 55, high: 89, half: 5.5 };
const FRONT_VEINS: [V, V][] = [[[10.5, 40], [8.5, 76]], [[15.5, 33], [19.5, 69.5]], [[22, 27.5], [28.5, 62]], [[26, 25], [34, 48.5]]];
const BACK_VEINS = [12.5, 23, 32.5, 40];
const VEIN_END = 85;

/** The pointed shape between two equal arcs on the upright line, from `low` to `high`, `half` wide each side, `grow` larger all round. */
const lens = (low: number, high: number, half: number, grow: number): Region => {
  const reach = (high - low) / 2;
  const r = (reach * reach + half * half) / (2 * half);
  const grown: Circle = { c: [half - r, (low + high) / 2], r: r + grow };
  const [from, to] = lineCircle([0, 0], [0, 1], grown.c, grown.r).sort((a, b) => a[1] - b[1]);
  const right = arcTo(grown, from, to, true);

  return [right, ...reversedRun([mirrored(right)])];
};
const turnedBy = (regions: Region[], turn: number): Region[] => regions.map((region) => region.map((piece) => rotated(piece, -turn * DEG)));
const bothSides = (regions: Region[]): Region[] => [...regions, ...regions.map((region) => region.map(mirrored))];

export function uraHanaAoiBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(6, 0, R);
  const hair = WEIGHT.hair / K;
  const edge = circleThrough(TIP, SHOULDER, EDGE, [0, 50]);
  // Where a vein's line meets the side of the calyx's low point.
  const onCalyx = ([from, to]: [V, V]): V => {
    const slope = (POINT[1] - FOOT[1]) / (POINT[0] - FOOT[0]);
    const lean = (to[0] - from[0]) / (to[1] - from[1]);
    const y = (POINT[1] + slope * (from[0] - lean * from[1] - POINT[0])) / (1 - slope * lean);

    return [from[0] + lean * (y - from[1]), y];
  };
  // The white lines of one front petal: its edge, the calyx's side under it, its veins, the line round its middle rib, and its mark.
  const frontHalf: Region[] = [
    thickArc(edge.c, edge.r, hair, angleOf(edge.c, TIP) + 3 * DEG, angleOf(edge.c, SHOULDER)),
    thickSeg(SHOULDER, CORNER, hair),
    disc(SHOULDER, hair / 2),
    thickSeg(FOOT, CORNER, hair),
    thickSeg(FOOT, POINT, hair),
    disc(FOOT, hair / 2),
    ...FRONT_VEINS.map((vein) => thickSeg(onCalyx(vein), vein[1], hair)),
  ];
  const front: Region[] = [...bothSides(frontHalf), disc(POINT, hair / 2), lens(FRONT_RIB.low, FRONT_RIB.high, FRONT_RIB.half, hair), lens(MARK.low, MARK.high, MARK.half, 0)];
  // The white lines of one back petal: its veins, the line round its middle rib, and the line round the sepal that lies along it.
  const rise = (SHOULDER[1] * 0.5 + SHOULDER[0] * Math.sin(60 * DEG) - CALYX) / (SHOULDER[1] * Math.sin(60 * DEG) - SHOULDER[0] * 0.5);
  const backHalf: Region[] = BACK_VEINS.map((out) => thickSeg([out, CALYX + out * rise], [out, Math.sqrt(VEIN_END * VEIN_END - out * out)], hair));
  const back: Region[] = [...bothSides(backHalf), lens(BACK_RIB.low, BACK_RIB.high, BACK_RIB.half, hair), lens(SEPAL.low, SEPAL.high, SEPAL.half, hair)];
  const whites: Region[] = [...[0, 120, 240].flatMap((turn) => turnedBy(front, turn)), ...[60, 180, 300].flatMap((turn) => turnedBy(back, turn)), disc([0, 0], HUB + hair / 2)];
  const sepal = carve([lens(SEPAL.low, SEPAL.high, SEPAL.half, 0)], [thickSeg([0, HUB], [0, SEPAL.line], hair), disc([0, 0], HUB + hair / 2)]);

  c.fill(PART, toPath(carve([disc([0, 0], RIM)], whites), { k: K }), "evenodd");
  for (const turn of [0, 120, 240]) {
    c.fill(PART, toPath([lens(FRONT_RIB.low, FRONT_RIB.high, FRONT_RIB.half, 0)], { k: K, turn }));
    c.fill(PART, toPath([lens(BACK_RIB.low, BACK_RIB.high, BACK_RIB.half, 0)], { k: K, turn: turn + 60 }));
    c.fill(PART, toPath(sepal, { k: K, turn: turn + 60 }), "evenodd");
  }
  c.fill(PART, toPath([disc([0, 0], HUB - hair / 2)], { k: K }));
}
