// The nandina spray of frame 23 of the 1892 crest book: a stem, berries on short twigs and one berry at its end.
import type { Builder } from "../../construct/builder.ts";
import { DEG, onCircle } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { berry } from "../library/berry.ts";
import { branchTaper } from "../library/branch-taper.ts";
import { PAPER } from "../library/part.ts";
import { arcThrough } from "./nanten-frame-leaf.ts";

export interface Spray {
  foot: V;
  /** A point the bowed stem passes on its way to the last berry. A stem without one is straight. */
  through?: V;
  last: V;
  /** Each side berry, and how far along the stem its twig leaves, from 0 at the foot to 1 at the last berry. */
  berries: readonly (readonly [at: V, share: number])[];
  /** The radius of a berry. */
  size: number;
  /** The radius of the last berry, when it is larger than the others. */
  lastSize?: number;
}

function taper(c: Builder, motif: string, from: V, to: V, bow: number, width: number, tipWidth: number): void {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  branchTaper.build(c, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], Math.atan2(dx, dy) / DEG, length, {
    motif, width: width / length, tipWidth: tipWidth / length, bend: bow / length,
  });
}

/** The stem and twigs, inked straight onto what they grow from. `place` turns or mirrors the spray into its place. */
export function sprayStems(c: Builder, motif: string, spray: Spray, place: (p: V) => V): void {
  const foot = place(spray.foot);
  const last = place(spray.last);
  const stem = spray.through && arcThrough([foot, place(spray.through), last]);
  const onStem = (share: number): V => stem
    ? onCircle(stem.c, stem.r, stem.a0 + share * (stem.a1 - stem.a0))
    : [foot[0] + share * (last[0] - foot[0]), foot[1] + share * (last[1] - foot[1])];
  const run = stem ? stem.r * Math.abs(stem.a1 - stem.a0) : Math.hypot(last[0] - foot[0], last[1] - foot[1]);
  const tip = onStem(1 - ((spray.lastSize ?? spray.size) - 1) / run);
  const chord = Math.hypot(tip[0] - foot[0], tip[1] - foot[1]);
  const rise = stem ? Math.sign(stem.a1 - stem.a0) * (stem.r - Math.sqrt(stem.r ** 2 - chord ** 2 / 4)) : 0;
  taper(c, motif, foot, tip, rise, 2.6, 1.5);
  for (const [centre, share] of spray.berries) {
    const from = onStem(share);
    const at = place(centre);
    const reach = 1 - (spray.size - 1) / Math.hypot(at[0] - from[0], at[1] - from[1]);
    taper(c, motif, from, [from[0] + reach * (at[0] - from[0]), from[1] + reach * (at[1] - from[1])], 0, 1.9, 1.4);
  }
}

/** The berries of a spray, for a layerParts scope. */
export function sprayBerries(c: Builder, motif: string, spray: Spray, place: (p: V) => V): void {
  for (const [at] of spray.berries) berry.build(c, place(at), 0, spray.size, { motif, paper: PAPER, keyline: PAPER });
  berry.build(c, place(spray.last), 0, spray.lastSize ?? spray.size, { motif, paper: PAPER, keyline: PAPER });
}
