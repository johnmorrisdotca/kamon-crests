// Hawk feathers, 鷹の羽, ruled and struck, each crest from its own cell of the crest book of 1892 (伊呂波分新撰紋帳, frames 21 and 28).
//
// A feather is set out lying along the x axis, its tip to the right, in the units of the cell it is measured from, and then turned
// and placed. Its sides are ruled, its ends are arcs, and every line in it is the hair line: white in a black feather, and black in
// the white feathers of the solid disc.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcA, carve, disc, moved, onPage, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

/** The outline of a feather with half-circle ends: two ruled sides and the two half circles, `grow` wider all round. */
const vane = (grow: number, half: number, tip: V, quill: V): Region => {
  const r = half + grow;

  return [arcA(tip, r, -90 * DEG, 90 * DEG), seg([tip[0], r], [quill[0], r]), arcA(quill, r, 90 * DEG, 270 * DEG), seg([quill[0], -r], [tip[0], -r])];
};

/** A point turned `deg` counter-clockwise about the centre. */
const turned = ([x, y]: V, deg: number): V => [x * Math.cos(deg * DEG) - y * Math.sin(deg * DEG), x * Math.sin(deg * DEG) + y * Math.cos(deg * DEG)];
const turnAll = (regions: Region[], deg: number): Region[] => regions.map((region) => region.map((p) => rotated(p, deg * DEG)));

/**
 * 違鷹 (frame 21, right r4c1) and 丸にちがひ鷹 (right r1c1): the crossed pair of the book's own proportions, read from the feather in
 * front, the one in full view. A hundredth of the feather's half length is the unit: the tip at 100, the outermost line of the quill end
 * at -100, the crossing at the middle.
 */
const PAIR = {
  /** Half the feather's width, and the radius of its round ends. */
  half: 46.5,
  /** The quill end's circle struck three times, 8 apart along the shaft: the outermost is the feather's edge, the other two white lines. */
  quills: [-53.5, -45.5, -37.5],
  /** The shaft's two white lines stand 2.6 each side of its middle, and it runs 5 past the quill end as a bar as wide as the lines stand apart. */
  shaft: 2.6,
  end: 105,
  /** The middles of the two bars on the shaft, each three chevrons 5.7 apart along it, their arms at half a right angle. */
  bars: [25, -41],
  pitch: 5.7,
};

/** Draws 違い鷹の羽 from its own cell to reach `reach` from the page's centre, every white line the hair line when the pair fills the layout circle. */
export const chigaiTakanohaBuild = (c: Builder, reach: number): void => {
  const placing: Placing = { k: reach / PAIR.end };
  const line = (WEIGHT.hair * PAIR.end) / R;
  const tip: V = [100 - PAIR.half, 0];
  const quill: V = [PAIR.quills[0], 0];
  const ink: Region[] = [vane(0, PAIR.half, tip, quill), thickSeg([-PAIR.end, 0], [-97, 0], 2 * PAIR.shaft)];
  const cut: Region[] = [];
  for (const side of [-1, 1]) cut.push(thickSeg([-99, side * PAIR.shaft], [101, side * PAIR.shaft], line));
  for (const at of PAIR.quills.slice(1)) cut.push(thickArc([at, 0], PAIR.half, line, 100 * DEG, 260 * DEG));
  for (const bar of PAIR.bars) {
    for (const j of [-1, 0, 1]) {
      const point = bar + j * PAIR.pitch;
      for (const side of [-1, 1]) cut.push(thickSeg([point + PAIR.shaft, side * PAIR.shaft], [point + 70, side * 70], line));
    }
  }
  const parting = vane(line, PAIR.half, tip, quill);
  const stub = thickSeg([-PAIR.end - line, 0], [-97, 0], 2 * PAIR.shaft + 2 * line);
  const inFront = carve(turnAll(ink, 45), turnAll(cut, 45));
  const behind = carve(turnAll(ink, 135), [...turnAll(cut, 135), ...turnAll([parting, stub], 45)]);
  c.guideCircle(C0, reach);
  for (const deg of [45, 135]) {
    const along = (s: number, t: number): V => [s * Math.cos(deg * DEG) - t * Math.sin(deg * DEG), s * Math.sin(deg * DEG) + t * Math.cos(deg * DEG)];
    c.guideLine(onPage(along(-PAIR.end, 0), placing), onPage(along(PAIR.end, 0), placing));
    for (const side of [-1, 1]) c.guideLine(onPage(along(quill[0], side * PAIR.half), placing), onPage(along(tip[0], side * PAIR.half), placing));
    for (const at of [tip[0], ...PAIR.quills]) c.guideCircle(onPage(along(at, 0), placing), PAIR.half * placing.k);
  }
  c.group(() => c.fill("hawk-feather", toPath(behind, placing)));
  c.group(() => c.fill("hawk-feather", toPath(inFront, placing)));
};

