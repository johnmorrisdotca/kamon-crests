// 柊ともゑ, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 44, right page, first row, second column
// from the right). Units are the cell's, about the centre of the disc, x to the right and y up, the leaves' tips at 97.
import type { Builder } from "../../construct/builder.ts";
import { R } from "../../construct/geo.ts";
import { DEG, arcTo, carveWhere, circleCircle, disc, inside, lineCircle, lineLine, nearest, onCircle, seg, toPath, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";

/** Every white line: the separators, the midrib and the veins. */
const LINE = 2;
const O: V = [0, 0];
const RIM = 97;
const [DISC, ROOM] = [11, 13.6];
/** The leaf's tip stands on the rim at this angle, anticlockwise from the right. */
const TIP = 70.2;
/** The separator between a leaf and the one before it: an arc of a circle through the centre, from the disc to the tip. */
const SEP: Circle = { c: onCircle(O, 60, (TIP + 36.1) * DEG), r: 60 };
/** The midrib: a round from the disc, down and about, and a larger one that touches it, up to the tip. */
const HOOK: Circle = { c: [36, -5], r: 26.5 };
const RIB_UP = 86;
const RIB: Circle = { c: vadd(HOOK.c, vmul(vunit(vsub([-20, 22], HOOK.c)), RIB_UP - HOOK.r)), r: RIB_UP };
/**
 * The outer edge, clockwise from a leaf's tip: the tip's round back, which touches the rim this many degrees on, then four spines
 * like flames. A spine's round back is a circle of one width that touches a circle just inside the rim, its shoulder, this many
 * degrees clockwise of the tip; its point is where the back falls to POINT on the anticlockwise side. Before each spine is a
 * small round bay that touches the back before it, its centre BAY.out from the middle; the flame's hollow side is an arc that
 * leaves the bay where it touches it, `leave` degrees from the line out through the point, and runs to the point. The last
 * bay, under the next leaf's tip, is deeper.
 */
const SHOULDERS = [23.8, 42.9, 61.9, 80.9, 99.9];
const [BACK, SHOULDER, POINT] = [22, RIM - 1, RIM - 2.2];
const BAY = { out: 82.5, r: 4, leave: -60 };
const NOTCH = { out: 81, r: 4, leave: -95 };

const polar = (r: number, deg: number): V => onCircle(O, r, deg * DEG);
const turned = ([x, y]: V, deg: number): V => [x * Math.cos(deg * DEG) - y * Math.sin(deg * DEG), x * Math.sin(deg * DEG) + y * Math.cos(deg * DEG)];
const within = (circ: Circle, p: V, grow = 0): boolean => vdist(circ.c, p) < circ.r + grow;
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 40, a[1] - (b[1] - a[1]) * 40], [a[0] + (b[0] - a[0]) * 40, a[1] + (b[1] - a[1]) * 40]);
const leftOf = ([a, b]: [V, V], p: V): number => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / vdist(a, b);
const ahead = ([a, b]: [V, V], p: V): number => ((b[0] - a[0]) * (p[0] - a[0]) + (b[1] - a[1]) * (p[1] - a[1])) / vdist(a, b);
const beside = ([a, b]: [V, V], off: number): Piece => {
  const n: V = [(-(b[1] - a[1]) * off) / vdist(a, b), ((b[0] - a[0]) * off) / vdist(a, b)];

  return ruled(vadd(a, n), vadd(b, n));
};

/** The whole crest's outer edge, clockwise from the upper leaf's tip: for each leaf the tip's back along the rim, four spines, and the deep bay under the next tip. */
const rim = (): Region => {
  const run: Piece[] = [];
  for (const leaf of [0, 1, 2]) {
    const tip = TIP - 120 * leaf;
    const backs = SHOULDERS.map((s, i): Circle => ({ c: polar((i === 0 ? RIM : SHOULDER) - BACK, tip - s), r: BACK }));
    let at = polar(RIM, tip - SHOULDERS[0]);
    run.push(arcTo({ c: O, r: RIM }, polar(RIM, tip), at, false));
    backs.forEach((back, i) => {
      const next = backs[i + 1];
      const { out, r, leave } = next === undefined ? NOTCH : BAY;
      const deg = tip - (SHOULDERS[i + 1] ?? 120 + 4.9) + 4.9;
      const bay: Circle = { c: nearest(circleCircle(back.c, back.r + r, O, out), polar(out, deg - 3)), r };
      const enter = vadd(back.c, vmul(vunit(vsub(bay.c, back.c)), back.r));
      const point = next === undefined ? polar(RIM, tip - 120) : nearest(circleCircle(next.c, next.r, O, POINT), polar(POINT, deg));
      const out1: V = [Math.cos((deg + leave) * DEG), Math.sin((deg + leave) * DEG)];
      const from = vadd(bay.c, vmul(out1, r));
      const gap = vsub(bay.c, point);
      const t = (r * r - gap[0] ** 2 - gap[1] ** 2) / (2 * (r + gap[0] * out1[0] + gap[1] * out1[1]));
      run.push(arcTo(back, at, enter, false), arcTo(bay, enter, from, true), arcTo({ c: vadd(bay.c, vmul(out1, t)), r: r - t }, from, point, true));
      at = point;
    });
  }

  return run;
};

