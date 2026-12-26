// The fan papers of frame 37 of the 1891 crest book: 地紙, 地紙に桔梗 and 重ね地紙. Measures are in 1.6 print pixels.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, circleThrough, disc, lineCircle, mirrored, nearest, onCircle, pieceEnd, reversedRun, rotated, seg, shortArc, toPath, vadd } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { line } from "./heart-tachibana.ts";

/** The circle of an arch `rise` high over a level chord that ends `half` to either side at height `y`. */
const arch = (half: number, y: number, rise: number): Circle => {
  const r = (half * half + rise * rise) / (2 * rise);

  return { c: [0, y + rise - r], r };
};

interface Sheet { up: V; top: number; low: V; hollow: number }

/** A fan paper: its upper corner `up` and lower corner `low` on the right, the tops of its two arches at `top` and `hollow`. */
const sheet = ({ up, top, low, hollow }: Sheet, y = 0): Region => {
  const at = ([x, h]: V, side: 1 | -1): V => [side * x, h + y];
  const broad = arch(up[0], up[1] + y, top - up[1]);
  const narrow = arch(low[0], low[1] + y, hollow - low[1]);

  return [shortArc(broad, at(up, -1), at(up, 1)), seg(at(up, 1), at(low, 1)), arcTo(narrow, at(low, 1), at(low, -1), true), seg(at(low, -1), at(up, -1))];
};

/** 地紙: the paper alone. */
export const jigamiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const half = 105.3;
  c.fill("fan-paper", toPath([sheet({ up: [half, 5.3], top: 54.7, low: [48, -45], hollow: -7.3 }, -5.3)], { k: R / half }));
};

/** 重ね地紙: the same paper twice, the back one 44 higher, seen above the front one's arch. */
export const kasaneJigamiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const paper: Sheet = { up: [102.5, 12], top: 51, low: [49.6, -41], hollow: -20.8 };
  const [step, middle, white] = [44, 34, 2.8];
  const front = arch(paper.up[0], paper.up[1] - middle, paper.top - paper.up[1]);
  const placing = { k: R / Math.hypot(paper.up[0], step / 2) };
  c.fill("fan-paper", toPath(carve([sheet(paper, step - middle)], [disc(front.c, front.r + white)]), placing));
  c.fill("fan-paper", toPath([sheet(paper, -middle)], placing));
};

const TIP = 36.7;
const HEART = 11.9;
const VEIN = 21;
const SHOULDER: Circle = circleThrough([12.05, 16.59], [8.8, 29.2], 10.4, [2, 21]);
const NOTCH = 54 * DEG;

/** Half a petal's edge from its tip to where it meets the next petal, moved outwards by `by`. */
const halfPetal = (by: number, inner: boolean): Piece[] => {
  const { c, r } = SHOULDER;
  const lean = Math.atan2(c[0], TIP - c[1]) + Math.asin(r / Math.hypot(c[0], TIP - c[1]));
  const tip: V = [0, TIP + by / Math.sin(lean)];
  const turn = onCircle(c, r + by, lean);
  const along: V = [Math.cos(NOTCH), Math.sin(NOTCH)];
  const from: V = inner ? [by * along[1], -by * along[0]] : [0, 0];
  const end = nearest(lineCircle(from, vadd(from, along), c, r + by), [12, 16.5]);
  const run = [seg(tip, turn), arcTo({ c, r: r + by }, turn, end, false)];
  if (!inner) return run;

  return [...run, seg(end, nearest(lineCircle(from, vadd(from, along), [0, 0], HEART - by), end))];
};

/** 地紙に桔梗: a bellflower in white line on the paper. */
export const jigamiNiKikyoBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const half = 103.4;
  const [w, up] = [2.6, 3];
  const outer = halfPetal(w / 2, false);
  const inner = halfPetal(-w / 2, true);
  const foot = pieceEnd(inner[2]);
  const around = (edges: Piece[], i: number): Piece[] => edges.map((edge) => rotated(edge, -72 * i * DEG));
  const flower: Region = [0, 1, 2, 3, 4].flatMap((i) => around([...reversedRun(outer.map(mirrored)), ...outer], i));
  const petal: Region = [...reversedRun(inner.map(mirrored)), ...inner, arcTo({ c: [0, 0], r: HEART + w / 2 }, foot, [-foot[0], foot[1]], true)];
  const leaf = carve([petal], line([[0, HEART], [0, VEIN - w / 2]], w));
  const placing = { k: R / half };
  const k = placing.k;
  c.fill("fan-paper", toPath([sheet({ up: [half, 21.5], top: 72.8, low: [44.8, -48], hollow: -18.7 }, -21.5)], placing).join(toPath([flower], { k, at: [0, up * k] })), "evenodd");
  for (let i = 0; i < 5; i += 1) c.fill("bellflower", toPath(leaf.map((loop) => around(loop, i)), { k, at: [0, up * k] }), "evenodd");
  c.fill("bellflower", toPath([disc([0, 0], HEART - w / 2)], { k, at: [0, up * k] }));
};
