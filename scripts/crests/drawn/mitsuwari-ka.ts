// Three half-quinces measured from frame 28, each with its heart on the circle that cuts it in half. The circle counts 100.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import {
  DEG, arcTo, carveWhere, circleCircle, disc, inside, lineCircle, lineLine, mirrored, moved, nearest, onCircle, reversedRun,
  rotated, seg, shortArc, tangentCircle, toPath, touch, vadd, vdist, vmul, vsub, vunit,
} from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";

// One quince is drawn with its heart at (0, 0) and y running in to the middle of the circle, at (0, 100).
const HEART: V = [0, 0];
const RIM: Circle = { c: [0, 100], r: 100 };
const HALF_WHITE = 1.3;
const HEART_RADIUS = 7;
const CORNER = 13;

const INWARD_BAND: Circle = { c: [0, -5], r: 60 };
const SIDE_BAND: Circle = { c: [31, -5], r: 42 };
const cutOutside = ({ c, r }: Circle): Circle => ({ c, r: r + 3 });
const inwardCut = cutOutside(INWARD_BAND);
const sideCut = cutOutside(SIDE_BAND);

const mirror = ([x, y]: V): V => [-x, y];
const mirroredLoop = (loop: Region): Region => reversedRun(loop.map(mirrored));
const within = ({ c, r }: Circle, p: V): boolean => vdist(c, p) < r;

/** A band 6 wide inside the circle `outer`, with a round knob that turns in at each end, `half` degrees either side of `axis`. */
const band = (outer: Circle, axis: number, half: number): Region => {
  const edge: Circle = { c: HEART, r: outer.r };
  const inner: Circle = { c: HEART, r: outer.r - 6 };
  const knob: Circle = { c: onCircle(HEART, outer.r - 6, (90 - half) * DEG), r: 6 };
  const bend = tangentCircle(inner, -1, knob, 1, 6, [0, inner.r]);
  const end = touch(edge, knob);
  const turned = touch(knob, bend);
  const join = touch(inner, bend);
  const cap: Region = [arcTo(knob, end, turned, false), shortArc(bend, turned, join)];
  const outline = [shortArc(edge, mirror(end), end), ...cap, shortArc(inner, join, mirror(join)), ...mirroredLoop(cap)];

  return outline.map((piece) => moved(rotated(piece, (axis - 90) * DEG), outer.c));
};

type Line = [V, V];
/** The line moved `by` to its right. */
const beside = ([a, b]: Line, by: number): Line => {
  const d = vunit(vsub(b, a));
  const across = vmul([d[1], -d[0]], by);

  return [vadd(a, across), vadd(b, across)];
};
// The white line between an inward lobe and the side lobe beside it, and the one between two quinces, from the rim to the middle.
const shared: Line = [[32, 41], [43, 57]];
const third: Line = [vadd(RIM.c, vmul([Math.sin(60 * DEG), -Math.cos(60 * DEG)], RIM.r)), RIM.c];
/** The compass set to `CORNER` touches both white lines, on the given side of the shared one. */
const cornerBeside = (side: 1 | -1): Circle => ({
  c: lineLine(...beside(shared, side * (HALF_WHITE + CORNER)), ...beside(third, -HALF_WHITE - CORNER)), r: CORNER,
});
const footOf = (from: V, line: Line): V => {
  const d = vunit(vsub(line[1], line[0]));
  const w = vsub(from, line[0]);

  return vadd(line[0], vmul(d, w[0] * d[0] + w[1] * d[1]));
};

const inwardLobe = (): Region => {
  const corner = cornerBeside(-1);
  const crown: Circle = { c: [0, corner.c[1] - Math.sqrt((100 - CORNER) ** 2 - corner.c[0] ** 2)], r: 100 };
  const edge = beside(shared, -HALF_WHITE);
  const start = nearest(lineCircle(...edge, inwardCut.c, inwardCut.r), shared[0]);
  const bend = footOf(corner.c, edge);
  const join = touch(crown, corner);
  const right: Region = [seg(start, bend), shortArc(corner, bend, join)];

  return [...right, shortArc(crown, join, mirror(join)), ...mirroredLoop(right), shortArc(inwardCut, mirror(start), start)];
};

