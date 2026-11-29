// Rock irises (kakitsubata) from the 1892 book.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcA, bowedArc, carve, disc, mirrored, onCircle, reversed, seg, thickArc, toPath, vadd, vmul } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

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
