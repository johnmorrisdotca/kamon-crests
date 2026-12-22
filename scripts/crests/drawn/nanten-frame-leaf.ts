// The nandina leaf that lies along a frame in frame 23 of the 1892 crest book.
import { arcTo, carve, disc, lineLine, onCircle, seg, thickArc, vdist } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

type Arc = Extract<Piece, { t: "A" }>;
type ThreePoints = readonly [V, V, V];

const bisector = (p: V, q: V): [V, V] => {
  const x = (p[0] + q[0]) / 2;
  const y = (p[1] + q[1]) / 2;
  return [[x, y], [x + p[1] - q[1], y + q[0] - p[0]]];
};

/** The compass arc from the first point to the last by way of the middle one. */
export function arcThrough([from, through, to]: ThreePoints): Arc {
  const c = lineLine(...bisector(from, through), ...bisector(through, to));
  const turn = (through[0] - from[0]) * (to[1] - from[1]) > (through[1] - from[1]) * (to[0] - from[0]);
  return arcTo({ c, r: vdist(c, from) }, from, to, turn) as Arc;
}

interface FrameLeaf {
  /** The frame's own edge, from the leaf's tip to its root. */
  outer: Piece[];
  /** The edge inside the frame, from the root back to the tip. */
  inner: ThreePoints;
  /** The vein, from the root towards the tip. */
  vein: ThreePoints;
  /** The length of leaf left solid between the vein's end and the tip. */
  short: number;
  paper: number;
}

/** A leaf with the frame as one edge, a bowed edge inside it and one white vein between them. */
export function frameLeaf({ outer, inner, vein, short, paper }: FrameLeaf): Region[] {
  const edge = arcThrough(inner);
  const last = outer[outer.length - 1];
  const root = last.t === "L" ? last.b : onCircle(last.c, last.r, last.a1);
  const rib = arcThrough(vein);
  const end = rib.a1 - Math.sign(rib.a1 - rib.a0) * short / rib.r;

  return carve([[...outer, seg(root, inner[0]), edge]], [thickArc(rib.c, rib.r, paper, rib.a0, end), disc(onCircle(rib.c, rib.r, end), paper / 2)]);
}
