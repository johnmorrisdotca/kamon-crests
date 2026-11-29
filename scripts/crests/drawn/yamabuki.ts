// Kerria flowers from the 1892 book.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, bowedArc, carve, circleCircle, inside, lineCircle, lineLine, mirrored, nearest, onCircle, pieceEnd, reversed, rotated, seg, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const kerria = "kerria";
const origin: V = [0, 0];
const LINE = 2;

const up = (r: number, deg: number): V => onCircle(origin, r, (90 - deg) * DEG);

/** A point just to the left of the middle of a piece, as it runs. */
function beside(p: Piece, d: number): V {
  if (p.t === "L") {
    const along = vunit(vsub(p.b, p.a));

    return vadd(vmul(vadd(p.a, p.b), 0.5), [-along[1] * d, along[0] * d]);
  }
  const mid = (p.a0 + p.a1) / 2;

  return onCircle(p.c, p.r + (p.a1 > p.a0 ? -d : d), mid);
}

/**
 * The outline a line's width outside a closed outline: each straight edge is moved out on a parallel line, each arc is taken from
 * the circle about the same centre, and each corner is where two of these meet.
 */
function grown(loop: Region, d: number): Region {
  const out = loop.map((p) => (inside(loop, beside(p, 1e-3)) ? -d : d));
  const moved = loop.map((p, i): Piece => {
    if (p.t === "L") {
      const shift = vsub(beside(p, out[i]), vmul(vadd(p.a, p.b), 0.5));

      return seg(vadd(p.a, shift), vadd(p.b, shift));
    }

    return { ...p, r: p.r + (p.a1 > p.a0 ? -out[i] : out[i]) };
  });
  const corners = moved.map((p, i) => {
    const q = moved[(i + 1) % moved.length];
    const hint = pieceEnd(loop[i]);
    if (p.t === "L" && q.t === "L") return lineLine(p.a, p.b, q.a, q.b);
    if (p.t === "L" && q.t === "A") return nearest(lineCircle(p.a, p.b, q.c, q.r), hint);
    if (p.t === "A" && q.t === "L") return nearest(lineCircle(q.a, q.b, p.c, p.r), hint);
    if (p.t === "A" && q.t === "A") return nearest(circleCircle(p.c, p.r, q.c, q.r), hint);

    return hint;
  });

  return moved.map((p, i): Piece => {
    const from = corners[(i + moved.length - 1) % moved.length];
    const to = corners[i];

    return p.t === "L" ? seg(from, to) : arcTo({ c: p.c, r: p.r }, from, to, p.a1 > p.a0);
  });
}

/** The flower seen from behind: twelve petal points on the rim, a pointed sepal in each notch between two of them, six creases and the six-pointed calyx. */
export function uraYamabukiBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 100;
  const edge = Array.from({ length: 24 }, (_, i) => up(i % 2 === 0 ? 80.5 : 96, 15 + 15 * i));
  const rim: Region = edge.map((from, i) => seg(from, edge[(i + 1) % 24]));
  const creases = [30, 90, 150, 210, 270, 330].map((deg) => thickSeg(up(20, deg), up(64, deg), LINE));
  const star: Region = Array.from({ length: 12 }, (_, i) => seg(up(i % 2 === 0 ? 13 : 28, 30 * i), up(i % 2 === 0 ? 28 : 13, 30 * (i + 1))));
  const tip: V[] = [[0, 98], [9, 85], [0, 72], [-9, 85]];
  const sepal: Region = tip.map((from, i) => bowedArc(from, tip[(i + 1) % 4], -0.3));
  const room = grown(sepal, LINE);
  const turns = Array.from({ length: 12 }, (_, i) => 15 + 30 * i);

  c.fill(kerria, toPath(carve([rim], [...creases, grown(star, LINE), ...turns.map((turn) => room.map((p) => rotated(p, -turn * DEG)))]), { k }), "evenodd");
  c.fill(kerria, toPath([star], { k }));
  for (const turn of turns) c.group(() => c.fill(kerria, toPath([sepal], { k, turn })));
}

/** The band `w` wide along a run of ruled lines, its corners mitred and its ends cut square. */
function band(points: V[], w: number): Region {
  const side = (d: number): V[] => {
    const lines = points.slice(1).map((to, i): [V, V] => {
      const along = vunit(vsub(to, points[i]));
      const shift: V = [-along[1] * d, along[0] * d];

      return [vadd(points[i], shift), vadd(to, shift)];
    });

    return [lines[0][0], ...lines.slice(1).map((line, i) => lineLine(lines[i][0], lines[i][1], line[0], line[1])), lines[lines.length - 1][1]];
  };
  const loop = [...side(w / 2), ...side(-w / 2).reverse()];

  return loop.map((from, i) => seg(from, loop[(i + 1) % loop.length]));
}

/**
 * Three flowers seen from the side, their feet at the middle: each is a cup with nine round bumps on its rim, a zigzag line across
 * it, a crown of three points on the zigzag and a winged calyx at its foot. A three-armed piece fills the space between the cups.
 */
export function mitsuYamabukiBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 104.4;
  const SEAM = 59.4;
  const foot: V = [0, 25];
  const valleys = Array.from({ length: 10 }, (_, i) => up(97, -SEAM + (2 * SEAM * i) / 9));
  const cup: Region = [...valleys.slice(1).map((to, i) => bowedArc(valleys[i], to, 8)), seg(valleys[9], foot), seg(foot, valleys[0])];
  const zigzag = band([-57, -45, -36, -27, -18, -9, 0, 9, 18, 27, 36, 45, 57].map((deg, i) => up(i === 0 || i === 12 ? 74 : i % 2 === 1 ? 61 : 72, deg)), LINE);
  const crown = band([up(61, -9), [-18, 82], [-8, 77], [0, 89], [8, 77], [18, 82], up(61, 9)], LINE);
  const half: [V, number][] = [[[0, 52], 0], [[4, 46], 0], [[9, 50], 0], [[12, 44], 1.5], [[28, 46], 1.5], [[13, 38], 0.5], [[19, 30], 2], [[0, 10], 0]];
  const right = half.slice(1).map(([to, _], i) => bowedArc(half[i][0], to, half[i][1]));
  const calyx: Region = [...right, ...right.map((p) => reversed(mirrored(p))).reverse()];
  const room = grown(calyx, LINE);
  const turns = [0, 120, 240];
  const sides = [240, 120, 0].flatMap((turn) => [seg(valleys[9], foot), seg(foot, valleys[0])].map((p) => rotated(p, -turn * DEG)));
  const moved = sides.map((p): [V, V] => {
    if (p.t !== "L") throw new Error("a cup's side is a ruled line");
    const along = vunit(vsub(p.b, p.a));
    const shift: V = [-along[1] * LINE, along[0] * LINE];

    return [vadd(p.a, shift), vadd(p.b, shift)];
  });
  const corners = moved.map((line, i) => { const next = moved[(i + 1) % 6]; return lineLine(line[0], line[1], next[0], next[1]); });
  const star: Region = corners.map((from, i) => seg(from, corners[(i + 1) % 6]));

  for (const turn of turns) {
    c.group(() => {
      c.fill(kerria, toPath(carve([cup], [zigzag, crown, room]), { k, turn }), "evenodd");
      c.fill(kerria, toPath([calyx], { k, turn }));
    });
  }
  c.fill(kerria, toPath(carve([star], turns.map((turn) => room.map((p) => rotated(p, -turn * DEG)))), { k }), "evenodd");
}