/** A feather standing upright, its tip up: the feather turned a quarter, and moved `dx` across in the construction's units. */
const upright = (regions: Region[], dx: number): Region[] => turnAll(regions, 90).map((region) => region.map((p) => moved(p, [dx, 0])));

/**
 * A feather as the 1892 crest book prints it, lying along the x axis with its tip to the right, its middle at 0, in the units of
 * the cell it is measured from. Its two ends are arcs of circles at least as wide as the feather; the quill end's circle is struck
 * again inside it for each line of down; the shaft is two white lines; each bar is a run of white chevrons with their points on the shaft.
 */
export interface BookFeather {
  /** Half the feather's width. */
  half: number;
  /** The tip's arc: its centre on the shaft, and its radius. */
  tip: { at: number; r: number };
  /** The quill end's arc. Not read when the feather has a `foot`. */
  quill: { at: number; r: number };
  /** A feather that grows from a round middle has no quill end in view: its sides are ruled in from `from` to `half` either side at `at`, where it ends. */
  foot?: { from: number; at: number; half: number };
  /** How far towards the tip the quill end's arc is struck again, once for each white line of down. */
  downs: number[];
  /** The shaft's two white lines stand this far either side of its middle, and it runs `end` past the quill end as a bar. */
  shaft: number;
  end: number;
  /** For each bar, where its chevrons' points stand on the shaft, and how far towards the tip an arm runs for each unit out. */
  bars: number[][];
  slope: number;
}

const featherEnds = (f: BookFeather): [number, number] => [f.foot ? f.foot.at : f.quill.at - f.quill.r, f.tip.at + f.tip.r];
/** The feather's outline, `grow` wider all round. */
const bookVane = (f: BookFeather, grow = 0): Region => {
  const half = f.half + grow;
  const a = Math.asin(half / (f.tip.r + grow));
  const right = f.tip.at + (f.tip.r + grow) * Math.cos(a);
  const tip = arcA([f.tip.at, 0], f.tip.r + grow, -a, a);
  if (f.foot) {
    // The ruled-in side, moved out by `grow` square to itself, and where it leaves the parallel side.
    const lean = (f.half - f.foot.half) / (f.foot.from - f.foot.at);
    const out = grow * Math.hypot(1, lean);
    const end = f.foot.at - grow;
    const narrow = f.foot.half + out + lean * (end - f.foot.at);
    const bend = f.foot.at + (half - f.foot.half - out) / lean;

    return [tip, seg([right, half], [bend, half]), seg([bend, half], [end, narrow]), seg([end, narrow], [end, -narrow]), seg([end, -narrow], [bend, -half]), seg([bend, -half], [right, -half])];
  }
  const b = Math.asin(half / (f.quill.r + grow));
  const left = f.quill.at - (f.quill.r + grow) * Math.cos(b);

  return [tip, seg([right, half], [left, half]), arcA([f.quill.at, 0], f.quill.r + grow, Math.PI - b, Math.PI + b), seg([left, -half], [right, -half])];
};
/** The shaft's bar starts this far inside the quill end, so that the two are one piece. */
const BAR_LAP = 3;
/** A white line is ruled this far past the edge it runs out through, and a chevron's arm this far past the feather's side. */
const PAST = 1;
const ARM_PAST = 10;
/** The down's arcs stop a tenth short of the feather's sides. */
const DOWN_SWEEP = 0.9;
/**
 * The feather's ink and the lines cut from it, each `line` wide. The shaft's two lines run out through both ends of a feather whose
 * shaft ends with it, and stop just inside the quill end of one whose shaft runs on as a bar, so the bar stays joined to the feather.
 */