/** The heart on a separator, its point toward the tip: two round lobes, and two sides ruled from the point to the lobes' far sides. */
const HEART = { on: -3, lobe: 5.4, off: 5.1, foot: -4.5, point: 10.5 };
/** The two drops under the heart, on the leaf's own side: each a round end, and two sides ruled from its point to touch it. */
const DROPS: { point: V; end: V; r: number }[] = [
  { point: [44, 43.5], end: [48.5, 25.5], r: 3.3 },
  { point: [38, 31.5], end: [34, 9.5], r: 3.6 },
];
/** The veins, each ruled from the midrib to a point, and the forks that leave them. */
const VEINS: { rib: Circle; line: [V, V]; forks: [V, V][] }[] = [
  { rib: RIB, line: [[60, 53], [58.5, 70]], forks: [] },
  { rib: RIB, line: [[65, 27], [79, 33]], forks: [[[69, 29], [70, 36.5]]] },
  { rib: RIB, line: [[66, 13], [77, 18]], forks: [[[70, 15], [73, 23]]] },
  { rib: RIB, line: [[63, -8], [73, -6]], forks: [[[66, -7], [71, 1]]] },
  { rib: RIB, line: [[58, 61], [50, 66]], forks: [] },
  { rib: RIB, line: [[64, 29], [55, 35]], forks: [[[60, 32], [58, 40]]] },
  { rib: RIB, line: [[65, 13], [51, 20]], forks: [[[58, 17], [57, 26]]] },
  { rib: HOOK, line: [[54, -26], [70, -27]], forks: [[[60, -26.5], [68, -20]], [[62, -26.5], [69, -34]]] },
  { rib: HOOK, line: [[38, -32], [41, -50]], forks: [[[39, -37], [53, -47]]] },
  { rib: HOOK, line: [[19, -27], [18, -44]], forks: [[[19, -34], [30, -46]]] },
  { rib: HOOK, line: [[56, -20], [49, -3]], forks: [] },
  { rib: HOOK, line: [[38, -31], [40, -8]], forks: [[[39, -20], [46, -10]]] },
  { rib: HOOK, line: [[18, -24], [27, -4]], forks: [[[22, -16], [33, -8]]] },
];

/** The heart's and the drops' frame on the separator turned clockwise by `clock`. */
const heartAt = (clock: number): { c: V; up: V; across: V } => {
  const a = (HEART.on - clock) * DEG;

  return { c: turned(onCircle(SEP.c, SEP.r, HEART.on * DEG), -clock), up: [-Math.sin(a), Math.cos(a)], across: [Math.cos(a), Math.sin(a)] };
};
const heartPieces = (clock: number): { lobes: Circle[]; sides: [V, V][]; level: [V, V]; has: (p: V) => boolean } => {
  const { c, up, across } = heartAt(clock);
  const at = (u: number, v: number): V => vadd(c, vadd(vmul(across, u), vmul(up, v)));
  const lobes: Circle[] = [-1, 1].map((s) => ({ c: at(s * HEART.off, HEART.foot), r: HEART.lobe }));
  const sides: [V, V][] = [-1, 1].map((s) => [at(0, HEART.point), at(s * (HEART.off + HEART.lobe), HEART.foot)]);
  const level: [V, V] = [at(-1, HEART.foot), at(1, HEART.foot)];
  const has = (p: V): boolean => lobes.some((l) => within(l, p)) || (leftOf(level, p) > 0 && leftOf(sides[0], p) > 0 && leftOf(sides[1], p) < 0);

  return { lobes, sides, level, has };
};
const dropPieces = ({ point, end, r }: (typeof DROPS)[number]): { pieces: Piece[]; has: (p: V) => boolean } => {
  const far = vdist(point, end);
  const along = vunit(vsub(end, point));
  const across: V = [-along[1], along[0]];
  const reach = (far * far - r * r) / far;
  const half = (r * Math.sqrt(far * far - r * r)) / far;
  const touches = [-1, 1].map((s): V => vadd(point, vadd(vmul(along, reach), vmul(across, s * half))));
  const has = (p: V): boolean => within({ c: end, r }, p) || (ahead([point, end], p) < reach && leftOf([point, touches[0]], p) > 0 && leftOf([point, touches[1]], p) < 0);

  return { pieces: [...disc(end, r), ruled(point, touches[0]), ruled(point, touches[1]), ruled(touches[0], touches[1])], has };
};

