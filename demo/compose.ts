// The Build page's own logic, with nothing of the page in it: a crest composed from the package's own drawings. A unit is a whole
// crest the package already draws (its construction: guides, shapes, steps). Composing places it, scaled, turned or mirrored, once
// or several times, inside a ring or none, and gives back a construction of the same kind, which the animation plays as it plays any
// crest. The frame and cuts use the same construction tools as the catalogue.
// Every function is pure and takes what it needs, so a test runs it on the built package and the page runs it on the same files.

import type { Construction, Guide, Shape, fullBuilt, stepsOf } from "../src/animate.js";
import type { orderFills } from "../src/white-order.js";
import type { CrestRecord } from "../src/manifest.js";
import type { Term, countName as packageCountName } from "../src/parts.js";
import type { DemoLanguage, Say } from "../scripts/demo-words.js";
import { type PathSegment, writePath } from "../scripts/construct/path-writer.js";
import { behind, centrePart, drawnFrame, halfOf, RING_GAP, RING_WEIGHT as weights } from "../scripts/construct/playground.js";
export { writePath };

type Point = [number, number];
type Placing = { k: number; dx?: number; dy?: number; flip?: boolean; turn?: number; spin?: number };
type Tools = { fullBuilt: typeof fullBuilt; orderFills: typeof orderFills; stepsOf: typeof stepsOf };
type ComposeOptions = {
  unit: Construction;
  frame?: string;
  arrangement?: string;
  count?: number;
  mirror?: boolean;
  angle?: number;
  form?: string;
  cluster?: Construction;
};
type BuildSpec = { unit: CrestRecord; motif?: string; cluster?: CrestRecord; frame: string; arrangement: string; count: number; mirror?: boolean; angle?: number; form?: string };
type CircleGuide = Guide & { type: "circle"; at: Point; r: number };
type LineGuide = Guide & { type: "line"; a: Point; b: Point };
type LineSegment = Extract<PathSegment, { c: "M" | "L" }>;

const C = 100;
/** The radius of the layout circle every crest is set out in. */
export const R = 96;
/** The weights of the rings the package draws (`RING_WEIGHT` in scripts/construct/builder.ts), and the white between a ring and what is inside it. */
export const RING_WEIGHT: Readonly<Record<string, number>> = weights;
export { RING_GAP };
/** Which counts each arrangement can really be built at: the ones a unit turned about the centre, set round a circle, in a row or mirrored makes. */
export const ARRANGEMENT_COUNTS: Readonly<Record<string, readonly number[]>> = {
  single: [1],
  radial: [2, 3, 4, 5, 6, 7, 8],
  ring: [2, 3, 4, 5, 6, 7, 8],
  rows: [2, 3, 4, 5],
  facing: [2],
  triangle: [3],
  "head-in": [2, 3, 4, 5, 6, 7, 8],
  "tail-in": [2, 3, 4, 5, 6, 7, 8],
  crossed: [2],
  opposed: [2],
  apart: [2, 3, 4, 5, 6, 7, 8],
  chasing: [2, 3, 4, 5, 6, 7, 8],
  split: [2],
  stacked: [2],
};
export const FRAME_IDS = ["none", ...Object.keys(RING_WEIGHT), "lozenge", "hexagon", "iori", "mokko"];
export const FORMS = ["solid", "kage", "chukage", "peek"];
export const ANGLES = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
export const clusterOf = (records: readonly CrestRecord[], motif: string) => records.find((record) =>
  record.frame === "none" && !record.redrawing && record.motifs.length === 1 && record.motifs[0].motif === motif &&
  record.motifs[0].count === 3 && record.name.ja.startsWith("三つ盛り")
);
const spins: Readonly<Record<string, number>> = { radial: 0, "head-in": 180, "tail-in": 0, chasing: 90 };
export const COUNTS = [1, 2, 3, 4, 5, 6, 7, 8];

const DEG = Math.PI / 180;

// ---- Numbers and path data, written as the package writes them: a move, then relative lines and arcs.

