// Pear forms measured from frame 24 of the 1892 book.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcA, arcTo, carve, circleCircle, circleThrough, disc, mirrored, nearest, reversed, rotated, seg, shortArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const pearArc = (from: V, to: V, r: number, hint: V) => shortArc(circleThrough(from, to, r, hint), from, to);
const turnPear = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, turn * DEG));

const pearLobe = (reach: number, halfWidth: number): Region => {
  const shoulder: V = [halfWidth, reach * 0.78];
  const tip: V = [0, reach];
  const root: V = [0, 6.6];
  const half = [
    pearArc(root, shoulder, reach * 1.32, [-reach * 0.91, reach * 0.65]),
    pearArc(shoulder, tip, halfWidth * 1.29, [-halfWidth * 0.22, reach * 0.82]),
  ];
  return [...half, ...half.map(mirrored).reverse().map(reversed)];
};

const pearRadial = (axial: number[], diagonal: number): Region[] => {
  const cuts: Region[] = [disc([0, 0], 13.4)];
  const ink: Region[] = [];
  for (let i = 0; i < 8; i += 1) {
    const length = i % 2 ? diagonal : axial[i / 2];
    const width = i % 2 ? 12.25 : 19.35;
    ink.push(turnPear(pearLobe(length, width), 45 * i));
    cuts.push(turnPear(thickSeg([0, 13], [0, length * 0.64], i % 2 ? 1.9 : 2.15), 45 * i));
  }
  return [...carve(ink, cuts), disc([0, 0], 11.55)];
};

/** Four long and four shorter lobes open around a small round core. */
export const nashiNoKiriguchiBuild = (c: Builder, reach = 96): void => {
  c.precision(3);
  c.guideCircle(C0, reach);
  c.guideSpokes(8, 0, reach);
  c.fill("pear-section", toPath(pearRadial([96, 96, 96, 96], 62.4), { k: reach / 96 }));
};

/** The same measured cut shape is set inside the printed circle. */
export const maruNiNashiNoKiriguchiBuild = (c: Builder, inner: number): void => {
  nashiNoKiriguchiBuild(c, inner - 1.8);
};

/** Where the side lobe turns down into the inlet, in degrees clockwise from the top about the side lobe's centre (22 degrees from the petal's axis about the blossom's centre). */
const BLOSSOM_TURN = 45;
/** The pear blossom is drawn in the print's pixels from its centre: the middle lobe's tip is 159.7 out. */
const BLOSSOM_K = 96 / 159.7;
/** A petal's middle lobe: a circle on its axis, through the tip. */
const BLOSSOM_TIP = { c: [0, 139.7] as V, r: 20 };
/** Each side lobe. */
const BLOSSOM_LOBE = { c: [39.1, 124.5] as V, r: 26.4 };
/** Where the side lobe turns down into the inlet: a smaller circle inside it, touching it there. */
const BLOSSOM_KNOB = ((): { c: V; r: number } => {
  const r = 16.35;
  const touch: V = [BLOSSOM_LOBE.c[0] + BLOSSOM_LOBE.r * Math.sin(BLOSSOM_TURN * DEG), BLOSSOM_LOBE.c[1] + BLOSSOM_LOBE.r * Math.cos(BLOSSOM_TURN * DEG)];
  const k = r / BLOSSOM_LOBE.r;

  return { c: [touch[0] + (BLOSSOM_LOBE.c[0] - touch[0]) * k, touch[1] + (BLOSSOM_LOBE.c[1] - touch[1]) * k], r };
})();
/** The round end of an inlet, on the line 30 degrees from the petal's axis: its centre 114 out, its bottom 101 out. */
const BLOSSOM_INLET = { c: [114 * Math.sin(30 * DEG), 114 * Math.cos(30 * DEG)] as V, r: 13 };

/** The line that leaves the knob on its inner side and meets the inlet's round end on its far side, touching both. */
const inletWall = (): [V, V] => {
  const a = BLOSSOM_KNOB;
  const b = BLOSSOM_INLET;
  const ab: V = [a.c[0] - b.c[0], a.c[1] - b.c[1]];
  const psi = Math.atan2(ab[1], ab[0]);
  const spread = Math.acos((a.r + b.r) / Math.hypot(ab[0], ab[1]));
  const touch = (phi: number): [V, V] => {
    const n: V = [Math.cos(phi), Math.sin(phi)];

    return [[a.c[0] - a.r * n[0], a.c[1] - a.r * n[1]], [b.c[0] + b.r * n[0], b.c[1] + b.r * n[1]]];
  };
  // Of the two crossing tangents, the one on the side of the petal's axis.
  return [touch(psi + spread), touch(psi - spread)].sort((p, q) => p[1][0] - q[1][0])[0];
};

/** One petal, from the centre out to the round ends of the inlets on either side. */
const blossomPetal = (): Region => {
  const dip = nearest(circleCircle(BLOSSOM_TIP.c, BLOSSOM_TIP.r, BLOSSOM_LOBE.c, BLOSSOM_LOBE.r), [20, 150]);
  const turn: V = [BLOSSOM_LOBE.c[0] + BLOSSOM_LOBE.r * Math.sin(BLOSSOM_TURN * DEG), BLOSSOM_LOBE.c[1] + BLOSSOM_LOBE.r * Math.cos(BLOSSOM_TURN * DEG)];
  const [onKnob, onInlet] = inletWall();
  const bottom: V = [101 * Math.sin(30 * DEG), 101 * Math.cos(30 * DEG)];
  const right = [
    arcTo(BLOSSOM_TIP, [0, 159.7], dip, false),
    arcTo(BLOSSOM_LOBE, dip, turn, false),
    arcTo(BLOSSOM_KNOB, turn, onKnob, false),
    seg(onKnob, onInlet),
    arcTo(BLOSSOM_INLET, onInlet, bottom, true),
    seg(bottom, [0, 0]),
  ];

  return [...right.map(mirrored).reverse().map(reversed), ...right];
};

/** Six petals, each a middle lobe between two side lobes, parted by deep inlets with round ends, on a round heart that closes the middle. */
export const nashiNoHanaBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideSpokes(12, 0, 96);
  const petal = blossomPetal();
  for (let i = 0; i < 6; i += 1) c.fill("pear-blossom", toPath([petal], { k: BLOSSOM_K, turn: 60 * i }));
  // The heart, traced clockwise from its top.
  c.fill("pear-blossom", toPath([[arcA([0, 0], 101, Math.PI / 2, Math.PI / 2 - 2 * Math.PI)]], { k: BLOSSOM_K }));
};
