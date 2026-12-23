import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, disc, lineLine, onCircle, pieceEnd, pieceStart, reversed, rotated, seg, thickArc, thickSeg, toPath, vadd } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "ginkgo";
const white = 2;
const turns = [0, 120, 240];

const polar = (r: number, deg: number): V => onCircle([0, 0], r, deg * DEG);
const through = (a: V, b: V, c: V): Circle => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const normal = (p: V, q: V): V => [p[1] - q[1], q[0] - p[0]];
  const centre = lineLine(mid(a, b), vadd(mid(a, b), normal(a, b)), mid(b, c), vadd(mid(b, c), normal(b, c)));

  return { c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) };
};
const arc3 = (a: V, b: V, c: V): Piece => arcTo(through(a, b, c), a, c, (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0);
const band = (piece: Piece, w = white): Region => (piece.t === "A" ? thickArc(piece.c, piece.r, w, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, w));
const vein = (piece: Piece): Region[] => [band(piece), disc(pieceStart(piece), white / 2), disc(pieceEnd(piece), white / 2)];
const placed = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

/** A leaf's scalloped edge from its right corner to its left: nine lobes of 17 struck on the circle of 79. */
const step = 120 / 9;
const lobe = { at: 79, r: 17 };
const dip = lobe.at * Math.cos((step / 2) * DEG) + Math.sqrt(lobe.r ** 2 - (lobe.at * Math.sin((step / 2) * DEG)) ** 2);
const scallops = Array.from({ length: 9 }, (_, i): Piece => arcTo({ c: polar(lobe.at, 30 + step * (i + 0.5)), r: lobe.r }, polar(dip, 30 + step * i), polar(dip, 30 + step * (i + 1)), true));
const curls = [70, 110].flatMap((deg): Region[] => [disc(polar(dip - 5.5, deg), 4), thickSeg(polar(dip - 5.5, deg), polar(R + 2, deg), white)]);
const partings = [30, 150].map((deg): Region => thickSeg(polar(70, deg), polar(R + 2, deg), white));

interface Leaf {
  /** The lower edge from the left corner to the neck, the neck, and the lower edge from the neck to the right corner. */
  foot: Piece[];
  veins: Piece[];
}
const fan = ({ foot, veins }: Leaf): Region[] => carve([[...scallops, ...foot]], [...veins.flatMap(vein), ...curls, ...partings]);

const [rightCorner, leftCorner] = [polar(dip, 30), polar(dip, 150)];
const drawn = (c: Builder, pieces: Region[][]): void => {
  c.precision(2);
  c.guideCircle(C0, R);
  c.guideCircle(C0, lobe.at);
  c.guideSpokes(6);
  for (const turn of turns) c.group(() => pieces.forEach((piece) => c.fill(motif, toPath(piece, { k: 1, turn }), "evenodd")));
};

const hookNeck = arc3([-14, 24.5], [0, 30.5], [14, 29.5]);
const hooked: Leaf = {
  foot: [arc3(leftCorner, [-48, 45.5], [-14, 24.5]), hookNeck, arc3([14, 29.5], [48, 46.5], rightCorner)],
  veins: [seg([0, 36], [0, 76]), arc3([-8, 36], [-18, 49], [-42, 59]), arc3([8, 36], [18, 49], [42, 59])],
};
/** The circle that touches a level line at `low` from above and passes through `p`. */
const resting = (low: V, p: V): Circle => {
  const r = ((p[0] - low[0]) ** 2 + (p[1] - low[1]) ** 2) / (2 * (p[1] - low[1]));

  return { c: [low[0], low[1] + r], r };
};
const hook = carve([[arc3([-14, 24.5], [24, 5.4], [74, 40.5]), seg([74, 40.5], [58, 39.3]), arcTo(resting([24, 16.3], [58, 39.3]), [58, 39.3], [24, 16.3], false), arcTo(resting([24, 16.3], [14, 29.5]), [24, 16.3], [14, 29.5], false), reversed(hookNeck)]], [band(hookNeck, 2 * white), disc([-14, 24.5], white), disc([14, 29.5], white)]);

/** 三ッよせいてふ: each stalk bends under its own leaf to the corner on the right. */
export const mitsuYoseIchoBuild = (c: Builder): void => drawn(c, [fan(hooked), hook]);

const neck = arc3([-5, 20], [9, 25], [24, 23]);
const crossed: Leaf = {
  foot: [arc3(leftCorner, [-29.5, 40], [-5, 20]), neck, arc3([24, 23], [48, 39.5], rightCorner)],
  veins: [seg([9, 31], [4.5, 75]), arc3([1, 31], [-12, 46], [-36, 56]), arc3([16.5, 31], [27, 46], [46, 60.5])],
};
const curl = through([4, -33], [-1, -41], [-8, -48]);
/** Where the stalk's long edge takes up its end's curve, beneath the leaf that covers it. */
const turnIn = onCircle(curl.c, curl.r, Math.atan2(-33 - curl.c[1], 4 - curl.c[0]) + 9 / curl.r);
const stalk: Region = [
  arc3([-5, 20], [6, -4], turnIn), arcTo(curl, turnIn, [-8, -48], false), seg([-8, -48], [-4, -58]),
  arc3([-4, -58], [10, -43], [18, -20]), arc3([18, -20], [19, 2], [24, 23]), reversed(neck),
];
const crossedFan: Region = [...scallops, ...crossed.foot];
const edges = (region: Region): Region[] => region.flatMap((piece) => [band(piece, 2 * white), disc(pieceEnd(piece), white)]);
const covers = [stalk, ...edges(stalk), crossedFan, ...crossed.foot.flatMap((piece) => [band(piece, 2 * white)])].map((region) => placed(region, 120));
const under = carve([stalk], [band(neck, 2 * white), disc([-5, 20], white), disc([24, 23], white), ...covers]);

/** 三ッ組合いてふ: each stalk crosses over the one before it and under the one after, and ends between the other two leaves. */
export const mitsuKumiawaseIchoBuild = (c: Builder): void => drawn(c, [fan(crossed), under]);