/** Path data as segments with absolute points: `M`, `L`, `C`, `A` (`r`, `large`, `sweep`) and `Z`. */
export const parsePath = (d: string): PathSegment[] => {
  const tokens = d.match(/[MmLlHhVvCcAaZz]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const out: PathSegment[] = [];
  let i = 0;
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  let command = "";
  const take = () => {
    const n = Number(tokens[i]);
    i += 1;
    if (!Number.isFinite(n)) throw new Error(`not a number in ${d.slice(0, 60)}`);

    return n;
  };
  while (i < tokens.length) {
    if (/^[A-Za-z]$/.test(tokens[i])) {
      command = tokens[i];
      i += 1;
      if (command === "z" || command === "Z") {
        out.push({ c: "Z" });
        x = sx;
        y = sy;
        continue;
      }
    }
    const rel = command === command.toLowerCase();
    const [ox, oy] = rel ? [x, y] : [0, 0];
    const k = command.toLowerCase();
    if (k === "m" || k === "l") {
      x = ox + take();
      y = oy + take();
      out.push({ c: k === "m" ? "M" : "L", p: [x, y] });
      if (k === "m") {
        sx = x;
        sy = y;
        command = rel ? "l" : "L";
      }
    } else if (k === "h") {
      x = ox + take();
      out.push({ c: "L", p: [x, y] });
    } else if (k === "v") {
      y = oy + take();
      out.push({ c: "L", p: [x, y] });
    } else if (k === "c") {
      const a: Point = [ox + take(), oy + take()];
      const b: Point = [ox + take(), oy + take()];
      x = ox + take();
      y = oy + take();
      out.push({ c: "C", a, b, p: [x, y] });
    } else if (k === "a") {
      const r = take();
      take();
      take();
      const large = take() as 0 | 1;
      const sweep = take() as 0 | 1;
      x = ox + take();
      y = oy + take();
      out.push({ c: "A", r, large, sweep, p: [x, y] });
    } else throw new Error(`unknown path command ${command}`);
  }

  return out;
};

// ---- A placing: mirrored left to right about the page's middle line, scaled about the centre, moved, then turned clockwise about the centre.

/** Where a point of a drawing stands once placed. */
export const placePoint = (p: Point, m: Placing): Point => {
  const u = ((m.flip === true ? 2 * C - p[0] : p[0]) - C) * m.k;
  const v = (p[1] - C) * m.k;
  const spin = (m.spin ?? 0) * DEG;
  const x = u * Math.cos(spin) - v * Math.sin(spin) + (m.dx ?? 0);
  const y = u * Math.sin(spin) + v * Math.cos(spin) + (m.dy ?? 0);
  const a = (m.turn ?? 0) * DEG;

  return [C + x * Math.cos(a) - y * Math.sin(a), C + x * Math.sin(a) + y * Math.cos(a)];
};

/** How many decimals some path data is written to. */
const decimalsOf = (d: string) => Math.max(2, ...(d.match(/\.\d+/g) ?? []).map((n) => n.length - 1));

/** Whether a placing leaves a drawing where it stands. */
const isHome = (m: Placing) => m.k === 1 && m.flip !== true && !m.dx && !m.dy && !m.turn && !m.spin;

/** The decimals a drawing is written to once placed: its own where it stays, three at least where it is moved or scaled. */
const digitsOf = (d: string, m: Placing) => (isHome(m) ? decimalsOf(d) : Math.max(3, decimalsOf(d)));

/** Path data placed: every point moved, every arc's radius scaled, a mirror flipping the way each arc goes round. */
export const placePath = (d: string, m: Placing, decimals = 3) =>
  writePath(
    parsePath(d).map((s) => {
      if (s.c === "Z") return s;
      if (s.c === "A") return { ...s, r: s.r * m.k, sweep: m.flip === true ? (1 - s.sweep) as 0 | 1 : s.sweep, p: placePoint(s.p, m) };
      if (s.c === "C") return { ...s, a: placePoint(s.a, m), b: placePoint(s.b, m), p: placePoint(s.p, m) };

      return { ...s, p: placePoint(s.p, m) };
    }),
    decimals,
    !isHome(m),
  );

const placeShape = (shape: Shape, m: Placing): Shape => {
  const path = (d: string) => placePath(d, m, digitsOf(d, m));
  const placed = { ...shape, d: path(shape.d) };
  if (shape.outline) placed.outline = path(shape.outline);
  if (shape.white) placed.white = shape.white.map(([d, w]) => [path(d), Math.round(w * m.k * 1000) / 1000]);
  if (shape.kind === "stroke") placed.width = round2((shape.width ?? 0) * m.k);
  return placed;
};

/**
 * How far from the page's centre the drawing reaches: the farthest point of any of its shapes, found exactly (an arc's farthest
 * point is where the ray from the centre through the arc's own centre leaves it, if that is on the arc, else an end).
 */
export const reachOf = (shapes: readonly Pick<Shape, "d">[]) => {
  let best = 0;
  const far = (p: Point) => Math.hypot(p[0] - C, p[1] - C);
  for (const shape of shapes) {
    let at = [0, 0];
    for (const s of parsePath(shape.d)) {
      if (s.c === "A") {
        const chord = Math.hypot(s.p[0] - at[0], s.p[1] - at[1]);
        const r = Math.max(s.r, chord / 2);
        const h = (Math.sqrt(Math.max(0, r * r - (chord * chord) / 4)) * (s.large === s.sweep ? -1 : 1)) / chord;
        const c = [(at[0] + s.p[0]) / 2 + h * (at[1] - s.p[1]), (at[1] + s.p[1]) / 2 + h * (s.p[0] - at[0])];
        const away = Math.hypot(c[0] - C, c[1] - C);
        const u = away < 1e-9 ? [0, -1] : [(c[0] - C) / away, (c[1] - C) / away];
        const a0 = Math.atan2(at[1] - c[1], at[0] - c[0]);
        const a1 = Math.atan2(s.p[1] - c[1], s.p[0] - c[0]);
        const ap = Math.atan2(u[1], u[0]);
        const turn = (from: number, to: number) => (((s.sweep === 1 ? to - from : from - to) % (2 * Math.PI)) + 4 * Math.PI) % (2 * Math.PI);
        if (turn(a0, ap) <= turn(a0, a1)) best = Math.max(best, away + r);
      }
      if (s.c !== "Z") {
        best = Math.max(best, far(s.p));
        at = s.p;
      }
    }
  }

  return best;
};

/** The circles the arcs of some shapes are taken from: the centre and radius of each arc, found from its ends and its radius. */
export const arcCircles = (shapes: readonly Pick<Shape, "d">[]) => {
  const out: { c: Point; r: number }[] = [];
  for (const shape of shapes) {
    let at = [0, 0];
    for (const s of parsePath(shape.d)) {
      if (s.c === "A") {
        const chord = Math.hypot(s.p[0] - at[0], s.p[1] - at[1]);
        if (chord >= 0.02) {
          const r = Math.max(s.r, chord / 2);
          const h = (Math.sqrt(Math.max(0, r * r - (chord * chord) / 4)) * (s.large === s.sweep ? -1 : 1)) / chord;
          out.push({ c: [(at[0] + s.p[0]) / 2 + h * (at[1] - s.p[1]), (at[1] + s.p[1]) / 2 + h * (s.p[0] - at[0])], r });
        }
      }
      if (s.c !== "Z") at = s.p;
    }
  }

  return out;
};

// ---- Guides: a circle struck in full or a line ruled, as a Builder writes them.

const circleD = (at: Point, r: number) => writePath([{ c: "M", p: [at[0], at[1] - r] }, { c: "A", r, large: 1, sweep: 1, p: [at[0], at[1] + r] }, { c: "A", r, large: 1, sweep: 1, p: [at[0], at[1] - r] }, { c: "Z" }], 2);

/** A ruled line as it is written: from its upper end down; a level line from the left. */
const lineD = (a: Point, b: Point) => {
  const [from, to] = a[1] - b[1] > 0.005 || (Math.abs(a[1] - b[1]) <= 0.005 && a[0] > b[0]) ? [b, a] : [a, b];

  return writePath([{ c: "M", p: from }, { c: "L", p: to }], 2);
};

const round2 = (n: number) => Math.round(n * 100) / 100;
const roundPoint = ([x, y]: Point): Point => [round2(x), round2(y)];

// A ruled guide is written as a move followed by a single line.
const linePoints = (d: string) => (parsePath(d) as LineSegment[]).map((segment) => segment.p);

/** A guide as numbers: a circle's centre and radius, a line's two ends. */
export const readGuide = (guide: Guide): CircleGuide | LineGuide => {
  if (guide.type === "circle") return { ...guide, type: "circle", at: guide.at!, r: Number(/a([\d.]+)/.exec(guide.d)?.[1]) };
  const [from, to] = linePoints(guide.d);

  return { ...guide, type: "line", a: from, b: to };
};

/** Where the endless line through `a` and `b` meets the circle about the page's centre: the two points, or null. */
const meetCircle = (a: Point, b: Point, r: number): Point[] | null => {
  const d = [b[0] - a[0], b[1] - a[1]];
  const f = [a[0] - C, a[1] - C];
  const A = d[0] * d[0] + d[1] * d[1];
  const B = 2 * (f[0] * d[0] + f[1] * d[1]);
  const D = B * B - 4 * A * (f[0] * f[0] + f[1] * f[1] - r * r);
  if (D <= 0) return null;
  const t = [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)];

  return t.map((u) => [a[0] + d[0] * u, a[1] + d[1] * u]);
};

