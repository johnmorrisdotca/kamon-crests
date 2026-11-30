// The Taikō paulownia, 太閤桐, struck with compass and ruler. Its proportions were measured from the 1892 crest book's cell
// (伊呂波分新撰紋帳, frame 38, たいこうきり), in the page's units about the crest's centre.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carveWhere, circleCircle, inside, moved, nearest, rotated, seg, thickSeg, toPath, vadd, vlen, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

/** The white lines: a blade's edge, its midrib and its veins. */
const W = 1.8;

/** The straight line that touches two discs on the right of the way from the first to the second: where it meets each. */
const touching = (a: Circle, b: Circle): [V, V] => {
  const d = vsub(b.c, a.c);
  const u = vmul(d, 1 / vlen(d));
  const al = (a.r - b.r) / vlen(d);
  const be = Math.sqrt(1 - al * al);
  const out: V = [al * u[0] + be * u[1], al * u[1] - be * u[0]];

  return [vadd(a.c, vmul(out, a.r)), vadd(b.c, vmul(out, b.r))];
};

/** The outline round three discs given counter-clockwise: an arc of each, joined by the straight lines that touch two neighbours. */
const hull = (discs: Circle[]): Region => {
  const lines = discs.map((a, i) => touching(a, discs[(i + 1) % discs.length]));

  return discs.flatMap((disc, i) => [arcTo(disc, lines[(i + lines.length - 1) % lines.length][1], lines[i][0], true), seg(...lines[i])]);
};

const mirror = (c: Circle): Circle => ({ c: [-c.c[0], c.c[1]], r: c.r });
const grown = (c: Circle, by: number): Circle => ({ c: c.c, r: c.r + by });

/** A blade: two round lobes either side of a notch on the midrib, and a round tip, joined by straight sides. `lobe` is the right lobe. */
const blade = (lobe: Circle, tip: Circle): Region => {
  const left = mirror(lobe);
  const up = touching(tip, lobe);
  const down = touching(left, tip);
  const notch = nearest(circleCircle(lobe.c, lobe.r, left.c, left.r), [0, lobe.c[1] + lobe.r]);

  return [arcTo(tip, down[1], up[0], true), seg(...up), arcTo(lobe, up[1], notch, true), arcTo(left, notch, down[0], true), seg(...down)];
};

/** A leaf, tip down, in its own frame: its outline round two shoulders and a tip, the blade inside it, and where its veins leave the midrib, falling outward toward the tip at `slope` degrees. */
interface Leaf {
  shoulder: Circle;
  tip: Circle;
  lobe: Circle;
  end: Circle;
  veins: number[];
  slope: number;
}

/** The middle leaf: broad shoulders over a round tip. */
const MIDDLE: Leaf = { shoulder: { c: [25, 2], r: 8 }, tip: { c: [0, -70], r: 26 }, lobe: { c: [10, -12], r: 11 }, end: { c: [0, -74], r: 15 }, veins: [-6, -17, -28, -39, -50, -61, -72], slope: 44 };
/** The side leaves: narrower and shorter, the same in kind. */
const SIDE: Leaf = { shoulder: { c: [8, 30], r: 12 }, tip: { c: [0, -26], r: 19 }, lobe: { c: [6, 21], r: 7 }, end: { c: [0, -25], r: 11 }, veins: [19, 11, 3, -5, -13, -21, -29], slope: 44 };
/** Where the right side leaf's centre stands, and how far it is turned clockwise from upright. */
const SIDE_AT: V = [62, -22];
const SIDE_TURN = -40;
/** The crest is drawn 0.9 of these units, so the side leaves' tips stay inside the layout circle. */
const K = 0.9;

const outline = (leaf: Leaf, by = 0): Region => hull([grown(leaf.tip, by), grown(leaf.shoulder, by), grown(mirror(leaf.shoulder), by)]);

/** A leaf's ink in its own frame: its whole outline but a white line along the blade's edge, the midrib and the veins, and nothing inside `behind`. */
const leafInk = (leaf: Leaf, behind: Region = []): Region[] => {
  const edge = outline(leaf);
  const inner = blade(grown(leaf.lobe, -W / 2), grown(leaf.end, -W / 2));
  const rim = blade(grown(leaf.lobe, W / 2), grown(leaf.end, W / 2));
  const top = leaf.lobe.c[1] + leaf.lobe.r + 4;
  const foot = leaf.end.c[1] - leaf.end.r - 4;
  const ribs = [-W / 2, W / 2].map((x) => seg([x, foot], [x, top]));
  const veins = leaf.veins.flatMap((y) =>
    [1, -1].map((side) => {
      const d: V = [side * Math.cos(leaf.slope * DEG), -Math.sin(leaf.slope * DEG)];

      return { from: [0, y] as V, d, n: [-d[1], d[0]] as V };
    }),
  );
  const veinLines = veins.flatMap(({ from, d, n }) => [-W / 2, W / 2].map((o) => seg(vadd(from, vmul(n, o)), vadd(from, vadd(vmul(n, o), vmul(d, 40))))));
  const veined = (p: V): boolean =>
    veins.some(({ from, d, n }) => {
      const q = vsub(p, from);

      return q[0] * d[0] + q[1] * d[1] > 0 && Math.abs(q[0] * n[0] + q[1] * n[1]) < W / 2;
    });

  return carveWhere([...edge, ...inner, ...rim, ...ribs, ...veinLines, ...behind], (p) => {
    if (!inside(edge, p) || (behind.length > 0 && inside(behind, p))) return false;
    if (inside(inner, p)) return Math.abs(p[0]) > W / 2 && !veined(p);

    return !inside(rim, p);
  });
};