/** The upper right leaf: its ink between its own separator and the next, with the hearts, the drops, the midrib and the veins left white. */
const leaf = (): Region[] => {
  const edge = rim();
  const next: Circle = { c: turned(SEP.c, -120), r: SEP.r };
  const sector = (p: V): boolean => {
    const r = vdist(O, p);
    const sep = TIP + 36.1 - Math.acos(Math.min(1, r / (2 * SEP.r))) / DEG;
    const d = ((((Math.atan2(p[1], p[0]) / DEG - sep) % 360) + 540) % 360) - 180;

    return d < 0 && d > -120;
  };
  const hearts = [heartPieces(0), heartPieces(120)];
  const drops = DROPS.map(dropPieces);
  const axis: [V, V] = [RIB.c, HOOK.c];
  const low = (p: V): boolean => leftOf(axis, p) > 0 === leftOf(axis, [36, -40]) > 0;
  const ribbed = (p: V): boolean => Math.abs(vdist(low(p) ? HOOK.c : RIB.c, p) - (low(p) ? HOOK.r : RIB.r)) < LINE / 2;
  const strokes = VEINS.flatMap(({ rib, line, forks }) => {
    const main: [V, V] = [nearest(lineCircle(line[0], line[1], rib.c, rib.r), line[0]), line[1]];

    return [main, ...forks.map(([a, b]): [V, V] => [lineLine(a, b, main[0], main[1]), b])];
  });
  const veined = (p: V): boolean => strokes.some((s) => Math.abs(leftOf(s, p)) < LINE / 2 && ahead(s, p) > 0 && vdist(s[0], p) < vdist(s[0], s[1]));
  const parted = (p: V): boolean => [SEP, next].some((s) => Math.abs(vdist(s.c, p) - s.r) < LINE / 2 && s.c[0] * p[1] - s.c[1] * p[0] < 0);

  return carveWhere(
    [
      ...edge,
      ...disc(O, ROOM),
      ...[SEP, next].flatMap((s) => [...disc(s.c, s.r - LINE / 2), ...disc(s.c, s.r + LINE / 2)]),
      ...hearts.flatMap(({ lobes, sides, level }) => [...lobes.flatMap((l) => disc(l.c, l.r)), ...sides.map(([a, b]) => ruled(a, b)), ruled(level[0], level[1])]),
      ...drops.flatMap(({ pieces }) => pieces),
      ruled(axis[0], axis[1]),
      ...[-1, 1].flatMap((s) => [...disc(HOOK.c, HOOK.r + (s * LINE) / 2), ...disc(RIB.c, RIB.r + (s * LINE) / 2)]),
      ...strokes.flatMap((s) => [beside(s, LINE / 2), beside(s, -LINE / 2), ...disc(s[0], vdist(s[0], s[1]))]),
    ],
    (p) => inside(edge, p) && vdist(O, p) > ROOM && sector(p) && !parted(p) && !hearts.some(({ has }) => has(p)) && !drops.some(({ has }) => has(p)) && !ribbed(p) && !veined(p),
  );
};

/**
 * Three holly leaves in a tomoe, 柊巴: each leaf rises from the white ring about the disc, winds round, and ends in a tip on the
 * rim a third of a turn on. The upper right leaf is built first, then the others where they stand, clockwise, then the disc.
 */
export const hiiragiTomoeBuild = (c: Builder, part: string): void => {
  const k = R / RIM;
  const one = leaf();

  for (const turn of [0, 120, 240]) c.fill(part, toPath(one, { k, turn }));
  c.fill(part, toPath([disc(O, DISC)], { k }));
};