/**
 * A guide of a unit, placed. A copy at the centre of a ring has its lines ruled out to the page's layout circle, as a Builder rules every
 * line, and no layout circle of its own: the ring's outer circle is it.
 */
const placeGuide = (guide: Guide, m: Placing, centred: boolean, layoutUsed: boolean): Guide | null => {
  // A drawing set where it already stands is left as it is, with its own digits.
  if (isHome(m)) return { ...guide, unit: guide.unit ?? 0 };
  const g = readGuide(guide);
  const { type, part, gap } = g;
  if (type === "circle") {
    const at = roundPoint(placePoint(g.at, m));
    const r = round2(g.r * m.k);
    if (centred && !layoutUsed && Math.abs(g.r - R) < 0.01 && Math.hypot(g.at![0] - C, g.at![1] - C) < 0.01) return null;

    return { type, part, unit: 0, at, d: circleD(at, r), ...(gap === true ? { gap } : {}), ...(g.marks === undefined ? {} : { marks: g.marks.map((p) => roundPoint(placePoint(p, m))) }) };
  }
  let [a, b] = [placePoint(g.a, m), placePoint(g.b, m)];
  if (centred && (m.k !== 1 || m.dy)) [a, b] = meetCircle(a, b, R) ?? [a, b];

  return { type, part, unit: 0, d: lineD(a, b) };
};

