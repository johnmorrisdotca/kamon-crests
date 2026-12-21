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
    c.stepRound(46.8, centre);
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

export const CHUWA_NI_WARI_KIKKO = {
  cut: -31.9, bar: 1.15, slope: 0.43, outer: [86.3, 68.1], channel: [57.7, 45.2], line: [49.8, 38.3], thin: 2.3,
  hub: [10.8, 13.1], parting: 2.3, stamen: [2.55, 24.75, 4.4, 1.85, 21.9],
  flick: { tip: [0.6, 35.6], base: [-6.5, 1.7, 29.7], tail: [-5.7, 29, -15.1, 25.6, 1.28] },
  top: { core: 33, lobe: [33.2, 9.05], side: [26, 26.7, 10.5] }, side: { core: 31.3, lobe: [14, 26.7, 8.5] },
} as const;

export function chuwaNiWariKikkoBuild(c: Builder): void {
  const s = CHUWA_NI_WARI_KIKKO;
  c.precision(3);
  c.ring("ring-medium");
  const far = 400;
  const o: V = [0, s.cut];
  const at = (x: number, y: number): V => [x, s.cut + y];
  const dir = (deg: number): V => [Math.cos(deg * DEG), Math.sin(deg * DEG)];
  const cross = (u: V, p: V): number => u[0] * p[1] - u[1] * p[0];
  // The full-length line along `u` through `p`, moved `off` to its left.
  const along = (u: V, p: V, off = 0): Piece => {
    const q = vadd(p, [-u[1] * off, u[0] * off]);
    return seg(vsub(q, vmul(u, far)), vadd(q, vmul(u, far)));
  };
  const roofLeft = vunit([1, s.slope]);
  const roofRight = vunit([1, -s.slope]);
  // A hexagon split across its middle at the cut: its apex `a` above the cut on the axis, its upright sides `h` either side.
  const sides = (a: number, h: number): Piece[] => [
    along([0, 1], at(-h, 0)), along([0, 1], at(h, 0)), along(roofLeft, at(0, a)), along(roofRight, at(0, a)),
  ];
  const inHex = (a: number, h: number, p: V): boolean => Math.abs(p[0]) <= h && p[1] - s.cut <= a - s.slope * Math.abs(p[0]);
  const [la, lh] = s.line;
  const lineOut: [number, number] = [la + s.thin / 2 / Math.cos(Math.atan(s.slope)), lh + s.thin / 2];
  const lineIn: [number, number] = [la - s.thin / 2 / Math.cos(Math.atan(s.slope)), lh - s.thin / 2];

  // The layout, every circle about the crest's centre: the outer shell's lower corners stand on the circle the motif reaches,
  // where the cut's lower line crosses it, and its shoulders on a second circle; each shell's apex is where a circle crosses the
  // axis, and each inner shell's upright sides stand where a circle crosses the cut's upper line.
  const [oa, oh] = s.outer;
  const top = s.cut + s.bar;
  const feet = [s.channel, lineOut, lineIn].map(([, h]) => Math.hypot(h, top));
  const apexes = [oa, s.channel[0], lineOut[0], lineIn[0]].map((a) => a + s.cut);
  for (const r of [Math.hypot(oh, s.cut - s.bar), Math.hypot(oh, s.cut + oa - s.slope * oh), ...feet, ...apexes]) c.guideCircle(C0, r);
  c.guideLine([C0[0], C0[1] - R], [C0[0], C0[1] + R]);

  const shell = carveWhere(
    [
      along([1, 0], at(0, -s.bar)), along([1, 0], at(0, s.bar)),
      ...sides(oa, oh), ...sides(s.channel[0], s.channel[1]), ...sides(lineOut[0], lineOut[1]), ...sides(lineIn[0], lineIn[1]),
    ],
    (p) => {
      if (p[1] < s.cut - s.bar || !inHex(oa, oh, p)) return false;
      if (p[1] <= s.cut + s.bar || !inHex(s.channel[0], s.channel[1], p)) return true;
      return inHex(lineOut[0], lineOut[1], p) && !inHex(lineIn[0], lineIn[1], p);
    },
  );

  // The half flower about the middle of the cut: a black hub in a white ring, a top petal and two side petals parted by white
  // lines on the diagonals, each petal ending in round lobes, with white stamens.
  const [hubIn, hubOut] = s.hub;
  const [stamenHalf, stamenTop, sideAt, sideHalf, sideEnd] = s.stamen;
  const topCap = at(0, stamenTop - stamenHalf);
  const sideCaps = [at(sideEnd - sideHalf, sideAt), at(-(sideEnd - sideHalf), sideAt)];
  // The flick in the top petal, left of its stamen as the cell prints it, with no partner: a white wedge, its point up and to
  // the right, its base level, and a white tail ruled from the base down to the left and cut square.
  const tip = at(s.flick.tip[0], s.flick.tip[1]);
  const [baseLeft, baseRight, baseY] = s.flick.base;
  const [b1, b2] = [at(baseLeft, baseY), at(baseRight, baseY)];
  const [t0x, t0y, t1x, t1y, tailHalf] = s.flick.tail;
  const [t0, t1] = [at(t0x, t0y), at(t1x, t1y)];
  const tailDir = vunit(vsub(t0, t1));
  const tailNormal: V = [-tailDir[1], tailDir[0]];
  const inWedge = (p: V): boolean => p[1] > baseY + s.cut && cross(vunit(vsub(tip, b1)), vsub(p, b1)) < 0 && cross(vunit(vsub(b2, tip)), vsub(p, tip)) < 0;
  const inTail = (p: V): boolean => {
    const d = vsub(p, t1);
    const along2 = d[0] * tailDir[0] + d[1] * tailDir[1];
    return Math.abs(d[0] * tailNormal[0] + d[1] * tailNormal[1]) < tailHalf && along2 > 0 && p[1] < baseY + s.cut;
  };
  const centreLobe = at(0, s.top.lobe[0]);
  const [topSideAngle, topSideAt, topSideR] = s.top.side;
  const topLobes = [90 - topSideAngle, 90 + topSideAngle].map((a) => vadd(o, vmul(dir(a), topSideAt)));
  const [sideOff, sideLobeAt, sideLobeR] = s.side.lobe;
  const sideLobes = [22.5 - sideOff, 22.5 + sideOff, 157.5 - sideOff, 157.5 + sideOff].map((a) => vadd(o, vmul(dir(a), sideLobeAt)));
  const [d1, d2] = [dir(45), dir(135)];
  const flower = carveWhere(
    [
      along([1, 0], o), ...sides(lineIn[0], lineIn[1]),
      ...disc(o, hubIn), ...disc(o, hubOut),
      along(d1, o, s.parting / 2), along(d1, o, -s.parting / 2), along(d2, o, s.parting / 2), along(d2, o, -s.parting / 2),
      along([0, 1], o, stamenHalf), along([0, 1], o, -stamenHalf), ...disc(topCap, stamenHalf),
      along([1, 0], at(0, sideAt), sideHalf), along([1, 0], at(0, sideAt), -sideHalf), ...sideCaps.flatMap((q) => disc(q, sideHalf)),
      along(vunit(vsub(tip, b1)), b1), along(vunit(vsub(b2, tip)), tip), along([1, 0], b1), along(tailDir, t1, tailHalf), along(tailDir, t1, -tailHalf), along(tailNormal, t1),
      ...disc(o, s.top.core), ...disc(centreLobe, s.top.lobe[1]), ...topLobes.flatMap((q) => disc(q, topSideR)),
      ...disc(o, s.side.core), ...sideLobes.flatMap((q) => disc(q, sideLobeR)),
    ],
    (p) => {
      // The flower is inked down to the split's middle, over the split's black line, on its own ruled line.
      if (p[1] <= s.cut || !inHex(lineIn[0], lineIn[1], p)) return false;
      const v = vsub(p, o);
      const r = vlen(v);
      if (r < hubIn) return true;
      if (r < hubOut) return false;
      if (Math.abs(cross(d1, v)) < s.parting / 2 || Math.abs(cross(d2, v)) < s.parting / 2) return false;
      if ((Math.abs(v[0]) < stamenHalf && v[1] < stamenTop - stamenHalf) || vdist(p, topCap) < stamenHalf) return false;
      if ((Math.abs(v[1] - sideAt) < sideHalf && Math.abs(v[0]) < sideEnd - sideHalf) || sideCaps.some((q) => vdist(p, q) < sideHalf)) return false;
      if (inWedge(p) || inTail(p)) return false;
      const up = v[1] > Math.abs(v[0]);
      if (up) return r < s.top.core || vdist(p, centreLobe) < s.top.lobe[1] || topLobes.some((q) => vdist(p, q) < topSideR);
      return r < s.side.core || sideLobes.some((q) => vdist(p, q) < sideLobeR);
    },
  );

  c.fill("tortoise-shell", toPath(shell, { k: 1 }));
  c.fill("karahana", toPath(flower, { k: 1 }));
}

