// Gardenia forms measured from frame 27 left of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carve, carveWhere, circleCircle, circleThrough, disc, inside, mirrored, nearest, reversedRun, rotated, shortArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const gardeniaArc = (from: V, to: V, radius: number, hint: V): Region[number] =>
  shortArc(circleThrough(from, to, radius, hint), from, to);

/** Three curved diamonds and three rim scallops divide the dark roundel. */
export const mitsuwariKuchinashiBuild = (c: Builder): void => {
  c.precision(3);
  const near: V = [0, 5];
  const bend: V = [20, 49];
  const tip: V = [0, 76];
  const side = [gardeniaArc(near, bend, 55, [50, 10]), gardeniaArc(bend, tip, 39, [34, 75])];
  const aperture = [...side, ...reversedRun(side.map(mirrored))];
  const cuts = [60, 180, 300].map((turn) => aperture.map((piece) => rotated(piece, turn * DEG)));
  for (const turn of [0, 120, 240]) cuts.push(disc([0, 97], 13).map((piece) => rotated(piece, turn * DEG)));
  c.guideCircle(C0, 96);
  c.guideSpokes(6, 0, 96);
  c.fill("gardenia", toPath(carve([disc([0, 0], 96)], cuts), { k: 1 }));
};

/** Three gardenia cups alternate with flared points inside their own enclosing ring. */
export const maruNiMitsuKuchinashiBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const heel: V = [0, 24];
  const near: V = [15, 33];
  const shoulder: V = [25, 65];
  const banner: V = [12, 68];
  const tip: V = [0, 78];
  const cupSide = [gardeniaArc(heel, near, 23, [0, 47]), gardeniaArc(near, shoulder, 67, [78, 34]),
    gardeniaArc(shoulder, banner, 30, [20, 38]), gardeniaArc(banner, tip, 23, [17, 85])];
  const cup = [...cupSide, ...reversedRun(cupSide.map(mirrored))];
  const point: V = [0, 79];
  const tipSide: V = [22, 59];
  const neck: V = [3, 15];
  const armHalf = [gardeniaArc(point, tipSide, 57, [44, 102]), gardeniaArc(tipSide, neck, 79, [78, 17])];
  const pointArm = [...armHalf, gardeniaArc(neck, [-3, 15], 20, [0, -5]), ...reversedRun(armHalf.map(mirrored))];
  const insert = carve([cup], [thickSeg([0, 47], [0, 72], 2.15), thickSeg([-5, 48], [-16, 63], 1.8), thickSeg([5, 48], [16, 63], 1.8)]);
  const stem = thickSeg([0, 10], [0, 24], 4.5);
  const centre = carve([disc([0, 0], 11)], [disc([0, 0], 3.1)]);
  const k = reach / 85;
  c.guideSpokes(6, 0, reach);
  c.fill("gardenia", toPath(centre, { k }));
  for (const turn of [0, 120, 240]) {
    c.fill("gardenia", toPath([stem, ...insert], { k, turn }));
    c.fill("gardenia", toPath([pointArm], { k, turn: turn + 60 }));
  }
};

/**
 * 梔子菱, measured from the 1892 crest book's くちなしびし (frame 27, left page, row 4, column 4 from the right), in the page's
 * units about the crest's centre. Its outline is four pointed lobes, each between two arcs: long ones out to the sides, shorter
 * arches above and below, meeting in a small corner at each waist. Inside, an egg in each arch, pointed at the arch's tip and
 * round at the middle, a long lens in each side lobe from the middle to its tip, and two small rings at the middle; every
 * printed line a white line.
 */
const KB = {
  /** The right lobe's upper edge (and, mirrored, its lower), and the top arch's right edge, each about a point across the axis. */
  side: { c: [32, -47] as V, r: 79 },
  arch: { c: [-8, 34] as V, r: 44 },
  /** The top egg: its round end about the axis, and its left edge about a point right of it that touches that end. */
  eggEnd: { c: [0, 29] as V, r: 15 },
  eggSide: [33, 40] as V,
  /** The right lens's upper edge, about a point below it. */
  lens: { c: [48, -110] as V, r: 120 },
  rings: { y: 7, r: 2.5 },
  line: 1.8,
};