/** A guide's place in the order of a Builder's underdrawing: circles first, a part's centred circles outermost first, the rest by width and clockwise; then lines by parallel sets. */
const clockOf = (p: Point) => ((Math.atan2(p[0] - C, C - p[1]) * 180) / Math.PI + 360.005) % 360 - 0.005;
const keyOf = (g: Guide, parts: (string | undefined)[]) => {
  const part = parts.indexOf(g.part);
  if (g.type === "circle") {
    const r = Number(/a([\d.]+)/.exec(g.d)?.[1]);
    const centred = Math.hypot(g.at![0] - C, g.at![1] - C) < 0.005;

    return [0, part, centred ? 0 : 1, Math.round(r * 100) * (centred ? -1 : 1), centred ? -1 : Math.round(clockOf(g.at!) * 100), Math.round(Math.hypot(g.at![0] - C, g.at![1] - C) * 100)];
  }
  const [a, b] = linePoints(g.d);
  const lean = Math.round(((Math.atan2(b[0] - a[0], a[1] - b[1]) * 180) / Math.PI + 360) * 100) % 18000;
  const foot = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const angle = (lean / 100) * DEG;

  return [1, part, lean, Math.round(((foot[0] - C) * Math.cos(angle) + (foot[1] - C) * Math.sin(angle)) * 100)];
};

/**
 * The guides in the order a Builder strikes them (`laidOut` in scripts/construct/builder.ts), with each circle's centre and the number
 * of its compass width (the crest's widths numbered from 1, the smallest first). One struck twice is struck once.
 */
export const layOut = (guides: readonly Guide[]): Guide[] => {
  const seen = new Set();
  const kept = guides.filter((g) => {
    const id = g.type === "circle" ? `c ${g.at!.map((n) => n.toFixed(2))} ${/a([\d.]+)/.exec(g.d)?.[1]}` : `l ${linePoints(g.d).map((point) => point.map((n) => n.toFixed(2))).sort().join(" ")}`;
    if (seen.has(id)) return false;
    seen.add(id);

    return true;
  });
  const parts = [...new Set(kept.map((g) => g.part))];
  const keys = new Map(kept.map((g) => [g, keyOf(g, parts)]));
  const order = [...kept].sort((x, y) => keys.get(x)!.map((n, i) => n - keys.get(y)![i]).find((n) => n !== 0) ?? kept.indexOf(x) - kept.indexOf(y));
  const radius = (g: Guide) => Math.round(Number(/a([\d.]+)/.exec(g.d)?.[1]) * 100);
  const widths = [...new Set(order.filter((g) => g.type === "circle").map(radius))].sort((a, b) => a - b);

  return order.map((g) => (g.type === "circle" ? { ...g, width: widths.indexOf(radius(g)) + 1 } : g));
};

// ---- The units.

/**
 * A unit as plain drawings: every place the crest turns or mirrors a part to is written out, with its own circles and lines, so that
 * the whole can be set anywhere. `tools.fullBuilt` is the package's own (`/animate`); it gives each place its guides.
 */
export const flatten = (unit: Construction, tools: Tools): { guides: Guide[]; shapes: Shape[] } => {
  const built = tools.fullBuilt(unit);

  return {
    guides: built.guides.map((g) => ({ ...readGuide(g), unit: 0 })),
    // A shape that was a place the unit turns or mirrors to is drawn there as it stands: it keeps its path, and loses what said it was a turn.
    shapes: unit.shapes.map((shape) => {
      const plain = { ...shape };
      delete plain.turn;
      delete plain.flip;
      delete plain.unit;
      return plain;
    }),
  };
};

/** The ring's two circles and its shape, as `Builder.ring` makes them: the black between a circle at the layout radius and one the ring's weight inside it. */
export const ringOf = (frame: string): { guides: Guide[]; shape: Shape; room: number } => {
  const w = RING_WEIGHT[frame];
  const circle = (r: number): PathSegment[] => [{ c: "M", p: [C + r, C] }, { c: "A", r, large: 1, sweep: 1, p: [C - r, C] }, { c: "A", r, large: 1, sweep: 1, p: [C + r, C] }, { c: "Z" }];

  return {
    guides: [R, R - w].map((r) => ({ type: "circle", part: "frame", unit: 0, at: [C, C], d: circleD([C, C], r) })),
    shape: { part: "frame", kind: "fill", d: writePath([...circle(R), ...circle(R - w)], 2), rule: "evenodd", group: 1, unit: 0 },
    room: R - w - RING_GAP,
  };
};

const frameOf = (frame: string): { guides: Guide[]; shapes: Shape[]; room: number; dy: number } => {
  if (frame === "none") return { guides: [], shapes: [], room: R, dy: 0 };
  if (!(frame in RING_WEIGHT)) return drawnFrame(frame);
  const ring = ringOf(frame);
  return { ...ring, shapes: [ring.shape], dy: 0 };
};

export const roomOf = (frame: string) => frameOf(frame).room;

/** Whether an arrangement can be built at a count. */
export const canBuild = (arrangement: string, count: number) => (ARRANGEMENT_COUNTS[arrangement] ?? []).includes(count);

