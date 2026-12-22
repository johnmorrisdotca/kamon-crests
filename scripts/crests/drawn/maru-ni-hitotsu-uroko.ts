// One flat scale in a ring, from frame 25 of the 1892 crest book.
import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, CX, CY, R } from "../../construct/geo.ts";

export const MARU_NI_HITOTSU_UROKO = { apex: 48, base: 27 } as const;

export const maruNiHitotsuUrokoBuild = (c: Builder): void => {
  const s = MARU_NI_HITOTSU_UROKO;
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  c.guideCircle(C0, reach);
  c.stepRound(2 * s.base);
  c.guideCircle(C0, s.apex);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  const half = Math.sqrt(reach * reach - s.base * s.base);
  const corners: V[] = [[0, s.apex], [half, -s.base], [-half, -s.base]];
  const scale: Region = corners.map((corner, i) => seg(corner, corners[(i + 1) % corners.length]));
  c.fill("scale", toPath([scale], { k: 1 }));
};
