// The three tiers of 糸わ三かいひし, frame 42 of the 1891 book, measured about the ring's centre.
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { carve, onPage, reversedRun, seg, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";

export function itowaNiSangaiBishiBuild(c: Builder): void {
  const reach = c.ring("ring-thread", R, 9) - RING_GAP;
  const placing = { k: reach / Math.hypot(65, 18) };
  const line = (a: V, b: V) => c.guideLine(onPage(a, placing), onPage(b, placing));
  const radius = R / placing.k;
  line([0, radius], [0, -radius]);
  const tiers = [[44, 29, 22], [14, 50, 30], [-18, 65, 42]].map(([y, width, height]) => {
    const run = Math.sqrt(radius ** 2 - y ** 2);
    line([-run, y], [run, y]);
    const centre = onPage([0, y], placing);
    c.guideCircle(centre, width * placing.k);
    c.guideCircle(centre, height * placing.k);
    const corners: V[] = [[0, y + height], [width, y], [0, y - height], [-width, y]];
    return corners.map((p, i) => seg(p, corners[(i + 1) % 4]));
  });
  c.fill("diamond", toPath(carve(tiers, []).map(reversedRun), placing));
}
