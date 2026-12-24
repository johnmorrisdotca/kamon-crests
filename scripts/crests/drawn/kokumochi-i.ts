// The well frame on a black disc from frame 7 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, onCircle, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/** Each bite is a circle of this radius, its centre this far out. */
const BITE = 19;
const BITE_OUT = 85;

export const kokumochiIBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, BITE_OUT);
  c.guideSpokes(8, 0, R);
  const bites = Array.from({ length: 8 }, (_, i) => disc(onCircle([0, 0], BITE_OUT, (90 - 45 * i) * DEG), BITE));
  c.fill("well-frame", toPath(carve([disc([0, 0], R)], bites), { k: 1 }));
};
