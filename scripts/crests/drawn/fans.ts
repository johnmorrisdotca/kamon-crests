// Crests of fans, ruled and struck: the folding fan of five bones. Each is set out in its own frame, the centre at (0, 0), x to the
// right and y up. The folding fan is measured from the fan of the 1892 crest book's 五本骨日の丸扇
// (伊呂波分新撰紋帳, frame 35, right page, third row, fourth column from the right), and drawn with or without its sun disc; the drawing
// is this construction.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { centred } from "./arms.ts";
import { DEG, arcTo, carve, carveWhere, disc, inside, lineCircle, nearest, seg, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";

/** The folding fan with five bones, 五本骨扇, in the units of its cell (half the fan's width is 99), the pivot of the bones at (0, `pivot`). */
interface Fan {
  pivot: number;
  /** The paper: the band between two arcs about the pivot, between the outer edge of the left bone and the white beside the guard. */
  outer: number;
  inner: number;
  /** A bone's width, the guard's, the white between the guard and the paper, and where the bones end under the paper. */
  bone: number;
  guard: number;
  gap: number;
  top: number;
  /** How far the butts of the bones reach beyond the pivot, the guard's end and the guard's top. */
  butt: number;
  /** The radius of a butt's round end. */
  knob: number;
  tail: number;
  tip: number;
}

const FAN: Fan = { pivot: -43, outer: 119, inner: 54, bone: 5, guard: 7, gap: 1.65, top: 52.35, butt: 32, knob: 4.5, tail: 34, tip: 119 };
/** The sun disc's radius in 五本骨日の丸扇, to the middle of its printed line, fitted on the cell in frame 35. */
const SUN_R = 29.5;
const LEFT = -56;
const GUARD = 56;
const BONES = [-56, -28, 0, 28];

/** The direction `deg` clockwise from upright, and the direction at a right angle to it, to its right. */
const along = (deg: number): V => [Math.sin(deg * DEG), Math.cos(deg * DEG)];
const across = (deg: number): V => [Math.cos(deg * DEG), -Math.sin(deg * DEG)];
const at = (p: V, deg: number, t: number, s = 0): V => [p[0] + t * along(deg)[0] + s * across(deg)[0], p[1] + t * along(deg)[1] + s * across(deg)[1]];
/** The arc of `circle` from `from` to `to` that passes through `via`. */
const arcVia = (circle: Circle, from: V, to: V, via: V): Region[number] => {
  const angle = (q: V): number => Math.atan2(q[1] - circle.c[1], q[0] - circle.c[0]);
  const ccw = (a: number): number => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

  return arcTo(circle, from, to, ccw(angle(via) - angle(from)) < ccw(angle(to) - angle(from)));
};

/** A bone above the pivot: two ruled sides and, at the top, an arc of the circle about the pivot; its foot is lost under the guard's white. */
const bone = (f: Fan, p: V, deg: number): Region => {
  const h = f.bone / 2;
  const t = Math.sqrt(f.top * f.top - h * h);
  const [l, r] = [at(p, deg, t, -h), at(p, deg, t, h)];

  return [seg(at(p, deg, 0, -h), l), shortArc({ c: p, r: f.top }, l, r), seg(r, at(p, deg, 0, h)), seg(at(p, deg, 0, h), at(p, deg, 0, -h))];
};

/**
 * The butt of a bone beyond the pivot: a round end, a circle, and the two ruled lines from the pivot that
 * touch it, so that it is narrow at the pivot and broad at the end.
 */
const butt = (f: Fan, p: V, deg: number): Region => {
  const h = f.knob;
  const d = f.butt - h;
  const c: V = at(p, deg, -d);
  const alpha = Math.asin(h / d) / DEG;
  const length = Math.sqrt(d * d - h * h);
  const [a, b] = [at(p, deg + 180 - alpha, length), at(p, deg + 180 + alpha, length)];

  return [seg(p, a), arcVia({ c, r: h }, a, b, at(p, deg, -f.butt)), seg(b, p)];
};

/** The outline of the fan: the paper, the bones and their butts with the white round the guard cut from them, and the guard. */
const outlines = (f: Fan): { paper: Region; bones: Region[]; white: Region[]; guard: Region[] } => {
  const p: V = [0, f.pivot];
  const o: V = p;
  const reach = (deg: number, off: number, r: number, from: V = p): V => nearest(lineCircle(at(p, deg, 0, off), at(p, deg, 1, off), from, r), at(p, deg, Math.hypot(r, off), off));
  const [l1, l0] = [reach(LEFT, -f.bone / 2, f.outer, o), reach(LEFT, -f.bone / 2, f.inner)];
  const edge = -(f.guard / 2 + f.gap);
  const [r1, r0] = [reach(GUARD, edge, f.outer, o), reach(GUARD, edge, f.inner)];
  const paper: Region = [seg(l0, l1), shortArc({ c: o, r: f.outer }, l1, r1), seg(r1, r0), shortArc({ c: p, r: f.inner }, r0, l0)];
  const g = f.guard / 2;
  const tc = f.tail - g;
  const tipAt = Math.sqrt(f.tip * f.tip - g * g);
  const [gl, gr] = [at(p, GUARD, tipAt, -g), at(p, GUARD, tipAt, g)];
  const [bl, br] = [at(p, GUARD, -tc, -g), at(p, GUARD, -tc, g)];
  const guard: Region = [seg(bl, gl), shortArc({ c: p, r: f.tip }, gl, gr), seg(gr, br), arcVia({ c: at(p, GUARD, -tc), r: g }, br, bl, at(p, GUARD, -f.tail))];
  const white = thickSeg(at(p, GUARD, -f.tail - 2), at(p, GUARD, 104), 2 * (g + f.gap));

  return { paper, bones: BONES.flatMap((deg) => [bone(f, p, deg), butt(f, p, deg)]), white: [white], guard: [guard] };
};

/**
 * The five-bone fan, 五本骨扇, open. Its pivot is the point the bones turn on. The paper is the band between two circles about the
 * pivot, from the outer edge of the left bone to the white beside the guard on the right; the guard is a plain bar on top, with a
 * white either side of it, and the other four bones pass under it, showing below the paper
 * and beyond the pivot as round-ended butts that are narrow where they start. Everything is ruled or struck from the pivot.
 */
export const gohonOgiBuild = (c: Builder, part: string, reach: number, sun?: string): void => {
  const f = FAN;
  const o = outlines(f);
  // The sun disc of 五本骨日の丸扇: a circle of 29.5 to the middle of its printed line, on the axis, its white ring touching the
  // paper's inner edge (the cell's fit puts the centre 85 above the pivot, 0.7 higher, within the fit's rms of 0.7).
  const sunAt: V = [0, f.pivot + f.inner + SUN_R + f.gap / 2];
  const disk = (r: number): Region[] => (sun === undefined ? [] : [disc(sunAt, r)]);
  const { sets, placing } = centred([[o.paper], disk(SUN_R + f.gap / 2), o.bones, o.white, o.guard, [], disk(SUN_R - f.gap / 2)], reach);
  c.guideCircle(C0, reach);
  c.fill(part, toPath(sun === undefined ? sets[0] : carve(sets[0], sets[1]), placing));
  c.group(() => c.fill(part, toPath(carve(sets[2], sets[3]), placing)));
  c.fill(part, toPath(carve([sets[4][0]], sets[4].slice(1)), placing));
  if (sun !== undefined) c.fill(sun, toPath(sets[6], placing));
};

/**
 * The round fan 団扇, measured from the ringed crest of the 1892 book (frame 26), in the page's own units, so that every compass width
 * is a whole number: the paper a circle of 70 about (0, 21), and the pivot of the ribs 64 below that centre, at (0, -43). The paper is
 * cut below by two ruled lines from the top of the handle, (±7, -43), through (±19, -38); the handle is 14 wide and hangs from the
 * pivot down to -91. Twenty white ribs, 6.4 degrees apart, run from a hub of 8 about the pivot out to a black rim 2 wide: each is
 * the narrow wedge between two lines ruled through the pivot 1.1 degrees apart, so it is 2.5 wide at the top of the paper. A white
 * arc between circles of 57 and 59 about the pivot binds them.
 */
const UCHIWA = { reach: Math.hypot(7, 91), rib: 0.55, step: 6.4, count: 20 };

export const uchiwaBuild = (c: Builder, part: string, reach = UCHIWA.reach): void => {
  const placing = { k: reach / UCHIWA.reach };
  const q: V = [0, -43];
  const paper = disc([0, 21], 70);
  const edge = disc([0, 21], 68);
  const sides: [V, V][] = [[[7, -43], [19, -38]], [[-7, -43], [-19, -38]]];
  const lines = sides.map(([a, b]) => seg(a, [a[0] + (b[0] - a[0]) * 8, a[1] + (b[1] - a[1]) * 8]));
  const ribs = Array.from({ length: UCHIWA.count }, (_, i) => (i - (UCHIWA.count - 1) / 2) * UCHIWA.step);
  const hub = disc(q, 8);
  const rays = ribs.flatMap((deg) => [seg(q, at(q, deg - UCHIWA.rib, 140)), seg(q, at(q, deg + UCHIWA.rib, 140))]);
  const onRib = (p: V): boolean => {
    const deg = Math.atan2(p[0] - q[0], p[1] - q[1]) / DEG;

    return ribs.some((one) => Math.abs(deg - one) < UCHIWA.rib) && !inside(hub, p);
  };
  const band = [disc(q, 57), disc(q, 59)];
  const handle: Region = [seg([-7, -43], [7, -43]), seg([7, -43], [7, -91]), seg([7, -91], [-7, -91]), seg([-7, -91], [-7, -43])];
  const above = (p: V): boolean => sides.every(([a, b], i) => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * (i === 0 ? 1 : -1) > 0);
  const white = (p: V): boolean => inside(edge, p) && (onRib(p) || (inside(band[1], p) && !inside(band[0], p)));
  const ink = carveWhere([...paper, ...edge, ...lines, ...rays, ...hub, ...band.flat(), ...handle], (p) => ((inside(paper, p) && above(p)) || inside(handle, p)) && !white(p));
  c.guideCircle(C0, reach);
  c.fill(part, toPath(ink, placing));
};
