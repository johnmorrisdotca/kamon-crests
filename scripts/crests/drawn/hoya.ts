// The mistletoe rosette from the 1892 book, in hundredths of its reach. One petal of each row stands upright and is turned round the centre.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, bowedArc, carve, lineCircle, nearest, onCircle, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";

const mistletoe = "mistletoe";
const origin: V = [0, 0];
const PETALS = 9;
const LINE = 2;
/** Half the angle one petal takes. */
const HALF = 180 / PETALS;
/** The open middle, the inner row's corners and top, and the outer row's corners and the top of its scallops. */
const EYE = 14;
const INNER_CORNER = 42;
const INNER_TOP = 46;
const OUTER_CORNER = 94.5;
const SCALLOPS = 6;
const SWELL = 1.5;

const up = (r: number, deg: number): V => onCircle(origin, r, (90 - deg) * DEG);

/** One upright petal of each row: the inner one's bulging top is one arc, and the outer one starts a line's width outside that arc and ends in scallops. */
function petals(): { inner: Region[]; outer: Region[] } {
  const right = up(INNER_CORNER, HALF);
  const left = up(INNER_CORNER, -HALF);
  const rise = INNER_TOP - right[1];
  const radius = (right[0] * right[0] + rise * rise) / (2 * rise);
  const bulge: Circle = { c: [0, INNER_TOP - radius], r: radius };
  const beyond: Circle = { c: bulge.c, r: radius + LINE };
  const seams = [HALF, -HALF].map((deg) => thickSeg(origin, up(100, deg), LINE));
  const veins = (degs: readonly number[], from: number, to: number): Region[] => degs.map((deg) => thickSeg(up(from, deg), up(to, deg), LINE));

  const innerLoop: Region = [
    arcTo(bulge, right, left, true),
    seg(left, up(EYE, -HALF)),
    arcTo({ c: origin, r: EYE }, up(EYE, -HALF), up(EYE, HALF), false),
    seg(up(EYE, HALF), right),
  ];
  const footRight = nearest(lineCircle(origin, up(100, HALF), beyond.c, beyond.r), up(60, HALF));
  const footLeft: V = [-footRight[0], footRight[1]];
  const rim = Array.from({ length: SCALLOPS + 1 }, (_, i) => up(OUTER_CORNER, -HALF + (2 * HALF * i) / SCALLOPS));
  const outerLoop: Region = [
    arcTo(beyond, footRight, footLeft, true),
    seg(footLeft, rim[0]),
    ...rim.slice(1).map((to, i) => bowedArc(rim[i], to, SWELL)),
    seg(rim[SCALLOPS], footRight),
  ];

  return {
    inner: carve([innerLoop], [...seams, ...veins([-10, 0, 10], 22, 38)]),
    outer: carve([outerLoop], [...seams, ...veins([-15, -7.5, 0, 7.5, 15], 56, 82)]),
  };
}

/** Nine petals in each of two rows about an open middle, every petal with radial veins left white. */
export function hoyaBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 100;
  const { inner, outer } = petals();

  for (let i = 0; i < PETALS; i += 1) {
    const turn = (360 / PETALS) * i;
    c.group(() => {
      c.fill(mistletoe, toPath(outer, { k, turn }), "evenodd");
      c.fill(mistletoe, toPath(inner, { k, turn }), "evenodd");
    });
  }
}
