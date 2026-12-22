// 丸にちがひ柊, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 44, right page, third row, second column
// from the right). The leaf stands in its own frame: the centre at (0, 0), x to the right, y up, the layout circle at 100.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, angleOf, arcTo, bandEdge, carveWhere, circleCircle, disc, inside, mirrored, nearest, pieceEnd, pieceStart, rotated, seg, shortArc, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, V } from "../../construct/compass.ts";
import { PAPER } from "../library/part.ts";
import { longLast } from "./leafy.ts";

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
 * the points where its pieces meet. `line` is the white line's width in the leaf's frame.
 */
const overLeaf = (turn: number, line: number): Over => {
  const edge = crossEdge();
  const whole = [...edge, seg(pieceEnd(edge[edge.length - 1]), pieceStart(edge[0]))];
  const { half: h, top, foot } = CROSS_STEM;
  const stalk = [seg([-h, top], [h, top]), seg([h, top], [h, foot]), seg([h, foot], [-h, foot]), seg([-h, foot], [-h, top])];
  const rim = [...edge, ...edge.map(mirrored), ...stalk];
  const offsets = rim.flatMap((piece): Piece[] => (piece.t === "A" ? [...disc(piece.c, piece.r + line), ...disc(piece.c, piece.r - line)] : [beside([piece.a, piece.b], line), beside([piece.a, piece.b], -line)]));
  const ends = new Map(rim.flatMap((piece) => [pieceStart(piece), pieceEnd(piece)]).map((p): [string, V] => [p.map((v) => v.toFixed(6)).join(), p]));
  const points = [...ends.values()].flatMap((p) => disc(p, line));
  const a = turn * DEG;
  const into = (p: V): V => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];

  return {
    outlines: [...offsets, ...points].map((piece) => rotated(piece, -a)),
    covered: (p) => {
      const q = into(p);
      const on = inside(whole, [Math.abs(q[0]), q[1]]) || (Math.abs(q[0]) < h && q[1] < top && q[1] > foot);

      return on || rim.some((piece) => away(piece, q) < line);
    },
  };
};

/**
 * The crossed leaf's right half and its stalk in its own frame, kept inside the circle `room`, and out of what a leaf `over` it
 * covers. The midrib and the veins are white lines `line` wide, each cut once on its centreline; the midrib is ruled with the
 * half that is `first`, and the other half only leaves its edge out.
 */
const crossLeaf = (room: Circle, line: number, first: boolean, over?: Over): { half: Piece[][]; stem: Piece[][] } => {
  const walls = [...disc(room.c, room.r), ...(over?.outlines ?? [])];
  const open = (p: V): boolean => within(room, p) && (over === undefined || !over.covered(p));
  const reach = (s: [V, V], p: V): number => ((s[1][0] - s[0][0]) * (p[0] - s[0][0]) + (s[1][1] - s[0][1]) * (p[1] - s[0][1])) / vdist(s[0], s[1]);
  const veined = (p: V): boolean => CROSS_VEINS.some((s) => Math.abs(leftOf(s, p)) < line / 2 && reach(s, p) > 0 && vdist(s[0], p) < vdist(s[0], s[1]));
  const edge = crossEdge();
  const whole = [...edge, seg(pieceEnd(edge[edge.length - 1]), pieceStart(edge[0]))];
  const half = carveWhere(
    [
      ...edge,
      bandEdge(ruled([line / 2, 0], [line / 2, 10]), ruled([0, 0], [0, 10]), first ? line : 0, 1),
      ...CROSS_VEINS.flatMap((s) => [bandEdge(beside(s, line / 2), ruled(s[0], s[1]), line, -1), bandEdge(beside(s, -line / 2), ruled(s[0], s[1]), line, 1), ...disc(s[0], vdist(s[0], s[1]))]),
      ...walls,
    ],
    (p) => open(p) && p[0] > line / 2 && inside(whole, p) && !veined(p),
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
 * its left half, its stalk, then its right half; then the leaf beneath where it stands. Every white line (the midribs, the veins
 * and the white about the leaf on top) is the package's paper line, one width on the page; it is not a measurement of the cell.
 */
export const chigaiHiiragiBuild = (c: Builder, part: string, room: number): void => {
  const k = (room / 100) * CROSS.k;
  const at: V = [0, (CROSS.y * room) / 100];
  const a = CROSS.turn * DEG;
  // The room's circle in the leaf's frame, turned clockwise from upright, and as the half built mirrored sees it.
  const centre: V = [(at[1] * Math.sin(a)) / k, (-at[1] * Math.cos(a)) / k];
  const wall = (side: 1 | -1): Circle => ({ c: [side * centre[0], centre[1]], r: room / k });
  // The leaf beneath is the mirror of the one on top, so the top leaf's frame is turned twice the angle from its own, mirrored.
  const line = PAPER / k;
  const over = overLeaf(2 * CROSS.turn, line);
  const flipped: Over = { outlines: over.outlines.map(mirrored), covered: (p) => over.covered([-p[0], p[1]]) };
  const leaves: { outer: ReturnType<typeof crossLeaf>; inner: ReturnType<typeof crossLeaf>; placing: Placing }[] = [
    { outer: crossLeaf(wall(1), line, false), inner: crossLeaf(wall(-1), line, true), placing: { k, at, turn: CROSS.turn } },
    { outer: crossLeaf(wall(1), line, false, flipped), inner: crossLeaf(wall(-1), line, true, over), placing: { k, at, turn: -CROSS.turn, mirror: true } },
  ];
  const flip = (loops: Piece[][]): Piece[][] => loops.map((loop) => loop.map(mirrored));

  c.guideCircle(C0, room);
  for (const { outer, inner, placing } of leaves) {
    c.fill(part, toPath(flip(inner.half), placing));
    c.fill(part, toPath(outer.stem, placing));
    c.fill(part, toPath(outer.half, placing));
  }
};
