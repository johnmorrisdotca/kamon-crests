import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, circleThrough, disc, inside, onCircle, rotated, seg, shortArc, thickSeg, toPath, vadd, vdist, vlen, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R, circle, ngonPoints, poly, polar } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";
import { shihoHanabishiBuild } from "./hanabishi.ts";

const hexagon = (radius: number, centre: Pt = C0) => poly(ngonPoints(6, radius, 0, centre));

export function mitsuKikkoKuzushiBuild(c: Builder): void {
  const outline: Pt[] = [[0, 0], [37, 20], [37, 54], [23, 54], [23, 29], [0, 15], [-23, 29], [-23, 54], [-37, 54], [-37, 20]];
  const apices: Pt[] = [[100, 42], [139, 103], [61, 103]];
  c.guideCircle(C0, R);
  for (const [x, y] of apices) {
    const corners: Pt[] = outline.map(([dx, dy]) => [x + dx, y + dy]);
    const band = poly(corners);
    c.guidePath(band);
    c.fill("tortoise-shell", band);
  }
}

export function mitsuyoriKikkoMochiBuild(c: Builder): void {
  c.stepRound(R);
  for (const angle of [0, 120, 240]) {
    const centre = polar(48, angle);
    const tile = hexagon(46.8, centre);
    c.guidePath(tile);
    c.guideCircle(centre, 16);
    c.fill("tortoise-shell", tile.join(circle(centre, 16)), "evenodd");
  }
}

export function kikkoHanabishiCircleBuild(c: Builder): void {
  c.stepRound(R);
  c.fill("frame", hexagon(R).join(hexagon(90)), "evenodd");
  c.guideCircle(C0, 59);
  c.guideCircle(C0, 55);
  c.fill("frame", circle(C0, 59).join(circle(C0, 55)), "evenodd");
  shihoHanabishiBuild(c, "flower-lozenge", 52);
}

const curvedShell = (reach: number, depth: number): Region => {
  const origin: V = [0, 0];
  const corners = [90, 30, -30, -90, -150, -210].map((angle) => onCircle(origin, reach, angle * DEG));
  const sideRadius = (reach ** 2 / 4 + depth ** 2) / (2 * depth);
  return corners.map((corner, i) => {
    const next = corners[(i + 1) % corners.length];
    return shortArc(circleThrough(corner, next, sideRadius, vadd(corner, next)), corner, next);
  });
};

export function sorikataKikkoKuzushiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const hull = curvedShell(R, 10.5);
  const opening = curvedShell(59, 5.3);
  const field = curvedShell(53, 4.8);
  const petals = [disc([0, 36], 13), disc([-14, 27], 13), disc([14, 27], 13), disc([0, 17], 12.5)];
  const vein = thickSeg([0, 26], [0, 53], 5.2);
  const leaves = [0, 120, 240].map((turn) => {
    const place = (region: Region) => region.map((edge) => rotated(edge, -turn * DEG));
    return { petals: petals.map(place), vein: place(vein) };
  });
  const cuts = leaves.flatMap((leaf) => [...leaf.petals.flat(), ...leaf.vein]);
  const ink = carveWhere([...field, ...cuts], (point) =>
    inside(field, point) && !leaves.some((leaf) => leaf.petals.some((petal) => inside(petal, point)) && !inside(leaf.vein, point)));

  c.fill("tortoise-shell", toPath([hull, opening], { k: 1 }), "evenodd");
  c.fill("tortoise-shell", toPath(ink, { k: 1 }), "evenodd");
}

// はこきつかう (箱亀甲), frame 41: a box seen corner-on, its three faces a hexagonal band parted by three white edges, a loop on
// each face at the window's corner, and a four-petal flower in the window. Local units, y up, angles clockwise from the top.
export const HAKO_KIKKO = {
  outer: 96, inner: 60, edge: 5, loop: [66.5, 5.2, 2.4, 62, 56],
  hub: [9, 11], stamen: [21, 2.5], divider: 2, lobe: [29.2, 22, 18.5],
} as const;

