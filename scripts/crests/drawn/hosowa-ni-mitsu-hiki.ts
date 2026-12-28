import type { Builder } from "../../construct/builder.ts";
import { RING_WEIGHT } from "../../construct/builder.ts";
import { hikiryoBuild } from "./families.ts";

export const hosowaNiMitsuHikiBuild = (c: Builder): void => {
  hikiryoBuild(c, "line", [-49, 0, 49], 41, RING_WEIGHT["ring-thin"]);
};
