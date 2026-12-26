// A line the book draws once is drawn once. In a finished crest, ink thinner than half a line (1 unit) must not run on for 6 units
// or more: that is the sliver left between two white lines that run side by side, or between a white line and a cut-away part.
// The ink is found by laying every fill on a grid and taking out the discs 1 unit across that fit in it. A pointed tip is not a
// sliver, but a long one that thin is counted too, so the allowed list below holds what the crests had when this test was written:
// a number there may only fall (the test fails until it is lowered), and a crest not listed has none.
import { describe, expect, it } from "vitest";

import { CREST_IDS } from "./data/ids.data";
import { STEP_LOADERS } from "./data/loaders.data";
import { edgesOf, pointAt } from "./path-geometry";

/** The size of one pixel of the page, in the page's 200 units. */
const PIXEL = 0.25;
const SIDE = 800;

/** The ink of some fills, on a grid of the page: each shape's outlines are cut by every row and the spans between them filled (even-odd), the shapes laid over each other. */
const inkOf = (paths: string[]): Uint8Array => {
  const ink = new Uint8Array(SIDE * SIDE);
  for (const d of paths) {
    const rows: number[][] = Array.from({ length: SIDE }, () => []);
    for (const edge of edgesOf(d, 0)) {
      const length = edge.c === undefined ? (edge.via === undefined ? Math.hypot(edge.b[0] - edge.a[0], edge.b[1] - edge.a[1]) : 60) : edge.r! * Math.abs(edge.da!);
      const n = Math.max(1, Math.ceil(length / 0.3));
      // Use the shared endpoints exactly. Recomputing them on two circles can put a join
      // on opposite sides of a scan row and leave an unpaired crossing.
      let last = edge.a;
      for (let i = 1; i <= n; i += 1) {
        const next = i === n ? edge.b : pointAt(edge, i / n);
        const [y0, y1] = last[1] < next[1] ? [last[1], next[1]] : [next[1], last[1]];
        const from = Math.max(0, Math.ceil(y0 / PIXEL - 0.5));
        const to = Math.min(SIDE - 1, Math.ceil(y1 / PIXEL - 0.5) - 1);
        for (let j = from; j <= to; j += 1) {
          const y = (j + 0.5) * PIXEL;
          rows[j].push(last[0] + ((y - last[1]) / (next[1] - last[1])) * (next[0] - last[0]));
        }
        last = next;
      }
    }
    rows.forEach((xs, j) => {
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const a = Math.max(0, Math.ceil(xs[k] / PIXEL - 0.5));
        const b = Math.min(SIDE - 1, Math.ceil(xs[k + 1] / PIXEL - 0.5) - 1);
        for (let i = a; i <= b; i += 1) ink[j * SIDE + i] = 1;
      }
    });
  }

  return ink;
};

/** Squared distance from each pixel to the nearest pixel where `site` is set (Felzenszwalb and Huttenlocher's two-pass transform). */
const distance2 = (site: Uint8Array): Float64Array => {
  const INF = 1e12;
  const f = new Float64Array(SIDE * SIDE);
  for (let i = 0; i < f.length; i += 1) f[i] = site[i] === 1 ? 0 : INF;
  const line = (get: (i: number) => number, set: (i: number, v: number) => void): void => {
    const v = new Int32Array(SIDE);
    const z = new Float64Array(SIDE + 1);
    let k = 0;
    z[0] = -INF;
    z[1] = INF;
    for (let q = 1; q < SIDE; q += 1) {
      let s = 0;
      for (;;) {
        s = (get(q) + q * q - (get(v[k]) + v[k] * v[k])) / (2 * q - 2 * v[k]);
        if (s <= z[k] && k > 0) k -= 1;
        else break;
      }
      if (s <= z[k]) {
        v[0] = q;
        z[0] = -INF;
        z[1] = INF;
        k = 0;
        continue;
      }
      k += 1;
      v[k] = q;
      z[k] = s;
      z[k + 1] = INF;
    }
    k = 0;
    for (let q = 0; q < SIDE; q += 1) {
      while (z[k + 1] < q) k += 1;
      set(q, (q - v[k]) * (q - v[k]) + get(v[k]));
    }
  };
  const tmp = new Float64Array(SIDE);
  for (let x = 0; x < SIDE; x += 1) {
    line((i) => f[i * SIDE + x], (i, value) => (tmp[i] = value));
    for (let i = 0; i < SIDE; i += 1) f[i * SIDE + x] = tmp[i];
  }
  for (let y = 0; y < SIDE; y += 1) {
    line((i) => f[y * SIDE + i], (i, value) => (tmp[i] = value));
    for (let i = 0; i < SIDE; i += 1) f[y * SIDE + i] = tmp[i];
  }

  return f;
};

