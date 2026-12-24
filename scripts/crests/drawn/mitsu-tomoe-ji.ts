// Three square-cut 巴 characters from frame 12 of the 1891 crest book, one on each face of a regular cube.
import type { Builder } from "../../construct/builder.ts";
import { DEG, onCircle, seg, toPath, vadd, vmul } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/** The top face's front corner stands this far above the middle, which parts the three faces. */
const LIFT = 3;
const SIDE = R - LIFT;
const LEFT = onCircle([0, 0], 1, 150 * DEG);
const RIGHT = onCircle([0, 0], 1, 30 * DEG);

/** A point of the top face, `a` along its lower left edge and `b` along its lower right edge from the front corner. */
const on = (a: number, b: number): V => vadd([0, LIFT], vadd(vmul(LEFT, a), vmul(RIGHT, b)));
const outline = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));
const eye = (a: number, b: number): Region => outline([on(a, b), on(a + 16, b), on(a + 16, b + 16), on(a, b + 16)]);

const FACE: Region[] = [
  outline([on(0, 0), on(SIDE, 0), on(SIDE, SIDE), on(47, SIDE), on(47, 23), on(20, 23), on(20, 74), on(39, 74), on(39, SIDE), on(0, SIDE)]),
  eye(60, 23),
  eye(60, 58),
];

export const mitsuTomoeJiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.fill("tomoe-no-ji", toPath(FACE, { k: 1, turn }), "evenodd");
};
