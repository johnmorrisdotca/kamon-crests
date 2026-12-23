import type { Builder } from "../../construct/builder.ts";
import { arcA, arcTo, carve, circleCircle, DEG, disc, lineCircle, mirrored, nearest, onCircle, reversed, rotated, seg, toPath, touch, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";

const W = 1.8;
const middle = 13;
const stem = 3.5;

/** One vine, its stem straight up: the right branch opens into a lobe and curls in beside the leaf that stands 60 degrees round. */
const outer: Circle = { c: [28.9, 45.9], r: 41.7 };
const inner: Circle = { c: [27.1, 45], r: 33.8 };
const corner = 15.5;
const fork: Circle = { c: [stem + corner, inner.c[1] + Math.sqrt((inner.r - corner) ** 2 - (stem + corner - inner.c[0]) ** 2)], r: corner };
const turnIn: Circle = { c: onCircle(inner.c, inner.r - 6.7, 4.6 * DEG), r: 6.7 };
const tip: Circle = { c: [52, 49.4], r: 4.8 };
const gapRadius = 2.45;
const gap: Circle = { c: nearest(circleCircle(turnIn.c, turnIn.r - gapRadius, tip.c, tip.r + gapRadius), [55.6, 43.1]), r: gapRadius };
const curl: Circle = { c: vadd(tip.c, vmul(vunit(vsub(gap.c, tip.c)), 7)), r: 7 + tip.r };

const away = (from: Circle, to: Circle): V => vadd(from.c, vmul(vunit(vsub(from.c, to.c)), from.r));
/** The leaf's line, 30 degrees above the level, and the white line's edge beside it. */
const along: V = [Math.cos(30 * DEG), Math.sin(30 * DEG)];
const beside: V = vmul([-along[1], along[0]], W / 2);
const edge = (circle: Circle, hint: V): V => nearest(lineCircle(beside, vadd(beside, along), circle.c, circle.r), hint);

const foot = middle + W;
const branch: Piece[] = [
  arcTo({ c: [0, 0], r: foot }, [0, foot], [stem, Math.sqrt(foot * foot - stem * stem)], false),
  seg([stem, Math.sqrt(foot * foot - stem * stem)], [stem, fork.c[1]]),
  arcTo(fork, [stem, fork.c[1]], away(fork, inner), false),
  arcTo(inner, away(fork, inner), away(turnIn, inner), false),
  arcTo(turnIn, away(turnIn, inner), away(gap, turnIn), false),
  arcTo(gap, away(gap, turnIn), touch(gap, tip), false),
  arcTo(tip, touch(gap, tip), away(tip, curl), true),
  arcTo(curl, away(tip, curl), edge(curl, [48, 28]), true),
  seg(edge(curl, [48, 28]), edge(outer, [72, 42])),
  arcTo(outer, edge(outer, [72, 42]), nearest(lineCircle([0, 0], [0, 1], outer.c, outer.r), [0, 76]), true),
];

const out = 30.6;
const LEAF = { tip: 28.4, lobe: { c: [15.3, 3.3] as V, r: 16.4 }, curl: { c: [5.8, 0] as V, r: 3.4 }, bud: { low: 4.6, high: 24.6, half: 4.2 }, veins: [23, 56, 93, 130], blade: { share: 0.31, from: 4.4 } };
const parts = bookLeaf(LEAF, W);

/** The leaf's outline, a white line larger, turned to where it cuts the curl of the vine. */
const reach = Math.hypot(LEAF.lobe.c[0], LEAF.lobe.c[1] - LEAF.tip);
const lean = Math.atan2(LEAF.lobe.c[1] - LEAF.tip, LEAF.lobe.c[0]) + Math.asin(LEAF.lobe.r / reach);
const lobe: Circle = { c: [LEAF.lobe.c[0], LEAF.lobe.c[1] + out], r: LEAF.lobe.r + W };
const shoulder = onCircle(lobe.c, lobe.r, lean + 90 * DEG);
const peak: V = [0, shoulder[1] - shoulder[0] * Math.tan(lean)];
const cover: Region = [seg([0, lobe.c[1]], [lobe.c[0], lobe.c[1]]), seg(lobe.c, shoulder), seg(shoulder, peak), seg(peak, [0, lobe.c[1]])];
const covers = [cover, cover.map(mirrored).map(reversed).reverse()].map((region) => region.map((piece) => rotated(piece, -60 * DEG)));

const both = (run: Piece[]): Region => [...run, ...run.map(mirrored).map(reversed).reverse()];
const vine = carve([both(branch)], [covers, covers.map((region) => region.map(mirrored).map(reversed).reverse())].flat());

export const tsuruTsubaNiAoiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("hollyhock", toPath([disc([0, 0], middle)], { k: 1 }));
  for (const turn of [60, 180, 300]) c.fill("hollyhock", toPath(vine, { k: 1, turn }));
  for (const turn of [0, 120, 240]) fillBookLeaf(c, parts, { k: 1, at: [out * Math.sin(turn * DEG), out * Math.cos(turn * DEG)], turn });
};
