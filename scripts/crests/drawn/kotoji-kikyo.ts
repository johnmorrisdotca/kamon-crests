// A five-petalled bellflower from the 1892 crest book (frame 33, left page, first row, first column from the right), in the book's
// pixels from the middle of its ring, y up. Each petal is two equal arcs meeting in a blunt tip; between neighbours a narrow slit
// with a round bottom runs in towards the ring. Every petal has a long and a short almond drawn as a white line on its axis.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcA, arcTo, carveWhere, inside, lineCircle, mirrored, nearest, reversedRun, rotated, seg, toPath, vdist, vlen, vsub } from "../../construct/compass.ts";
import type { Circle, Piece, V } from "../../construct/compass.ts";

const N = 5;
const TURN = 360 / N;
const LINE = 5;
const HALF = LINE / 2;
/** The two arcs of a petal's rim: this one is the right one, 191.83 in radius with its centre left of the axis. */
const RIM: Circle = { c: [-80.44, -21.25], r: 191.83 };
const TIP: V = [0, 152.9];
/** The slit between two petals lies halfway between their axes. */
const SLIT = TURN / 2;
const SLIT_BOTTOM = 69.3;
const SLIT_ROUND = 4.6;
const SHOULDER = 14;
const RING = 18.4;
/** The long almond of each petal, the short one near the ring: the outer tips of each on the axis, and the width across the white line. */
const LONG = { near: 67.7, far: 148.5, width: 23.5 };
const SHORT = { near: 18, far: 62, width: 18 };

const up = (deg: number, r: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const scale = (a: V, k: number): V => [a[0] * k, a[1] * k];
/** `p` turned counter-clockwise by `deg` about the middle. */
const turned = (p: V, deg: number): V => [p[0] * Math.cos(deg * DEG) - p[1] * Math.sin(deg * DEG), p[0] * Math.sin(deg * DEG) + p[1] * Math.cos(deg * DEG)];
const whole = (c: V, r: number): Piece => arcA(c, r, 0, 2 * Math.PI);

/** The right half of one petal from its tip, round the shoulder, down the slit's wall and round its bottom to the slit's axis. */
function rightChain(): Piece[] {
  const u = up(SLIT, 1);
  const n: V = [-u[1], u[0]];
  const bottom = scale(u, SLIT_BOTTOM + SLIT_ROUND);
  const wallFoot = add(bottom, scale(n, SLIT_ROUND));
  const slid = add(bottom, scale(n, SLIT_ROUND + SHOULDER));
  const centre = nearest(lineCircle(slid, add(slid, u), RIM.c, RIM.r - SHOULDER), up(SLIT - 4, 115));
  const onRim = add(RIM.c, scale(vsub(centre, RIM.c), RIM.r / vdist(centre, RIM.c)));
  const onWall = add(centre, scale(n, -SHOULDER));
  const shoulder: Circle = { c: centre, r: SHOULDER };
  const bowl: Circle = { c: bottom, r: SLIT_ROUND };
  const axis = add(bottom, scale(u, -SLIT_ROUND));

  return [arcTo(RIM, TIP, onRim, false), arcTo(shoulder, onRim, onWall, false), seg(onWall, wallFoot), arcTo(bowl, wallFoot, axis, true)];
}

/** The reflection of a piece in the slit's axis. */
const reflected = (p: Piece): Piece => rotated(mirrored(rotated(p, SLIT * DEG)), -SLIT * DEG);

/** One almond, as the arcs of the circles it is cut with: the lens of two discs, whose centres are `d` either side of its axis. */
function lens(spec: { near: number; far: number; width: number }): { d: number; rho: number; mid: number } {
  const length = spec.far - spec.near;
  const s = spec.width / 2;
  const rho = (length * length) / 4 / (2 * s) + s / 2;

  return { d: rho - s, rho, mid: (spec.near + spec.far) / 2 };
}

export const kotojiKikyoBuild = (c: Builder): void => {
  c.precision(3);
  const chain = rightChain();
  const back = reversedRun(chain.map(reflected));
  const outline: Piece[] = Array.from({ length: N }, (_, i) => [...chain, ...back].map((p) => rotated(p, -i * TURN * DEG))).flat();
  const body: Piece[][] = [outline];

  const almonds = [LONG, SHORT].map((spec) => ({ ...lens(spec) }));
  const insideLens = (p: V, which: number, grow: number): boolean => {
    const { d, rho, mid } = almonds[which];
    const q: V = [p[0], p[1] - mid];

    return vdist(q, [-d, 0]) < rho + grow && vdist(q, [d, 0]) < rho + grow;
  };
  const white = (p: V): boolean => {
    if (Math.abs(vlen(p) - RING) < HALF) return true;
    for (let i = 0; i < N; i += 1) {
      const q = turned(p, i * TURN);
      for (let which = 0; which < almonds.length; which += 1) if (insideLens(q, which, 0) && !insideLens(q, which, -LINE)) return true;
    }

    return false;
  };
  const cut: Piece[] = [whole([0, 0], RING + HALF), whole([0, 0], RING - HALF)];
  almonds.forEach(({ d, rho, mid }) => {
    for (let i = 0; i < N; i += 1) for (const side of [-d, d]) for (const grow of [0, -LINE]) cut.push(whole(turned([side, mid], -i * TURN), rho + grow));
  });
  const loops = carveWhere([...outline, ...cut], (p) => inside(outline, p) && !white(p));
  void body;
  const placing = { k: (R - 0.05) / TIP[1] };
  c.guideCircle(C0, R);
  c.fill("bellflower", toPath(loops, placing), "evenodd");
};
