import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { angleOf, arcTo, carveWhere, circleCircle, DEG, disc, inside, lineCircle, lineLine, mirrored, nearest, pieceEnd, pieceStart, reversedRun, rotated, seg, shortArc, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { longLast } from "./leafy.ts";
// The holly leaf, 柊, struck and ruled in its own frame: the centre at (0, 0), x to the right, y up, the layout circle at 100. Its
// proportions were measured from one leaf of the 1892 crest book's pair (伊呂波分新撰紋帳, frame 44, 丸にならび柊).

/** The white lines: the midrib and the white between the leaf and its stalk, and a vein's fork. */
const [LINE, FORK] = [2, 1.5];

/**
 * The right side's edge, from the tip down: four shallow bays, each an arc of a circle whose centre stands outside the leaf.
 * At its lower end each runs into a small circle, the hook, which turns the edge up into a spine like a small flame; the flame's
 * round back is another small circle, which crosses the hook at the spine's point and runs down into the next bay, or under
 * the last flame into the foot's round. `turn` is near where the bay meets its hook, `spine` near the point and `drop` near
 * where the back meets what comes next.
 */
const BAYS: { bay: Circle; hook: Circle; back: Circle; turn: V; spine: V; drop: V }[] = [
  { bay: { c: [34, 95], r: 35 }, hook: { c: [21, 67], r: 5 }, back: { c: [25, 63], r: 5 }, turn: [19, 63], spine: [26, 68], drop: [25, 58] },
  { bay: { c: [60, 57], r: 35 }, hook: { c: [35, 43], r: 9 }, back: { c: [38, 37], r: 8 }, turn: [30, 36], spine: [43, 44], drop: [38, 29] },
  { bay: { c: [78, 22], r: 40 }, hook: { c: [38, 17], r: 8 }, back: { c: [40, 10], r: 6 }, turn: [32, 12], spine: [45, 13], drop: [38, 4] },
  { bay: { c: [76, -13], r: 41 }, hook: { c: [38, -22], r: 8 }, back: { c: [40, -29], r: 6 }, turn: [32, -27], spine: [45, -26], drop: [43, -34] },
];

const FOOT: Circle = { c: [10, -38], r: 33 };

/** The side veins: each a white line along a circle of one width through the midrib at these heights, its centre this far from that point, so that it leaves the midrib rising and curves up, as far as an upright line. A short fork leaves each, ruled through two points this far from the same point. */
const VEINS = [40, 12, -16, -44];

const VEIN = { c: [-25, 54] as V, r: 60, end: 22, fork: [[10, 5], [22, 9]] as [V, V] };

/** The stalk: thin, under the leaf, between two upright lines, from a level line down to the room's edge. */
const STEM = { half: 4, top: -72, foot: -97 };

const within = (circ: Circle, p: V, grow = 0): boolean => vdist(circ.c, p) < circ.r + grow;

/** The endless line through two points, as a piece long enough to cross the whole crest. */
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 40, a[1] - (b[1] - a[1]) * 40], [a[0] + (b[0] - a[0]) * 40, a[1] + (b[1] - a[1]) * 40]);

/** How far a point stands to the left of the line from `a` to `b`. */
const leftOf = ([a, b]: [V, V], p: V): number => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / vdist(a, b);

/** The line `off` to the left of the line from `a` to `b`. */
const beside = ([a, b]: [V, V], off: number): Piece => {
  const n: V = [(-(b[1] - a[1]) * off) / vdist(a, b), ((b[0] - a[0]) * off) / vdist(a, b)];

  return ruled([a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]]);
};

/** Where a circle about a point right of the midrib crosses it, on the upper or the lower side. */
const onRib = (circ: Circle, up: boolean): V => [0, circ.c[1] + (up ? 1 : -1) * Math.sqrt(circ.r ** 2 - circ.c[0] ** 2)];

/** The right side's edge from the tip down to the foot on the midrib: each bay, its hook up to the spine, and at last the foot's round. */
const side = (): Piece[] => {
  const run: Piece[] = [];
  let at = onRib(BAYS[0].bay, false);
  for (const [i, { bay, hook, back, turn, spine, drop }] of BAYS.entries()) {
    const low = nearest(circleCircle(bay.c, bay.r, hook.c, hook.r), turn);
    const point = nearest(circleCircle(hook.c, hook.r, back.c, back.r), spine);
    const next = BAYS[i + 1]?.bay ?? FOOT;
    const down = nearest(circleCircle(back.c, back.r, next.c, next.r), drop);
    run.push(arcTo(bay, at, low, true), arcTo(hook, low, point, true), arcTo(back, point, down, false));
    at = down;
  }
  run.push(arcTo(FOOT, at, onRib(FOOT, false), false));

  return run;
};