/**
 * Where the copies of a unit stand, and how big each is, in a room of radius `room`. Their layout circles touch one another and the
 * room's circle: set round a circle, `n` of them have their centres `room - r` from the centre, and `r = room * s / (1 + s)` where `s`
 * is the sine of half the angle between neighbours; in a row the `n` circles share the room's diameter.
 */
export const placings = (arrangement: string, count: number, room: number, reach: number, framed: boolean): (Placing & { centred: boolean; pitch?: number })[] => {
  if (arrangement === "single") return [{ k: framed ? room / reach : 1, dx: 0, dy: 0, centred: true }];
  if (arrangement === "split") {
    const gap = room / 16;
    return [-gap, gap].map((dx) => ({ k: (room - gap) / reach, dx, dy: 0, centred: false }));
  }
  if (arrangement === "crossed") {
    return [-45, 45].map((spin) => ({ k: room / reach, spin, centred: false }));
  }
  if (arrangement === "stacked") {
    return [-0.3, 0.3].map((offset) => ({ k: 0.7 * room / reach, dy: offset * room, centred: false }));
  }
  if (arrangement === "rows" || arrangement === "facing" || arrangement === "opposed") {
    const r = room / count;

    return Array.from({ length: count }, (_, i) => ({ k: r / R, dx: (2 * i - (count - 1)) * r, dy: 0, spin: arrangement === "opposed" ? 90 - 180 * i : 0, centred: false }));
  }
  const s = Math.sin(Math.PI / count);
  const touching = (room * s) / (1 + s);
  const r = arrangement === "apart" ? 0.8 * touching : touching;
  const pitch = room - r;

  return Array.from({ length: count }, (_, i) => ({ k: r / R, dx: pitch * Math.sin((360 * i * DEG) / count), dy: -pitch * Math.cos((360 * i * DEG) / count), centred: false, pitch }));
};

/**
 * A crest composed from a unit.
 *
 * @param options - An unframed drawing, its frame, arrangement and count, and any turn, mirror or form.
 * A catalogue cluster can stand for the three copies when the book sets them out together.
 * @param tools - `fullBuilt` and `stepsOf`, from the package's `/animate`, and `orderFills`, from `src/white-order.ts`.
 * @returns A construction: guides, shapes and the steps that draw them, as any crest has.
 */
