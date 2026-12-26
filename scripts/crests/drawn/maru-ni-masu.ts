// 丸に枡, frame 34 of the 1891 book. Two squares leave one broad rim inside the ring.
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { C0, ngon } from "../../construct/geo.ts";

export function maruNiMasuBuild(c: Builder): void {
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  const opening = reach * 2 / 3;
  c.guideCircle(C0, reach);
  c.guideCircle(C0, opening);
  c.fill("measuring-box", ngon(4, reach, 45).join(ngon(4, opening, 45)), "evenodd");
}