/** The holly leaf's right half and its stalk in the leaf's own frame, kept inside the circle `room` when one is given. */
const leaf = (room?: Circle): { half: Piece[][]; stem: Piece[][] } => {
  const inRoom = (p: V): boolean => room === undefined || within(room, p);
  const walls = room === undefined ? [] : disc(room.c, room.r);
  const veins = VEINS.map((y) => ({ c: [VEIN.c[0], y + VEIN.c[1]] as V, fork: VEIN.fork.map(([dx, dy]): V => [dx, y + dy]) as [V, V] }));
  const veined = (p: V): boolean =>
    p[0] < VEIN.end &&
    veins.some(({ c, fork }) => p[1] < c[1] && ((vdist(c, p) > VEIN.r && vdist(c, p) < VEIN.r + LINE) || (vdist(c, p) > VEIN.r + LINE && Math.abs(leftOf(fork, p)) < FORK / 2)));
  const edge = side();
  const whole = [...edge, seg(pieceEnd(edge[edge.length - 1]), pieceStart(edge[0]))];
  const half = carveWhere(
    [
      ...edge,
      ...[LINE / 2, VEIN.end].map((x) => ruled([x, 0], [x, 10])),
      ...veins.flatMap(({ c, fork }) => [...disc(c, VEIN.r), ...disc(c, VEIN.r + LINE), beside(fork, FORK / 2), beside(fork, -FORK / 2)]),
      ...walls,
    ],
    (p) => inRoom(p) && p[0] > LINE / 2 && inside(whole, p) && !veined(p),
  );
  const stem = carveWhere(
    [...[-STEM.half, STEM.half].map((x) => ruled([x, 0], [x, 10])), ...[STEM.top, STEM.foot].map((y) => ruled([0, y], [10, y])), ...walls],
    (p) => inRoom(p) && Math.abs(p[0]) < STEM.half && p[1] < STEM.top && p[1] > STEM.foot,
  );

  return { half: longLast(half), stem };
};

/** The pair's leaves are drawn in the room's hundredths, each 47 from the axis and 2 under the centre. */
const PAIR = { k: 1, x: 47, y: -2 };

/**
 * Two holly leaves side by side, 並び柊, in the room inside a ring: each stands upright on its stalk, their inner spines all but
 * meeting on the axis, and the ring's room cuts the feet of their stalks. The right leaf is built in full: the half toward the
 * axis, the stalk, then the outer half; then the left leaf where it stands.
 */
export const narabiHiiragiBuild = (c: Builder, part: string, room: number): void => {
  const k = (room / 100) * PAIR.k;
  const at: V = [(PAIR.x * room) / 100, (PAIR.y * room) / 100];
  // The room's circle as each half of the leaf sees it: the outer half as it is, the inner half mirrored in the leaf's own axis.
  const wall = (side: 1 | -1): Circle => ({ c: [(-side * at[0]) / k, -at[1] / k], r: room / k });
  const outer = leaf(wall(1));
  const inner = leaf(wall(-1));
  const flip = (loops: Piece[][]): Piece[][] => loops.map((loop) => loop.map(mirrored));

  c.guideCircle(C0, room);
  for (const mirror of [false, true]) {
    const placing: Placing = { k, at: [mirror ? -at[0] : at[0], at[1]], mirror };
    c.fill(part, toPath(flip(inner.half), placing));
    c.fill(part, toPath(outer.stem, placing));
    c.fill(part, toPath(outer.half, placing));
  }
};

/** The embracing pair, 抱き柊, in its own frame: the right leaf, whose midrib is a white line along a circle about a grid point left of the axis. */
const RIB: Circle = { c: [-59, 3], r: 109 };

/**
 * The right leaf's outer edge, round from the tip on the axis: five shallow bays, each an arc of a large circle whose centre
 * stands outside the leaf, and after each a spine like a flame, made as the upright leaf's: a small circle hooks the edge up to
 * the point and another is the flame's round back. Then the round foot.
 */
