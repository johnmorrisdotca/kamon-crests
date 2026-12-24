// The parent and child lozenges from frame 42 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, CX, CY, R } from "../../construct/geo.ts";

/** A lozenge two thirds as high as it is wide, `half` from the centre to its side corners. */
const lozenge = (half: number): Region => {
  const high = (half * 2) / 3;
  const corners: V[] = [[0, high], [half, 0], [0, -high], [-half, 0]];

  return corners.map((corner, i) => seg(corner, corners[(i + 1) % 4]));
};

export const komochiBishiBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  c.guideLine([CX - R, CY], [CX + R, CY]);
  for (const [outer, inner] of [[R, 60], [48, 42]]) c.fill("diamond", toPath([lozenge(outer), lozenge(inner)], { k: 1 }), "evenodd");
};
