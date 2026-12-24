// 蔦花: five three-lobed flowers about a disc, each with a stamen cut in it, measured from the mean of the ten half flowers of frame 27
// of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { arcTo, carveWhere, circleCircle, disc, inside, mirrored, nearest, reversedRun, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "ivy-flower";
const W = WEIGHT.thread;
const HUB = 14.8;
const TIP: Circle = { c: [0, 78], r: 18 };
const SIDE: Circle = { c: [23, 66], r: 16 };
const THROAT: Circle = { c: [-41, 56], r: 63 };
const HEAD: Circle = { c: [0, 64], r: 10.5 };
const STALK = 2.7;

const flower = (): Region[] => {
  const notch = nearest(circleCircle(TIP.c, TIP.r, SIDE.c, SIDE.r), [17, 82]);
  const waist = nearest(circleCircle(SIDE.c, SIDE.r, THROAT.c, THROAT.r), [22, 50]);
  const root = nearest(circleCircle(THROAT.c, THROAT.r, [0, 0], HUB), [7, 13]);
  const right = [arcTo(TIP, [0, TIP.c[1] + TIP.r], notch, false), arcTo(SIDE, notch, waist, false), arcTo(THROAT, waist, root, false), seg(root, [0, 0])];
  const whole: Region = [...right, ...reversedRun(right.map(mirrored))];
  const upright = (x: number): Piece[] => [seg([x, 0], [x, HEAD.c[1]]), seg([-x, 0], [-x, HEAD.c[1]])];
  const white = (p: V): boolean => {
    const head = vdist(p, HEAD.c);
    const aside = Math.abs(p[0]);

    return Math.abs(head - HEAD.r) < W / 2 || (head > HEAD.r && p[1] < HEAD.c[1] && Math.abs(aside - STALK) < W / 2);
  };

  return carveWhere(
    [...whole, ...upright(STALK - W / 2), ...upright(STALK + W / 2), ...disc(HEAD.c, HEAD.r - W / 2), ...disc(HEAD.c, HEAD.r + W / 2), ...disc([0, 0], HUB + W / 2)],
    (p) => inside(whole, p) && vdist(p, [0, 0]) > HUB + W / 2 && !white(p),
  );
};

export const tsutaBanaBuild = (c: Builder): void => {
  const one = flower();
  c.guideCircle(C0, R);
  for (let i = 0; i < 5; i += 1) c.fill(motif, toPath(one, { k: 1, turn: 72 * i }));
  c.fill(motif, toPath([disc([0, 0], HUB - W / 2)], { k: 1 }));
};