const HUG_BAYS: { bay: Circle; hook: Circle; back: Circle; turn: V; spine: V; drop: V }[] = [
  { bay: { c: [45, 139], r: 62 }, hook: { c: [43, 82], r: 6 }, back: { c: [47, 81], r: 7 }, turn: [39, 78], spine: [45, 88], drop: [51, 75] },
  { bay: { c: [74, 76], r: 23 }, hook: { c: [68, 59], r: 6 }, back: { c: [71, 56], r: 7 }, turn: [63, 56], spine: [72, 63], drop: [75, 50] },
  { bay: { c: [97, 43], r: 23 }, hook: { c: [86, 30], r: 6 }, back: { c: [89, 26], r: 7 }, turn: [80, 29], spine: [92, 32], drop: [85, 20] },
  { bay: { c: [118, 0], r: 39 }, hook: { c: [87, -12], r: 6 }, back: { c: [88, -17], r: 7 }, turn: [81, -12], spine: [93, -12], drop: [84, -23] },
  { bay: { c: [111, -58], r: 44 }, hook: { c: [73, -55], r: 6 }, back: { c: [71, -59], r: 7 }, turn: [67, -54], spine: [78, -58], drop: [68, -65] },
];

const HUG_FOOT: Circle = { c: [30, -28], r: 58 };

/** The veins: white lines ruled from grid points by the midrib, out toward the spines and in toward the axis, each as long as the space between two circles about the midrib's centre. */
const HUG_VEINS: { out: [V, V]; in: [V, V] }[] = [
  { out: [[43, 42], [63, 48]], in: [[43, 42], [23, 50]] },
  { out: [[49, 19], [69, 25]], in: [[49, 19], [29, 27]] },
  { out: [[50, -6], [70, 0]], in: [[50, -6], [30, 2]] },
  { out: [[44, -33], [64, -27]], in: [[44, -33], [24, -25]] },
  { out: [[30, -60], [50, -54]], in: [[30, -60], [10, -52]] },
];

const VEIN_REACH = 20;

/**
 * The inner edge, down the axis: the white between the two leaves is a column of four hearts. Each heart's side is a line ruled
 * from its point on the axis to the far side of a small circle, its lobe, whose centre stands this far from the axis at these
 * heights; the lobe's arc runs under to the axis, where the two leaves' spines meet and the next heart begins.
 */
const HEARTS = [67, 32, -3, -38];

const HEART = { x: 6, r: 7 };

/** The stems cross under the leaves: each lies along a line ruled through two grid points, the left leaf's over the right's, cut at an upright line. */
const HUG_STEM: [V, V] = [[10, -84], [-33, -97]];
const [HUG_STEM_WIDTH, HUG_STEM_END] = [5, 22];