const sideLobe = (): Region => {
  const corner = cornerBeside(1);
  const edge = beside(shared, HALF_WHITE);
  const parting = beside(third, -HALF_WHITE);
  const start = nearest(lineCircle(...edge, sideCut.c, sideCut.r), shared[0]);
  const bend = footOf(corner.c, edge);
  const tip = footOf(corner.c, parting);
  const rimEnd = nearest(lineCircle(...parting, RIM.c, RIM.r), third[0]);
  const rimStart = nearest(circleCircle(sideCut.c, sideCut.r, RIM.c, RIM.r), [66, 22]);

  return [seg(start, bend), shortArc(corner, bend, tip), seg(tip, rimEnd), shortArc(RIM, rimEnd, rimStart), shortArc(sideCut, rimStart, start)];
};

const insideRim = (loops: Region[]): Region[] =>
  carveWhere([...loops.flat(), ...disc(RIM.c, RIM.r)], (p) => within(RIM, p) && loops.some((loop) => inside(loop, p)));

/** The flower's middle petal stands between the two seams with a stamen in it, and half of each side petal lies along the rim. */
const flower = (): Region[] => {
  const slope = 1.2;
  const halfSeam = Math.hypot(1, slope) * HALF_WHITE;
  const gap: Circle = { c: HEART, r: HEART_RADIUS + 2 * HALF_WHITE };
  const base: Circle = { c: HEART, r: 28 };
  const middle: Circle[] = [base, { c: [0, 34], r: 10 }, { c: [12, 25], r: 11 }, { c: [-12, 25], r: 11 }];
  const side: Circle[] = [base, { c: [25, 13], r: 12 }, { c: [43, 10], r: 10 }];
  const stamen: Circle = { c: [0, 21], r: 2 };
  const seams = [-1, 1].flatMap((way) => [-1, 1].map((edge) => seg([0, way * halfSeam], [edge * 60, 60 * slope + way * halfSeam])));
  const stem = [-1, 1].map((edge) => seg([edge * stamen.r, 0], [edge * stamen.r, stamen.c[1]]));
  const circles = [RIM, gap, ...middle, ...side.slice(1), ...side.slice(1).map(({ c, r }) => ({ c: mirror(c), r })), stamen];

  return carveWhere([...circles.flatMap(({ c, r }) => disc(c, r)), ...seams, ...stem], (p) => {
    const x = Math.abs(p[0]);
    if (!within(RIM, p) || within(gap, p)) return false;
    if (p[1] < slope * x - halfSeam) return side.some((circle) => within(circle, [x, p[1]]));
    const onStamen = within(stamen, p) || (x < stamen.r && p[1] < stamen.c[1]);

    return p[1] > slope * x + halfSeam && !onStamen && middle.some((circle) => within(circle, p));
  });
};

export function mitsuwariKaBuild(c: Builder): void {
  c.precision(3);
  const onRim = (loops: Region[]): Region[] => loops.map((loop) => loop.map((piece) => moved(rotated(piece, Math.PI), RIM.c)));
  const sideBand = band(SIDE_BAND, 42.6, 42.6);
  const lobes = onRim([
    inwardLobe(), sideLobe(), mirroredLoop(sideLobe()),
    ...insideRim([band(INWARD_BAND, 90, 27.8), sideBand, mirroredLoop(sideBand)]),
  ]);
  const petals = onRim([...flower(), ...insideRim([disc(HEART, HEART_RADIUS)])]);

  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("quince-lobes", toPath(lobes, { k: R / RIM.r, turn }));
  for (const turn of [0, 120, 240]) c.fill("karahana", toPath(petals, { k: R / RIM.r, turn }));
}
