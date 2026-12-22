// 立ゑぼし, frame 42, left page, second row, fourth cell from the right.
// Points are frame pixels of the left half, each the mean of the printed left side and the mirrored right side about x = 367.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carveWhere, circleCircle, inside, mirrored, nearest, onCircle, pieceEnd, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const at = ([x, y]: V): V => [x - 367, 734 - y];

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

const band = (p: Piece, w: number): Region => p.t === "L" ? thickSeg(p.a, p.b, w) : thickArc(p.c, p.r, w, Math.min(p.a0, p.a1), Math.max(p.a0, p.a1));

export function tateEboshiBuild(c: Builder): void {
  c.precision(3);
  const k = 0.64;
  const w = 2 / k;
  const flip = (loop: Region): Region => reversedRun(loop.map(mirrored));
  const fill = (loops: Region[]): void => c.fill("eboshi-cap", toPath(loops.map(reversedRun), { k }), "evenodd");

  const apex = at([367, 584]);
  const shoulder = at([315.5, 632]);
  const tip = at([321, 720]);
  const foot = at([279.5, 824]);
  const middle = at([367, 857]);
  // The fold's inner line is white. The side below the fold starts from that line's inner edge.
  const [crease] = run([shoulder, at([330, 678]), tip]);
  if (crease.t !== "A") throw new Error("the fold's line is an arc");
  const fold = run([shoulder, at([307, 676]), tip]);
  const inset = onCircle(crease.c, crease.r + w / 2, crease.a1);
  const side = run([inset, at([314, 747]), at([295, 785]), foot]);
  const crownLeft: Piece[] = [seg(apex, shoulder), ...fold, seg(tip, inset), ...side, seg(foot, middle)];
  const crown: Region = [...crownLeft, ...flip(crownLeft)];
  const brimLeft: Piece[] = [seg(middle, foot), seg(foot, at([279.5, 846])), seg(at([279.5, 846]), at([367, 884]))];
  const brim: Region = [...brimLeft, ...flip(brimLeft)];
  const seam = thickSeg(at([367, 574]), at([367, 894]), w);
  const brimLine = thickSeg(at([263.6, 818]), middle, w);
  const foldLine = band({ ...crease, a0: crease.a0 - Math.sign(crease.a1 - crease.a0) * 4 / crease.r }, w);
  const cuts = [seam, brimLine, flip(brimLine), foldLine, flip(foldLine)];
  const cap = carveWhere([crown, brim, ...cuts].flat(), (p) => (inside(crown, p) || inside(brim, p)) && !cuts.some((cut) => inside(cut, p)));

  // The loop of cord is a circle with two straight tails that run in behind the cap.
  const eye = at([269.5, 776.5]);
  const loop = (r: number, top: V, bottom: V): Region => {
    const up = nearest(circleCircle(eye, r, vmul(vadd(eye, top), 0.5), vdist(eye, top) / 2), at([269.5, 700]));
    const down = nearest(circleCircle(eye, r, vmul(vadd(eye, bottom), 0.5), vdist(eye, bottom) / 2), at([240, 830]));

    return [seg(top, up), arcTo({ c: eye, r }, up, down, true), seg(down, bottom), seg(bottom, at([325, 790])), seg(at([325, 790]), top)];
  };
  const outer = loop(30.5, at([316, 758]), at([290, 817.5]));
  const inner = loop(20, at([309, 770.3]), at([290, 805]));
  const capEdge = [...fold, ...side].map((p) => band(p, 2 * w));
  const behindCap = (p: V): boolean => inside(crown, p) || inside(brim, p) || capEdge.some((edge) => inside(edge, p));
  const ring = carveWhere([outer, inner, crown, ...capEdge].flat(), (p) => inside(outer, p) && !inside(inner, p) && !behindCap(p));

  const innerEdge = inner.slice(0, 3).map((p) => band(p, 2 * w));
  const tail = band(run([at([269.5, 752]), at([272, 774]), at([286, 791.5])])[0], 11);
  const cord = carveWhere([tail, inner, crown, ...capEdge, ...innerEdge].flat(), (p) => inside(tail, p) && inside(inner, p) && !innerEdge.some((edge) => inside(edge, p)) && !behindCap(p));

  const outerEdge = outer.slice(0, 3).map((p) => band(p, 2 * w));
  const stem = seg(at([264, 760]), at([264, 722]));
  const back = onward(stem, at([259, 696]));
  const blade: Region = [
    stem,
    back,
    onward(back, at([243.5, 666])),
    seg(at([243.5, 666]), at([259, 640])),
    ...run([at([259, 640]), at([274.5, 671]), at([281.5, 702]), at([275, 746])]),
    seg(at([275, 746]), at([275, 760])),
    seg(at([275, 760]), at([264, 760])),
  ];
  const end = carveWhere([blade, outer, ...outerEdge].flat(), (p) => inside(blade, p) && !inside(outer, p) && !outerEdge.some((edge) => inside(edge, p)));

  fill(cap);
  for (const part of [ring, cord, end]) {
    fill(part);
    fill(part.map(flip));
  }
}