export const bookFeather = (f: BookFeather, line: number): { ink: Region[]; cut: Region[]; parting: Region[] } => {
  const [foot, top] = featherEnds(f);
  const ink: Region[] = [bookVane(f)];
  const parting: Region[] = [bookVane(f, line)];
  if (f.end > 0) {
    ink.push(thickSeg([foot - f.end, 0], [foot + BAR_LAP, 0], 2 * f.shaft));
    parting.push(thickSeg([foot - f.end - line, 0], [foot + BAR_LAP, 0], 2 * f.shaft + 2 * line));
  }
  const cut: Region[] = [];
  const start = f.end > 0 ? foot + PAST : foot - PAST;
  for (const side of [-1, 1]) cut.push(thickSeg([start, side * f.shaft], [top + PAST, side * f.shaft], line));
  if (!f.foot) {
    const b = DOWN_SWEEP * Math.asin(f.half / f.quill.r);
    for (const d of f.downs) cut.push(thickArc([f.quill.at + d, 0], f.quill.r, line, Math.PI - b, Math.PI + b));
  }
  const far = f.half + ARM_PAST;
  for (const bar of f.bars) for (const point of bar) for (const side of [-1, 1]) cut.push(thickSeg([point + f.slope * f.shaft, side * f.shaft], [point + f.slope * far, side * far], line));

  return { ink, cut, parting };
};

/**
 * 丸に一本鷹 (frame 21, right r2c2), in hundredths of its ring's outer radius, from the feather's middle: 172 long and 83 wide, its
 * tip an arc of 46 and its quill end an arc of 42.5 with two lines of down 4 apart; the shaft's lines 9 apart, ending with the
 * feather; a bar of three chevrons above the middle and one of four below it, 8.5 apart, their arms rising 0.6 for each unit out.
 */
const ONE: BookFeather = { half: 41.5, tip: { at: 40, r: 46 }, quill: { at: -43.5, r: 42.5 }, downs: [4, 8], shaft: 4.5, end: 0, bars: [[28, 36.5, 45], [-47, -38.5, -30, -21.5]], slope: 0.6 };
/**
 * 丸に二本鷹 (frame 21, right r2c1), in the same units: each feather 133 long and 60 wide, the mean of the two printed, 32 either
 * side of the middle; a flat tip, an arc of 41, and a flatter quill end, an arc of 78, with one line of down 4 inside it; the shaft's
 * lines 7 apart, running 10 past the quill end; two bars of three chevrons, 8.5 apart above the middle and 8 below, their arms rising
 * 0.65 for each unit out.
 */
const TWO: BookFeather = { half: 30, tip: { at: 25.5, r: 41 }, quill: { at: 11.5, r: 78 }, downs: [4], shaft: 3.5, end: 10, bars: [[2, 10.5, 19], [-45.5, -37.5, -29.5]], slope: 0.65 };
const TWO_APART = 32;
/**
 * 三本ならび鷹 (frame 21, right r3c3), in units of 1.5 pixels of the frame, from the feather's middle: each feather 159 long with its
 * shaft's bar and 57 wide, the mean of the three, 64 apart; the tip an arc of 29 and the quill end an arc of 30, both nearly half
 * circles, with two lines of down 6 apart; the shaft's lines 5 apart, running 7 past the quill end; two bars of three chevrons 7
 * apart, their arms rising 0.62 for each unit out.
 */
const ROW: BookFeather = { half: 28.5, tip: { at: 50.5, r: 29 }, quill: { at: -42.5, r: 30 }, downs: [6, 12], shaft: 2.5, end: 7, bars: [[35.5, 42.5, 49.5], [-26.5, -19.5, -12.5]], slope: 0.62 };
const ROW_APART = 64;

/**
 * How far an upright feather standing `dx` across reaches from the middle. The farthest point of an end's arc is on the line from the
 * middle through the arc's centre when that line meets the arc, and at the arc's outer corner when it does not; the corners of the
 * shaft's bar may be farther still.
 */
const uprightReach = (f: BookFeather, dx: number): number => {
  const [foot] = featherEnds(f);
  const across = Math.abs(dx);
  let far = Math.hypot(across + f.shaft, foot - f.end);
  for (const [end, way] of [[f.tip, 1], [f.quill, -1]] as const) {
    const open = Math.asin(f.half / end.r);
    const up = Math.abs(end.at * way);
    const onArc = Math.atan2(across, up) <= open && end.at * way > 0;
    far = Math.max(far, onArc ? Math.hypot(across, up) + end.r : Math.hypot(across + f.half, end.at * way + end.r * Math.cos(open)));
  }
  return far;
};

