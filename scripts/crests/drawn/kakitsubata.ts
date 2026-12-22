// Rock irises (kakitsubata) from the 1892 book.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcA, bowedArc, carve, disc, mirrored, onCircle, reversed, seg, thickArc, toPath, vadd, vmul, shortArc, vsub } from "../../construct/compass.ts";
import type { Piece, Region, V, Circle } from "../../construct/compass.ts";

const iris = "rock-iris";
const diamond = "diamond";

/** A pointed shape of two arcs from `a` to `b`: one bows `left` to the left of the way from a to b, the other `right` to its right. */
const lens = (a: V, b: V, left: number, right = left): Region => [bowedArc(a, b, left), bowedArc(b, a, right)];

/** A curved blade from `a` to `b`: both edges bow to the right of the way from a to b, the outer one more. */
const blade = (a: V, b: V, outer: number, inner: number): Region => [bowedArc(a, b, -outer), bowedArc(b, a, inner)];

const flipped = (region: Region): Region => region.map((p) => reversed(mirrored(p))).reverse();

/** A heart of two round lobes that meet in a notch on the upright line, with bowed sides down to its point. */
function heart(r: number, point: V, centre: V = [7, -30], side = -20 * DEG): Region {
  const notch = Math.atan2(Math.sqrt(r * r - centre[0] * centre[0]), -centre[0]);
  const right: Piece[] = [arcA(centre, r, notch, side), bowedArc(onCircle(centre, r, side), point, 2)];

  return [...right, ...flipped(right)];
}

/** One iris with its leaves, the flower's row of fingers toward the middle and its foot at the lozenge's lower point. */
function irisParts(edge: (along: number, inward: number) => V): Region[][] {
  const fingers = [-18, -12, -6, 0, 6, 12, 18].map((x): Region => [seg([x - 2.1, -19], [x - 2.1, -7.6]), arcA([x, -7.6], 2.1, Math.PI, 0), seg([x + 2.1, -7.6], [x + 2.1, -19]), seg([x + 2.1, -19], [x - 2.1, -19])]);
  const body = carve([heart(9, [0, -52.5])], [lens([0, -22], [0, -43], 4.2)]);
  const room = heart(10.8, [0, -55.5]);
  const fall = lens([-6, -30], [44, -32.5], 10.5, 7.5);
  const over = lens([-9, -30], [46.6, -32.6], 12.4, 9.4);
  const mark = lens([20.5, -28.6], [38.5, -32.2], 3.8);
  const drop = lens([23.5, -29.3], [35.5, -31.7], 1.9);
  const rooms = [room, over, flipped(over)];
  const side: Region = [seg(edge(7, 1.6), edge(112, 1.6)), bowedArc(edge(112, 1.6), edge(7, 1.6), -3.6)];
  const tip: Region = [seg(edge(75, 1.6), edge(112, 1.6)), bowedArc(edge(112, 1.6), edge(75, 1.6), -2.4)];
  const leaves = [
    side,
    flipped(tip),
    lens([4, -57], [36, -35], 2.8),
    blade([-66, -3], [-13, -59], 7.4, 2),
    blade([-55, -13.5], [-30, -33], 3.2, 0),
    lens([-57, -3], [-24, -27], -1, 4.5),
    lens([-8, -55], [-33, -34.5], 3.4),
    lens([26, -19], [51, -2], 3.4),
    lens([36, -25], [73, -2.5], 4.4),
  ];

  return [
    leaves.flatMap((leaf) => carve([leaf], rooms)),
    [...carve([fall], [room, mark]), drop, ...carve([flipped(fall)], [room, flipped(mark)]), flipped(drop)],
    [...body, lens([0, -28.5], [0, -40.5], 2.3), lens([-10, -64.5], [-2, -56.5], 2.4)],
    fingers,
  ];
}

/** Two irises facing each other inside a lozenge of one thin line, the upper one the lower one turned over top to bottom. */
export function mukaiKakitsubataBishiBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const W = 96;
  const H = 78;
  const LINE = 2.4;
  const length = Math.hypot(W, H);
  const inner = 1 - (LINE * length) / (W * H);
  const lozenge = (k: number): Region => { const p: V[] = [[0, H * k], [W * k, 0], [0, -H * k], [-W * k, 0]]; return p.map((from, i) => seg(from, p[(i + 1) % 4])); };
  const edge = (along: number, inward: number): V => vadd(vadd([0, -H * inner], vmul([W / length, H / length], along)), vmul([-H / length, W / length], inward));

  c.fill(diamond, toPath(carve([lozenge(1)], [lozenge(inner)]), { k: 1 }), "evenodd");
  for (const place of [{ k: 1 }, { k: 1, turn: 180, mirror: true }]) {
    for (const part of irisParts(edge)) c.group(() => c.fill(iris, toPath(part, place), "evenodd"));
  }
}

