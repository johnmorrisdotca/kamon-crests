import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, lineLine, onCircle, rotated, seg, thickSeg, toPath, vadd, vmul } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const white = 2;
const side = R / Math.SQRT2;
const first = 2;
const pitch = 7.5;
const strands = 6;
const onBoard = ([a, b]: V): V => [(a - b) / Math.SQRT2, (a + b) / Math.SQRT2];
const quarter = ([a, b]: V): V => [-b, a];

const edgeAt = (i: number): V => [side, first + pitch * i];
const heading = (i: number): V => onCircle([0, 0], 1, (180 - 6 - (8 * i) / strands) * DEG);
const cover: [V, V] = [quarter(edgeAt(0)), quarter(vadd(edgeAt(0), heading(0)))];
const lines: Region[] = Array.from({ length: strands + 1 }, (_, i) =>
  thickSeg(onBoard(vadd(edgeAt(i), vmul(heading(i), -8))), onBoard(lineLine(edgeAt(i), vadd(edgeAt(i), heading(i)), ...cover)), white));
const over = 2.5;
const ends: Region[] = Array.from({ length: strands }, (_, i) => first + pitch * (i + 0.5)).flatMap((b) => [
  thickSeg(onBoard([side - 1, b]), onBoard([side + over, b]), pitch - white),
  disc(onBoard([side + over, b]), (pitch - white) / 2),
]);
const corners: V[] = [[0, R], [R, 0], [0, -R], [-R, 0]];
const board: Region = corners.map((corner, i) => seg(corner, corners[(i + 1) % 4]));
const turns = [0, 90, 180, 270];
const turned = (regions: Region[]): Region[] => turns.flatMap((turn) => regions.map((region) => region.map((piece) => rotated(piece, -turn * DEG))));
const spool = carve([board, ...turned(ends)], turned(lines));

export const itotsukiItomakiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("thread-spool", toPath(spool, { k: 1 }), "evenodd");
};