/** Draws one, two or three of the book's upright feathers inside `reach`, their farthest points on it; a white line is the hair line at the full layout circle. */
export const bookUprightTakanohaBuild = (c: Builder, reach: number, count: 1 | 2 | 3): void => {
  const f = count === 1 ? ONE : count === 2 ? TWO : ROW;
  const across = count === 1 ? [0] : count === 2 ? [-TWO_APART, TWO_APART] : [-ROW_APART, 0, ROW_APART];
  const [foot, top] = featherEnds(f);
  const far = uprightReach(f, across[0]);
  const placing: Placing = { k: reach / far };
  const { ink, cut } = bookFeather(f, (WEIGHT.hair * far) / R);
  c.guideCircle(C0, reach);
  for (const dx of across) {
    const point = (x: number, y: number): V => onPage([x + dx, y], placing);
    c.guideLine(point(0, foot - f.end), point(0, top));
    for (const side of [-1, 1]) c.guideLine(point(side * f.half, foot), point(side * f.half, top));
    c.guideCircle(point(0, f.tip.at), f.tip.r * placing.k);
    for (const d of [0, ...f.downs]) c.guideCircle(point(0, f.quill.at + d), f.quill.r * placing.k);
    c.group(() => c.fill("hawk-feather", toPath(carve(upright(ink, dx), upright(cut, dx)), placing)));
  }
};

/** Rules the guides of a feather turned `deg` about the page's centre: its shaft, its two sides and the circles of its ends and down. */
const featherGuides = (c: Builder, f: BookFeather, deg: number, placing: Placing): void => {
  const [foot, top] = featherEnds(f);
  const along = (x: number, y: number): V => onPage(turned([x, y], deg), placing);
  c.guideLine(along(foot - f.end, 0), along(top, 0));
  for (const side of [-1, 1]) c.guideLine(along(foot, side * f.half), along(top, side * f.half));
  c.guideCircle(along(f.tip.at, 0), f.tip.r * placing.k);
  if (!f.foot) for (const d of [0, ...f.downs]) c.guideCircle(along(f.quill.at + d, 0), f.quill.r * placing.k);
};

/**
 * 石持違鷹 (frame 21, right r3c2), in hundredths of its disc's radius, from the crossing: each feather 94 wide with half-circle ends,
 * its tip 97 out and its quill end 90 out, the shaft running on to 97; three lines of down 6.5 apart; the shaft's lines 7 apart; two
 * bars of four chevrons 10 apart, their arms at half a right angle.
 */
const IN_DISC: BookFeather = { half: 47, tip: { at: 50, r: 47 }, quill: { at: -43, r: 47 }, downs: [6.5, 13, 19.5], shaft: 3.5, end: 7, bars: [[22, 32, 42, 52], [-52, -42, -32, -22]], slope: 1 };
/** The disc's radius: the unit is a hundredth of it. */
const DISC = 100;

/** Draws 石持ち違い鷹の羽: the solid disc, the crossed pair left white in it, the feathers' lines in ink. */
export const kokumochiChigaiTakanohaBuild = (c: Builder): void => {
  c.precision(3);
  const placing: Placing = { k: R / DISC };
  const { ink, cut, parting } = bookFeather(IN_DISC, (WEIGHT.hair * DISC) / R);
  const inFront = carve(turnAll(ink, 45), turnAll(cut, 45));
  const behind = carve(turnAll(ink, 135), [...turnAll(cut, 135), ...turnAll(parting, 45)]);
  c.guideCircle(C0, R);
  for (const deg of [45, 135]) featherGuides(c, IN_DISC, deg, placing);
  c.fill("hawk-feather", toPath([disc([0, 0], DISC), ...behind, ...inFront], placing), "evenodd");
};

/**
 * 三枚ちがひ鷹 (frame 21, right r1c4), in hundredths of the upright feather's half length, from the crossing: the feather 72 wide, its
 * ends arcs of 38, two lines of down 8 apart; the shaft's lines 9 apart; two bars of three chevrons, their arms rising 0.6 for each
 * unit out. The two feathers behind are the same feather 28 degrees from level, their shafts running 10 past their quill ends.
 */
