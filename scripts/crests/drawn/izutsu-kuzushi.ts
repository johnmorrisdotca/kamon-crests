import type { Builder } from "../../construct/builder.ts";
import { carve, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const paper = 2;
const curb = { inner: 36, outer: 56, end: 77.9 };
const band = { inner: 14, outer: 21, near: 83, end: 90 };

const outline = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));
const box = (x0: number, y0: number, x1: number, y1: number): Region => outline([[x0, y0], [x0, y1], [x1, y1], [x1, y0]]);
const swapped = (region: Region): Region => region.map((edge) => (edge.t === "L" ? seg([edge.a[1], edge.a[0]], [edge.b[1], edge.b[0]]) : edge));
const quarters = (x0: number, y0: number, x1: number, y1: number): Region[] => {
  let corners: V[] = [[x0, y0], [x0, y1], [x1, y1], [x1, y0]];
  return [0, 1, 2, 3].map(() => {
    const part = outline(corners);
    corners = corners.map(([x, y]): V => [-y, x]);
    return part;
  });
};

const bars = [-1, 1].flatMap((side) => {
  const upright = box(Math.min(side * curb.inner, side * curb.outer), -curb.end, Math.max(side * curb.inner, side * curb.outer), curb.end);
  return [upright, swapped(upright)];
});
const wellCurb = carve(bars, quarters(-curb.outer - paper, band.inner - paper, -curb.inner + paper, band.outer + paper));

const level = carve([box(-band.end, -band.outer, band.end, band.outer)], [
  box(-band.near, -band.inner, band.near, band.inner),
  box(curb.inner - paper, band.inner - paper, curb.outer + paper, band.outer + paper),
  box(-curb.outer - paper, -band.outer - paper, -curb.inner + paper, -band.inner + paper),
  box(-band.outer - paper, band.inner - paper, -band.inner + paper, band.outer + paper),
  box(band.inner - paper, -band.outer - paper, band.outer + paper, -band.inner + paper),
]);
const upright = carve([box(-band.outer, -band.end, band.outer, band.end)], [
  box(-band.inner, -band.near, band.inner, band.near),
  box(-band.outer - paper, curb.inner - paper, -band.inner + paper, curb.outer + paper),
  box(band.inner - paper, -curb.outer - paper, band.outer + paper, -curb.inner + paper),
  box(band.inner - paper, band.inner - paper, band.outer + paper, band.outer + paper),
  box(-band.outer - paper, -band.outer - paper, -band.inner + paper, -band.inner + paper),
]);

export function izutsuKuzushiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(4, 45);
  for (const part of [wellCurb, level, upright]) c.fill("well-frame", toPath(part, { k: 1, turn: 45 }), "evenodd");
}