/** One iris standing in a ring of two leaves: the right half of each paired part, back to front, and the parts on the upright line. */
function singleIrisParts(): { side: Region[][]; middle: Region[][] } {
  const O: V = [0, 0];
  const lobe: V = [12, -37];
  const body = heart(15, [0, -84], lobe, -40 * DEG);
  const bodyRoom = heart(16.8, [0, -87.5], lobe, -40 * DEG);
  const petal = disc([49, -40], 21.5);
  const petalRoom = disc([49, -40], 23.3);
  const mark = lens([27, -30], [49, -39.5], 4.4);
  const front = [bodyRoom, petalRoom];

  const top = Math.acos(0.9 / 96);
  const join = 80 * DEG;
  const tip: V = onCircle(O, 96, top);
  const foot: V = onCircle(O, 96, -top);
  const ring: Region = [arcA(O, 96, top, -top), bowedArc(foot, onCircle(O, 86.5, -join), 1.5), arcA(O, 86.5, -join, join), bowedArc(onCircle(O, 86.5, join), tip, 1.5)];

  const stalk = thickArc(O, 72.2, 3.4, -40 * DEG, 54 * DEG);
  const budRoom = lens([45, 57], [10, 68.5], 5.4);
  const bud = [lens([42, 58], [13, 67.5], 3.6), ...carve([lens([41, 60], [23, 79], 3), lens([40, 57], [17, 56], 2.6)], [budRoom])];

  const fold: Region = [seg([37.5, 45.5], [7, 12]), seg([7, 12], [43.5, 38]), seg([43.5, 38], [37.5, 45.5])];
  const foldRoom: Region = [seg([37.5, 48.5], [3.5, 10]), seg([3.5, 10], [46.5, 37.2]), seg([46.5, 37.2], [37.5, 48.5])];
  const upright: Region = [bowedArc([60.5, -36], [39, 44], -8.5), seg([39, 44], [42.5, 35]), bowedArc([42.5, 35], [52, -36], 3.4), seg([52, -36], [60.5, -36])];
  const inner: Region = [bowedArc([40.5, 35.5], [50, -36], 3.4), seg([50, -36], [40, -36]), bowedArc([40, -36], [30, 31], -4.6), seg([30, 31], [40.5, 35.5])];
  const narrow: Region = [bowedArc([38, -36], [26.5, 23], -5), bowedArc([26.5, 23], [30, -36], 1.8), seg([30, -36], [38, -36])];
  const narrowRoom: Region = [bowedArc([39.8, -36], [26.3, 27], -5.4), bowedArc([26.3, 27], [28.2, -36], 2), seg([28.2, -36], [39.8, -36])];
  const fans = [lens([13, -40], [11.5, 6], 4), lens([24, -40], [21.5, 8], 3.8)];
  const fanRooms = [lens([13, -44], [11.4, 9.5], 5.8), lens([24, -44], [21.3, 11.5], 5.6)];
  const blade0 = lens([0, -40], [0, 9], 6.5);
  const blade0Room = lens([0, -44], [0, 12.5], 8.3);
  const sepal = blade([4, -83.5], [60, -57], 6, 0.5);

  const rooms = [foldRoom, narrowRoom, ...fanRooms];
  const leaf = carve([lens([0, 57], [0, -30], 24)], [...rooms, ...rooms.map(flipped), blade0Room, bodyRoom]);

  return {
    side: [
      [ring, ...carve([stalk], front), ...carve([sepal], front)],
      bud,
      [...[upright, inner, narrow].flatMap((one) => carve([one], [foldRoom, ...front])), ...fans.flatMap((fan) => carve([fan], front)), fold],
      [...carve([petal], [bodyRoom, mark]), lens([31, -32], [46, -38.3], 2.2)],
    ],
    middle: [leaf, carve([blade0], [bodyRoom]), [...carve([body], [lens([0, -27.5], [0, -55], 5.2)]), lens([0, -31.5], [0, -51.5], 3)]],
  };
}

/** One iris with three round petals low, a fan of leaves above and two buds, in a ring of two leaves. */
export function hitotsuKakitsubataBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const { side, middle } = singleIrisParts();
  for (const part of side) c.group(() => c.fill(iris, toPath(part, { k: 1 }), "evenodd"));
  for (const part of middle) c.group(() => c.fill(iris, toPath(part, { k: 1 }), "evenodd"));
  for (const part of side) c.group(() => c.fill(iris, toPath(part, { k: 1, mirror: true }), "evenodd"));
}

