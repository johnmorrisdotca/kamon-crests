// 三ッワリ陰合丁子, frame 12, right page, third row, fourth cell from the right.
// Points are frame pixels about the middle of the circle (2327.7, 1029.2), read down the middle of the printed lines
// with one clove straight up: each is the mean of the three printed cloves and of their two sides.
import type { Builder } from "../../construct/builder.ts";
import { arcA, carveWhere, disc, inside, mirrored, rotated, seg, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

export function mitsuWariKageawaseChojiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle([0, 0], 96);
  const k = 96 / 150.06;
  const w = 3 / k;
  const rim = 150.06 - w / 2;

  // The clove's body is a circle about a point of the rim; only what lies inside the rim is drawn.
  const top: V = [0, rim];
  const body = 54;
  // The middle bud is half a circle that touches its two neighbours, with sides that open towards the body.
  const heart: V = [0, 56];
  const bud = 56 * Math.sin(Math.PI / 3);
  const flank: V = [bud - 81, 56];
  const open = 0.62;
  const shoulder: V = [flank[0] + 81 * Math.cos(open), 56 + 81 * Math.sin(open)];
  const egg: Region = [arcA(heart, bud, Math.PI, 2 * Math.PI), arcA(flank, 81, 0, open), seg(shoulder, [-shoulder[0], shoulder[1]]), arcA([-flank[0], 56], 81, Math.PI - open, Math.PI)];
  // Each side bud is an arc from the middle bud that touches the line between two cloves, a sixth of a turn from the clove's
  // middle. The next clove's side bud touches the same line at the same point, and one ruled line runs from there to the rim.
  const between: V = [Math.sin(Math.PI / 3), 0.5];
  const touch: V = [125 * between[0], 125 * between[1]];
  const side: V = [touch[0] - 51 * between[1], touch[1] + 51 * between[0]];
  const sideArc = thickArc(side, 51, w, -2.4, -Math.PI / 3);
  const stem = thickSeg(touch, [rim * between[0], rim * between[1]], w);
  const tick = thickSeg([46, 119.6], [72, 101], w);

  const buds = [thickArc(heart, bud, w, Math.PI, 2 * Math.PI), thickArc(flank, 81, w, 0, open), thickArc([-flank[0], 56], 81, w, Math.PI - open, Math.PI), thickSeg([0, rim - body], [0, 60], w), tick, tick.map(mirrored)];
  const sides = [sideArc, sideArc.map(mirrored), stem, stem.map(mirrored)];
  const clove = (p: V): boolean => {
    const out = vdist(p, top) - body;
    if (Math.abs(out) <= w / 2) return true;

    return out > 0 && (buds.some((each) => inside(each, p)) || (!inside(egg, p) && sides.some((each) => inside(each, p))));
  };
  const turns = [0, 1, 2].map((i) => (i * 2 * Math.PI) / 3);
  const unit = [disc(top, body + w / 2), disc(top, body - w / 2), ...buds, ...sides].flat();
  const outlines = [disc([0, 0], rim + w / 2), disc([0, 0], rim - w / 2), ...turns.flatMap((a) => unit.map((piece) => rotated(piece, a)))].flat();
  const inked = (p: V): boolean => {
    const r = Math.hypot(p[0], p[1]);
    if (r > rim + w / 2) return false;
    if (r >= rim - w / 2) return true;

    return turns.some((a) => clove([p[0] * Math.cos(a) + p[1] * Math.sin(a), p[1] * Math.cos(a) - p[0] * Math.sin(a)]));
  };
  c.fill("clove", toPath(carveWhere(outlines, inked), { k }), "evenodd");
}
