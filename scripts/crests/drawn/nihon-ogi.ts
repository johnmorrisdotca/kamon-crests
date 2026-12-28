// 二本あふき, frame 37 of the 1891 book. The two closed fans have rounded ends.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { carve, disc, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fanPanels } from "./ogi.ts";

export function nihonOgiBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const fan = { tip: 74, shoulder: -21, butt: -85, outer: 27, inner: 15, spine: 3.5 };
  const panels = fanPanels(fan, true);
  const holes = [disc([0, -73], 1.8)];
  const ink = carve(panels, holes).map(clockwiseOutline);
  for (const x of [-34, 34]) c.fill("fan", toPath(ink, { k: 1, at: [x, 0] }), "evenodd");
}
