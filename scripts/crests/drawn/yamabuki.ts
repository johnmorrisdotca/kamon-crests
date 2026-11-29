// Kerria flowers from the 1892 book, in hundredths of the reach.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, bowedArc, carve, circleCircle, inside, lineCircle, lineLine, nearest, onCircle, pieceEnd, rotated, seg, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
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
