// イの字菱 from the 1892 crest book (frame 6, left page, second row, second column from the right), in the book's pixels from the
// middle of the lozenge, y up: a lozenge cut by straight white lines into folded arms that turn half a turn about its middle.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { carveWhere, inside, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";

/** The lozenge's half width and half height, to the outer edge of its printed line. */
const A = 160;
const B = 111.2;
/** The printed lines are about 4.4 wide. */
const LINE = 4.4;
const HALF = LINE / 2;

/** One of each pair of lines that the half turn exchanges: from the end nearer the left or the bottom to the other. */
const ONE: [number, number, number, number][] = [
  [-170, -8.4, -52.9, 41.5],
  [-26.4, 53, -1.8, 63.5],
  [-170, -2.9, -90.5, -2.9],
  [3, 104.4, 52, 46.5],
  [70.2, 25.1, 88.9, 3.1],
  [-2.5, 107, -2.5, 65],
  [-68.5, -24.1, 25.5, -24.1],
  [-25.3, 51.5, -25.3, -22.5],
  [-48.5, -47.1, 23, -47.1],
  [-51.3, 39.5, -51.3, -22.5],
];

/** How far a point stands inside the lozenge's edge. */
const depth = (p: V): number => (1 - Math.abs(p[0]) / A - Math.abs(p[1]) / B) / Math.hypot(1 / A, 1 / B);

/** A line inked HALF out past each end that stops inside the lozenge, and cut off by the lozenge where it runs to the edge. */
function stroke(a: V, b: V): { pieces: Piece[]; has: (p: V) => boolean } {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const u: V = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const reach = (p: V, dir: 1 | -1): V => {
    const extra = depth(p) < 10 ? 10 : HALF;

    return [p[0] + dir * u[0] * extra, p[1] + dir * u[1] * extra];
  };
  const from = reach(a, -1);
  const to = reach(b, 1);
  const pieces = thickSeg(from, to, LINE);
  const total = Math.hypot(to[0] - from[0], to[1] - from[1]);

  return {
    pieces,
    has: (p) => {
      const along = (p[0] - from[0]) * u[0] + (p[1] - from[1]) * u[1];
      const across = (p[0] - from[0]) * -u[1] + (p[1] - from[1]) * u[0];

      return along >= 0 && along <= total && Math.abs(across) <= HALF;
    },
  };
}

export const iNoJiBishiBuild = (c: Builder): void => {
  c.precision(3);
  const lozenge: Piece[] = [seg([0, B], [A, 0]), seg([A, 0], [0, -B]), seg([0, -B], [-A, 0]), seg([-A, 0], [0, B])];
  const lines = [...ONE.map(([x1, y1, x2, y2]) => stroke([x1, y1], [x2, y2])), ...ONE.map(([x1, y1, x2, y2]) => stroke([-x1, -y1], [-x2, -y2]))];
  const loops = carveWhere([...lozenge, ...lines.flatMap((l) => l.pieces)], (p) => inside(lozenge, p) && !lines.some((l) => l.has(p)));
  c.guideCircle(C0, R);
  c.fill("diamond", toPath(loops, { k: (R - 0.05) / A }), "evenodd");
};