// おれの三ッ組きつかう (折れの三つ組亀甲), frame 41: three point-up hexagonal bands, one above and two below, each linked through
// the other two. Local units, y up.
export const ORE_NO_MITSU_KUMI_KIKKO = { out: 30.3, radius: 65.7, band: 8.7, gap: 2.4 } as const;

export function oreNoMitsuKumiKikkoBuild(c: Builder): void {
  const s = ORE_NO_MITSU_KUMI_KIKKO;
  c.precision(3);
  c.guideCircle(C0, R);
  const far = 400;
  const dir = (deg: number): V => [Math.cos(deg * DEG), Math.sin(deg * DEG)];
  const dot = (u: V, p: V): number => u[0] * p[0] + u[1] * p[1];
  const faces = [0, 60, 120, 180, 240, 300];
  const apothem = s.radius * Math.cos(30 * DEG);
  // The full-length lines of the six sides of a point-up hexagon about `o`, `ap` from its centre.
  const sides = (o: V, ap: number): Piece[] => faces.map((a) => {
    const n = dir(a);
    const p = vadd(o, vmul(n, ap));
    const u: V = [-n[1], n[0]];
    return seg(vsub(p, vmul(u, far)), vadd(p, vmul(u, far)));
  });
  const inHex = (o: V, ap: number, p: V): boolean => faces.every((a) => dot(dir(a), vsub(p, o)) <= ap);
  const onBand = (o: V, p: V, margin = 0): boolean => inHex(o, apothem + margin, p) && !inHex(o, apothem - s.band - margin, p);
  const [top, right, left] = [90, -30, 210].map((a) => vmul(dir(a), s.out));
  // The top shell passes under the other two on its right half and over them on its left. The other two are the same shell turned.
  const lines = [...sides(top, apothem), ...sides(top, apothem - s.band), ...[right, left].flatMap((o) => [...sides(o, apothem + s.gap), ...sides(o, apothem - s.band - s.gap)])];
  const shell = carveWhere(lines, (p) => onBand(top, p) && !(p[0] > 0 && (onBand(right, p, s.gap) || onBand(left, p, s.gap))));
  [top, right, left].forEach(([x, y], i) => {
    c.stepRound(s.radius, [C0[0] + x, C0[1] - y]);
    c.fill("tortoise-shell", toPath(shell.map((loop) => loop.map((edge) => rotated(edge, -120 * i * DEG))), { k: 1 }), "evenodd");
  });
}
