import { RING_GAP, type Builder } from "../../construct/builder.ts";
import { discsBuild } from "./families.ts";

export const maruNiYotsuBoshiBuild = (c: Builder): void => {
  const reach = c.ring("ring-medium") - RING_GAP;
  discsBuild(c, "star", reach, { n: 4, ring: 66, r: 34, clockwise: true });
};
