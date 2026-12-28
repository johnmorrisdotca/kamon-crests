// ちかい扇びし, frame 37 of the 1891 book. The diagonal guard lies over both level guards.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, moved, rotated, seg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fanRibOutline } from "../library/fan-rib.ts";

const paper = 1.6;
const guard = 4;
const pivot: V = [-91, -6];
const tip: V = [3, 74];
const level: V = [-91, 2.8];
const end: V = [89, 2.8];
const corner: V = [-28, 47];
const inner: V = [-9, 6.4];

function rib(a: V, b: V, width: number, round: boolean): Region {
  const [x, y] = vsub(b, a);
  const length = Math.hypot(x, y);
  const turn = Math.atan2(-x, y);
  return fanRibOutline(length, width, width, round ? "round" : "square").map((p) => moved(rotated(p, turn), a));
}

export function chigaiOgiBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const points: V[] = [corner, tip, [90, 6.4], inner];
  const sheet = points.map((p, i) => seg(p, points[(i + 1) % 4]));
  const cover = rib(pivot, tip, guard + 2 * paper, true);
  const bars = [rib(level, end, guard, true), rib(pivot, tip, guard, true)];
  const ribs = [1, 2, 3, 4, 5].map((i) => {
    const root: V = [-79, 4];
    const at = vadd(corner, vmul(vsub(inner, corner), i / 6));
    return rib(root, vadd(at, [2, 0]), 2.4, false);
  });
  const face = carve([sheet, ...ribs], [cover, cover.map((p) => rotated(p, Math.PI)), rib(level, end, guard + 2 * paper, true)]);
  const straight = carve([bars[0]], [cover, cover.map((p) => rotated(p, Math.PI))]);
  const fan = [...face, ...straight, bars[1]];
  for (const turn of [0, 180]) c.fill("fan", toPath(fan.map(clockwiseOutline), { k: 1, turn }), "evenodd");
}
