// 石持ち鱗: the three white scales of frame 30 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { disc, onCircle, seg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";

export const kokumochiUrokoBuild = (c: Builder): void => {
  const reach = 94;
  const corner = (i: number): V => onCircle([0, 0], reach, Math.PI / 2 - i * 2 * Math.PI / 3);
  const openings = [0, 1, 2].map((i) => {
    const tip = corner(i);
    const base = (j: number): V => {
      const next = corner(j);
      return [(tip[0] + next[0]) / 2 + (tip[0] - next[0]) / reach, (tip[1] + next[1]) / 2 + (tip[1] - next[1]) / reach];
    };
    const left = base(i - 1);
    const right = base(i + 1);
    return [seg(tip, right), seg(right, left), seg(left, tip)];
  });
  c.precision(3);
  c.guideCircle(C0, R);
  c.stepRound(reach);
  c.fill("scale", toPath([clockwiseOutline(disc([0, 0], R)), ...openings], { k: 1 }), "evenodd");
};
