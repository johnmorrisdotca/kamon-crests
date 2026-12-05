// A cherry blossom in three measuring boxes, 三つ枡桜, struck from its cell in the 1892 crest book (frame 31, left page, row 4,
// first column from the right): three square bands nested one in another with a narrow white between them, and in the square of
// white inside them a cherry blossom of five notched petals, parted by white lines, with a white rib down each and a small round
// at the middle.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. Each square stands upright, its corners where
// the two diagonals cross a struck circle. One petal is struck pointing up and stepped round the centre five times.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const TURNS = [0, 72, 144, 216, 288];

/** The circles the squares' corners stand on, from the outside in: each pair of numbers is one band. */
const BANDS: [number, number][] = [
  [96, 81],
  [76, 62],
  [58, 44],
];

/** A petal's two lobes: discs of this radius, their centres this far out and this many degrees either side of the petal's line. */
const LOBE = 9;
const LOBE_OUT = 21;
const LOBE_TURN = 17;
/** The middle of a petal, out to the lobes' centres. */
const BODY = LOBE_OUT;
/** The white lines that part the petals and run down each petal, and the white ring round the middle. */
const LINE = 2;
const RIB_TO = 19;
const HEART = 3.5;
const HEART_RING = HEART + LINE;

const square = (corner: number): Region => {
  const h = corner / Math.SQRT2;
  const points: V[] = [[-h, h], [h, h], [h, -h], [-h, -h]];

  return points.map((p, i) => seg(p, points[(i + 1) % 4] as V));
};

const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];

/** Whether a point is in the petal that points up: inside the body or a lobe, clear of the parting lines, the rib and the ring. */
const inPetal = (lobes: V[], p: V): boolean => {
  const r = Math.hypot(p[0], p[1]);
  const off = Math.abs(Math.atan2(p[0], p[1]) / DEG);
  const inShape = r < BODY || lobes.some((c) => Math.hypot(p[0] - c[0], p[1] - c[1]) < LOBE);
  const clearOfParting = off < 36 && r * Math.sin((36 - off) * DEG) > LINE / 2;
  const clearOfRib = r > RIB_TO || Math.abs(p[0]) > LINE / 2;

  return inShape && clearOfParting && clearOfRib && r > HEART_RING;
};

/** The petal that points up: two lobes and the body between the parting lines, less the rib and the ring round the middle. */
const petal = ((): Region[] => {
  const lobes = [at(LOBE_OUT, -LOBE_TURN), at(LOBE_OUT, LOBE_TURN)];
  const partings = [-36, 36].flatMap((deg) => {
    const d = at(1, deg);

    return [1, -1].map((side) => {
      const n: V = [d[1] * side * (LINE / 2), -d[0] * side * (LINE / 2)];

      return seg(n, [n[0] + d[0] * 60, n[1] + d[1] * 60]);
    });
  });
  const ribs = [-1, 1].map((side) => seg([(side * LINE) / 2, 0], [(side * LINE) / 2, 60]));

  return carveWhere([...lobes.flatMap((c) => disc(c, LOBE)), ...disc([0, 0], BODY), ...disc([0, 0], HEART_RING), ...disc([0, 0], RIB_TO), ...partings, ...ribs], (p) => inPetal(lobes, p));
})();

/** Strikes the layout, inks the three bands from the outside in, then the petals and the round at the middle. */
export const mitsuMasuZakuraBuild = (c: Builder): void => {
  for (const [outer, inner] of BANDS) {
    c.guideCircle(C0, outer);
    c.guideCircle(C0, inner);
  }
  c.guideSpokes(4, 45, 96);
  c.guideSpokes(5, 0, 96);
  for (const [outer, inner] of BANDS) c.fill("measuring-box", toPath([square(outer), square(inner)], PLACING), "evenodd");
  for (const turn of TURNS) c.fill("cherry", toPath(petal.map((region) => region.map((piece) => rotated(piece, -turn * DEG))), PLACING), "evenodd");
  c.fill("cherry", toPath([disc([0, 0], HEART)], PLACING));
};
