import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carve, circleThrough, disc, reversed, rotated, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const bowOak = (from: V, to: V, radius: number, hint: V, width: number): Region => {
  const arc = shortArc(circleThrough(from, to, radius, hint), from, to);
  if (arc.t !== "A") throw new Error("The oak band needs a compass arc.");
  return thickArc(arc.c, arc.r, width, arc.a0, arc.a1);
};

const turnOak = (loop: Region, turn: number): Region => loop.map((piece) => rotated(piece, turn * DEG));


const veinedOak = (reach: number): Region[] => {
  const tip: V = [0, reach];
  const root: V = [0, 9];
  const edge = (side: number): Region => {
    const outside: V = [side * reach * 0.37, reach * 0.49];
    return [
      shortArc(circleThrough(tip, outside, reach * 0.68, [-side * reach * 0.30, reach * 0.44]), tip, outside),
      shortArc(circleThrough(outside, root, reach * 0.91, [-side * reach * 0.48, reach * 0.72]), outside, root),
    ];
  };
  const leaf = [...edge(1), ...edge(-1).reverse().map(reversed)];
  const flanks = [-1, 1].flatMap((side) => [0, 1, 2, 3].map((n) => disc([side * (0.29 - n * 0.036) * reach, (0.35 + n * .13) * reach], reach * 0.095)));
  const veins: Region[] = [thickSeg([0, 8], [0, reach * 0.92], 2)];
  for (const side of [-1, 1]) for (let n = 0; n < 4; n += 1) {
    veins.push(bowOak([0, (0.23 + n * 0.135) * reach], [(0.28 - n * 0.039) * reach * side, (0.43 + n * 0.134) * reach], reach * .77, [reach * 0.51 * side, reach * 0.11], 1.75));
  }
  return carve([leaf, ...flanks], [...veins, disc([0, 0], 10.5)]);
};

/** The curls of 蔓柏, a pair either side of each stalk: the right one's centre (the left one's is its mirror), its radius and its width. */
const CURL = { c: [10.9, 77.8] as V, r: 10.2, w: 3.45 };
/** The crest is drawn at 0.982 of its measured size. */
const TSURU_K = 0.982;
/** How far 蔓柏 reaches: the outer edge of the left curl of a pair, whose arc runs through the point farthest out (the right one's stops short of it). */
export const TSURU_GASHIWA_REACH = TSURU_K * (Math.hypot(...CURL.c) + CURL.r + CURL.w / 2);

/** Three veined leaves alternate with paired curls. */
export const tsuruGashiwaBuild = (c: Builder): void => {
  c.precision(3);
  const pair = [thickSeg([0, 10], [0, 77], 3.8)];
  for (const side of [-1, 1]) {
    pair.push(thickArc([side * CURL.c[0], CURL.c[1]], CURL.r, CURL.w, side === 1 ? 2.55 : 0.59, side === 1 ? 7.05 : 5.09));
  }
  const leaf = veinedOak(85.9);
  c.guideCircle(C0, 96);
  c.guideSpokes(6, 0, 96);
  for (const turn of [0, 120, 240]) {
    c.fill("oak", toPath(leaf.map((loop) => turnOak(loop, turn)), { k: TSURU_K }));
    c.fill("oak", toPath(carve(pair, []).map((loop) => turnOak(loop, turn + 60)), { k: TSURU_K }));
  }
  c.fill("oak", toPath([disc([0, 0], 8.5)], { k: TSURU_K }));
};

const imoOakLeaf = (): Region[] => {
  const levels = [[29, 10], [46, 12.3], [61, 10.5], [73, 8.9], [84, 5.0]];
  const body = levels.map(([height, w]) => disc([0, height], w));
  const veins = [thickSeg([0, 23], [0, 89], 1.5)];
  for (const [height, w] of levels.slice(0, -1)) {
    veins.push(bowOak([-w + 0.6, height + 1], [w - 0.6, height + 1], w * 1.24, [0, height + w], 1.55));
  }
  return carve([...body, thickSeg([0, 7], [0, 40], 3.0)], veins);
};

const threeImoOak = (c: Builder, reach: number): void => {
  const leaf = imoOakLeaf();
  const k = reach / 90;
  c.guideSpokes(3, 0, reach);
  for (const turn of [0, 120, 240]) c.fill("oak", toPath(leaf.map((loop) => turnOak(loop, turn)), { k }));
  c.fill("oak", toPath([disc([0, 0], 7.2)], { k }));
};

/** Three narrow leaves have five rounded scales and an open bay between them. */
export const imoKashiwaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, 96);
  threeImoOak(c, 94.5);
};

/** The printed twin encloses the fine stalks in a thread ring. */
export const hosowaNiImoKashiwaBuild = (c: Builder, inner: number): void => {
  c.precision(3);
  threeImoOak(c, inner - 2.7);
};

/** Three veined leaves alternate with single tendrils, each a long arc winding into two turns that get smaller. */
export const kawariTsuruGashiwaBuild = (c: Builder): void => {
  c.precision(3);
  const tendril = [
    bowOak([0, 8], [8.3, 75], 250, [200, 10], 4.6),
    thickArc([-6, 81], 15.5, 4.6, -0.397, 4.363),
    thickArc([-8.1, 75.4], 9.5, 4.6, 4.363, 8.1),
  ];
  const leaf = veinedOak(84);
  c.guideCircle(C0, 96);
  c.guideSpokes(6, 0, 96);
  for (const turn of [0, 120, 240]) {
    c.fill("oak", toPath(leaf.map((loop) => turnOak(loop, turn)), { k: 1 }));
    for (const part of tendril) c.fill("oak", toPath([turnOak(part, turn + 60)], { k: 0.96 }));
  }
  c.fill("oak", toPath([disc([0, 0], 10)], { k: 1 }));
};
