// Rock irises (kakitsubata) from the 1892 book.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcA, bowedArc, carve, mirrored, onCircle, reversed, seg, toPath, vadd, vmul } from "../../construct/compass.ts";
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

/** One iris of the three: a row of fingers at the ring, a heart behind them, a round petal to each side and a small lens across the foot. */
function ringIrisParts(): Region[][] {
  const fingers = [-28.5, -19, -9.5, 0, 9.5, 19, 28.5].map((x): Region => {
    const top = Math.sqrt(82.8 * 82.8 - x * x);

    return [seg([x - 3.4, 69], [x - 3.4, top]), arcA([x, top], 3.4, Math.PI, 0), seg([x + 3.4, top], [x + 3.4, 69]), seg([x + 3.4, 69], [x - 3.4, 69])];
  });
  const lobe: V = [14, 51];
  const body = carve([heart(16.5, [0, 19.5], lobe, -25 * DEG)], [lens([0, 62], [0, 35], 1.1)]);
  const room = heart(18.3, [0, 16], lobe, -25 * DEG);
  const petal = lens([26, 67], [68, 45], 13, 12);
  const crease = blade([36, 65], [47, 52], 3.6, 1.8);
  const knot = lens([53, 42.5], [68, 40.5], 2.8);
  const side = [...carve([petal], [room, crease, lens([49, 43], [72, 40], 5.4)]), knot];

  return [[...side, ...side.map(flipped)], body, fingers, [lens([-11.5, 14], [11.5, 14], 3.2)]];
}

/** Three irises in a thin ring, their fingers toward the ring and their feet toward the middle. */
export function hosoMitsuKakitsubataBuild(c: Builder): void {
  c.precision(2);
  c.ring("ring-thin", R, 8);
  for (const turn of [0, 120, 240]) {
    for (const part of ringIrisParts()) c.group(() => c.fill(iris, toPath(part, { k: 1, turn }), "evenodd"));
  }
}
