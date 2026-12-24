import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, carveWhere, circleCircle, circleThrough, disc, inside, nearest, rotated, seg, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { snowArc, snowLobes } from "./kokumochi-yukiwa.ts";

const at = (radius: number, degrees: number): V => [radius * Math.cos(degrees * DEG), radius * Math.sin(degrees * DEG)];
const turnOutline = (regions: Region[], angle: number): Region[] => regions.map((loop) => loop.map((edge) => rotated(edge, angle * DEG)));
const ink = (c: Builder, regions: Region[], angle = 0): void => c.fill("snow-ring", toPath(turnOutline(regions, angle), { k: 1 }), "evenodd");

const lens = (from: V, to: V, radius: number): Region => {
  const [x, y] = to;
  const [dx, dy] = [x - from[0], y - from[1]];
  const [mx, my] = [(x + from[0]) / 2, (y + from[1]) / 2];
  const left = circleThrough(from, to, radius, [mx - dy, my + dx]);
  const right = circleThrough(from, to, radius, [mx + dy, my - dx]);

  return [shortArc(left, from, to), shortArc(right, to, from)];
};

export const iwakazeSnow = (c: Builder): void => {
  const hub = 13;
  c.guideCircle(C0, R);
  c.guideCircle(C0, hub);
  const ray = thickSeg([0, hub], [0, 88], 3);
  const origin: V = [0, 0];
  const tip = at(R, 30);
  const clear = { c: origin, r: hub + 1 };
  const first = circleThrough(origin, tip, 84, at(R, 120));
  const second = circleThrough(origin, tip, 84, at(R, -60));
  const near = at(clear.r, 30);
  const a = nearest(circleCircle(clear.c, clear.r, first.c, first.r), near);
  const b = nearest(circleCircle(clear.c, clear.r, second.c, second.r), near);
  const petal = [shortArc(first, a, tip), shortArc(second, tip, b), shortArc(clear, b, a)];
  for (const angle of [0, -120, -240]) ink(c, [ray], angle);
  for (const angle of [0, -120, -240]) ink(c, [petal], angle);
  ink(c, [disc([0, 0], hub)]);
};

const hexagon = (radius: number): Region => {
  const corners = Array.from({ length: 6 }, (_, i) => at(radius, 90 - 60 * i));

  return corners.map((point, i) => seg(point, corners[(i + 1) % corners.length]));
};

export const tsuraraSnow = (c: Builder): void => {
  const outer = 58;
  const inner = 44;
  const split: V = [0, 66];
  const tips: V[] = [[0, 86], [-26, 81], [26, 81]];
  c.guideCircle(C0, R);
  c.stepRound(outer);
  ink(c, [hexagon(outer), hexagon(inner)]);
  const branches = carve([thickSeg([0, outer - 1], split, 4), ...tips.map((tip) => thickSeg(split, tip, 4)), ...tips.map((tip) => disc(tip, 10))], []);
  for (const angle of [0, -60, -120, -180, -240, -300]) ink(c, branches, angle);
  ink(c, [disc([0, 0], 14)]);
};

const stripe = (x: number): Region => {
  const left = x - 1.6;
  const right = x + 1.6;
  const a: V = [left, Math.abs(left) / Math.sqrt(3)];
  const end = Math.sqrt(R * R - Math.max(left * left, right * right));
  const b: V = [left, end];
  const c: V = [right, end];
  const d: V = [right, Math.abs(right) / Math.sqrt(3)];
  const foot = x === 0 ? [seg(d, [0, 0]), seg([0, 0], a)] : [seg(d, a)];

  return [seg(a, b), seg(b, c), seg(c, d), ...foot];
};

export const kumoSnow = (c: Builder): void => {
  c.guideCircle(C0, R);
  const stripes = Array.from({ length: 19 }, (_, i) => stripe((i - 9) * 7.5));
  const root: V = [0, -70];
  const leaves = [lens(root, [0, -95], 34), lens(root, [-17, -89], 34), lens(root, [17, -89], 34)];
  const stem = thickSeg([0, 0], root, 3.4);
  for (const angle of [0, -120, -240]) ink(c, stripes, angle);
  const branch = carve([stem, ...leaves], []);
  for (const angle of [-120, -240, 0]) c.fill("bamboo-grass", toPath(turnOutline(branch, angle), { k: 1 }), "evenodd");
};

export const harukazeSnow = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const contour = snowLobes([
    snowArc([0, R], [9, 94], [14, 87]),
    snowArc([14, 87], [15, 84], [14, 80]),
    snowArc([14, 80], [19, 73], [20, 66]),
    snowArc([20, 66], [20, 62], [18, 56]),
    snowArc([18, 56], [18, 50], [16, 45]),
    snowArc([16, 45], [13, 38], [10, 33]),
    snowArc([10, 33], [9, 26], at(29, 60)),
  ]);
  ink(c, [contour]);
};

