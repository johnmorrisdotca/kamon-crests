// 中輪に割り亀甲 from frame 40 of the 1892 crest book: a tortoise shell cut across below the middle of a ring, with the quince's
// four-petalled flower cut in half on the same line.
import type { Builder } from "../../construct/builder.ts";
import { arcA, carveWhere, disc, inside, rotated, seg, toPath, vadd, vmul } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { MOKKO_HEART, UPRIGHT, mokkoUnit } from "./mokko.ts";
import type { Lobe } from "./mokko.ts";

/** A tortoise shell cut across: its sides stand at `x = ±a`, its roof rises from them to `top` on the upright line. */
interface Shell {
  a: number;
  top: number;
}

const FAR = 200;
const shellLines = ({ a, top }: Shell, slope: number): Piece[] => [
  seg([a, -FAR], [a, FAR]), seg([-a, -FAR], [-a, FAR]),
  seg([-FAR, top - slope * FAR], [FAR, top + slope * FAR]), seg([FAR, top - slope * FAR], [-FAR, top + slope * FAR]),
];
const inShell = ({ a, top }: Shell, slope: number, [x, y]: V): boolean => Math.abs(x) < a && y < top - slope * Math.abs(x);

/** The shell's thick band from `outer` to `inner`, and its thin line about `line`, `weight` wide, all above the cut. */
const splitShell = (c: Builder, cut: number, slope: number, outer: Shell, inner: Shell, line: Shell, weight: number): void => {
  const lean = Math.hypot(1, slope);
  const lineOut = { a: line.a + weight / 2, top: line.top + (weight / 2) * lean };
  const lineIn = { a: line.a - weight / 2, top: line.top - (weight / 2) * lean };
  const level = seg([-FAR, cut], [FAR, cut]);
  const ring = (big: Shell, small: Shell): Region[] => carveWhere(
    [...shellLines(big, slope), ...shellLines(small, slope), level],
    (p) => p[1] > cut && inShell(big, slope, p) && !inShell(small, slope, p),
  );
  c.fill("tortoise-shell", toPath(ring(outer, inner), { k: 1 }));
  c.fill("tortoise-shell", toPath(ring(lineOut, lineIn), { k: 1 }));
};

/** A quince petal drawn about its heart and pointing up, turned `turn` degrees clockwise, sized and set at `at`. */
const placed = (region: Region, turn: number, size: number, at: V): Region => region.map((piece): Piece => {
  const t = rotated(piece, -turn * Math.PI / 180);
  const move = (p: V): V => vadd(vmul(p, size), at);

  return t.t === "L" ? seg(move(t.a), move(t.b)) : arcA(move(t.c), t.r * size, t.a0, t.a1);
});

/** The quince's flower with its heart on the cut, the upright petal `up` and the two along the cut `side`, kept above the cut. */
const splitFlower = (c: Builder, cut: number, size: number, up: Lobe, side: Lobe): void => {
  const at: V = [0, cut];
  const loops = [
    ...mokkoUnit(up).flower.map((loop) => placed(loop, 0, size, at)),
    ...mokkoUnit(side).flower.map((loop) => placed(loop, 90, size, at)),
    ...mokkoUnit(side).flower.map((loop) => placed(loop, -90, size, at)),
    placed(disc([0, 0], MOKKO_HEART), 0, size, at),
  ];
  const flower = carveWhere([...loops.flat(), seg([-FAR, cut], [FAR, cut])], (p) => p[1] > cut && loops.some((loop) => inside(loop, p)));
  c.fill("karahana", toPath(flower, { k: 1 }));
};

// The petals meet on the diagonals, as the book draws them; the side petals are shorter than the upright one, to stand clear of the thin line.
const UP: Lobe = { ...UPRIGHT, seam: 1 };
const SHORT: Lobe = { ...UPRIGHT, petalTip: { c: [0, 23], r: 9 }, petalShoulder: { c: [12, 16], r: 10 }, petalJoin: 19, seam: 1, stamenLength: 16 };

export const chuwaNiWariKikkoBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin", 96, 11.25);
  const cut = -34.5;
  const slope = 0.42;
  // The flower first, so that the cut is ruled for it: the shell, inked after, ends on the same line.
  splitFlower(c, cut, 1.21, UP, SHORT);
  splitShell(c, cut, slope, { a: 74, top: 58.6 }, { a: 49, top: 29 }, { a: 41.5, top: 21.1 }, 2.4);
};
