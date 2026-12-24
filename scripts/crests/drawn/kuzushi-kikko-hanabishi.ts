import type { Builder } from "../../construct/builder.ts";
import { carveWhere, disc, inside, seg, toPath, vdist, vlen } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const k = 0.96;
const shell = "tortoise-shell";
const flower = "flower-lozenge";
const paper = 2.4;
const slope = 1 / Math.sqrt(3);

/** A hexagon with a corner up, from its half width and the half height of its upright sides. */
const hexagon = (width: number, side: number): Region => {
  const top = side + width * slope;
  const points: V[] = [[0, top], [width, side], [width, -side], [0, -top], [-width, -side], [-width, side]];
  return points.map((p, i) => seg(p, points[(i + 1) % points.length]));
};
const level = (y: number): Piece => seg([-300, y], [300, y]);
const upright = (x: number): Piece => seg([x, -300], [x, 300]);

const front = 58.5;
const window = 21.4;
const tall = [hexagon(front, 52.8), hexagon(35, 39.6), hexagon(28.7, 35.4), hexagon(26.1, 33.9)];
const wide = [hexagon(R, 27.2), hexagon(76.4, 17.3), hexagon(72, 13.9), hexagon(69.2, 12.3)];
const between = (outer: Region, inner: Region, p: V): boolean => inside(outer, p) && !inside(inner, p);
const upper = (outer: Region, inner: Region): Region[] => carveWhere([...outer, ...inner, level(window)], (p) => p[1] > window && between(outer, inner, p));
const right = (outer: Region, inner: Region): Region[] => carveWhere([...outer, ...inner, upright(front + paper)], (p) => p[0] > front + paper && between(outer, inner, p));

interface Petal { lobes: Circle[]; bar: number }
const rise = 0.74;
const notch = 26.5;
const hub = 8.2;
const bar = 2.3;
const up: Petal = { lobes: [{ c: [0, 30.4], r: 10.1 }, { c: [13.4, 19.9], r: 11 }, { c: [-13.4, 19.9], r: 11 }], bar: 21 };
const side: Petal = { lobes: [{ c: [0, 52.7], r: 10.6 }, { c: [5.2, 32.2], r: 14.2 }, { c: [-5.2, 32.2], r: 14.2 }], bar: 27.5 };
/** A petal that points up in its own frame, `lean` the slope of the white lines that part it from its neighbours. */
const petal = ({ lobes, bar: end }: Petal, lean: number): Region[] => {
  const off = (paper / 2) * Math.hypot(1, lean);
  const slant = (way: 1 | -1): Piece => seg([-300 * way, -300 * lean + off], [300 * way, 300 * lean + off]);
  return carveWhere(
    [...lobes.flatMap(({ c, r }) => disc(c, r)), ...disc([0, 0], notch), ...disc([0, 0], hub + paper), slant(1), slant(-1), upright(bar), upright(-bar), ...disc([0, end], bar)],
    (p) => p[1] > lean * Math.abs(p[0]) + off && vlen(p) > hub + paper && (vlen(p) < notch || lobes.some(({ c, r }) => vdist(c, p) < r)) && !(Math.abs(p[0]) < bar && p[1] < end) && vdist(p, [0, end]) > bar,
  );
};
const upPetal = petal(up, rise);
const sidePetal = petal(side, 1 / rise);

export const kuzushiKikkoHanabishiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 180]) {
    c.fill(shell, toPath(upper(tall[0], tall[1]), { k, turn }));
    c.fill(shell, toPath(upper(tall[2], tall[3]), { k, turn }));
  }
  for (const turn of [0, 180]) {
    c.fill(shell, toPath(right(wide[0], wide[1]), { k, turn }));
    c.fill(shell, toPath(right(wide[2], wide[3]), { k, turn }));
  }
  for (const turn of [0, 90, 180, 270]) c.fill(flower, toPath(turn % 180 === 0 ? upPetal : sidePetal, { k, turn }));
  c.fill(flower, toPath([disc([0, 0], hub)], { k }));
};