export const springSnow = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const contour = snowLobes([
    snowArc([0, R], [20, 88], [25, 67]),
    snowArc([25, 67], [22, 55], [15, 43]),
    snowArc([15, 43], [14, 35], at(39, 60)),
  ]);
  ink(c, [contour, disc([0, 0], 27.5)]);
};

export const iceSnow = (c: Builder): void => {
  c.stepRound(R);
  const corners = Array.from({ length: 6 }, (_, i) => at(R, 90 - 60 * i));
  const sides = corners.map((corner, i) => {
    const next = corners[(i + 1) % corners.length];

    return shortArc(circleThrough(corner, next, R, at(2 * R, 60 - 60 * i)), corner, next);
  });
  ink(c, [sides]);
};

// 山雪ゆきワ (山雪雪輪), frame 41: a hexagonal band about a disc, and on each corner a sprig: a long bud, two leaves on each side of
// it and three short bristles on each side near its tip.
export const YAMAYUKI = { outer: 58.5, inner: 41.5, disc: 14.5, gap: 2.4, bud: [8, 40, 104], leaves: [63.5, 76.5], lean: 70, leaf: [21, 5], bristles: [[83.3, 17.5], [87.7, 14.5], [92.1, 9.3]], tilt: 15, bristle: 2 } as const;

export const mountainSnow = (c: Builder): void => {
  const s = YAMAYUKI;
  c.precision(3);
  c.guideCircle(C0, R);
  c.stepRound(s.outer);
  ink(c, [hexagon(s.outer), hexagon(s.inner)]);
  const far = 400;
  const dot = (u: V, p: V): number => u[0] * p[0] + u[1] * p[1];
  const apothem = s.outer * Math.cos(30 * DEG) + s.gap;
  // The two sides of the hexagon that meet at the top corner, a gap's width further out, full length.
  const roof = [60, 120].map((a) => {
    const n = at(1, a);
    const p = at(apothem, a);
    return seg([p[0] + n[1] * far, p[1] - n[0] * far], [p[0] - n[1] * far, p[1] + n[0] * far]);
  });
  const clear = (p: V): boolean => [60, 120].some((a) => dot(at(1, a), p) > apothem);
  // The bud: two long arcs of one width, and a round cap that touches both and the outer circle.
  const [wide, foot, head] = s.bud;
  const middle = (foot + head) / 2;
  const sweep = ((head - foot) ** 2 / 4 + wide * wide) / (2 * wide);
  const side = (k: number): V => [k * (sweep - wide), middle];
  const cap = ((sweep - wide) ** 2 + (R - middle) ** 2 - sweep * sweep) / (2 * (R - middle - sweep));
  const capAt: V = [0, R - cap];
  const capFrom = middle + (sweep * (capAt[1] - middle)) / (sweep - cap);
  const inBud = (p: V, grow = 0): boolean =>
    Math.hypot(p[0] - side(1)[0], p[1] - middle) <= sweep + grow && Math.hypot(p[0] - side(-1)[0], p[1] - middle) <= sweep + grow
    && (grow > 0 || p[1] <= capFrom || Math.hypot(p[0], p[1] - capAt[1]) <= cap);
  // A leaf: half of a slender lens, its middle on the bud's edge and its point out and up.
  const [length, broad] = s.leaf;
  const leaves = [-1, 1].flatMap((k) => s.leaves.map((height) => {
    const root: V = [k * (Math.sqrt(sweep * sweep - (height - middle) ** 2) - (sweep - wide)), height];
    const along: V = [k * Math.sin(s.lean * DEG), Math.cos(s.lean * DEG)];
    const across: V = [-along[1], along[0]];
    const bow = (length * length + broad * broad) / (2 * broad);
    const centres: V[] = [1, -1].map((e) => [root[0] + across[0] * e * (bow - broad), root[1] + across[1] * e * (bow - broad)]);
    return { k, centres, bow };
  }));
  const inLeaf = (p: V): boolean => leaves.some(({ k, centres, bow }) =>
    k * p[0] > 0 && centres.every((o) => Math.hypot(p[0] - o[0], p[1] - o[1]) <= bow) && !inBud(p, s.gap));
  const bristles = [-1, 1].flatMap((k) => s.bristles.map(([height, long]): Region => thickSeg([0, height], [k * long * Math.cos(s.tilt * DEG), height + long * Math.sin(s.tilt * DEG)], s.bristle)));
  const pieces = [
    ...roof,
    ...[1, -1].flatMap((k) => [...disc(side(k), sweep), ...disc(side(k), sweep + s.gap)]),
    ...disc(capAt, cap),
    ...leaves.flatMap(({ centres, bow }) => centres.flatMap((o) => disc(o, bow))),
    ...bristles.flat(),
  ];
  const sprig = carveWhere(pieces, (p) => clear(p) && (inBud(p) || inLeaf(p) || bristles.some((bar) => inside(bar, p))));
  for (const angle of [0, -60, -120, -180, -240, -300]) ink(c, sprig, angle);
  ink(c, [disc([0, 0], s.disc)]);
};