/** The circle through three points. */
function through(p: V, q: V, r: V): Circle {
  const d = 2 * (p[0] * (q[1] - r[1]) + q[0] * (r[1] - p[1]) + r[0] * (p[1] - q[1]));
  const [a, b, e] = [p, q, r].map((v) => v[0] * v[0] + v[1] * v[1]);
  const c: V = [(a * (q[1] - r[1]) + b * (r[1] - p[1]) + e * (p[1] - q[1])) / d, (a * (r[0] - q[0]) + b * (p[0] - r[0]) + e * (q[0] - p[0])) / d];

  return { c, r: Math.hypot(p[0] - c[0], p[1] - c[1]) };
}

/** The point of a circle nearest to a point. */
const nearestOn = (circle: Circle, p: V): V => vadd(circle.c, vmul(vsub(p, circle.c), circle.r / Math.hypot(p[0] - circle.c[0], p[1] - circle.c[1])));

/** A leaf from `from` to its tip: the outer edge passes through `out`, the inner edge starts at `start` and passes through `inn`. */
function leaf(from: V, out: V, tip: V, inn: V, start: V = from): Region {
  const edge: Piece[] = [shortArc(through(from, out, tip), from, tip), shortArc(through(tip, inn, start), tip, start)];

  return start === from ? edge : [...edge, seg(start, from)];
}

/** A heart on the upright line through `x`: two round lobes `half` to each side at height `y`, and bowed sides down to `point`. */
function heartAt(x: number, y: number, half: number, r: number, point: number): Region {
  const notch = Math.atan2(Math.sqrt(r * r - half * half), -half);
  const side = -30 * DEG;
  const right: Piece[] = [arcA([half, y], r, notch, side), bowedArc(onCircle([half, y], r, side), [0, point], 1.5)];

  return [...right, ...flipped(right)].map((p) => (p.t === "L" ? seg(vadd(p.a, [x, 0]), vadd(p.b, [x, 0])) : arcA(vadd(p.c, [x, 0]), p.r, p.a0, p.a1)));
}

/** An iris bent into a roundel: leaves inside the ring, a flower right of the middle and a hanging bud at the top. */
function roundelParts(): Region[][] {
  const O: V = [0, 0];
  const at = (deg: number, r = 91.1): V => onCircle(O, r, deg * DEG);
  const along = (from: number, to: number, inn: V): Region => [arcA(O, 91.1, from * DEG, to * DEG), shortArc(through(at(to), inn, at(from)), at(to), at(from))];
  const outerLeft = along(-115, -252, [-84.3, 5.2]);
  const outerRight = along(70, -14, [72.8, 38.7]);
  const body = heartAt(30, -22, 8, 11.5, -50);
  const bodyRoom = heartAt(30, -22, 8, 13.3, -53.5);
  const left = disc([-6, -30], 18.5);
  const leftRoom = disc([-6, -30], 20.3);
  const right = lens([47, -15], [81, -21], 9, 4);
  const rightRoom = lens([44, -14], [83.5, -21.5], 10.8, 5.8);
  const knot = lens([82, -23], [91, -25.3], 2.2);
  const knotRoom = lens([79.5, -22.4], [93.5, -25.9], 4.2);
  const feet = [lens([-26, -60], [-9, -52], 2.6), lens([20, -62.5], [28, -53], 2.4)];
  const feetRooms = [lens([-28.5, -61.2], [-6.5, -50.8], 4.4), lens([18.4, -64.4], [29.6, -51.1], 4.2)];
  const fingers = [[9, 5], [19.5, 10], [30, 13], [40.5, 12], [51, 10]].map(([x, top]) => lens([x, -16], [x, top], 3.3));
  const fingerRooms = [[9, 5], [19.5, 10], [30, 13], [40.5, 12], [51, 10]].map(([x, top]) => lens([x, -19], [x, top + 3], 5.1));
  const flowerRooms = [bodyRoom, leftRoom, rightRoom, knotRoom, ...feetRooms];

  const cup = disc([0, 64], 11);
  const cupRoom = disc([0, 64], 12.8);
  const hangL = lens([-13, 62], [-2, 30], 5);
  const hangR = lens([11, 62], [-1, 30], 6);
  const hangRoom = lens([13, 66], [-2.5, 26.5], 7.8);
  const sepals = [lens([-4, 73], [-17, 84], 2.4), lens([1, 74], [3, 90.5], 2.4), lens([5, 73], [19, 85.5], 2.4)];
  const sepalRooms = [lens([-2, 71.5], [-19.5, 86], 4.2), lens([0.8, 71], [3.3, 93.5], 4.2), lens([3, 71.5], [21.5, 87.5], 4.2)];
  const budRooms = [cupRoom, hangRoom, lens([-15, 66], [-1.5, 26.5], 6.8), ...sepalRooms];

  const mid = leaf([-10, 70], [-73, 0], [-40, -57], [-66, 0], [-10, 56]);
  const up = leaf([78, -15], [70.5, 20], [27, 64], [61, 20]);
  const sweeps = [leaf([84, -27.5], [66.9, -60.2], [35, -80], [63.5, -57.2]), leaf([80, -27.5], [55.3, -62.5], [17, -83], [52.3, -59.2]), leaf([76, -27.5], [46.3, -61.5], [5, -80], [43.6, -57.9])];
  const sweepRooms = [leaf([81, -25], [56.5, -63.8], [14, -85.2], [51, -57.8]), leaf([77, -25], [47.5, -62.8], [2, -81.5], [42.3, -56.4])];
  const bottom = leaf(at(-111), [0, -87], [20, -67], [0, -77]);
  const curlOut = through([12, -2], [-22, 19], [-44, -8]);
  const curlIn: Circle = { c: curlOut.c, r: curlOut.r - 7.5 };
  const turnIn: V = vadd(curlIn.c, vmul(vsub([-44, -8], curlOut.c), curlIn.r / curlOut.r));
  const curl: Region = [
    shortArc(curlOut, [12, -2], [-44, -8]),
    shortArc(through([-44, -8], [-43.5, -30], [-30, -52]), [-44, -8], [-30, -52]),
    shortArc(through([-30, -52], [-36.5, -28], turnIn), [-30, -52], turnIn),
    shortArc(curlIn, turnIn, nearestOn(curlIn, [8, -9])),
    seg(nearestOn(curlIn, [8, -9]), [12, -2]),
  ];
  const stalk = [blade([45, 4], [36, 44], 4, 1.6), lens([37, 43], [26, 53], 2.2), lens([38.5, 39], [27, 38], 2)];

  return [
    [outerLeft, ...carve([outerRight], [knotRoom])],
    [...carve([bottom], [...sweepRooms, ...flowerRooms]), ...sweeps.flatMap((one) => carve([one], flowerRooms))],
    [...carve([mid], budRooms), ...carve([up], flowerRooms), ...carve([curl], [...flowerRooms, fingerRooms[0]])],
    stalk,
    [...carve([left], [bodyRoom, blade([-11, -39], [5, -23], 3.6, 1.8)]), ...carve([right], [bodyRoom]), knot, ...feet],
    [...carve([body], [lens([27, -14], [31, -38], -1.2, 3)]), ...fingers.flatMap((finger) => carve([finger], [bodyRoom, leftRoom, rightRoom]))],
    [...carve([hangL], [hangRoom, cupRoom]), ...carve([hangR], [cupRoom]), cup, ...sepals.flatMap((one) => carve([one], [cupRoom]))],
  ];
}

