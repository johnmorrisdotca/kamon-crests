import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, onPage, reversedRun, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";

/** The four equal rails of the plain well frame, read from frame 6, right r1c3. */
export const igetaBuild = (c: Builder, part: string, reach: number): void => {
  const inner = 24;
  const outer = 54;
  const end = 68;
  const across = Math.cos(39 * DEG);
  const up = Math.sin(39 * DEG);
  const at = (a: number, b: number): V => [(a + b) * across, (a - b) * up];
  const reachPoint = at(end, outer);
  const placing = { k: reach / Math.hypot(...reachPoint) };
  const rail = (a: number, b: number, swap: boolean): Region => {
    const points: V[] = [[a, -end], [b, -end], [b, end], [a, end]];
    const corners = points.map(([x, y]) => swap ? at(y, x) : at(x, y));
    return corners.map((point, i) => seg(point, corners[(i + 1) % corners.length]));
  };
  const rails = [rail(inner, outer, false), rail(-outer, -inner, false),
    rail(inner, outer, true), rail(-outer, -inner, true)];

  c.precision(3);
  c.guideCircle(C0, reach);
  for (const offset of [inner, outer]) {
    const [x] = at(offset, offset);
    const [, y] = at(offset, -offset);
    c.guideCircle(C0, x * placing.k);
    c.guideCircle(C0, y * placing.k);
  }
  c.guideLine(onPage([-reach, 0], placing), onPage([reach, 0], placing));
  c.guideLine(onPage([0, -reach], placing), onPage([0, reach], placing));
  for (const bar of rails) c.guidePath(toPath([bar], placing));
  const outline = carve(rails, []);
  c.fill(part, toPath([reversedRun(outline[0]), ...outline.slice(1)], placing), "evenodd");
};
