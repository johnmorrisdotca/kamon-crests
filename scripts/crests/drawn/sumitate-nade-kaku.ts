import type { Builder } from "../../construct/builder.ts";
import { arcTo, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const corner = (centre: number, radius: number): Region => {
  const offset = radius * Math.SQRT1_2;
  const mid = centre / 2 + offset;
  const left: V = [-offset, centre + offset];
  const right: V = [offset, centre + offset];
  return [
    seg([-mid, mid], left),
    arcTo({ c: [0, centre], r: radius }, left, right, false),
    seg(right, [mid, mid]),
  ];
};

export const sumitateNadeKakuBuild = (c: Builder): void => {
  const outline = (centre: number, radius: number): Region => {
    const top = corner(centre, radius);
    return [0, 1, 2, 3].flatMap((i) => top.map((piece) => rotated(piece, -i * Math.PI / 2)));
  };
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 73);
  c.guideCircle(C0, 57);
  c.guideSpokes(4);
  c.fill("square-frame", toPath([outline(73, 23), outline(57, 14)], { k: 1 }), "evenodd");
};
