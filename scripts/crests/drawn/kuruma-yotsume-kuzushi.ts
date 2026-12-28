import type { Builder } from "../../construct/builder.ts";
import { R, poly, turn } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";
import { layout } from "./meyui.ts";

export const kurumaYotsumeKuzushiBuild = (c: Builder): void => {
  layout(c);
  const side = R / Math.SQRT2;
  const reach = 88;
  const gap = 2.5;
  const half = gap / 2;
  const diagonal = gap * Math.SQRT2;
  const eye = side / 2;
  const notch = 9;
  const tilted: Pt[] = [
    [0, reach], [reach / 2, reach / 2], [half, half], [half, reach / 2 - notch + half],
    [notch, reach / 2], [half, reach / 2 + notch - half], [half, side + gap],
    [side + gap - reach, side + gap],
  ];
  const upright: Pt[] = [
    [reach + diagonal - side, side], [side, side], [side, half], [half + diagonal, half],
    [eye - notch + diagonal, eye - notch], [eye + notch, eye - notch],
    [eye + notch, eye + notch - diagonal], [reach / 2 + diagonal, reach / 2],
  ];
  for (const angle of [0, 90, 180, 270]) {
    for (const piece of [tilted, upright]) {
      c.fill("knot-eye", poly(piece.map(([x, y]) => turn([100 + x, 100 - y], angle))));
    }
  }
};
