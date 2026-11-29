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
function heart(r: number, point: V): Region {
  const centre: V = [7, -30];
  const notch = Math.atan2(Math.sqrt(r * r - 49), -7);
  const side = -20 * DEG;
  const right: Piece[] = [arcA(centre, r, notch, side), bowedArc(onCircle(centre, r, side), point, 2)];

  return [...right, ...flipped(right)];
}

/** One iris with its leaves, the flower's row of fingers toward the middle and its foot at the lozenge's lower point. */
function irisParts(edge: (along: number, inward: number) => V): Region[][] {
  const fingers = [-18, -12, -6, 0, 6, 12, 18].map((x): Region => [seg([x - 2.1, -19], [x - 2.1, -7.6]), arcA([x, -7.6], 2.1, Math.PI, 0), seg([x + 2.1, -7.6], [x + 2.1, -19]), seg([x + 2.1, -19], [x - 2.1, -19])]);
  const body = carve([heart(9, [0, -52.5])], [lens([0, -22], [0, -43], 4.2)]);
  const room = heart(10.8, [0, -55.5]);
  const fall = lens([-4, -29.5], [40.5, -33.5], 9.5, 6.5);
  const mark = lens([19.5, -28.6], [35.5, -32.4], 3.5);
  const drop = lens([22, -29.3], [33, -31.9], 1.8);
  const along = lens([4.5, -59.5], [32.5, -40], 2.6);
  const side: Region = [seg(edge(7, 1.6), edge(110, 1.6)), bowedArc(edge(110, 1.6), edge(7, 1.6), -3)];
  const right = [lens([29, -17], [51, -2.5], 3.2), lens([40, -22.5], [73, -2.5], 4)];
  const left = [blade([-66, -3], [-16, -57.5], 7.2, 4.2), blade([-54, -13.5], [-37, -25.5], 3, 0.5), blade([-57, -3], [-30, -21.5], 5.5, 1.5), lens([-7, -56.5], [-28, -41.5], 2.3)];

  return [
    [side, along, ...left, ...right],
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