/** The right leaf of the embracing pair. */
const hugLeaf = (): Piece[][] => {
  const run: Piece[] = [];
  const top = onRib(HUG_BAYS[0].bay, false);
  let at = top;
  HUG_BAYS.forEach(({ bay, hook, back, turn, spine, drop }, i) => {
    const next = HUG_BAYS[i + 1]?.bay ?? HUG_FOOT;
    const low = nearest(circleCircle(bay.c, bay.r, hook.c, hook.r), turn);
    const point = nearest(circleCircle(hook.c, hook.r, back.c, back.r), spine);
    const down = nearest(circleCircle(back.c, back.r, next.c, next.r), drop);
    run.push(arcTo(bay, at, low, true), arcTo(hook, low, point, true), arcTo(back, point, down, false));
    at = down;
  });
  const foot = nearest(lineCircle([LINE / 2, 0], [LINE / 2, 10], HUG_FOOT.c, HUG_FOOT.r), [0, -90]);
  run.push(arcTo(HUG_FOOT, at, foot, false));
  const inner: Piece[] = [];
  const sides: [V, V][] = [];
  at = top;
  HEARTS.forEach((y, i) => {
    const lobe: Circle = { c: [HEART.x, y], r: HEART.r };
    const side: [V, V] = [at, [HEART.x + HEART.r, y]];
    const on = nearest(lineCircle(side[0], side[1], lobe.c, lobe.r), at);
    const last = i === HEARTS.length - 1;
    const end: V = last ? nearest(lineCircle([LINE / 2, 0], [LINE / 2, 10], lobe.c, lobe.r), [0, y - HEART.r]) : [0, y - Math.sqrt(HEART.r ** 2 - HEART.x ** 2)];
    inner.push(seg(at, on), arcTo(lobe, on, end, false));
    sides.push(side);
    at = end;
  });
  const whole = [...run, seg(foot, at), ...reversedRun(inner)];
  const far = (p: V): number => vdist(RIB.c, p);
  const veins = HUG_VEINS.flatMap((vein) => [vein.out, vein.in]);
  const veined = (p: V): boolean =>
    HUG_VEINS.some(
      (vein) =>
        (Math.abs(leftOf(vein.out, p)) < FORK / 2 && far(p) > RIB.r && far(p) < RIB.r + LINE / 2 + VEIN_REACH && p[0] > 0) ||
        (Math.abs(leftOf(vein.in, p)) < FORK / 2 && far(p) < RIB.r && far(p) > RIB.r - LINE / 2 - VEIN_REACH && p[0] > 0),
    );

  return carveWhere(
    [
      ...run,
      ruled([LINE / 2, 0], [LINE / 2, 10]),
      ...sides.map(([a, b]) => ruled(a, b)),
      ...HEARTS.flatMap((y) => disc([HEART.x, y], HEART.r)),
      ...[RIB.r - LINE / 2 - VEIN_REACH, RIB.r - LINE / 2, RIB.r + LINE / 2, RIB.r + LINE / 2 + VEIN_REACH].flatMap((r) => disc(RIB.c, r)),
      ...veins.flatMap((line) => [beside(line, FORK / 2), beside(line, -FORK / 2)]),
    ],
    (p) => inside(whole, p) && Math.abs(far(p) - RIB.r) > LINE / 2 && !veined(p),
  );
};

/** The two stems' ends under the leaves, crossed, the left leaf's over the right's: each starts inside its own leaf's foot, at the end of the midrib, with a white line between it and the other leaf. */
const hugStems = (): Piece[][] => {
  const over: [V, V] = [[-HUG_STEM[0][0], HUG_STEM[0][1]], [-HUG_STEM[1][0], HUG_STEM[1][1]]];
  const right = HUG_FOOT;
  const left: Circle = { c: [-HUG_FOOT.c[0], HUG_FOOT.c[1]], r: HUG_FOOT.r };
  const half = HUG_STEM_WIDTH / 2;

  return carveWhere(
    [
      ...[over, HUG_STEM].flatMap((line) => [beside(line, half), beside(line, -half)]),
      beside(over, half + LINE),
      beside(over, -half - LINE),
      ...[-HUG_STEM_END, HUG_STEM_END].map((x) => ruled([x, 0], [x, 10])),
      ...[left, right].flatMap((circ) => disc(circ.c, circ.r + LINE)),
    ],
    (p) => {
      if (Math.abs(p[0]) > HUG_STEM_END || p[1] > -60) return false;
      const on = Math.abs(leftOf(over, p));
      if (on < half) return !within(right, p, LINE);

      return Math.abs(leftOf(HUG_STEM, p)) < half && on > half + LINE && !within(left, p, LINE);
    },
  );
};

/**
 * Two holly leaves that embrace, 抱き柊: each leaf curves from the tip on the axis round to the foot, its spines on the outside,
 * the white between them a column of four hearts, and the two stems crossed under them. The right leaf is built first, then
 * the left where it stands, then the stems.
 */
export const dakiHiiragiBuild = (c: Builder, part: string, reach: number): void => {
  const k = reach / 100;
  const one = longLast(hugLeaf());
  const flip = (loops: Piece[][]): Piece[][] => loops.map((loop) => loop.map(mirrored));

  c.guideCircle(C0, reach);
  c.fill(part, toPath(one, { k }));
  c.fill(part, toPath(flip(one), { k }));
  c.fill(part, toPath(hugStems(), { k }));
};

/**
 * The three holly leaves and three swords, 三つ剣柊, in their own frame, the layout circle at 115: the upright leaf, from the
 * white ring about the disc to its tip, and the sword to its right. Six lines through the centre part the leaves from the
 * swords, each a white line.
 */
const KEN = { rim: 115, disc: 16, room: 18, side: 40, swordCorner: 97, swordTip: 112 };

/**
 * The upright leaf's right edge from the tip down: the tip's round back, then three spines, each a small round bay, a hook
 * that climbs from it to the point, and a round back from the point down to the next bay. The last back runs into the line
 * that parts the leaf from the sword.
 */
