// 釜敷梅鉢, frame 29 of the 1891 book. A chain of five rings passes through a sixth at the centre.
import type { Builder } from "../../construct/builder.ts";
import { carve, circleCircle, DEG, disc, rotated, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const outer = 40;
const inner = 35.5;
const middle = (inner + outer) / 2;
const heartRadius = 42;
const top: V = [0, 56];
const centre: V = [0, 0];
const next: V = [56 * Math.sin(72 * DEG), 56 * Math.cos(72 * DEG)];
const previous: V = [-next[0], next[1]];

function crossing(over: V, under: V, side: "near" | "far" | "left" | "right"): Region {
  const r = over === centre ? heartRadius : middle;
  const [p, q] = circleCircle(over, r, under, under === centre ? heartRadius : middle);
  const first = side === "near" ? p[1] < q[1] : side === "far" ? p[1] > q[1] : side === "left" ? p[0] < q[0] : p[0] > q[0];
  const [x, y] = first ? p : q;
  const angle = Math.atan2(y - over[1], x - over[0]);
  return thickArc(over, r, outer - inner + 2.8, angle - 12 * DEG, angle + 12 * DEG);
}

export function kamashikiUmebachiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 56);
  const petal = carve([disc(top, outer)], [
    disc(top, inner), crossing(next, top, "far"), crossing(previous, top, "near"), crossing(centre, top, "left"),
  ]);
  const turns = [0, 72, 144, 216, 288];
  const under = crossing(top, centre, "right");
  const cuts = turns.map((turn) => under.map((piece) => rotated(piece, -turn * DEG)));
  const heart = carve([disc(centre, heartRadius + 2.25)], [disc(centre, heartRadius - 2.25), ...cuts]);
  for (const turn of turns) c.fill("plum", toPath(petal, { k: 1, turn }), "evenodd");
  c.fill("plum", toPath(heart, { k: 1 }), "evenodd");
}