const kbAt = (a: { c: V; r: number }, b: { c: V; r: number }, hint: V): V => nearest(circleCircle(a.c, a.r, b.c, b.r), hint);
const kbFlip = (c: { c: V; r: number }, sx: number, sy: number): { c: V; r: number } => ({ c: [sx * c.c[0], sy * c.c[1]], r: c.r });

/** The outline: the side lobes' and the arches' arcs, counter-clockwise from the right tip. */
const kuchinashiBishiOutline = (): Region => {
  const [rt, rb, lt, lb] = [kbFlip(KB.side, 1, 1), kbFlip(KB.side, 1, -1), kbFlip(KB.side, -1, 1), kbFlip(KB.side, -1, -1)];
  const [tr, tl, br, bl] = [kbFlip(KB.arch, 1, 1), kbFlip(KB.arch, -1, 1), kbFlip(KB.arch, 1, -1), kbFlip(KB.arch, -1, -1)];
  const right = kbAt(rt, rb, [100, 0]);
  const left = kbAt(lt, lb, [-100, 0]);
  const top = kbAt(tr, tl, [0, 100]);
  const bottom = kbAt(br, bl, [0, -100]);
  const ne = kbAt(rt, tr, [40, 40]);
  const nw = kbAt(lt, tl, [-40, 40]);
  const sw = kbAt(lb, bl, [-40, -40]);
  const se = kbAt(rb, br, [40, -40]);

  return [arcTo(rt, right, ne, true), arcTo(tr, ne, top, true), arcTo(tl, top, nw, true), arcTo(lt, nw, left, true), arcTo(lb, left, sw, true), arcTo(bl, sw, bottom, true), arcTo(br, bottom, se, true), arcTo(rb, se, right, true)];
};

/** The top egg, its circles grown by `d`: the round end, then its right edge up to the point and its left edge down. */
const kuchinashiEgg = (d: number): Region => {
  const end = { c: KB.eggEnd.c, r: KB.eggEnd.r + d };
  const r = vdist(KB.eggSide, KB.eggEnd.c) + KB.eggEnd.r + d;
  const [left, right] = [{ c: KB.eggSide, r }, { c: [-KB.eggSide[0], KB.eggSide[1]] as V, r }];
  const touch = (side: { c: V; r: number }): V => {
    const u = [end.c[0] - side.c[0], end.c[1] - side.c[1]];
    const n = Math.hypot(u[0], u[1]);

    return [end.c[0] + (u[0] / n) * end.r, end.c[1] + (u[1] / n) * end.r];
  };
  const [tl, tr] = [touch(left), touch(right)];
  const tip = kbAt(left, right, [0, 100]);

  return [arcTo(end, tl, tr, true), arcTo(right, tr, tip, true), arcTo(left, tip, tl, true)];
};

/** The right lens, its circles grown by `d`: its upper edge from the tip to the middle, then its lower edge back. */
const kuchinashiLens = (d: number): Region => {
  const upper = { c: KB.lens.c, r: KB.lens.r + d };
  const lower = kbFlip(upper, 1, -1);
  const tip = kbAt(upper, lower, [100, 0]);
  const middle = kbAt(upper, lower, [0, 0]);

  return [arcTo(upper, tip, middle, true), arcTo(lower, middle, tip, true)];
};

/** 梔子菱: the four-lobed outline in ink, its eggs, lenses and rings drawn in white lines. */
export const kuchinashiBishiBuild = (c: Builder): void => {
  const h = KB.line / 2;
  const turn = (region: Region): Region => region.map((p) => rotated(p, Math.PI));
  const edge = kuchinashiBishiOutline();
  const bands = [
    [kuchinashiEgg(h), kuchinashiEgg(-h)],
    [turn(kuchinashiEgg(h)), turn(kuchinashiEgg(-h))],
    [kuchinashiLens(h), kuchinashiLens(-h)],
    [turn(kuchinashiLens(h)), turn(kuchinashiLens(-h))],
    ...[1, -1].map((s) => [disc([0, s * KB.rings.y], KB.rings.r + h), disc([0, s * KB.rings.y], KB.rings.r - h)]),
  ];
  const loops = carveWhere([...edge, ...bands.flat(2)], (p) => inside(edge, p) && !bands.some(([outer, inner]) => inside(outer, p) && !inside(inner, p)));
  c.fill("gardenia", toPath(loops, { k: 1 }));
};