const THREE: BookFeather = { half: 36, tip: { at: 62, r: 38 }, quill: { at: -62, r: 38 }, downs: [8, 16], shaft: 4.5, end: 0, bars: [[40, 48, 55], [-43, -35, -27]], slope: 0.6 };
const THREE_BEHIND: BookFeather = { ...THREE, end: 10 };
const THREE_LEAN = 28;
/** The crest's farthest points: the corners of the bars at the two rear feathers' shaft ends. */
const THREE_REACH = Math.hypot(THREE.tip.at + THREE.tip.r + THREE_BEHIND.end, THREE_BEHIND.shaft);

/** Draws 三枚違い鷹の羽 to reach `reach`: the feather whose tip is at the upper left at the back, the one whose tip is at the upper right over it, the upright one in front. */
export const threeCrossedHawkFeathersBuild = (c: Builder, reach: number): void => {
  const placing: Placing = { k: reach / THREE_REACH };
  const line = (WEIGHT.hair * THREE_REACH) / R;
  const order: [BookFeather, number][] = [[THREE_BEHIND, 180 - THREE_LEAN], [THREE_BEHIND, THREE_LEAN], [THREE, 90]];
  const made = order.map(([f, deg]) => ({ deg, f, ...bookFeather(f, line) }));
  c.guideCircle(C0, reach);
  made.forEach((feather, i) => {
    featherGuides(c, feather.f, feather.deg, placing);
    const over = made.slice(i + 1).flatMap((front) => turnAll(front.parting, front.deg));
    c.group(() => c.fill("hawk-feather", toPath(carve(turnAll(feather.ink, feather.deg), [...turnAll(feather.cut, feather.deg), ...over]), placing)));
  });
};

/**
 * 八ッたかの羽 (frame 21, right r1c3), in hundredths of the feathers' reach, from the middle: each feather 44 wide from its tip down
 * to 55 from the middle, then narrowing to 22 wide at 12 from the middle, inside the round middle; its tip an arc of 26; the shaft's lines 4 apart; three bars
 * of two chevrons 7 apart, their arms rising 0.55 for each unit out; the round middle 14.
 */
const EIGHT: BookFeather = { half: 22, tip: { at: 74, r: 26 }, quill: { at: 12, r: 22 }, foot: { from: 55, at: 12, half: 11 }, downs: [], shaft: 2, end: 0, bars: [[20, 27], [43, 50], [71, 78]], slope: 0.55 };
const EIGHT_HUB = 14;
/**
 * 丸に三枚たか (frame 21, right r2c3), in hundredths of the feathers' reach, from the middle: each feather 58 wide with half-circle
 * ends, standing on the round middle; the shaft's lines 5 apart; bars of two, three and two chevrons, their arms rising 0.5 for each
 * unit out; the round middle 14.5, the dot in it 3.5.
 */
const TRIO: BookFeather = { half: 29, tip: { at: 71, r: 29 }, quill: { at: 44, r: 29 }, downs: [], shaft: 2.5, end: 0, bars: [[21, 29], [46, 55, 64], [80, 88]], slope: 0.5 };
const TRIO_HUB = 14.5;
const TRIO_DOT = 3.5;
/** The feathers' reach from the middle: the unit is a hundredth of it. */
const SPREAD = 100;

/** Draws three or eight feathers growing from a round middle, their tips on `reach`. */
export const radialHawkFeathersBuild = (c: Builder, reach: number, count: 3 | 8): void => {
  const placing: Placing = { k: reach / SPREAD };
  const line = (WEIGHT.hair * SPREAD) / R;
  const f = count === 8 ? EIGHT : TRIO;
  const hub = count === 8 ? EIGHT_HUB : TRIO_HUB;
  const { ink, cut, parting } = bookFeather(f, line);
  const middle = disc([0, 0], hub + line);
  // Of the eight, the four on the upright and level lines lie in front; the four between them lie behind.
  const inFront = carve(ink, [...cut, middle]);
  const behind = carve(ink, [...cut, middle, ...turnAll(parting, 45), ...turnAll(parting, -45)]);
  c.guideCircle(C0, reach);
  c.guideCircle(C0, hub * placing.k);
  for (let i = 0; i < count; i += 1) {
    const deg = 90 - (i * 360) / count;
    featherGuides(c, f, deg, placing);
    c.group(() => c.fill("hawk-feather", toPath(turnAll(count === 8 && i % 2 === 1 ? behind : inFront, deg), placing)));
  }
  c.fill("hawk-feather", toPath(carve([disc([0, 0], hub)], count === 3 ? [disc([0, 0], TRIO_DOT)] : []), placing));
};