export function hakoKikkoBuild(c: Builder): void {
  const s = HAKO_KIKKO;
  c.precision(3);
  const far = 400;
  const dir = (deg: number): V => [Math.sin(deg * DEG), Math.cos(deg * DEG)];
  const cross = (u: V, p: V): number => u[0] * p[1] - u[1] * p[0];
  const dot = (u: V, p: V): number => u[0] * p[0] + u[1] * p[1];
  // The full-length line along `u`, `o` to its left.
  const along = (u: V, o: number, through: V = [0, 0]): Piece => {
    const n: V = [-u[1] * o, u[0] * o];
    const p = vadd(through, n);
    return seg([p[0] - u[0] * far, p[1] - u[1] * far], [p[0] + u[0] * far, p[1] + u[1] * far]);
  };
  // A point-up hexagon: its six sides, each on the line through two neighbouring corners.
  const hexSides = (radius: number): Piece[] => [0, 60, 120, 180, 240, 300].map((a) => {
    const p = vmul(dir(a), radius);
    const q = vmul(dir(a + 60), radius);
    return along(vunit(vsub(q, p)), 0, p);
  });
  const inHex = (radius: number, p: V): boolean => [30, 90, 150, 210, 270, 330].every((a) => dot(dir(a), p) <= radius * Math.cos(30 * DEG));

  c.guideCircle(C0, R);
  c.stepRound(s.outer);
  c.stepRound(s.inner);

  // The top face, between the edges to the upper right and upper left corners, with its loop at the window's top corner.
  const [right, left] = [dir(60), dir(300)];
  const up = dir(0);
  // The loop is a teardrop: its round head about a point on the face's middle line, its sides ruled from the head's circle to a
  // point. The white is the outer teardrop, its point past the window's corner so its tail runs into the window, less the black core, a smaller teardrop.
  const [loopAt, headOut, headIn, coreTip, tailTip] = s.loop;
  const loopCentre = vmul(up, loopAt);
  const tangents = (tip: number, r: number): [V, V][] => {
    const d = loopAt - tip;
    const a = Math.asin(r / d);
    const q: V = vmul(up, tip);
    return [1, -1].map((k): [V, V] => [q, vadd(q, vmul(dir(k * a / DEG), d * Math.cos(a)))]);
  };
  const inTear = (p: V, tip: number, r: number): boolean => {
    if (vdist(p, loopCentre) < r) return true;
    const d = loopAt - tip;
    const a = Math.asin(r / d);
    const v = vsub(p, vmul(up, tip));
    const along2 = dot(up, v);
    return along2 > 0 && Math.abs(cross(up, v)) < along2 * Math.tan(a) && along2 < d * Math.cos(a) ** 2;
  };
  const sides = [...tangents(tailTip, headOut), ...tangents(coreTip, headIn)].map(([a, b]) => along(vunit(vsub(b, a)), 0, a));
  const face = carveWhere(
    [
      ...hexSides(s.outer), ...hexSides(s.inner),
      along(right, s.edge / 2), along(right, -s.edge / 2), along(left, s.edge / 2), along(left, -s.edge / 2),
      ...sides, ...disc(loopCentre, headIn), ...disc(loopCentre, headOut),
    ],
    (p) => {
      if (!inHex(s.outer, p) || inHex(s.inner, p)) return false;
      if (cross(right, p) < s.edge / 2 || cross(left, p) > -s.edge / 2) return false;
      return !inTear(p, tailTip, headOut) || inTear(p, coreTip, headIn);
    },
  );

  // One petal of the flower, upright: two equal lobes meeting in a notch on its axis, between the white dividers at the diagonals,
  // clear of the hub's white ring, with a white stamen down its axis.
  const [hubIn, hubOut] = s.hub;
  const [stamenTo, stamenWidth] = s.stamen;
  const [lobeAt, lobeAngle, lobeR] = s.lobe;
  const lobes = [-lobeAngle, lobeAngle].map((a) => vmul(dir(a), lobeAt));
  const [d1, d2] = [dir(45), dir(315)];
  const petal = carveWhere(
    [
      ...lobes.flatMap((o) => disc(o, lobeR)), along(d1, s.divider / 2), along(d1, -s.divider / 2), along(d2, s.divider / 2), along(d2, -s.divider / 2),
      ...disc([0, 0], hubOut), ...disc([0, 0], stamenTo), along(up, stamenWidth / 2), along(up, -stamenWidth / 2),
    ],
    (p) => {
      if (vlen(p) < hubOut || !lobes.some((o) => vdist(p, o) < lobeR)) return false;
      if (cross(d1, p) < s.divider / 2 || cross(d2, p) > -s.divider / 2) return false;
      return !(Math.abs(p[0]) < stamenWidth / 2 && vlen(p) < stamenTo);
    },
  );

  for (const turn of [0, 120, 240]) c.fill("tortoise-shell", toPath(face, { k: 1, turn }));
  c.guideCircle(C0, hubIn);
  c.fill("karahana", toPath([disc([0, 0], hubIn)], { k: 1 }));
  for (const turn of [0, 90, 180, 270]) c.fill("karahana", toPath(petal, { k: 1, turn }));
}