const KEN_TIP: Circle = { c: [-2, 90], r: 12 };

const KEN_SPINES: { bay: Circle; hook: Circle; back: Circle; enter: V; leave: V; point: V }[] = [
  { bay: { c: [14, 93], r: 5 }, hook: { c: [-68, 114], r: 89 }, back: { c: [7, 86], r: 21 }, enter: [10, 90], leave: [18, 90], point: [22, 101] },
  { bay: { c: [27, 72], r: 6 }, hook: { c: [-39, 94], r: 75 }, back: { c: [16, 71], r: 23 }, enter: [27, 78], leave: [33, 70], point: [36, 82] },
  { bay: { c: [31, 48], r: 6 }, hook: { c: [2, 88], r: 55 }, back: { c: [35, 44], r: 9 }, enter: [28, 53], leave: [36, 43], point: [42, 50] },
];

/** The veins: white lines ruled from the midrib through a grid point, each as long as a circle about its start; a fork is ruled from each to a circle about where it leaves the vein. */
const KEN_VEINS: { line: [V, V]; fork: [V, V] }[] = [
  { line: [[0, 28], [15, 44]], fork: [[8, 37], [21, 36]] },
  { line: [[0, 52], [14, 69]], fork: [[5, 58], [19, 61]] },
  { line: [[0, 72], [8, 83]], fork: [[2, 75], [16, 79]] },
];

/** How far along the line from `a` toward `b` a point stands. */
const ahead = ([a, b]: [V, V], p: V): number => ((b[0] - a[0]) * (p[0] - a[0]) + (b[1] - a[1]) * (p[1] - a[1])) / vdist(a, b);

/** The line through the centre at a clockwise angle from upright. */
const spoke = (clock: number): [V, V] => [[0, 0], [10 * Math.sin(clock * DEG), 10 * Math.cos(clock * DEG)]];

/** The right half of the upright leaf, the white midrib on the axis, its veins taken out. */
const kenLeafHalf = (): Region[] => {
  const room: Circle = { c: [0, 0], r: KEN.room };
  const side = spoke(KEN.side);
  const base = beside(side, LINE / 2);
  const run: Piece[] = [];
  let at: V = [0, KEN_TIP.c[1] + Math.sqrt(KEN_TIP.r ** 2 - KEN_TIP.c[0] ** 2)];
  let back = KEN_TIP;
  for (const { bay, hook, back: next, enter, leave, point } of KEN_SPINES) {
    const into = nearest(circleCircle(back.c, back.r, bay.c, bay.r), enter);
    const out = nearest(circleCircle(bay.c, bay.r, hook.c, hook.r), leave);
    const tip = nearest(circleCircle(hook.c, hook.r, next.c, next.r), point);
    run.push(shortArc(back, at, into), arcTo(bay, into, out, true), shortArc(hook, out, tip));
    [at, back] = [tip, next];
  }
  const foot = nearest(lineCircle(pieceStart(base), pieceEnd(base), back.c, back.r), [30, 36]);
  const inRoom = nearest(lineCircle(pieceStart(base), pieceEnd(base), room.c, room.r), [12, 13]);
  run.push(shortArc(back, at, foot), seg(foot, inRoom), shortArc(room, inRoom, [0, KEN.room]), seg([0, KEN.room], pieceStart(run[0])));
  const strokes = KEN_VEINS.flatMap(({ line, fork }): [V, V][] => [line, [lineLine(fork[0], fork[1], line[0], line[1]), fork[1]]]);
  const veined = (p: V): boolean => strokes.some((s) => Math.abs(leftOf(s, p)) < FORK / 2 && ahead(s, p) > 0 && vdist(s[0], p) < vdist(s[0], s[1]));

  return carveWhere(
    [...run, ruled([LINE / 2, 0], [LINE / 2, 10]), ...strokes.flatMap((s) => [beside(s, FORK / 2), beside(s, -FORK / 2), ...disc(s[0], vdist(s[0], s[1]))])],
    (p) => inside(run, p) && p[0] > LINE / 2 && vdist([0, 0], p) > KEN.room && !veined(p),
  );
};

/**
 * The sword to the right of the upright leaf, between the lines through the centre at 40 and 80 degrees: its point is ruled
 * from a circle of 97 on each side line to a circle of 112 on its own axis. It lies behind the last spine of each leaf beside
 * it, with a white line about the spine.
 */
