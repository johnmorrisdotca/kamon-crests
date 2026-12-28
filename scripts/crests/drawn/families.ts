// Crests of plain discs, bars, lozenges and well curbs, each set out in its own frame: the centre at (0, 0), x to the right, y up,
// and the crest's outermost circle at 100. Each build takes its proportions from the crest that calls it: some are measured
// from the crest's own cell in the crest book of 1892, some from a public picture (never traced). Which one is named in each
// crest's own note and in docs/provenance.md; the defaults written here are the older, picture-measured ones.
import { clockwiseOutline } from "../library/layers.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0, CX, CY, Path, R } from "../../construct/geo.ts";
import { DEG, carve, carveWhere, disc, inside, lineLine, onPage, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

/** The point at distance `r` from the centre at clock angle `deg` (0 straight up, clockwise). */
const at = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));

/**
 * Discs on a circle, and perhaps one at the centre: the three stars 三つ星, the seven luminaries 七曜, the nine 九曜 in a ring.
 * The circle of the centres is struck at `ring`; the compass is stepped round it from the top for three and for six, and the
 * diameters are ruled through the centres for the rest. Each disc is `r` across the radius, and the outermost of them reach 100.
 */
export const discsBuild = (c: Builder, part: string, reach: number, o: { n: number; ring: number; r: number; centre?: number; clockwise?: boolean }): void => {
  const placing: Placing = { k: reach / 100 };
  const k = placing.k;
  if (o.n === 3 || o.n === 6) c.stepRound(o.ring * k);
  else c.guideCircle(C0, o.ring * k);
  c.guideSpokes(o.n % 2 === 0 ? o.n / 2 : o.n, 0, reach);
  const fill = (centre: V, radius: number): void => {
    const circle = disc(centre, radius);
    c.fill(part, toPath([o.clockwise ? clockwiseOutline(circle) : circle], placing));
  };
  if (o.centre !== undefined) fill([0, 0], o.centre);
  for (let i = 0; i < o.n; i += 1) fill(at(o.ring, (360 * i) / o.n), o.r);
};

/**
 * Bars pulled across a ring (引両). Each bar is the space between two level lines ruled the full width of the layout circle, and
 * it ends on that circle, under the ring. `offsets` are the bars' centres from the middle, `h` the thickness of one, `ring` the
 * ring's width where the crest's own cell prints it, in place of the package's medium ring. With `gap`, where the book draws the
 * ring's inner line unbroken past the bars' ends, each bar ends that far short of the ring instead.
 */
export const hikiryoBuild = (c: Builder, part: string, offsets: number[], h: number, ring?: number, gap = 0): void => {
  const inner = c.ring("ring-medium", R, ring);
  const end = gap ? inner - gap : R;
  if (gap) c.guideCircle(C0, end);
  // Half of the chord the end circle cuts from a level line at height `y`.
  const half = (y: number): number => Math.sqrt(end * end - (y - CY) ** 2);
  for (const dy of offsets) {
    const y = CY + dy;
    const [top, foot] = [y - h / 2, y + h / 2];
    c.guideLine([CX - R, top], [CX + R, top]);
    c.guideLine([CX - R, foot], [CX + R, foot]);
    c.fill(part, new Path().M([CX - half(top), top]).L([CX + half(top), top]).A(end, 0, 1, [CX + half(foot), foot]).L([CX - half(foot), foot]).A(end, 0, 1, [CX - half(top), top]).Z());
  }
};

/** A line of the frame: `y = slope * x + off`, as two points on it. */
type Ruled = { slope: number; off: number };
const through = (l: Ruled): [V, V] => [[0, l.off], [100, l.off + l.slope * 100]];
const cross = (p: Ruled, q: Ruled): V => lineLine(...through(p), ...through(q));
const flipY = (p: V): V => [p[0], -p[1]];
const flipXY = (p: V): V => [-p[0], p[1]];

/**
 * The split lozenge 割菱: a lozenge 5 wide to 4 high (its corners at 100 and 80), cut into four like lozenges by two narrow white
 * bands that run along its sides, each band `gap` up the page from the centre where it leaves the corner of its lozenge. Eight
 * lines are ruled: the four sides, and the two edges of each band.
 */
export const wariBishiBuild = (c: Builder, part: string, reach: number): void => {
  const placing: Placing = { k: reach / 100 };
  const [a, b, gap] = [100, 80, 4];
  const s = b / a;
  const line = (l: Ruled): void => c.guideLine(onPage(through(l)[0], placing), onPage(through(l)[1], placing));
  // The four sides of the lozenge, then the two edges of the band that rises and of the band that falls.
  const [o1, o2, o3, o4]: Ruled[] = [{ slope: s, off: b }, { slope: -s, off: b }, { slope: s, off: -b }, { slope: -s, off: -b }];
  const [riseUp, riseDown, fallUp, fallDown]: Ruled[] = [{ slope: s, off: gap }, { slope: s, off: -gap }, { slope: -s, off: gap }, { slope: -s, off: -gap }];
  c.guideCircle(C0, reach);
  c.guideCircle(C0, b * placing.k);
  c.guideLine(onPage([-a, 0], placing), onPage([a, 0], placing));
  c.guideLine(onPage([0, -b], placing), onPage([0, b], placing));
  for (const l of [o1, o2, o3, o4, riseUp, riseDown, fallUp, fallDown]) line(l);
  const top: V[] = [cross(o1, o2), cross(o2, riseUp), cross(riseUp, fallUp), cross(fallUp, o1)];
  const right: V[] = [cross(riseDown, o2), cross(o2, o3), cross(o3, fallUp), cross(fallUp, riseDown)];
  // Clockwise from the top: the top lozenge, the right, the bottom (the top one's reflection), the left.
  c.fill(part, toPath([polygon(top)], placing));
  c.fill(part, toPath([polygon(right)], placing));
  c.fill(part, toPath([polygon(top.map(flipY).reverse())], placing));
  c.fill(part, toPath([polygon(right.map(flipXY).reverse())], placing));
};