/** A compass oval along the x axis about the origin: `a` half its length, its ends circles of radius `end`, its sides circles of radius `side` touching them. */
const oval = (a: number, end: number, side: number): Region => {
  const e = a - end;
  const s = Math.sqrt((side - end) ** 2 - e * e);
  const [right, left]: Circle[] = [{ c: [e, 0], r: end }, { c: [-e, 0], r: end }];
  const [upper, lower]: Circle[] = [{ c: [0, -s], r: side }, { c: [0, s], r: side }];
  const touch = (p: Circle, q: Circle): V => vadd(q.c, vmul(vsub(p.c, q.c), q.r / vlen(vsub(p.c, q.c))));

  return [arcTo(right, touch(right, lower), touch(right, upper), true), arcTo(upper, touch(right, upper), touch(left, upper), true), arcTo(left, touch(left, upper), touch(left, lower), true), arcTo(lower, touch(left, lower), touch(right, lower), true)];
};

const placed = (region: Region, turn: number, at: V): Region => region.map((p) => moved(rotated(p, turn * DEG), at));

/** The bud at the top of a spike, upright. */
const BUD = { a: 12, end: 4, side: 26 };
/** A floret: an oval bud on a stem that leaves the stalk and rises outward at `rise` degrees, the bud's centre `reach` along it. */
const FLORET = { a: 8, end: 3, side: 14, stem: 2, rise: 35 };

/** A spike: its stalk from `foot` up to the bud centred at `top`, and where its florets' stems leave it. */
interface Spike {
  x: number;
  foot: number;
  top: number;
  stalk: number;
  stems: number[];
  reach: number;
}
const MIDDLE_SPIKE: Spike = { x: 0, foot: 5, top: 84, stalk: 3.5, stems: [53, 35, 17], reach: 26 };
const SIDE_SPIKE: Spike = { x: 55, foot: 10, top: 55, stalk: 3, stems: [35, 20], reach: 20 };

const stalkInk = (spike: Spike): Region[] => {
  const bud = placed(oval(BUD.a, BUD.end, BUD.side), 90, [spike.x, spike.top]);
  const stalk = thickSeg([spike.x, spike.foot], [spike.x, spike.top], spike.stalk);

  return carveWhere([...bud, ...stalk], (p) => inside(bud, p) || inside(stalk, p));
};

/** A floret leaving the stalk at `from`, to the right (`side` 1) or the left (-1). */
const floretInk = (from: V, reach: number, side: 1 | -1): Region[] => {
  const turn = side === 1 ? FLORET.rise : 180 - FLORET.rise;
  const centre = vadd(from, vmul([Math.cos(turn * DEG), Math.sin(turn * DEG)], reach));
  const bud = placed(oval(FLORET.a, FLORET.end, FLORET.side), turn, centre);
  const stem = thickSeg(from, centre, FLORET.stem);

  return carveWhere([...bud, ...stem], (p) => inside(bud, p) || inside(stem, p));
};

/**
 * 太閤桐: three leaves with a white line along each blade and white veins falling outward to the tip, the middle one broad and upright,
 * the side ones narrower, turned 40 degrees out and tucked behind it with a white line between; above them three spikes of
 * oval buds on stems, seven on the middle one and five on each side. The middle spike first, its right florets and then their
 * mirrors; the middle leaf; then the right leaf and spike, and their mirrors on the left.
 */
export const taikoKiriBuild = (c: Builder): void => {
  const part = "paulownia";
  const page: Placing = { k: K };
  const flip: Placing = { k: K, mirror: true };

  c.fill(part, toPath(stalkInk(MIDDLE_SPIKE), page));
  for (const y of MIDDLE_SPIKE.stems) {
    const floret = floretInk([0, y], MIDDLE_SPIKE.reach, 1);
    c.fill(part, toPath(floret, page));
    c.fill(part, toPath(floret, flip));
  }
  c.fill(part, toPath(leafInk(MIDDLE), page));

  // The middle leaf's outline grown by a white line, in the right side leaf's frame.
  const behind = outline(MIDDLE, W).map((p) => rotated(moved(p, vmul(SIDE_AT, -1)), SIDE_TURN * DEG));
  const side = leafInk(SIDE, behind);
  const stalk = stalkInk(SIDE_SPIKE);
  const florets = SIDE_SPIKE.stems.flatMap((y) => ([1, -1] as const).map((s) => floretInk([SIDE_SPIKE.x, y], SIDE_SPIKE.reach, s)));
  for (const placing of [{ k: K, at: vmul(SIDE_AT, K), turn: SIDE_TURN }, { k: K, at: [-K * SIDE_AT[0], K * SIDE_AT[1]] as V, turn: -SIDE_TURN, mirror: true }]) {
    const mirrored = placing.mirror === true;
    c.fill(part, toPath(side, placing));
    c.fill(part, toPath(stalk, mirrored ? flip : page));
    for (const floret of florets) c.fill(part, toPath(floret, mirrored ? flip : page));
  }
};
