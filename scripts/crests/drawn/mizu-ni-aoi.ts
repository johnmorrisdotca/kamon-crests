import type { Builder } from "../../construct/builder.ts";
import { DEG, thickArc, toPath, vdist } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { branchTaper } from "../library/branch-taper.ts";
import { cordBand } from "../library/cord-band.ts";
import { leafHollyhock } from "../library/leaf-hollyhock.ts";
import { PAPER } from "../library/part.ts";

const aoi = "hollyhock";
const water = "stream";
const scale = 1.18;
const unit = scale / 1.48;
const mark = (x: number, y: number): V => [(x - 75.5) * scale, (73 - y) * scale];
const width = 2.5 * unit;
const reach = 11.2 * unit;
const railOffset = 3 * unit;
const offsets = [-3, -1, 1, 3].map((multiple) => multiple * railOffset);
const streamTop = mark(0, 88.5)[1];
const bank = streamTop + 3 * railOffset;

function stream(c: Builder): void {
  const [left] = mark(12, 0);
  const [right] = mark(134, 0);
  const [outerTurn] = mark(91, 0);
  const [innerTurn] = mark(60, 0);

  for (const offset of offsets) {
    const runs = [
      { length: outerTurn - left },
      { length: Math.PI * (reach + offset), bend: 180 },
      { length: outerTurn - innerTurn },
      { length: Math.PI * (reach - offset), bend: -180 },
      { length: right - innerTurn },
    ];
    const length = runs.reduce((sum, run) => sum + run.length, 0);
    cordBand.build(c, [left, streamTop + offset], 90, length, { motif: water, width, runs });
  }

  // Two water ribbons end in round caps, each between its two running edges.
  for (const offset of [-6 * unit, 6 * unit]) {
    const high: V = [left, streamTop + offset];
    const low: V = [right, streamTop - 4 * reach + offset];
    c.fill(water, toPath([thickArc(high, 3 * unit, width, Math.PI / 2, 3 * Math.PI / 2)], { k: 1 }));
    c.fill(water, toPath([thickArc(low, 3 * unit, width, -Math.PI / 2, Math.PI / 2)], { k: 1 }));
  }
}

function shoots(c: Builder): void {
  const middle = 77.5;
  const stem: V = [mark(middle, 0)[0], bank];
  const [leafX, leafY] = mark(middle, 22);
  const size = 51 * unit;
  cordBand.build(c, stem, 0, leafY - stem[1] - 18 * unit, { motif: aoi, width: 3.8 * unit });

  for (const side of [-1, 1]) {
    const leaf = mark(middle + side * 33.25, 49.1);
    const length = 46 * unit;
    const turn = side * 83;
    const lower = -23.5 * length / 61;
    const join: V = [leaf[0] + lower * Math.sin(turn * DEG), leaf[1] + lower * Math.cos(turn * DEG)];
    const foot: V = [mark(middle + side * 8.8, 0)[0], bank];
    const dx = join[0] - foot[0];
    const dy = join[1] - foot[1];
    // The oblique cap seats entirely in the top rail. Its half-rise is half the branch's width ratio times its horizontal run.
    const baseWidth = .11;
    if (baseWidth * Math.abs(dx) >= width) throw new Error("The side shoot must end inside the top water rail");
    branchTaper.build(c, [(foot[0] + join[0]) / 2, (foot[1] + join[1]) / 2], Math.atan2(dx, dy) / DEG, vdist(foot, join), {
      motif: aoi, width: baseWidth, bend: -side * .075,
    });
    leafHollyhock.build(c, leaf, turn, length, { motif: aoi, paper: PAPER });
  }
  leafHollyhock.build(c, [leafX, leafY], 0, size, { motif: aoi, paper: PAPER });
}

export function mizuNiAoiBuild(c: Builder): void {
  c.precision(3);
  shoots(c);
  stream(c);
}
