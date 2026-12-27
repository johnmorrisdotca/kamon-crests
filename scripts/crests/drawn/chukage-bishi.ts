// 中陰ひし, frame 42 of the 1891 book. The two lozenges share their upright and level lines.
import type { Builder } from "../../construct/builder.ts";
import { onPage, seg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

export function chukageBishiBuild(c: Builder): void {
  const placing = { k: 1 };
  c.guideLine(onPage([0, R], placing), onPage([0, -R], placing));
  c.guideLine(onPage([-R, 0], placing), onPage([R, 0], placing));
  const outlines = [R, 56].map((width) => {
    const height = width * 68 / R;
    c.guideCircle(C0, width);
    c.guideCircle(C0, height);
    const corners: V[] = [[0, height], [width, 0], [0, -height], [-width, 0]];
    return corners.map((p, i) => seg(p, corners[(i + 1) % 4]));
  });
  c.fill("diamond", toPath(outlines, placing), "evenodd");
}