const kenSword = (): Region[] => {
  const axis = 60;
  const [lo, hi] = [spoke(KEN.side), spoke(120 - KEN.side)];
  const along = (clock: number, r: number): V => [r * Math.sin(clock * DEG), r * Math.cos(clock * DEG)];
  const tip = along(axis, KEN.swordTip);
  const [a, b] = [along(KEN.side, KEN.swordCorner), along(120 - KEN.side, KEN.swordCorner)];
  const { hook, back } = KEN_SPINES[KEN_SPINES.length - 1];
  // The last spine of the upright leaf's right half, and of the next leaf's left half where that leaf stands.
  const next = (circ: Circle): Circle => {
    const [x, y] = [-circ.c[0], circ.c[1]];
    const t = 120 * DEG;

    return { c: [x * Math.cos(t) + y * Math.sin(t), -x * Math.sin(t) + y * Math.cos(t)], r: circ.r };
  };
  // A spine's ink is inside its back and outside its hook; the white about it is that, grown.
  const spines = [[hook, back], [next(hook), next(back)]].map(([h, k]) => [{ c: h.c, r: h.r - LINE }, { c: k.c, r: k.r + LINE }]);
  const covered = (p: V): boolean => spines.some(([h, k]) => !within(h, p) && within(k, p));

  return carveWhere(
    [beside(lo, -LINE / 2), beside(hi, LINE / 2), ruled(a, tip), ruled(tip, b), ...disc([0, 0], KEN.room), ...spines.flat().flatMap((circ) => disc(circ.c, circ.r))],
    (p) => leftOf(lo, p) < -LINE / 2 && leftOf(hi, p) > LINE / 2 && vdist([0, 0], p) > KEN.room && leftOf([a, tip], p) < 0 && leftOf([tip, b], p) < 0 && p[0] > 0 && !covered(p),
  );
};

/**
 * Three holly leaves with three swords between them, 三つ剣柊: each leaf stands on the white ring about the disc, a third of a
 * turn apart, and a sword points out between each two. The upright leaf is built first, its right half then its left, then
 * the others where they stand, clockwise; then the swords, clockwise from the upper right; then the disc.
 */
export const mitsuKenHiiragiBuild = (c: Builder, part: string, reach: number): void => {
  const k = reach / KEN.rim;
  const half = longLast(kenLeafHalf());
  const flip = (loops: Region[]): Region[] => loops.map((loop) => loop.map(mirrored));
  const sword = kenSword();

  c.guideCircle(C0, reach);
  for (const turn of [0, 120, 240]) {
    c.fill(part, toPath(half, { k, turn }));
    c.fill(part, toPath(flip(half), { k, turn }));
  }
  for (const turn of [0, 120, 240]) c.fill("sword", toPath(sword, { k, turn }));
  c.fill(part, toPath([disc([0, 0], KEN.disc)], { k }));
};

/**
 * The crossed pair's leaf, 違い柊, in its own frame, the two leaves crossing at its centre: the right edge from the tip down. The
 * tip's back is one circle about a point left of the midrib. Then four spines like flames, each a small round bay, a hook along
 * a large circle that climbs from the bay to the point, and a round back from the point down to the next bay; the last back is
 * the foot, one large circle about a point across the midrib, which narrows the leaf to its stalk's width at an upright line and
 * a level line closes it there. `enter`, `leave` and `point` are near where the edge enters a bay,
 * leaves it and turns at the point.
 */
const CROSS_TIP: Circle = { c: [-28, 59], r: 41 };

const CROSS_FOOT: Circle = { c: [-14, -17], r: 60 };

const CROSS_SPINES: { bay: Circle; hook: Circle; back: Circle; enter: V; leave: V; point: V }[] = [
  { bay: { c: [17, 59], r: 5 }, hook: { c: [-13, 81], r: 42 }, back: { c: [9, 57], r: 25 }, enter: [13, 62], leave: [21, 57], point: [28, 73] },
  { bay: { c: [26, 33], r: 5 }, hook: { c: [0, 55], r: 39 }, back: { c: [16, 32], r: 26 }, enter: [22, 36], leave: [30, 31], point: [38, 46] },
  { bay: { c: [33, 7], r: 5 }, hook: { c: [5, 30], r: 41 }, back: { c: [23, 5], r: 25 }, enter: [29, 10], leave: [37, 5], point: [44, 18] },
  { bay: { c: [36, -21], r: 5 }, hook: { c: [6, -1], r: 41 }, back: CROSS_FOOT, enter: [32, -18], leave: [40, -23], point: [46, -10] },
];

