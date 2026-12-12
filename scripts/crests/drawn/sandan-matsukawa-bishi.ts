// Frame 43 R r2c2. The measured shoulder steps repeat across both axes.
import type { Builder } from "../../construct/builder.ts";
import { C0, Path, R, flipX } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";

const upper: Pt[] = [[100, 15], [143, 42], [132, 52], [170, 74], [154, 85], [194, 100]];

export function sandanMatsukawaBishiBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const right = upper.concat(upper.slice(0, -1).reverse().map(([x, y]): Pt => [x, 200 - y]));
  const outline = right.concat(right.slice(1, -1).reverse().map((point) => flipX(point)));
  const shape = new Path().M(outline[0]);
  for (const corner of outline.slice(1)) shape.L(corner);
  c.fill("diamond", shape.Z());
}
