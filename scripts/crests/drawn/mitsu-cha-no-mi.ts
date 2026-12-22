// 三ッ茶のみ, frame 12, left page, third row, third cell from the right.
// Points are frame pixels about the middle of the circle (870.5, 1062.7), with one fruit's stalk straight up: each is
// the mean of the three printed fruits and of their two sides.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carveWhere, disc, inside, mirrored, pieceEnd, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const heading = (p: Piece): V => {
  if (p.t === "L") return vunit(vsub(p.b, p.a));
  const turn = Math.sign(p.a1 - p.a0);

  return [-Math.sin(p.a1) * turn, Math.cos(p.a1) * turn];
};

// The arc that leaves a piece's end without a bend and reaches a point.
const onward = (last: Piece, to: V): Piece => {
  const from = pieceEnd(last);
  const along = heading(last);
  const d = vsub(to, from);
  const r = (d[0] * d[0] + d[1] * d[1]) / (2 * (along[0] * d[1] - along[1] * d[0]));

  return arcTo({ c: vadd(from, vmul([-along[1], along[0]], r)), r: Math.abs(r) }, from, to, r > 0);
};

// A run of arcs: the first through its start, a middle point and its end, each later one leaving the last without a bend.
const run = ([a, middle, b, ...rest]: V[]): Piece[] => {
  const chord = vsub(b, a);
  const rise = (chord[0] * (middle[1] - a[1]) - chord[1] * (middle[0] - a[0])) / Math.hypot(chord[0], chord[1]);
  const pieces: Piece[] = [bowedArc(a, b, rise)];
  for (const to of rest) pieces.push(onward(pieces[pieces.length - 1], to));

  return pieces;
};

// A run of arcs that leaves a point in a given direction.
const runFrom = (from: V, along: V, points: V[]): Piece[] => {
  const pieces: Piece[] = [seg(vsub(from, along), from)];
  for (const to of points) pieces.push(onward(pieces[pieces.length - 1], to));

  return pieces.slice(1);
};

const band = (p: Piece, w: number): Region => p.t === "L" ? thickSeg(p.a, p.b, w) : thickArc(p.c, p.r, w, Math.min(p.a0, p.a1), Math.max(p.a0, p.a1));

export function mitsuChaNoMiBuild(c: Builder): void {
  c.precision(3);
  const rim = 154.1;
  const k = 96 / rim;
  const w = 2 / k;
  c.guideCircle(C0, R);
  const flip = (loop: Region): Region => reversedRun(loop.map(mirrored));
  const within = (bands: Region[], p: V): boolean => bands.some((each) => inside(each, p));

  // The stalk is a bar under the rim with a short stem that ends in the fruit.
  const corner: V = [42, Math.sqrt(rim * rim - 42 * 42)];
  const shoulder: V = [33, 131];
  const neck: V = [11.5, 131];
  const foot: V = [11.5, 112];
  const barEnd = bowedArc(corner, shoulder, -1.5);
  const stalkRight: Piece[] = [barEnd, seg(shoulder, neck), seg(neck, foot)];
  const stalk: Region = [...stalkRight, bowedArc(foot, [-11.5, 112], 6), ...flip(stalkRight), arcTo({ c: [0, 0], r: rim }, [-corner[0], corner[1]], corner, false)];
  const stemEdge = [stalk[2], stalk[3], stalk[4]].map((p) => band(p, 2 * w));

  // The fruit: a round body with a notch at its far end, where the cap shows.
  const bodyRight = [...run([[11.5, 118], [41, 108.5], [63, 86.5], [67.5, 62], [57, 40], [40, 30], [22, 29.5]]), seg([22, 29.5], [0, 45])];
  const body: Region = [seg([-11.5, 118], [11.5, 118]), ...bodyRight, ...flip(bodyRight)];
  const bodyEdge = bodyRight.slice(0, 4).map((p) => band(p, 2 * w));
  const notchEdge = [bodyRight[bodyRight.length - 1], mirrored(bodyRight[bodyRight.length - 1])].map((p) => band(p, 2 * w));
  const cap = disc([0, 30.5], 20.5);

  // The fruit's lines: three ticks at the stem's end, an arch down the middle and a hooked arch on each side of it.
  const archRight = runFrom([0, 48], [1, 0], [[12, 54], [16, 68], [12, 89]]);
  const hook = run([[30, 84.5], [36.5, 72], [38.5, 60], [32.5, 48], [22, 45.5], [12.5, 52]]);
  const tick = seg([11.5, 114], [21.5, 104]);
  const linesRight = [...archRight, ...hook, tick].map((p) => band(p, w));
  const lines = [...linesRight, ...linesRight.map(flip), thickSeg([0, 107], [0, 94], w)];

  // The leaf lies along the rim from the stalk to the point where it meets the next fruit's leaf.
  const tip: V = [rim * Math.sin(Math.PI / 3), rim / 2];
  const heel = vadd(shoulder, vmul(vunit([corner[1] - shoulder[1], shoulder[0] - corner[0]]), w));
  const edge = run([tip, [100, 74.2], [63, 87.5]]);
  const leaf: Region = [arcTo({ c: [0, 0], r: rim }, tip, corner, true), barEnd, seg(shoulder, heel), bowedArc(heel, [44, 103], -1), seg([44, 103], [63, 87.5]), ...reversedRun(edge)];
  // The vein starts at the line between stalk and leaf and stops short of the tip. That line stops short of the rim.
  const vein = run([[127, 80.3], [98, 92], [78, 105], [50, 133], [38, 138]]).map((p) => band(p, w));
  const barEdge = barEnd.t === "A" ? band({ ...barEnd, a0: barEnd.a0 + (Math.sign(barEnd.a1 - barEnd.a0) * 3) / k / barEnd.r }, 2 * w) : band(barEnd, 2 * w);

  const fruit = carveWhere([stalk, body, ...stemEdge, ...lines].flat(), (p) => inside(stalk, p) || (inside(body, p) && !within(stemEdge, p) && !within(lines, p)));
  const lobe = carveWhere([cap, body, ...notchEdge].flat(), (p) => inside(cap, p) && !inside(body, p) && !within(notchEdge, p));
  const blade = carveWhere([leaf, body, barEdge, ...bodyEdge, ...vein].flat(), (p) => inside(leaf, p) && !inside(body, p) && !inside(barEdge, p) && !within(bodyEdge, p) && !within(vein, p));

  for (const turn of [0, 120, 240]) {
    const fill = (loops: Region[]): void => c.fill("tea-fruit", toPath(loops.map(reversedRun), { k, turn }), "evenodd");
    c.group(() => {
      fill(blade);
      fill(blade.map(flip));
      fill(lobe);
      fill(fruit);
    });
  }
}