/** The veins: white lines ruled from the midrib through a grid point in the spine's root, each as long as a circle about its start. */
const CROSS_VEINS: [V, V][] = [
  [[0, 56], [8, 68]],
  [[0, 30], [20, 46]],
  [[0, 6], [27, 22]],
  [[0, -20], [32, -6]],
  [[0, -46], [34, -30]],
  [[0, -62], [20, -50]],
];

/** The stalk: between two upright lines, from a level line under the foot down to the room's edge. */
const CROSS_STEM = { half: 4, top: -76, foot: -110 };

/** The crossed pair's leaves are drawn 1.1 times the room's hundredths, each turned 49 degrees from upright, crossing on the axis 4 under the centre. */
const CROSS = { k: 1.1, turn: 49, y: -4 };

/** The crossed pair's leaf's right edge, from the tip down to the foot on the midrib. */
const crossEdge = (): Piece[] => {
  const run: Piece[] = [];
  let at: V = [0, CROSS_TIP.c[1] + Math.sqrt(CROSS_TIP.r ** 2 - CROSS_TIP.c[0] ** 2)];
  let back = CROSS_TIP;
  for (const { bay, hook, back: next, enter, leave, point } of CROSS_SPINES) {
    const into = nearest(circleCircle(back.c, back.r, bay.c, bay.r), enter);
    const out = nearest(circleCircle(bay.c, bay.r, hook.c, hook.r), leave);
    const tip = nearest(circleCircle(hook.c, hook.r, next.c, next.r), point);
    run.push(shortArc(back, at, into), arcTo(bay, into, out, true), shortArc(hook, out, tip));
    [at, back] = [tip, next];
  }
  const h = CROSS_STEM.half;
  const narrow: V = [h, CROSS_FOOT.c[1] - Math.sqrt(CROSS_FOOT.r ** 2 - (h - CROSS_FOOT.c[0]) ** 2)];
  run.push(shortArc(back, at, narrow), seg(narrow, [0, narrow[1]]));

  return run;
};

/** A leaf over another: the outlines of the white about it, and where it and that white cover. */
interface Over {
  outlines: Piece[];
  covered: (p: V) => boolean;
}

/** How far a point stands from a piece of an outline. */
const away = (piece: Piece, p: V): number => {
  if (piece.t === "L") {
    const [a, b] = [piece.a, piece.b];
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / vdist(a, b) ** 2));

    return vdist(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
  }
  const span = piece.a1 - piece.a0;
  const turn = ((((angleOf(piece.c, p) - piece.a0) * Math.sign(span)) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

  return turn <= Math.abs(span) ? Math.abs(vdist(piece.c, p) - piece.r) : Math.min(vdist(p, pieceStart(piece)), vdist(p, pieceEnd(piece)));
};

/**
 * The whole crossed leaf as the leaf beneath it sees it, its frame `turn` degrees counter-clockwise from that leaf's: its two
 * halves and its stalk, and a white line about them, bounded by circles and lines offset from its edge and by small circles about
 * the points where its pieces meet.
 */
const overLeaf = (turn: number): Over => {
  const edge = crossEdge();
  const whole = [...edge, seg(pieceEnd(edge[edge.length - 1]), pieceStart(edge[0]))];
  const { half: h, top, foot } = CROSS_STEM;
  const stalk = [seg([-h, top], [h, top]), seg([h, top], [h, foot]), seg([h, foot], [-h, foot]), seg([-h, foot], [-h, top])];
  const rim = [...edge, ...edge.map(mirrored), ...stalk];
  const offsets = rim.flatMap((piece): Piece[] => (piece.t === "A" ? [...disc(piece.c, piece.r + LINE), ...disc(piece.c, piece.r - LINE)] : [beside([piece.a, piece.b], LINE), beside([piece.a, piece.b], -LINE)]));
  const ends = new Map(rim.flatMap((piece) => [pieceStart(piece), pieceEnd(piece)]).map((p): [string, V] => [p.map((v) => v.toFixed(6)).join(), p]));
  const points = [...ends.values()].flatMap((p) => disc(p, LINE));
  const a = turn * DEG;
  const into = (p: V): V => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];

  return {
    outlines: [...offsets, ...points].map((piece) => rotated(piece, -a)),
    covered: (p) => {
      const q = into(p);
      const on = inside(whole, [Math.abs(q[0]), q[1]]) || (Math.abs(q[0]) < h && q[1] < top && q[1] > foot);

      return on || rim.some((piece) => away(piece, q) < LINE);
    },
  };
};