export const compose = ({ unit, frame = "none", arrangement = "single", count = 1, mirror = false, angle = 0, form = "solid", cluster }: ComposeOptions, tools: Tools): Construction => {
  if (!FRAME_IDS.includes(frame)) throw new RangeError(`no frame ${frame}`);
  if (!canBuild(arrangement, count)) throw new RangeError(`${arrangement} cannot be built at ${count}`);
  if (!FORMS.includes(form) || !ANGLES.includes(angle)) throw new RangeError("unknown form or angle");
  if (arrangement === "triangle" && cluster && !angle) {
    unit = cluster;
    arrangement = "single";
    count = 1;
  }
  const centred = arrangement === "single" && !mirror && !angle && form !== "peek" && frame !== "iori";
  // One copy at the centre is the unit itself, scaled about the centre: a turn about the centre commutes with that, so the unit keeps its turns.
  const flat = centred ? { guides: unit.guides.map((g) => ({ ...readGuide(g), unit: g.unit ?? 0 })), shapes: unit.shapes } : flatten(unit, tools);
  const motif = flat.shapes.find((shape) => shape.part !== "frame")?.part ?? "frame";
  const { room, guides, shapes, dy } = frameOf(frame);
  const places = placings(arrangement, count, room, reachOf(flat.shapes), frame !== "none");
  const turned = arrangement in spins && !dy;
  let group = Math.max(0, ...shapes.map((shape) => shape.group));
  const frameGroups = shapes.length;
  const frameGuides = guides.length;
  // What sets the copies out: the layout circle the lines run to, the circle their centres stand on, and a line through each centre (or the row's, or the mirror's).
  const about = (r: number): Guide => ({ type: "circle", part: motif, unit: 0, at: [C, C], d: circleD([C, C], r) });
  const line = (a: Point, b: Point): Guide => ({ type: "line", part: motif, unit: 0, d: lineD(a, b) });
  const through = (deg: number) => {
    const [a, b] = meetCircle([C, C], [C + Math.sin(deg * DEG), C - Math.cos(deg * DEG)], R)!;

    return line(a, b);
  };
  if (arrangement !== "single") guides.push(about(R));
  if (places[0].pitch !== undefined) {
    guides.push(about(room), about(places[0].pitch));
    for (let i = 0; i < count; i += 1) guides.push(through((360 * i) / count));
  } else if (arrangement === "rows") guides.push(through(90));
  else if (arrangement === "facing" || arrangement === "opposed") guides.push(through(0));
  else if (arrangement === "crossed") guides.push(through(angle - 45), through(angle + 45));
  else if (arrangement === "stacked") guides.push(through(0));
  if (angle) guides.push(through(angle));

  // The unit's own layout circle is the ring's outer circle, unless a shape of the unit takes an arc from it.
  const layoutUsed = arcCircles(flat.shapes).some((one) => Math.abs(one.r - R) < 0.05 && Math.hypot(one.c[0] - C, one.c[1] - C) < 0.05);
  const unitGroups = Math.max(0, ...flat.shapes.map((shape) => shape.group));
  // Set round a circle or in a row, each copy is the unit moved, so each is built in full where it stands. Turned about the centre, or in a
  // mirrored pair, the unit is built once and the other places are it turned or mirrored: the unit, then the turn.
  const copies = turned || (arrangement === "facing" && !dy) ? 1 : count;
  const built: Shape[] = [];
  let firstBase = group;
  for (let i = 0; i < copies; i += 1) {
    const place = places[i];
    const spin = (place.spin ?? spins[arrangement] ?? 0) + angle + (dy && arrangement in spins ? 360 * i / count : 0);
    const flip = arrangement === "facing" && i === 1 ? !mirror : mirror;
    const m = { flip, k: place.k, dx: place.dx, dy: place.dy, spin: arrangement === "facing" && i === 1 ? -spin : spin };
    const cut = arrangement === "split" ? (i === 0 ? "left" : "right") : null;
    const source = cut ? halfOf(flat.shapes.map((shape) => placeShape(shape, { k: 1, flip, spin })), cut, parsePath) : flat.shapes;
    if (cut) {
      const x = C + (place.dx ?? 0);
      guides.push(line([x, C - room], [x, C + room]));
    }
    for (const g of flat.guides) {
      const placed = placeGuide(g, m, place.centred && frame !== "none", layoutUsed);
      if (placed !== null) guides.push(placed);
    }
    const base = group;
    if (i === 0) firstBase = base;
    for (const s of source) {
      const placed = placeShape(s, cut ? { k: place.k, dx: place.dx } : m);
      placed.group += base;
      placed.unit ??= 0;
      shapes.push(placed);
      if (i === 0) built.push(placed);
    }
    group = base + unitGroups;
  }
  // Turned about the centre, or mirrored, the first copy's shapes are the unit's, taken to each other place.
  const others: { turn: number; n: number; flip?: boolean }[] = turned ? Array.from({ length: count - 1 }, (_, i) => ({ turn: (360 * (i + 1)) / count, n: i + 1 })) : arrangement === "facing" && !dy ? [{ turn: 0, flip: true, n: 1 }] : [];
  for (const place of others) {
    for (const s of built) {
      const turned = place.turn > 180 ? place.turn - 360 : place.turn;
      const placed = placeShape(s, { k: 1, turn: place.turn, flip: place.flip });
      shapes.push({ ...placed, group: s.group - firstBase + group, unit: place.n, turn: turned, ...(place.flip === true ? { flip: true } : {}) });
    }
    group += unitGroups;
  }
  if (arrangement === "crossed" || arrangement === "stacked") {
    const front = shapes.slice(frameGroups + built.length);
    shapes.splice(frameGroups, built.length, ...behind(built, front, parsePath));
  }
  if (form === "peek") {
    const half = halfOf(shapes.slice(frameGroups), "top", parsePath);
    // The cut breaks the symmetry of a turned copy.
    for (const shape of half) {
      delete shape.turn;
      delete shape.flip;
      shape.unit = 0;
    }
    shapes.splice(frameGroups, shapes.length - frameGroups, ...half);
    guides.push(through(90));
  }
  if (form === "kage" || form === "chukage") {
    for (let i = frameGroups; i < shapes.length; i += 1) {
      shapes[i] = { ...shapes[i], kind: "stroke", width: form === "kage" ? 1.6 : 4.8 };
      delete shapes[i].outline;
      delete shapes[i].white;
    }
  }
  if (dy) {
    const move = { k: 1, dy };
    for (let i = frameGroups; i < shapes.length; i += 1) {
      shapes[i] = placeShape(shapes[i], move);
    }
    for (let i = frameGuides; i < guides.length; i += 1) {
      guides[i] = placeGuide(guides[i], move, true, true)!;
    }
  }
  const laid = layOut(guides);

  return { guides: laid, shapes, steps: tools.orderFills(shapes, tools.stepsOf(laid, shapes)) };
};

/** Whether two sets of shapes are the same drawing: the same shapes, each with the same moves, lines and arcs, every point within `within`. */
export const sameDrawing = (a: readonly Shape[], b: readonly Shape[], within = 0.1) =>
  a.length === b.length &&
  a.every((shape, i) => {
    const [x, y] = [parsePath(shape.d), parsePath(b[i].d)];

    return shape.part === b[i].part && shape.kind === b[i].kind && shape.width === b[i].width && shape.rule === b[i].rule && x.length === y.length && x.every((s, k) => {
      const other = y[k];
      if (s.c !== other.c) return false;
      if (s.c === "A" && other.c === "A" && (s.large !== other.large || s.sweep !== other.sweep)) return false;
      if (s.c === "C" && other.c === "C" && [s.a, s.b].some((p, j) => Math.hypot(p[0] - [other.a, other.b][j][0], p[1] - [other.a, other.b][j][1]) > within)) return false;
      const pointsMatch = s.c === "Z" || (other.c !== "Z" && Math.hypot(s.p[0] - other.p[0], s.p[1] - other.p[1]) <= within);
      return pointsMatch && Math.abs((s.c === "A" ? s.r : 0) - (other.c === "A" ? other.r : 0)) <= within;
    });
  });