// ながれゆきワ (流れ雪輪), frame 41: a figure of thin lines. Three lines cross at the centre; each of the six spokes ends in a small
// bead with five short rays, every ray tipped with a bead; and from each spoke two curved blades sweep out, a long one on one
// side and a short one on the other, all turning the same way.
export const NAGARE = { line: 2, hub: [74, 3], ray: 17.8, bead: 4.2, long: { tip: [-32, 55], feet: [22, 32], radii: [45, 32] }, short: { tip: [20, 36], feet: [24, 31], radii: [22, 20] } } as const;

export const flowingSnow = (c: Builder): void => {
  const s = NAGARE;
  c.precision(3);
  c.guideCircle(C0, R);
  const half = s.line / 2;
  const [hubAt, hubOut] = s.hub;
  c.guideCircle(C0, hubAt);
  const hub: V = [0, hubAt];
  // The rays leave the hub a sixth of a turn apart; the sixth place is the spoke itself.
  const rays = [0, 60, -60, 120, -120].map((angle) => {
    const along: V = [Math.sin(angle * DEG), Math.cos(angle * DEG)];
    return { along, bead: [hub[0] + along[0] * s.ray, hub[1] + along[1] * s.ray] as V };
  });
  // A blade lies between two arcs from the spoke to its tip, the second leaving the spoke higher up and bowed a little more.
  const centred = (tip: V, foot: number, radius: number): V => {
    const [dx, dy] = [tip[0], tip[1] - foot];
    const length = Math.hypot(dx, dy);
    const back = Math.sqrt(radius * radius - (length * length) / 4);
    const side = Math.sign(dx);
    return [dx / 2 + (side * dy * back) / length, foot + dy / 2 - (side * dx * back) / length];
  };
  const blades = [s.long, s.short].map(({ tip, feet, radii }) => ({
    side: Math.sign(tip[0]),
    under: centred([tip[0], tip[1]], feet[0], radii[0]),
    over: centred([tip[0], tip[1]], feet[1], radii[1]),
    radius: radii[0],
    small: radii[1],
  }));
  const off = (p: V, q: V): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const unit = (p: V): boolean => {
    if (Math.abs(p[0]) <= half && p[1] >= 0 && p[1] <= hubAt) return true;
    if (off(p, hub) <= hubOut) return true;
    if (rays.some(({ along, bead }) => {
      const t = (p[0] - hub[0]) * along[0] + (p[1] - hub[1]) * along[1];
      const across = (p[0] - hub[0]) * along[1] - (p[1] - hub[1]) * along[0];
      return (Math.abs(across) <= half && t >= 0 && t <= s.ray) || off(p, bead) <= s.bead;
    })) return true;
    return blades.some(({ side, under, over, radius, small }) => side * p[0] >= -half && off(p, over) <= small && off(p, under) >= radius);
  };
  const turn = (p: V, angle: number): V => [p[0] * Math.cos(angle * DEG) - p[1] * Math.sin(angle * DEG), p[0] * Math.sin(angle * DEG) + p[1] * Math.cos(angle * DEG)];
  const turns = [0, -60, -120, -180, -240, -300];
  const inked = (p: V): boolean => turns.some((angle) => unit(turn(p, -angle)));
  const one: Piece[] = [
    ...disc(hub, hubOut),
    ...rays.flatMap(({ along, bead }) => [
      ...[1, -1].map((k) => seg([hub[0] + k * along[1] * half, hub[1] - k * along[0] * half], [bead[0] + k * along[1] * half, bead[1] - k * along[0] * half])),
      ...disc(bead, s.bead),
    ]),
    ...blades.flatMap(({ under, over, radius, small }) => [...disc(under, radius), ...disc(over, small)]),
  ];
  const through: Piece[] = [0, -60, -120].flatMap((angle) => [1, -1].map((k) => rotated(seg([k * half, -hubAt], [k * half, hubAt]), angle * DEG)));
  const pieces = [...through, ...turns.flatMap((angle) => one.map((piece) => rotated(piece, angle * DEG)))];
  c.fill("snow-ring", toPath(carveWhere(pieces, inked), { k: 1 }), "evenodd");
};
