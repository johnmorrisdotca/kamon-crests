// 組ともゑ, frame 11 R r4c3. Three tomoe, each curled into a ring with the tip of its tail at the back of its own head, linked through one another.
import type { Builder } from "../../construct/builder.ts";
import { arcA, arcTo, carve, DEG, disc, pieceEnd, rotated, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

// Crop pixels about the middle of the three tomoe; the crop's corner is at (2600, 1200) of the full-size frame, and the middle at (170, 181) of the crop.
const K = 0.61;
const GAP = 1.65 / K;
const at = (r: number, degrees: number, from: V = [0, 0]): V => [from[0] + r * Math.cos(degrees * DEG), from[1] + r * Math.sin(degrees * DEG)];

// The upper tomoe: its outer edge is one circle, from the tip of the tail round to the head, which touches that circle from inside.
const centre = at(54.6, 84.4);
const OUTER = 94.5;
const tip = at(OUTER, -5.6, centre);
const head = { c: at(OUTER - 26, -38, centre), r: 26 };
// The tail's inner edge is three circles, each touching the last where they meet: a short one from the tip, the long one of the ring, and from the
// ring's widest point a tighter one, so the band keeps widening to the head.
const ring = { c: at(7.26, -8.8, centre), r: OUTER - 12.83 };
const blade = at(ring.r, 22.4, ring.c);
const inward = vunit(vsub(ring.c, blade));
const reach = vsub(tip, blade);
const point = (reach[0] * reach[0] + reach[1] * reach[1]) / (2 * (reach[0] * inward[0] + reach[1] * inward[1]));
const first = { c: vadd(blade, vmul(inward, point)), r: point };
const widest = at(ring.r, 171.2, ring.c);
const neck = { c: at(ring.r - 68, 171.2, ring.c), r: 68 };
const tail: Region = [
  arcA(centre, OUTER, -5.6 * DEG, 322 * DEG),
  seg(at(OUTER, -38, centre), at(neck.r, -38, neck.c)),
  arcTo(neck, at(neck.r, -38, neck.c), widest, false),
  arcTo(ring, widest, blade, false),
  arcTo(first, blade, tip, false),
];

export function kumiTomoeBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const body = carve([tail, disc(head.c, head.r)], []);
  // Each tomoe passes over the next one round wherever the two meet, and the one beneath is cut back to leave a white line.
  const over = body.map((loop) => loop.map((piece) => rotated(piece, -120 * DEG)));
  const clearance = over.flatMap((loop) => loop.flatMap((edge) => [
    edge.t === "A"
      ? thickArc(edge.c, edge.r, 2 * GAP, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1))
      : thickSeg(edge.a, edge.b, 2 * GAP),
    disc(pieceEnd(edge), GAP),
  ]));
  const ink = carve(body, [...over, ...clearance]);
  for (const turn of [0, 120, 240]) c.fill("tomoe", toPath(ink, { k: K, turn }), "evenodd");
}