// ---- What the page offers, from the catalogue's records.

// Prefer a whole drawing. A motif found only in a combination still has its own named shapes.
const isUnit = (record: CrestRecord) => !record.redrawing && (record.frame === "none" || record.frame in RING_WEIGHT);

export const unitFor = (records: readonly CrestRecord[], motif: string) => {
  const candidates = records.filter((record) => isUnit(record) && record.motifs.some((use) => use.motif === motif));
  const rank = (record: CrestRecord) => {
    const use = record.motifs.find((one) => one.motif === motif)!;
    return 8 * Number(record.motifs.length > 1) + 4 * Number(record.frame !== "none") +
      2 * Number(use.count !== 1 || use.arrangement !== "single") + Number(record.variantKind !== "base");
  };
  return candidates.sort((a, b) => rank(a) - rank(b) || a.no - b.no)[0] ?? null;
};

/** Keep the named part and its guides, and restore the scale of a drawing taken from a frame. */
export const bareUnit = (record: CrestRecord, unit: Construction, tools: Tools, motif = record.motifs[0].motif): Construction => {
  const part = record.motifs.length > 1;
  if (!part && record.frame === "none") return unit;
  const flat = flatten(unit, tools);
  const guides = flat.guides.filter((g) => part ? g.part === motif || g.sharedWith === motif : g.part !== "frame");
  const shapes = flat.shapes.filter((s) => part ? s.part === motif : s.part !== "frame");
  const offset = part ? centrePart(shapes, parsePath) : { dx: 0, dy: 0 };
  const centred = part ? shapes.map((shape) => placeShape(shape, { ...offset, k: 1 })) : shapes;
  const k = R / reachOf(centred);
  const placing = { k, dx: offset.dx * k, dy: offset.dy * k };
  const scaled = shapes.map((shape) => placeShape(shape, placing));
  const layout = layOut(guides.map((g) => placeGuide(g, placing, true, true)!));
  return { guides: layout, shapes: scaled, steps: tools.orderFills(scaled, tools.stepsOf(layout, scaled)) };
};

/** Every motif that has a drawing, with the record it comes from. */
export const unitsOf = (records: readonly CrestRecord[]) => {
  const units = new Map<string, CrestRecord>();
  for (const record of records) {
    if (!isUnit(record)) continue;
    for (const { motif } of record.motifs) {
      if (!units.has(motif)) units.set(motif, unitFor(records, motif)!);
    }
  }
  return units;
};

/** Whether the unit is turned one way or the other (a tomoe): its mirror is another crest. */
export const isChiral = (record: CrestRecord) => record.stats.symmetry.mirror === false;

// A whole circle has no preferred heading. A part taken from a larger drawing can have a heading of its own.
export const drawingAngle = (unit: CrestRecord, arrangement: string, angle: number) =>
  arrangement === "single" && unit.motifs.length === 1 && unit.stats.symmetry.turns === 0 ? 0 : angle;

/** The way the composed motif turns: the unit's, or the other when it is mirrored; undefined where the catalogue names none. */
export const turnOf = (record: CrestRecord, mirror: boolean, motif = record.motifs[0].motif) => {
  const own = record.motifs.find((one) => one.motif === motif)?.turn;

  return own === undefined ? undefined : mirror ? (own === "left" ? "right" : "left") : own;
};

/**
 * The crests of the catalogue that have these parts: the frame, the motif, how many of it, how it is set out and which way it turns. The
 * catalogue's own words for the parts, so "the same parts" is as exact as the catalogue's grammar: a ring of upright copies is `ring`
 * or `triangle` there (and `radial` for a symmetric motif, as 三つ盛り唐花 is written), copies turned about the centre are `radial`.
 * Only a unit that is one of its motif can be counted up; a mirrored unit with no left or right in the catalogue is not matched.
 */
