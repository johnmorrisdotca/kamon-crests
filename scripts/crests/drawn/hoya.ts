// The mistletoe rosette from the 1892 book, in hundredths of its reach. One petal of each row stands upright and is turned round the centre.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, bowedArc, carve, lineCircle, nearest, onCircle, pieceStart, reversed, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";

const mistletoe = "mistletoe";
const origin: V = [0, 0];
const PETALS = 8;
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
/** Where an outer petal's side meets the inner row, in degrees from the petal's middle, and how far the side bows into the petal. */
const WAIST = 18;
const BOW = 2;

const rotatePoint = (p: V, a: number): V => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
const up = (r: number, deg: number): V => onCircle(origin, r, (90 - deg) * DEG);

/** A band of paper along an arc. */
function band(arc: Piece): Region {
  if (arc.t !== "A") throw new Error("hoya: a petal's side must be an arc");

  // The band runs on past both ends of the side, so that its square ends lie outside the petal.
  const over = 5 / arc.r;

  return thickArc(arc.c, arc.r, LINE, Math.min(arc.a0, arc.a1) - over, Math.max(arc.a0, arc.a1) + over);
}

/**
 * One upright petal of each row. The inner one's bulging top is one arc. The outer one starts a line's width outside that arc and
 * ends in scallops; its two sides are arcs that bow into the petal and meet its neighbours' sides at the rim, so a narrow wedge of
 * the petal beneath shows between each pair. The outer unit is the petal and the wedge on its right.
 */
function petals(): { inner: Region[]; outer: Region[] } {
  const right = up(INNER_CORNER, HALF);
  const left = up(INNER_CORNER, -HALF);
  const rise = INNER_TOP - right[1];
  const radius = (right[0] * right[0] + rise * rise) / (2 * rise);
  const bulge: Circle = { c: [0, INNER_TOP - radius], r: radius };
  const beyond: Circle = { c: bulge.c, r: radius + LINE };
  const next: Circle = { c: rotatePoint(beyond.c, -2 * HALF * DEG), r: beyond.r };
  const seams = [HALF, -HALF].map((deg) => thickSeg(origin, up(100, deg), LINE));
  const veins = (degs: readonly number[], from: number, to: number): Region[] => degs.map((deg) => thickSeg(up(from, deg), up(to, deg), LINE));

  const innerLoop: Region = [
    arcTo(bulge, right, left, true),
    seg(left, up(EYE, -HALF)),
    arcTo({ c: origin, r: EYE }, up(EYE, -HALF), up(EYE, HALF), false),
    seg(up(EYE, HALF), right),
  ];
  const onBeyond = (deg: number): V => nearest(lineCircle(origin, up(100, deg), beyond.c, beyond.r), up(60, deg));
  const footLeft = onBeyond(-WAIST);
  const footRight: V = [-footLeft[0], footLeft[1]];
  const joint = onBeyond(HALF);
  const rim = Array.from({ length: SCALLOPS + 1 }, (_, i) => up(OUTER_CORNER, -HALF + (2 * HALF * i) / SCALLOPS));
  const sideLeft = bowedArc(footLeft, rim[0], -BOW);
  const sideRight = bowedArc(rim[SCALLOPS], footRight, -BOW);
  const sideNext = rotated(sideLeft, -2 * HALF * DEG);
  const outerLoop: Region = [
    arcTo(beyond, joint, footLeft, true),
    sideLeft,
    ...rim.slice(1).map((to, i) => bowedArc(rim[i], to, SWELL)),
    reversed(sideNext),
    arcTo(next, pieceStart(sideNext), joint, true),
  ];

  return {
    inner: carve([innerLoop], [...seams, ...veins([-10, 0, 10], 22, 38)]),
    outer: carve([outerLoop], [band(sideLeft), band(sideRight), band(sideNext), ...veins([-12, -8, -4, 0, 4, 8, 12], 60, 82)]),
  };
}

/** Eight petals in each of two rows about an open middle, every petal with radial veins left white. */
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
