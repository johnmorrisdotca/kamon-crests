// 十三石, from frame 8 of the 1891 crest book. The rows widen by one square on each side to the middle.
import type { Builder } from "../../construct/builder.ts";
import { C0, CX, CY, R, ngon } from "../../construct/geo.ts";

export function jusanIshiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const seam = 1.8;
  const pitch = R / Math.hypot(2.5, 0.5) + 0.4;
  const radius = (pitch - seam) / Math.SQRT2;
  for (const row of [-2, -1, 0, 1, 2]) {
    const half = 2 - Math.abs(row);
    for (let column = -half; column <= half; column++) {
      c.fill("paving-square", ngon(4, radius, 45, [CX + column * pitch, CY + row * pitch]));
    }
  }
}