export const sameParts = (records: readonly CrestRecord[], { unit, motif = unit.motifs[0].motif, frame, arrangement, count, mirror = false, form = "solid", angle = 0 }: BuildSpec) => {
  const use = unit.motifs.find((one) => one.motif === motif)!;
  if (drawingAngle(unit, arrangement, angle)) return [];
  const cluster = arrangement === "triangle" && clusterOf(records, use.motif);
  if (cluster && !mirror && form === "solid") {
    return records.filter((record) => record.frame === frame && (record.id === cluster.id || record.base === cluster.id) && !record.redrawing);
  }
  const tone = (record: CrestRecord) => {
    const name = record.name.ja;
    if (name.includes("覗き")) return "peek";
    if (name.includes("中陰")) return "chukage";
    return name.includes("陰") ? "kage" : "solid";
  };
  if (isChiral(unit) && mirror && use.turn === undefined) return [];
  const gathered = arrangement === "head-in" || arrangement === "tail-in";
  if (arrangement !== "single" && arrangement !== "split" && (use.count !== 1 || use.arrangement !== "single")) return [];
  const total = arrangement === "split" ? count : use.count * count;
  const wanted = arrangement === "single" ? [use.arrangement] : arrangement === "ring" ? (isChiral(unit) ? ["ring", "triangle"] : ["ring", "triangle", "radial"]) : [arrangement];
  const turn = turnOf(unit, mirror, motif);

  const markers: Record<string, string> = { opposed: "対い", apart: "離れ", chasing: "追い", split: "割り", crossed: "違い", stacked: "重ね" };
  return records.filter((record) => {
    if (record.frame !== frame || record.redrawing || record.motifs.length !== 1) return false;
    const asDrawn = arrangement === "single" && !mirror && record.id === unit.id;
    if (form !== (asDrawn ? "solid" : tone(record))) return false;
    const one = record.motifs[0];
    if (one.motif !== use.motif || one.count !== total || one.turn !== turn) return false;
    if (arrangement in markers) return record.name.ja.includes(markers[arrangement]);
    // 寄せ names the gathering. The drawing itself tells which ends meet.
    if (gathered) return record.name.ja.includes("寄せ");
    return wanted.includes(one.arrangement);
  });
};

/**
 * What the crest is called, in a language, in the crest grammar. The motif's name, or the unit's own where that names a count (梅鉢, 三つ葉葵),
 * said with the count and the arrangement, then the frame. Only words the crest books use are made into a name: 三つ, 六つ (turned about the
 * centre), 盛り (upright on a circle), 並び (in a row), 向かい (a pair), 丸に (a ring). A motif the catalogue names for the way it turns is
 * named turn, count, motif (左三つ巴), and a mirrored one is named for the other turn; a unit whose own name begins 左 or 右 has that swapped
 * when it is mirrored, and any other mirrored unit says 左右反転. English is descriptive. `terms` are the vocabulary's `MOTIFS` and `TURNS`,
 * `say(key, values, lang)` gives the page's words and `countName(n, lang)` the count's.
 */
export const nameOf = (spec: BuildSpec, terms: { motifs: readonly Term[]; turns: readonly Term[] }, say: (key: Parameters<Say>[0], values: Parameters<Say>[1], lang: DemoLanguage) => string, countName: typeof packageCountName, lang: DemoLanguage) => {
  const { unit, frame, arrangement, count, mirror = false } = spec;
  const use = unit.motifs.find((one) => one.motif === (spec.motif ?? unit.motifs[0].motif))!;
  const motif = terms.motifs.find((one) => one.id === use.motif)!;
  const turn = terms.turns.find((one) => one.id === turnOf(unit, mirror, use.motif));
  const plain = use.count === 1 && use.arrangement === "single";
  const swapped = (text: string) => text.replace(/^(左|右)/, (side) => (side === "左" ? "右" : "左")).replace(/^(Left|Right)\b/, (side) => (side === "Left" ? "Right" : "Left"));
  let name = unit.motifs.length > 1 || (plain && !(isChiral(unit) && turn === undefined)) ? motif[lang] : unit.name[lang];
  if (turn !== undefined && plain) name = lang === "ja" ? `${turn.ja}${motif.ja}` : `${turn.en} ${motif.en.toLowerCase()}`;
  else if (mirror && isChiral(unit)) name = swapped(name) === name ? say("bn_mirrored", { name }, lang) : swapped(name);
  if (arrangement === "triangle" && use.motif === "plum") name = motif[lang];
  if (unit.frame !== "none" && unit.motifs.length === 1) name = lang === "ja" ? name.replace(/^[^に]*に/, "") : name.replace(/ in a (?:medium |thin |thick |thread )?(?:circle|ring)$/, "");
  const angle = drawingAngle(unit, arrangement, spec.angle ?? 0);
  if (lang === "en" && arrangement === "triangle") {
    name = name.toLowerCase();
    if (name.endsWith("leaf")) name = name.replace(/leaf$/, "leaves");
    else if (!name.endsWith("s") && !name.endsWith("tomoe")) name += "s";
  }
  if (angle) name = say("bn_angle", { name, angle }, lang);
  if (arrangement === "triangle" && spec.cluster && !angle && !mirror) {
    name = spec.cluster.name[lang];
    if (lang === "en") name = name.replace(/^Three (?:clustered|upright|gathered) (.+)$/, "Three $1 stacked");
  } else if (lang === "ja" && !angle && turn !== undefined && plain && (arrangement === "single" || arrangement === "radial")) name = `${turn.ja}${countName(count, lang)}つ${motif.ja}`;
  else if (arrangement !== "single") {
    name = say(`bn_${arrangement}`, { name, n: countName(count, lang) }, lang);
  }

  if (spec.form && spec.form !== "solid") name = say(`bn_${spec.form}`, { name }, lang);
  if (arrangement === "triangle" && frame === "ring-medium") return say("bn_frame_ring", { name }, lang);
  return say(`bn_frame_${frame}`, { name }, lang);
};
