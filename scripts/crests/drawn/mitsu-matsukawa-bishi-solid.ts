// 三ッ松川ひし, frame 43 R r4c3. Each step is ruled across the three faces of the projected cube.
import type { Builder } from "../../construct/builder.ts";
import { C0, flipX, Path, polar, R } from "../../construct/geo.ts";

export function mitsuMatsukawaBishiSolidBuild(c: Builder): void {
  c.guideCircle(C0, R);
  // The right join points 60 degrees from upright; the inset is measured perpendicular to it.
  const besideJoin = (reach: number, inset: number) => polar(inset, -30, polar(reach, 60));
  const corner = besideJoin(94, 1.2);
  const shoulder = besideJoin(47, 12);
  const throat = besideJoin(59, 1.2);
  const face = new Path()
    .M([100, 6]).L([145, 26]).L([134, 32]).L(corner)
    .L(shoulder).L(throat).L([100, 97.6])
    .L(flipX(throat)).L(flipX(shoulder)).L(flipX(corner))
    .L([66, 32]).L([55, 26]).Z();
  for (const angle of [0, 120, 240]) c.fill("diamond", face.rotate(angle));
}
