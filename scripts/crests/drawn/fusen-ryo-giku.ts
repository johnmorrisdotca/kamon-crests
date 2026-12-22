import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, carveWhere, disc, inside, mirrored, moved, onCircle, reversedRun, rotated, seg, shortArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { outline } from "./eiraku.ts";
import { chrysanthemumPetal } from "./kiku.ts";

const motif = "chrysanthemum";
const WHITE = 1.6;
const LINE = 2.4;
const origin: V = [0, 0];
const quarters = [0, 90, 180, 270];

/** A fan's petals: the lean of each from the fan's middle, half its wedge and its length from the hub's centre on the ring. */
const FAN: readonly [lean: number, half: number, reach: number][] = [[0, 21, 38], [32.5, 11.5, 43.5], [50.5, 6.5, 55], [63, 6, 67]];
const HUB: V = [0, R];
const HUB_RADIUS = 10;

const fan = (): Region[] => {
  const fence = disc(origin, R);
  const heart = disc(HUB, HUB_RADIUS);
  const petals = FAN.flatMap(([lean, half, reach]) => {
    const { region } = chrysanthemumPetal(HUB_RADIUS + WHITE, reach, half, WHITE / 2);
    const sides = lean === 0 ? [0] : [lean, -lean];

    return sides.map((side) => region.map((piece) => moved(rotated(piece, (180 + side) * DEG), HUB)));
  });

  return carveWhere([...petals.flat(), ...heart, ...fence], (p) => inside(fence, p) && (inside(heart, p) || petals.some((petal) => inside(petal, p))));
};

/** A petal of the middle flower: ruled sides, a shallow round end and small round corners. */
const flowerPetal = (base: number, reach: number, halfAngle: number, capRadius: number, corner: number): Region => {
  const a = halfAngle * DEG;
  const along: V = [Math.sin(a), Math.cos(a)];
  const inward: V = [-Math.cos(a), Math.sin(a)];
  const cap: Circle = { c: [0, reach - capRadius], r: capRadius };
  const lineAt = (offset: number, s: number): V => vadd(vmul(inward, offset), vmul(along, s));
  const far = (offset: number, circle: Circle): number => {
    const from = vsub(vmul(inward, offset), circle.c);
    const b = from[0] * along[0] + from[1] * along[1];

    return -b + Math.sqrt(b * b - (from[0] ** 2 + from[1] ** 2 - circle.r ** 2));
  };
  const s = far(WHITE / 2 + corner, { c: cap.c, r: cap.r - corner });
  const round: Circle = { c: lineAt(WHITE / 2 + corner, s), r: corner };
  const shoulder = lineAt(WHITE / 2, s);
  const crown = vadd(cap.c, vmul(vunit(vsub(round.c, cap.c)), cap.r));
  const foot = lineAt(WHITE / 2, Math.sqrt(base * base - (WHITE / 2) ** 2));
  const flip = ([x, y]: V): V => [-x, y];
  const right = [seg(foot, shoulder), arcTo(round, shoulder, crown, true)];

  return [...right, arcTo(cap, crown, flip(crown), true), ...reversedRun(right.map(mirrored)), shortArc({ c: origin, r: base }, flip(foot), foot)];
};

const FLOWER = { centre: 5.5, dot: 0.9, base: 7.3, reach: 38.5, cap: 11, corner: 2.5 };

const flower = (): Region[] => [
  ...Array.from({ length: 12 }, (_, i) => flowerPetal(FLOWER.base, FLOWER.reach, 15, FLOWER.cap, FLOWER.corner).map((piece) => rotated(piece, -30 * i * DEG))),
  disc(origin, FLOWER.centre),
  disc(origin, FLOWER.dot),
];

/** The leaf points up its own axis from the crest's centre: a pointed middle lobe and a round lobe to either side. */
const LOBE: Circle = { c: [22, 44], r: 10.5 };
const NECK: Circle = { c: [11, 28], r: 4 };

const hull = (a: Circle, b: Circle): Region => {
  const d = vsub(b.c, a.c);
  const length = Math.hypot(d[0], d[1]);
  const lean = Math.asin((a.r - b.r) / length);
  const heading = Math.atan2(d[1], d[0]);
  const left = heading + Math.PI / 2 - lean;
  const right = heading - Math.PI / 2 + lean;

  return [
    seg(onCircle(a.c, a.r, right), onCircle(b.c, b.r, right)),
    arcTo(b, onCircle(b.c, b.r, right), onCircle(b.c, b.r, left), true),
    seg(onCircle(b.c, b.r, left), onCircle(a.c, a.r, left)),
    arcTo(a, onCircle(a.c, a.r, left), onCircle(a.c, a.r, right), true),
  ];
};

const leaf = (): Region[] => {
  const flank = outline(["0,86 19,50 10.5,70", "19,50 14,28", "14,28 0,22"]);
  const middle = [...flank, ...reversedRun(flank.map(mirrored))];
  const lobe = hull(LOBE, NECK);
  const veins: [V, V][] = [[[0, 40], [11, 60]], [[0, 50], [9, 68]], [[0, 60], [5.5, 74]], [[11, 35], [25, 48]], [[18, 41.5], [17, 49]], [[18, 41.5], [25, 42]]];
  const cuts = [thickSeg([0, 30], [0, 77], WHITE), ...veins.flatMap(([a, b]) => [thickSeg(a, b, WHITE), thickSeg([-a[0], a[1]], [-b[0], b[1]], WHITE)])];

  return carve([middle, lobe, lobe.map(mirrored)], cuts);
};

export const fusenRyoGikuBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(8);
  c.fill(motif, toPath([disc(origin, R), disc(origin, R - LINE)], { k: 1 }), "evenodd");
  const border = fan();
  for (const turn of quarters) c.fill(motif, toPath(border, { k: 1, turn }), "evenodd");
  const blade = leaf();
  layerParts(c, () => {
    for (const turn of quarters) fillPart(c, motif, blade, { k: 1, turn: turn + 45 });
    fillPart(c, motif, flower(), { k: 1 }, WHITE);
  });
};
