// 糸輪に六つ積み石, frame 8 of the 1891 book. The three courses share a common width and height for each stone.
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { seg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";

export function itowaNiMutsuTsumiIshiBuild(c: Builder): void {
  c.precision(3);
  const reach = c.ring("ring-thread") - RING_GAP;
  const width = 53;
  const height = 35;
  const seam = 1.8;
  const bottom = -45;
  const k = reach / Math.hypot(1.5 * width - seam / 2, bottom);
  for (const count of [1, 2, 3]) {
    const y = bottom + (3 - count) * height;
    for (let i = 0; i < count; i++) {
      const x = (i - count / 2) * width;
      const left = x + seam / 2;
      const right = x + width - seam / 2;
      const top = y + height - seam;
      const corners: V[] = [[left, top], [right, top], [right, y], [left, y]];
      const stone = corners.map((p, j) => seg(p, corners[(j + 1) % 4]));
      c.fill("paving-square", toPath([stone], { k }));
    }
  }
}
