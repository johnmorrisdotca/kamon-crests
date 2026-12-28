import type { Builder } from "../../construct/builder.ts";
import { carve, circleCircle, circleThrough, disc, nearest, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import type { Region, V } from "../../construct/compass.ts";

type Blade = { base: V; tip: V; radius: number; stripe?: [V, V] };

const motif = "bamboo-grass";
/** The white between the leaves, and between a leaf and what lies behind it. */
const LINE = 2;
const edge = (a: V, b: V, radius: number, near: V) => shortArc(circleThrough(a, b, radius, near), a, b);

function outline({ base, tip, radius }: Blade): Region {
  const normal: V = [tip[1] - base[1], base[0] - tip[0]];
  const x = (base[0] + tip[0]) / 2;
  const y = (base[1] + tip[1]) / 2;

  return [
    edge(base, tip, radius, [x + normal[0], y + normal[1]]),
    edge(tip, base, radius, [x - normal[0], y - normal[1]]),
  ];
}

/** A blade with the white line about it: the circles of its two edges, each struck wider by the line's width. */
function margin(blade: Blade): Region {
  const [one, two] = outline(blade).map((piece) => piece as Extract<Region[number], { t: "A" }>);
  const corners = circleCircle(one.c, one.r + LINE, two.c, two.r + LINE);
  const base = nearest(corners, blade.base);
  const tip = nearest(corners, blade.tip);

  return [shortArc({ c: one.c, r: one.r + LINE }, base, tip), shortArc({ c: two.c, r: two.r + LINE }, tip, base)];
}

const along = ({ base, tip }: Blade, t: number): V => [base[0] + (tip[0] - base[0]) * t, base[1] + (tip[1] - base[1]) * t];

function foliage(c: Builder, blades: Blade[], k: number): void {
  blades.forEach((blade, i) => {
    const rib = thickSeg(along(blade, 0.1), blade.tip, 2.15);
    const mark = blade.stripe ? [thickSeg(...blade.stripe, 1.55)] : [];
    const exposed = carve([outline(blade)], [rib, ...mark, ...blades.slice(i + 1).map(margin)]);
    c.fill(motif, toPath(exposed, { k }), "evenodd");
  });
}

// Every leaf springs from under the front one, so their other bases are covered and one white line parts each pair.
const common: Blade[] = [
  { base: [-2, 24], tip: [-96, -5], radius: 100 },
  { base: [15, 22], tip: [96, -14], radius: 98 },
  { base: [14, 25], tip: [-83, -40], radius: 100 },
  { base: [14, 24], tip: [73, -61], radius: 86 },
  { base: [25, 32], tip: [-62, -70], radius: 100 },
];

function snow(c: Builder, blades: Blade[], k: number, slim: boolean): void {
  const outer = [
    // Lower rounds behind the leaves: the snow comes down to them all the way across.
    disc([-69, 28], 14), disc([-52, 34], 17), disc([-30, 40], 19), disc([-10, 42], 20),
    disc([10, 41], 22), disc([31, 36], 19), disc([52, 28], 19), disc([69, 24], 14),
    disc([0, 67], 28), disc([-29, 61], 27), disc([29, 61], 27),
    disc([-53, 49], 24), disc([53, 49], 24),
    disc([-73, 37], 16), disc([73, 37], 16),
  ];
  const bladeMasks = blades.map(margin);
  const cuts = [
    disc([-45, 70], 5.1), disc([45, 70], 5.1),
    thickSeg([-55, 39], [-67, 49], 1.7), thickSeg([-55, 39], [-54, 58], 1.7),
    thickSeg([55, 39], [67, 49], 1.7), thickSeg([55, 39], [54, 58], 1.7),
    thickSeg([0, 23], [0, 73], 1.8), thickSeg([0, 51], [-20, 64], 1.65), thickSeg([0, 51], [20, 64], 1.65),
    ...bladeMasks,
  ];
  const roots = slim ? [-21, 0, 21] : [-48, -32, -16, 0, 16, 32, 48];
  const stalks = roots.map((x) => thickSeg([x * 1.28, -5], [x, -93 + Math.abs(x) * 0.11], slim ? 9 : 5.9));

  c.fill(motif, toPath(carve(stalks, bladeMasks), { k }), "evenodd");
  c.fill(motif, toPath(carve(outer, cuts), { k }), "evenodd");
  foliage(c, blades, k);
}

export function yukimochiNeZasaBuild(c: Builder): void {
  c.precision(3);
  c.guideSpokes(4, 0, R);
  snow(c, common, 0.94, true);
}
