// The holly leaf, 柊, struck and ruled in its own frame: the centre at (0, 0), x to the right, y up, the layout circle at 100. Its
// proportions were measured from one leaf of the 1892 crest book's pair (伊呂波分新撰紋帳, frame 44, 丸にならび柊).
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carveWhere, circleCircle, disc, inside, lineCircle, lineLine, mirrored, nearest, pieceEnd, pieceStart, reversedRun, seg, shortArc, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { longLast } from "./leafy.ts";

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
 * The holly tomoe, 柊巴, in its own frame, the layout circle at 107: the right leaf, whose base is at the disc in the middle and
 * whose tip is at the top. Its midrib winds down from the disc, round, and up to the tip; a white separator runs from the disc
 * to the rim between it and the leaf before it, carrying a heart and two drops; its outer edge is a round tip and five spines.
 */
const TOMOE = { rim: 107, disc: 12, room: 14, ring: 60 };
/** The separator: a long round from the disc to the heart, and a short one from the heart to the rim. */
const SEP = { low: { c: [-4, 52] as V, r: 52 }, up: { c: [13, 71] as V, r: 32 } };
/** The midrib: a round from the disc, and a larger one that touches it, up to the tip. */
const MIDRIB = { low: { c: [36, -7] as V, r: 27 }, up: { c: [-24, 25] as V, r: 95 } };
/** The tip's round back, from the separator to the first spine. */
const TIP: Circle = { c: [42, 57], r: 35 };
/** The spines, clockwise from the top, each built as the one drawn at the top: a round back that touches a circle of 102 at the point, and a small hook under the point. */
const SPINES = [58, 76, 94, 112, 130];
const SPINE = { back: { c: [0, 73] as V, r: 29 }, hook: { c: [-8, 98] as V, r: 9 }, notch: [-2, 91] as V, point: [0, 102] as V };
/** The heart on the separator: two round lobes at its foot, each crossing a large circle that is one side of its point; the sides are cut at the level line through the lobes' centres. */
const BUD_HEART = { lobes: [{ c: [42, 51] as V, r: 6 }, { c: [52, 51] as V, r: 6 }], sides: [{ c: [60, 51] as V, r: 23 }, { c: [34, 51] as V, r: 23 }], level: 51 };
/** The two drops under the separator, each a round end and the lens two circles share. */
const DROPS = [
  { end: { c: [49, 27] as V, r: 5 }, lens: [{ c: [64, 35] as V, r: 20 }, { c: [32, 33] as V, r: 20 }] },
  { end: { c: [38, 7] as V, r: 5 }, lens: [{ c: [52, 13] as V, r: 17 }, { c: [26, 16] as V, r: 17 }] },
];
/** The veins: white lines ruled through two grid points from the midrib out to a circle about the midrib's centre, through the second point; a fork leaves each, ruled from the vein to a circle through its own second point. */
type Vein = { rib: "low" | "up"; line: [V, V]; forks: [V, V][] };
const TOMOE_VEINS: Vein[] = [
  { rib: "up", line: [[70, 29], [85, 35]], forks: [[[75, 31], [76, 38]]] },
  { rib: "up", line: [[70, 13], [81, 17]], forks: [[[76, 15], [81, 25]]] },
  { rib: "up", line: [[67, -12], [79, -10]], forks: [[[69, -11], [81, 2]]] },
  { rib: "up", line: [[63, 63], [54, 68]], forks: [] },
  { rib: "up", line: [[70, 29], [60, 35]], forks: [[[66, 32], [64, 40]]] },
  { rib: "up", line: [[70, 12], [55, 20]], forks: [[[64, 15], [62, 25]]] },
  { rib: "low", line: [[55, -27], [76, -28]], forks: [[[61, -28], [69, -21]], [[63, -28], [73, -36]]] },
  { rib: "low", line: [[41, -34], [44, -54]], forks: [[[42, -40], [57, -51]]] },
  { rib: "low", line: [[21, -29], [23, -45]], forks: [[[22, -37], [33, -48]]] },
  { rib: "low", line: [[58, -20], [50, -1]], forks: [] },
  { rib: "low", line: [[40, -33], [43, -7]], forks: [[[42, -22], [48, -12]]] },
  { rib: "low", line: [[20, -24], [28, 0]], forks: [[[24, -18], [35, -6]]] },
];

/** A point of the pattern drawn at the top of the crest, turned clockwise about the centre. */
const round = ([x, y]: V, clock: number): V => [x * Math.cos(clock * DEG) + y * Math.sin(clock * DEG), -x * Math.sin(clock * DEG) + y * Math.cos(clock * DEG)];
const turn = (circ: Circle, clock: number): Circle => ({ c: round(circ.c, clock), r: circ.r });
const grow = (circ: Circle, d: number): Circle => ({ c: circ.c, r: circ.r + d });
const meet = (a: Circle, b: Circle, hint: V): V => nearest(circleCircle(a.c, a.r, b.c, b.r), hint);
/** How far along the line from `a` toward `b` a point stands. */
const ahead = ([a, b]: [V, V], p: V): number => ((b[0] - a[0]) * (p[0] - a[0]) + (b[1] - a[1]) * (p[1] - a[1])) / vdist(a, b);
const O: V = [0, 0];

