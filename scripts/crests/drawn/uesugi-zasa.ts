// 上杉笹, frame 38, right page, third row, second cell from the right.
// Measurements are in the cell's pixels about the ring centre, x to the right and y up; the outer ring line has a radius of 147.2.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, bowedArc, carve, disc, mirrored, onCircle, rotated, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R, circle } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

const OUTER = 147.2;
const MIDDLE = 127.5;
const FIELD = 120.8;
const K = R / OUTER;
const LINE = PAPER / K;
const ROOM = FIELD - LINE;
const sasa = "bamboo-grass";

const about = (centre: V, radius: number, degrees: number): V => onCircle(centre, radius, degrees * DEG);
const turned = (loop: Region, degrees: number): Region => loop.map((edge) => rotated(edge, degrees * DEG));
const flipped = (loop: Region): Region => loop.map(mirrored);
const flippedAbout = (loop: Region, axis: number): Region => turned(flipped(turned(loop, 90 - axis)), axis - 90);

/** A white line along a bowed or straight run. */
function cut(a: V, b: V, bow: number): Region {
  const edge = bowedArc(a, b, bow);
  if (edge.t === "L") return thickSeg(a, b, LINE);

  return thickArc(edge.c, edge.r, LINE, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
}

// The three root leaves stand on the inner ring and point at the centre; each is 52 wide with a midrib.
const HALF = 26;
function rootLeaf(cap: number, rib: number): Region[] {
  const shoulder = Math.asin(17.5 / ROOM) / DEG;
  const left = about([0, 0], ROOM, 90 + shoulder);
  const right = about([0, 0], ROOM, 90 - shoulder);
  const blade: Region = [
    arcA([0, 0], ROOM, (90 + shoulder) * DEG, (90 - shoulder) * DEG),
    bowedArc(right, [HALF, 96], 2),
    seg([HALF, 96], [HALF, cap]),
    arcA([0, cap], HALF, 0, -180 * DEG),
    seg([-HALF, cap], [-HALF, 96]),
    bowedArc([-HALF, 96], left, 2),
  ];

  return carve([blade], [thickSeg([0, rib], [0, FIELD + 4], LINE), disc([0, rib], LINE / 2)]);
}

// A flank leaf has a nearly straight edge on the ring side and a full one towards the centre.
function flankLeaf(tip: V, root: V, inner: number, outer = 3): Region {
  return [bowedArc(tip, root, outer), bowedArc(root, tip, inner)];
}

const NODE = 153;
const node = about([0, 0], ROOM, NODE);
const upperFlank = flankLeaf(node, [0, 111], 17);
// The side leaf shows only its tip beside the tail: the upper leaf's shape, mirrored about the node and .55 of its size.
const sideFlank = flippedAbout(flankLeaf(node, [node[0] * .45, node[1] * .45 + 111 * .55], 17 * .55, 3 * .55), NODE);
const foot: V = [0, -ROOM];
const lowerTip = about([0, 0], ROOM, 221.5);
const ribTurn = 146.7;
const lowerFlank = carve(
  [[bowedArc(foot, lowerTip, 3), bowedArc(lowerTip, foot, 21)]],
  [thickSeg(about(foot, 14, ribTurn), about(foot, 72, ribTurn), LINE), disc(about(foot, 14, ribTurn), LINE / 2), disc(about(foot, 72, ribTurn), LINE / 2)],
);

// The left sparrow. Its feathers are set out about the head.
const head: V = [-32.5, -5.5];
const skull = 25.5;
const bank = 46;
const beak: V = [-1.2, -2];

function headInk(): Region[] {
  const brow = about(head, skull, 24.6);
  const throat = about(head, skull, 262);
  const inset = ([x, y]: V): V => [head[0] + (x - head[0]) * .89, head[1] + (y - head[1]) * .89];
  const outline: Region = [arcA(head, skull, 24.6 * DEG, 262 * DEG), bowedArc(throat, beak, -3.2), seg(beak, brow)];
  const face: Region = [arcA(head, skull * .89, 24.6 * DEG, 262 * DEG), bowedArc(inset(throat), inset(beak), -3.2 * .89), seg(inset(beak), inset(brow))];
  const cheekLine = bowedArc([-60, 0], [-14, -4], -6);
  if (cheekLine.t !== "A") throw new Error("The cheek line needs a bowed outline");
  const cheek = thickArc(cheekLine.c, cheekLine.r, 2.6, Math.min(cheekLine.a0, cheekLine.a1), Math.max(cheekLine.a0, cheekLine.a1));
  const eye: Region = [seg([-38.5, 5], [-27, 11.5]), seg([-27, 11.5], [-16.5, 5]), seg([-16.5, 5], [-22, .5]), seg([-22, .5], [-33, .5]), seg([-33, .5], [-38.5, 5])];

  return [outline, ...carve([face], [cheek]), eye];
}

// Three staggered rows of small rounded feathers lie between the head and the long feathers.
function smallFeathers(): Region[] {
  const rows = [[29.5, 73, 12], [36, 77, 14], [42.5, 80, 16]] as const;
  const end = 281;
  const tall = 6.5 - LINE;

  return rows.flatMap(([radius, start, count]) => {
    const pitch = (end - start) / count;
    const base = radius - tall / 2;
    const half = (pitch - LINE / base / DEG) / 2;

    return Array.from({ length: count }, (_, index): Region => {
      const middle = start + (index + .5) * pitch;
      const a = about(head, base, middle - half);
      const b = about(head, base, middle + half);
      const rise = Math.min(tall * .6, Math.hypot(b[0] - a[0], b[1] - a[1]) * .46);
      const side = tall - rise;
      const c = about(head, base + side, middle + half);
      const d = about(head, base + side, middle - half);

      return [arcA(head, base, (middle - half) * DEG, (middle + half) * DEG), seg(b, c), bowedArc(c, d, rise), seg(d, a)];
    });
  });
}

// Nine long feathers fan from a point by the eye to an arc struck about a point near the beak.
function upperWing(): Region[] {
  const pivot: V = [-40, 8];
  const sweep: V = [-10, 5];
  const reach = 75;
  const apex = about(sweep, reach, 83.5);
  const outer = about(sweep, reach, 164.5);
  const inner = about(head, bank, 145.9);
  const start = about(head, bank, 81.3);
  const field: Region = [arcA(sweep, reach, 83.5 * DEG, 164.5 * DEG), seg(outer, inner), arcA(head, bank, 145.9 * DEG, 81.3 * DEG), bowedArc(start, apex, 5.7)];
  const cuts = Array.from({ length: 8 }, (_, index) => {
    const clock = 63 + (index + 1) * 100 / 9;

    return cut(about(pivot, 24, clock), about(pivot, 92, clock), Math.max(0, 4.3 - index * 1.45));
  });

  return carve([field], cuts);
}

// Five tail feathers reach the inner ring.
function tail(): Region[] {
  const top = about(head, bank, 150);
  const bottom = about(head, bank, 207);
  const rim = (y: number): V => [-Math.sqrt(ROOM * ROOM - y * y), y];
  const high = rim(30);
  const low = rim(-20);
  const field: Region = [
    seg(top, [-90, 18.5]), seg([-90, 18.5], high),
    arcA([0, 0], ROOM, Math.atan2(high[1], high[0]), Math.atan2(low[1], low[0]) + 2 * Math.PI),
    seg(low, [-97, -24.5]), seg([-97, -24.5], [-80, -38]), seg([-80, -38], bottom),
    arcA(head, bank, 207 * DEG, 150 * DEG),
  ];
  const cuts = [20, 10, 0, -10].map((y) => {
    const [x] = rim(y);

    return thickSeg([x - 3 * Math.cos(30 * DEG), y + 3 * Math.sin(30 * DEG)], [x + 20 * Math.cos(30 * DEG), y - 20 * Math.sin(30 * DEG)], LINE);
  });

  return carve([field], cuts);
}

// Eight lower feathers fan below the head to the foot of the crest.
function lowerWing(): Region[] {
  const corner: V = [-80, -38];
  const bend: V = [-40, -73.5];
  const tip: V = [-1.5, -80.5];
  const start = about(head, bank, 283);
  const end = about(head, bank, 207);
  const field: Region = [bowedArc(corner, bend, -2.6), bowedArc(bend, tip, -5.4), bowedArc(tip, start, 2.4), arcA(head, bank, 283 * DEG, 207 * DEG), seg(end, corner)];
  const cuts = Array.from({ length: 7 }, (_, index) => {
    const clock = 207 + (index + 1) * 76 / 8;

    return thickSeg(about(head, 40, clock), about(head, 96, clock), LINE);
  });

  return carve([field], cuts);
}

/** Two matched sparrows meet beak to beak over nine bamboo-grass leaves, inside a ring and a fine inner ring. */
export function uesugiZasaBuild(c: Builder): void {
  c.precision(2);
  const rings = [[R, MIDDLE * K + PAPER / 2], [MIDDLE * K - PAPER / 2, FIELD * K]];
  for (const [outer, inner] of rings) {
    c.guideCircle(C0, outer);
    c.guideCircle(C0, inner);
    c.fill("plain-ring", circle(C0, outer).join(circle(C0, inner)), "evenodd");
  }

  const sparrow = [...upperWing(), ...tail(), ...lowerWing(), ...smallFeathers(), ...headInk()];
  const sides = [false, true];
  layerParts(c, () => {
    for (const mirror of sides) {
      for (const leaf of [[upperFlank], [sideFlank], lowerFlank]) fillPart(c, sasa, leaf, { k: K, mirror });
    }
    for (const mirror of sides) fillPart(c, sasa, rootLeaf(70, 62).map((loop) => turned(loop, 120)), { k: K, mirror }, PAPER);
    fillPart(c, sasa, rootLeaf(HALF, 22), { k: K }, PAPER);
    for (const mirror of sides) fillPart(c, "sparrow", sparrow, { k: K, mirror }, PAPER);
  });
}