/**
 * The pine-bark lozenge 松皮菱: three lozenges stood one on another, the middle one the largest, so that the sides step in where
 * they meet. The middle one's corners are at 100 and `mid`; the top and the bottom one stand `cy` off the centre, `w` wide and
 * `h` high. The outline is the three taken together: twelve ruled lines, the white of the notches between.
 */
interface Matsukawa { cy: number; w: number; h: number; mid: number }
const matsukawaLozenges = (m: Matsukawa): V[][] => {
  const lozenge = (cy: number, w: number, h: number): V[] => [[0, cy + h], [w, cy], [0, cy - h], [-w, cy]];
  return [lozenge(m.cy, m.w, m.h), lozenge(0, 100, m.mid), lozenge(-m.cy, m.w, m.h)];
};

export const matsukawaOutline = (m: Matsukawa): Region[] => carve(matsukawaLozenges(m).map(polygon), []);

export const matsukawaBuild = (c: Builder, part: string, reach: number, m: Matsukawa): void => {
  const placing: Placing = { k: reach / 100 };
  const tip = m.cy + m.h;
  c.guideCircle(C0, reach);
  c.guideCircle(C0, tip * placing.k);
  c.guideCircle(C0, m.mid * placing.k);
  c.guideLine(onPage([-100, 0], placing), onPage([100, 0], placing));
  c.guideLine(onPage([0, -tip], placing), onPage([0, tip], placing));
  for (const shape of matsukawaLozenges(m)) for (let i = 0; i < 4; i += 1) c.guideLine(onPage(shape[i], placing), onPage(shape[(i + 1) % 4], placing));
  c.fill(part, toPath(matsukawaOutline(m), placing));
};

/**
 * The well curb 井筒: two upright bars and two level bars crossing square, each 54 wide, their inner edges 27.5 from the centre,
 * the ends standing out 18.5 past the crossings; a square hole in the middle. The outermost corners stand on the layout circle.
 */
const izutsuRails = (inner: number, outer: number, end: number): Region[] => {
  const bar = (x0: number, y0: number, x1: number, y1: number): Region => polygon([[x0, y1], [x1, y1], [x1, y0], [x0, y0]]);
  // The upright bars, the level bars; each side of each is a line ruled across the layout circle.
  const bars: Region[] = [];
  for (const side of [-1, 1]) {
    const [lo, hi] = side < 0 ? [-outer, -inner] : [inner, outer];
    bars.push(bar(lo, -end, hi, end), bar(-end, lo, end, hi));
  }
  return bars;
};

/** The same well curb set square or stood on a corner. The narrow form changes the width of its four rails; `end` is how far the rails' ends stand out. */
export const izutsuBuild = (c: Builder, part: string, reach: number, { turn = 0, inner = 27.5, outer = 81.5, end = 100 } = {}): void => {
  const placing: Placing = { k: reach / Math.hypot(outer, end), turn };
  c.guideCircle(C0, reach);
  c.fill(part, toPath(carve(izutsuRails(inner, outer, end), []), placing));
};

/**
 * 花形井筒 (frame 6, right r1c2): two centres coincide, one well frame a half right angle from the other. Each frame's own
 * corners are solid; where the two frames cross, the eight crossings go over and under in turn, the rail beneath parted from
 * the one above by a white line down each of its sides. The rails are as wide as lets that line end on the corner it reaches.
 * A quarter turn lays the weave on itself.
 */
export const hanagataIzutsuBuild = (c: Builder, part: string, reach: number): void => {
  const [inner, gap, end] = [48, 2.4, 87];
  const outer = inner * Math.SQRT2 - gap - 0.05;
  const k = reach / Math.hypot(outer, end);
  const way = (angle: number): V => [Math.cos(angle * DEG), Math.sin(angle * DEG)];
  const bar = (angle: number): Region => {
    const n = way(angle);
    const middle: V = [(n[0] * (inner + outer)) / 2, (n[1] * (inner + outer)) / 2];
    const half: V = [-n[1] * end, n[0] * end];

    return thickSeg([middle[0] - half[0], middle[1] - half[1]], [middle[0] + half[0], middle[1] + half[1]], outer - inner);
  };
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  const bars = new Map(angles.map((angle) => [angle, bar(angle)]));
  const crossings = [0, 90, 180, 270].flatMap((turn) =>
    ([[90, 135], [45, 90]] as const).map(([over, under]) => ({ over: (over + turn) % 360, under: (under + turn) % 360 })),
  );
  /** Paper where a point of the rail beneath lies within the white line beside the rail above, clear of every other rail. */
  const parted = (point: V): boolean =>
    crossings.some(({ over, under }) => {
      const out = point[0] * way(over)[0] + point[1] * way(over)[1];
      if (!((out > inner - gap && out < inner) || (out > outer && out < outer + gap))) return false;

      return angles.every((angle) => inside(bars.get(angle) as Region, point) === (angle === under));
    });
  // The two ruled sides of each white line.
  const sides = crossings.flatMap(({ over }) => {
    const n = way(over);

    return [inner - gap, outer + gap].map((out) => seg([out * n[0] + end * n[1], out * n[1] - end * n[0]], [out * n[0] - end * n[1], out * n[1] + end * n[0]]));
  });
  const outlines = [...[...bars.values()].flat(), ...sides];
  c.guideCircle(C0, reach);
  c.fill(part, toPath(carveWhere(outlines, (point) => [...bars.values()].some((rail) => inside(rail, point)) && !parted(point)), { k }), "evenodd");
};