/** Whether a point is in the heart or a drop, grown by `d`, at the separator turned clockwise by `clock`. */
const budded = (p: V, d: number, clock: number): boolean => {
  const q = round(p, -clock);
  const inHeart = BUD_HEART.lobes.some((l) => within(l, q, d)) || (q[1] > BUD_HEART.level && BUD_HEART.sides.every((l) => within(l, q, d)));

  return inHeart || DROPS.some((drop) => within(drop.end, q, d) || drop.lens.every((l) => within(l, q, d)));
};
const budCircles = (d: number, clock: number): Piece[] => [
  ruled(round([0, BUD_HEART.level], clock), round([10, BUD_HEART.level], clock)),
  ...[...BUD_HEART.lobes, ...BUD_HEART.sides, ...DROPS.flatMap((drop) => [drop.end, ...drop.lens])].flatMap((circ) => disc(round(circ.c, clock), circ.r + d)),
];

/** The right leaf: its ink, with the midrib, the veins and the white about the buds taken out; and the buds' own ink. */
const tomoeLeaf = (): { leaf: Region[]; buds: Region[] } => {
  const room: Circle = { c: O, r: TOMOE.room };
  const ring: Circle = { c: O, r: TOMOE.ring };
  const [lowB, upB] = [grow(SEP.low, LINE / 2), grow(SEP.up, LINE / 2)];
  const [lowC, upC] = [turn(grow(SEP.low, -LINE / 2), 120), turn(grow(SEP.up, -LINE / 2), 120)];
  const backs = SPINES.map((clock) => turn(SPINE.back, clock));
  const hooks = SPINES.map((clock) => turn(SPINE.hook, clock));
  const s0 = meet(room, lowB, [14, 6]);
  const j = meet(lowB, ring, [49, 35]);
  const k = meet(upB, ring, [39, 46]);
  const t = meet(upB, TIP, [40, 90]);
  const run: Piece[] = [shortArc(lowB, s0, j), shortArc(ring, j, k), shortArc(upB, k, t)];
  let at = t;
  let back = TIP;
  SPINES.forEach((clock, i) => {
    const notch = meet(back, hooks[i], round(SPINE.notch, clock));
    run.push(shortArc(back, at, notch));
    const last = i === SPINES.length - 1;
    back = last ? upC : backs[i];
    at = meet(hooks[i], back, round(SPINE.point, clock));
    run.push(shortArc(hooks[i], notch, at));
  });
  const k2 = meet(upC, ring, round([37, 47], 120));
  const j2 = meet(lowC, ring, round([47, 37], 120));
  const s2 = meet(lowC, room, round([14, 5], 120));
  run.push(shortArc(upC, at, k2), shortArc(ring, k2, j2), shortArc(lowC, j2, s2), shortArc(room, s2, s0));

  const axis: [V, V] = [MIDRIB.up.c, MIDRIB.low.c];
  const below = (p: V): boolean => leftOf(axis, p) > 0 === leftOf(axis, [36, -40]) > 0;
  const ribbed = (p: V): boolean => (below(p) ? Math.abs(vdist(MIDRIB.low.c, p) - MIDRIB.low.r) < LINE / 2 : Math.abs(vdist(MIDRIB.up.c, p) - MIDRIB.up.r) < LINE / 2);
  const strokes = TOMOE_VEINS.flatMap(({ rib, line, forks }) => {
    const m = MIDRIB[rib];
    const from = nearest(lineCircle(line[0], line[1], m.c, m.r), line[0]);
    const main: [V, V] = [from, line[1]];

    return [main, ...forks.map(([a, b]): [V, V] => [lineLine(a, b, main[0], main[1]), b])];
  });
  const veined = (p: V): boolean => strokes.some((s) => Math.abs(leftOf(s, p)) < FORK / 2 && ahead(s, p) > 0 && vdist(s[0], p) < vdist(s[0], s[1]));

  const leaf = carveWhere(
    [
      ...run,
      ...budCircles(LINE / 2, 0),
      ...budCircles(LINE / 2, 120),
      ruled(axis[0], axis[1]),
      ...[-1, 1].flatMap((s) => [...disc(MIDRIB.low.c, MIDRIB.low.r + (s * LINE) / 2), ...disc(MIDRIB.up.c, MIDRIB.up.r + (s * LINE) / 2)]),
      ...strokes.flatMap((s) => [beside(s, FORK / 2), beside(s, -FORK / 2), ...disc(s[0], vdist(s[0], s[1]))]),
    ],
    (p) => inside(run, p) && !budded(p, LINE / 2, 0) && !budded(p, LINE / 2, 120) && !ribbed(p) && !veined(p),
  );
  const buds = carveWhere(budCircles(-LINE / 2, 0), (p) => budded(p, -LINE / 2, 0));

  return { leaf: longLast(leaf), buds };
};

/**
 * Three holly leaves in a tomoe, 柊巴: each leaf rises from the small disc in the middle, winds round, and ends at the top of the
 * separator before the next, a third of a turn on. The top leaf is built first, then the others where they stand, clockwise,
 * then the disc.
 */
export const hiiragiTomoeBuild = (c: Builder, part: string, reach: number): void => {
  const k = reach / TOMOE.rim;
  const { leaf, buds } = tomoeLeaf();

  c.guideCircle(C0, reach);
  for (const t of [240, 0, 120]) {
    c.fill(part, toPath(leaf, { k, turn: t }));
    c.fill(part, toPath(buds, { k, turn: t }));
  }
  c.fill(part, toPath([disc(O, TOMOE.disc)], { k }));
};