/** An iris bent into a roundel inside a thin ring. */
export function kakitsubataHanaNoMaruBuild(c: Builder): void {
  c.precision(2);
  c.ring("ring-thread", R, 3.1);
  for (const part of roundelParts()) c.group(() => c.fill(iris, toPath(part, { k: 1 }), "evenodd"));
}

/** One iris of the three: a row of fingers toward the ring, a heart under them, a round petal to each side with a knot beside its outer corner, and a lens across the foot. */
function ringIrisParts(): Region[][] {
  const fingers = [-28.5, -19, -9.5, 0, 9.5, 19, 28.5].map((x): Region => {
    const top = Math.sqrt(84 * 84 - x * x);

    return [seg([x - 3.6, 68.5], [x - 3.6, top]), arcA([x, top], 3.6, Math.PI, 0), seg([x + 3.6, top], [x + 3.6, 68.5]), seg([x + 3.6, 68.5], [x - 3.6, 68.5])];
  });
  const lobe: V = [13.5, 50];
  const body = carve([heart(15.5, [0, 19], lobe, -25 * DEG)], [lens([0, 56], [0, 33], 1)]);
  const room = heart(17.5, [0, 16], lobe, -25 * DEG);
  const crease = blade([33.5, 66], [44.5, 53.5], 3.2, 1.2);
  const knot = lens([50.9, 33], [63.9, 40.5], 1.8);
  const side = [...carve([disc([44.5, 53], 18.5)], [room, crease, lens([49.2, 32], [65.6, 41.5], 3.8)]), knot];

  return [[...side, ...side.map(flipped)], body, fingers, [lens([-10.5, 14.6], [10.5, 14.6], 2.3)]];
}

/** Three irises in a thin ring, their fingers toward the ring and their feet toward the middle. */
export function hosowaNiMitsuKakitsubataBuild(c: Builder): void {
  c.precision(2);
  c.ring("ring-thin", R, 5.8);
  for (const turn of [0, 120, 240]) {
    for (const part of ringIrisParts()) c.group(() => c.fill(iris, toPath(part, { k: 1, turn }), "evenodd"));
  }
}
