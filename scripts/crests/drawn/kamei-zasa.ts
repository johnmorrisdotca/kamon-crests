import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, onCircle, onPage, vdist } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";
import { C0, CX, CY, circle } from "../../construct/geo.ts";
import { branchTaper, branchTaperAxis } from "../library/branch-taper.ts";
import { cordBand } from "../library/cord-band.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";
import { sparrowPerched } from "../library/sparrow-perched.ts";

type Arc = Extract<Piece, { t: "A" }>;
const sasa = "bamboo-grass";
const perchWidth = 7.2;
const coordinate = (x: number, y: number): V => [(x - 71.5) * 1.4, (65 - y) * 1.4];
const at = ([x, y]: V, length: number, turn: number): V => onCircle([x, y], length, (90 - turn) * DEG);

function blade(c: Builder, root: V, turn: number, length: number): void {
  leafLens.build(c, at(root, length / 2, turn), turn, length, { motif: sasa, paper: PAPER, width: .28 });
}

function reeds(c: Builder, inside: number): Arc {
  const left: V = [-57, -22.2];
  const right: V = [57, -22.2];
  const perch = bowedArc(left, right, -12);
  if (perch.t !== "A") throw new Error("The bamboo perch needs a bowed outline");
  const sweep = perch.a1 - perch.a0;
  const tangent = perch.a0 + Math.sign(sweep) * Math.PI / 2;
  c.group(() => {
    // Eight evenly ruled stems form the common trunk below its division.
    for (const station of [-7, -5, -3, -1, 1, 3, 5, 7]) {
      const x = station * 3.85;
      const foot = -Math.sqrt(inside ** 2 - x ** 2) - .42;
      cordBand.build(c, [x, foot], 0, bankHeight(perch, x, 1) - foot, { motif: sasa, width: 2.85 });
    }
    const top = coordinate(72, 39)[1];
    for (const x of [-22.4, 22.4]) {
      const seat = bankHeight(perch, x);
      cordBand.build(c, [x, seat], 0, top - seat, { motif: sasa, width: 7.4, seam: true, paper: PAPER });
    }
    cordBand.build(c, left, 90 - tangent / DEG, perch.r * Math.abs(sweep), {
      motif: sasa, width: perchWidth, seam: true, paper: PAPER, runs: [{ length: 1, bend: -sweep / DEG }],
    });
  });
  return perch;
}

function bankHeight(perch: Arc, x: number, bank = -1): number {
  const rail = perch.r + bank * (perchWidth + PAPER) / 4;
  return perch.c[1] - Math.sqrt(rail ** 2 - x ** 2);
}

function shoot(c: Builder, perch: Arc): void {
  const [x] = coordinate(67.5, 0);
  const base: V = [x, bankHeight(perch, x)];
  const tip = coordinate(76, 42);
  const turn = Math.atan2(tip[0] - base[0], tip[1] - base[1]) / DEG;
  const centre: V = [(tip[0] + base[0]) / 2, (tip[1] + base[1]) / 2];
  const length = vdist(base, tip);
  const bend = -.08;
  const axis = branchTaperAxis(bend);
  c.group(() => {
    branchTaper.build(c, centre, turn, length, { motif: sasa, width: .086, bend });
    for (const station of [.17, .32, .47, .62, .77]) {
      for (const side of [-1, 1]) {
        const along = station + side * .045;
        const local = onCircle(axis.c, axis.r, axis.a0 + (axis.a1 - axis.a0) * along);
        const [x, y] = onPage(local, { at: centre, k: length, turn });
        const root: V = [x - CX, CY - y];
        blade(c, root, side * 49, 14.3);
      }
    }
  });
}

function bambooLayout(c: Builder): Arc {
  c.precision(3);
  const inside = 81.6 - WEIGHT.thread;
  for (const radius of [95, 81.6]) {
    c.guideCircle(C0, radius);
    c.guideCircle(C0, radius - WEIGHT.thread);
    c.fill("plain-ring", circle(C0, radius).join(circle(C0, radius - WEIGHT.thread)), "evenodd");
  }
  const perch = reeds(c, inside);
  shoot(c, perch);
  const crown: V = [0, inside + .4];
  for (const delta of [-57, -29, 0, 29, 57]) {
    const length = delta === 0 ? 38 : 33;
    blade(c, crown, 180 + delta, length);
  }
  for (const side of [-1, 1]) {
    const root = at([0, 0], inside + .3, side * 57);
    for (const offset of [-23, 0, 23]) blade(c, root, -side * 112 + offset, 23);
  }
  return perch;
}

export function kameiZasaBuild(c: Builder): void {
  const perch = bambooLayout(c);
  const offset = 45.5;
  // The claws sit in the upper ink without reaching the paper beneath it.
  const height = bankHeight(perch, offset) + .42;
  for (const side of [-1, 1]) {
    sparrowPerched.build(c, [side * offset, height], 0, 50.4, { motif: "sparrow", mirror: side > 0, paper: PAPER });
  }
}