/** The ink thinner than `width` units: what is left of the ink once every disc of that width that fits in it has been taken out and put back. Returns its pieces' longest sides, in units. */
const slivers = (ink: Uint8Array, width: number): number[] => {
  const radius = width / 2 / PIXEL;
  const paper = new Uint8Array(ink.length);
  for (let i = 0; i < ink.length; i += 1) paper[i] = ink[i] === 1 ? 0 : 1;
  const thick = distance2(paper);
  const core = new Uint8Array(ink.length);
  for (let i = 0; i < ink.length; i += 1) core[i] = thick[i] >= radius * radius ? 1 : 0;
  const near = distance2(core);
  const thin = new Uint8Array(ink.length);
  for (let i = 0; i < ink.length; i += 1) thin[i] = ink[i] === 1 && near[i] > radius * radius + 1 ? 1 : 0;
  const found: number[] = [];
  const seen = new Uint8Array(ink.length);
  for (let start = 0; start < thin.length; start += 1) {
    if (thin[start] === 0 || seen[start] === 1) continue;
    const stack = [start];
    seen[start] = 1;
    let x0 = SIDE;
    let y0 = SIDE;
    let x1 = 0;
    let y1 = 0;
    while (stack.length > 0) {
      const at = stack.pop()!;
      const x = at % SIDE;
      const y = (at - x) / SIDE;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      for (const next of [at - 1, at + 1, at - SIDE, at + SIDE]) {
        if (next < 0 || next >= thin.length || thin[next] === 0 || seen[next] === 1) continue;
        if (Math.abs((next % SIDE) - x) > 1) continue;
        seen[next] = 1;
        stack.push(next);
      }
    }
    found.push(Math.hypot(x1 - x0 + 1, y1 - y0 + 1) * PIXEL);
  }

  return found.sort((a, b) => b - a);
};

const ALLOWED: Record<string, number> = {
  "mitsu-wari-aoi": 4,
  "tachi-aoi": 2,
  "awa-no-maru": 3,
  "itsutsu-icho": 1,
  "hosowa-ni-mitsu-kaji": 4,
  "kotoji-kikyo": 1,
  "kiku-eda-maru": 2,
  "kiku-no-maru": 1,
  "kiku-no-orieda": 2,
  "sanmai-kuma-zasa": 2,
  "yukimochi-kuma-zasa": 2,
  "itowa-ni-sugi": 2,
  "migi-mitsu-choji-tomoe": 2,
  "itsutsu-togarashi": 1,
  "neji-botan": 3,
  "ura-botan": 4,
  "mitsu-tsuru-makuwa": 1,
  "matsuba-bishi": 4,
  "ran-no-maru": 1,
  "nobori-kame-no-maru": 1,
  "sanmai-chigai-takanoha": 1,
  "maru-ni-hitotsu-takanoha": 2,
  "nami-domoe": 3,
  "ha-uchiwa": 4,
  "itsutsu-chukei-ogi": 5,
  "mutsu-ogi": 2,
  "igeta-ogi": 4,
  "akita-hi-ogi": 1,
  "mitsu-wari-genji-guruma": 3,
  "chuwa-ni-tachi-fukuro": 4,
  "hiraki-bumi": 1,
  "mitsu-yuiwata": 1,
  "neji-tomoe": 1,
  "hidari-futatsu-tomoe": 2,
  "migi-futatsu-tomoe": 2,
  "mitsu-hana-wachigai": 8,
};

const found = async (id: (typeof CREST_IDS)[number]): Promise<number> => {
  const { shapes } = (await STEP_LOADERS[id]()).default;

  return slivers(inkOf(shapes.filter((shape) => shape.kind === "fill").map((shape) => shape.d)), 1).filter((length) => length >= 6).length;
};

describe("ink slivers", () => {
  it("leaves no ink thinner than half a line running on for 6 units, beyond the few the allowed list names, and the list holds the numbers as they are", async () => {
    const off: string[] = [];
    for (const id of CREST_IDS) {
      const count = await found(id);
      if (count !== (ALLOWED[id] ?? 0)) off.push(`${id}: ${count} (listed ${ALLOWED[id] ?? 0})`);
    }

    expect(off).toEqual([]);
  }, 600_000);
});
