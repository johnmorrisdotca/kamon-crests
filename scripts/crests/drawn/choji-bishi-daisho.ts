import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carveWhere, disc, inside, mirrored, reversedRun, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stacked } from "../../construct/smooth-run.ts";
import { line } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

function clove(reach: number, width: number) {
  const w = 1.6;
  const head = reach - width * 2.8;
  const half = [
    bowedArc([0, head + width], [width, head], width * 0.41),
    bowedArc([width, head], [width * 0.85, (head + 14) / 2], width * 0.045),
    bowedArc([width * 0.85, (head + 14) / 2], [0, 7], width * 0.095),
  ];
  const bud = [...half, ...reversedRun(half.map(mirrored))];
  const centre = solid(disc([0, reach - width], width), line([[0, head + width], [0, reach - width]], 2.2));
  const side = solid(disc([width * 1.24, head + width * 1.04], width * 0.82),
    line([[width * 0.6, head + width * 0.45], [width * 1.44, head + width * 1.2]], 2.2));
  const gaps = [disc([0, 0], 16), ...[-1, 1].map((sign) =>
    thickSeg([0, 0], [sign * 100 * Math.sin(22.5 * DEG), 100 * Math.cos(22.5 * DEG)], w))];
  return stacked([side, ...mirroredParts([side]), centre, solid(bud)], w).map((part) =>
    carveWhere([...part.flat(), ...gaps.flat()], (p) =>
      p[1] > Math.abs(p[0]) / Math.tan(22.5 * DEG) && part.some((loop) => inside(loop, p)) && !gaps.some((gap) => inside(gap, p))));
}

export function chojiBishiDaishoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const upright = clove(85, 13);
  const level = clove(96, 14);
  const diagonal = clove(71, 9.5);
  for (const turn of [0, 45, 90, 135, 180, 225, 270, 315]) {
    const ink = turn % 180 === 0 ? upright : turn % 180 === 90 ? level : diagonal;
    c.group(() => {
      for (const part of ink) c.fill("clove", toPath(part, { k: 1, turn }), "evenodd");
    });
  }
  c.fill("clove", toPath([disc([0, 0], 14.4)], { k: 1 }));
}