/** The crossed leaf's right half and its stalk in its own frame, kept inside the circle `room`, and out of what a leaf `over` it covers. */
const crossLeaf = (room: Circle, over?: Over): { half: Piece[][]; stem: Piece[][] } => {
  const walls = [...disc(room.c, room.r), ...(over?.outlines ?? [])];
  const open = (p: V): boolean => within(room, p) && (over === undefined || !over.covered(p));
  const reach = (s: [V, V], p: V): number => ((s[1][0] - s[0][0]) * (p[0] - s[0][0]) + (s[1][1] - s[0][1]) * (p[1] - s[0][1])) / vdist(s[0], s[1]);
  const veined = (p: V): boolean => CROSS_VEINS.some((s) => Math.abs(leftOf(s, p)) < FORK / 2 && reach(s, p) > 0 && vdist(s[0], p) < vdist(s[0], s[1]));
  const edge = crossEdge();
  const whole = [...edge, seg(pieceEnd(edge[edge.length - 1]), pieceStart(edge[0]))];
  const half = carveWhere(
    [...edge, ruled([LINE / 2, 0], [LINE / 2, 10]), ...CROSS_VEINS.flatMap((s) => [beside(s, FORK / 2), beside(s, -FORK / 2), ...disc(s[0], vdist(s[0], s[1]))]), ...walls],
    (p) => open(p) && p[0] > LINE / 2 && inside(whole, p) && !veined(p),
  );
  const { half: h, top, foot } = CROSS_STEM;
  const stem = carveWhere(
    [...[-h, h].map((x) => ruled([x, 0], [x, 10])), ...[top, foot].map((y) => ruled([0, y], [10, y])), ...walls],
    (p) => open(p) && Math.abs(p[0]) < h && p[1] < top && p[1] > foot,
  );

  return { half: longLast(half), stem };
};

/**
 * Two holly leaves crossed, 違い柊, in the room inside a ring: each turned 49 degrees from upright, the one whose tip is on the
 * right over the other, with a white line about it, their stalks running on to the room's edge. The leaf on top is built first,
 * its left half, its stalk, then its right half; then the leaf beneath where it stands.
 */
export const chigaiHiiragiBuild = (c: Builder, part: string, room: number): void => {
  const k = (room / 100) * CROSS.k;
  const at: V = [0, (CROSS.y * room) / 100];
  const a = CROSS.turn * DEG;
  // The room's circle in the leaf's frame, turned clockwise from upright, and as the half built mirrored sees it.
  const centre: V = [(at[1] * Math.sin(a)) / k, (-at[1] * Math.cos(a)) / k];
  const wall = (side: 1 | -1): Circle => ({ c: [side * centre[0], centre[1]], r: room / k });
  // The leaf beneath is the mirror of the one on top, so the top leaf's frame is turned twice the angle from its own, mirrored.
  const over = overLeaf(2 * CROSS.turn);
  const flipped: Over = { outlines: over.outlines.map(mirrored), covered: (p) => over.covered([-p[0], p[1]]) };
  const leaves: { outer: ReturnType<typeof crossLeaf>; inner: ReturnType<typeof crossLeaf>; placing: Placing }[] = [
    { outer: crossLeaf(wall(1)), inner: crossLeaf(wall(-1)), placing: { k, at, turn: CROSS.turn } },
    { outer: crossLeaf(wall(1), flipped), inner: crossLeaf(wall(-1), over), placing: { k, at, turn: -CROSS.turn, mirror: true } },
  ];
  const flip = (loops: Piece[][]): Piece[][] => loops.map((loop) => loop.map(mirrored));

  c.guideCircle(C0, room);
  for (const { outer, inner, placing } of leaves) {
    c.fill(part, toPath(flip(inner.half), placing));
    c.fill(part, toPath(outer.stem, placing));
    c.fill(part, toPath(outer.half, placing));
  }
};
