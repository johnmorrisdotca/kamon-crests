import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, inside, mirrored, onCircle, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { flow } from "./mitsu-wari-ikari.ts";

const motif = "shuttlecock";
const rim = 99.5;
const k = R / rim;
const white = 2 / k;
const spoke = 7;

const turned = (piece: Piece): Piece => rotated(piece, Math.PI);
const both = (region: Region): Region[] => [region, region.map(turned)];
const sides = (region: Region): Region[] => [region, region.map(mirrored)];

function along(edge: Piece[], from: number, to: number, shift = 0): Region {
  const arc = edge[0];
  if (arc.t !== "A") throw new Error("A line follows an arc");
  return thickArc(arc.c, arc.r + shift, white, arc.a0 + (arc.a1 - arc.a0) * from, arc.a0 + (arc.a1 - arc.a0) * to);
}

const peak: V = [0, 96.9];
const rootIn: V = [-68, 34];
const rootOut: V = onCircle([0, 0], rim, 158.5 * DEG);
const vaneTip: V = [-37.5, -34];
const vaneOut: V = onCircle([0, 0], rim + 4, 165.7 * DEG);
const domeEnd: V = [67, 8];
const domeFoot: V = [-69, 31];

const dome = [...reversedRun(flow(peak, [21, 88.7], [[44, 66], domeEnd])), ...flow(peak, [-37, 74.5], [domeFoot])];
const field: Region = [...dome, seg(domeFoot, [-domeEnd[0], -domeEnd[1]]), ...dome.map(turned), seg([-domeFoot[0], -domeFoot[1]], domeEnd)];

const quillEdge = flow(rootIn, [-50.3, 0], [vaneTip]);
const webEdge = flow(vaneTip, [-71, -12], [vaneOut]);
const vane: Region = [...quillEdge, ...webEdge, seg(vaneOut, [rootOut[0] - 4, rootOut[1]]), seg([rootOut[0] - 4, rootOut[1]], rootIn)];
const vaneRib = along(flow([-50, -16], [-66, 6.5], [[-88.5, 36.5]]), 0, 1);
const rootLine = thickSeg([rootIn[0] + 1.1, rootIn[1] + white / 2 - 0.1], [rootOut[0] - 4, rootOut[1] + white / 2 + 0.4], white);
const webLine = along(webEdge, 0.38, 1, white / 2);
const shortLine = along(flow([-79.5, 37.5], [-60, 65], [[-30, 88.5]]), 0, 1);
const longLine = along(flow([86.5, -4.5], [79.5, 32], [[32, 88.7]]), 0, 1);

const outerEdge = flow([-15, 71], [-37, 63.5], [[-56, 33]]);
const outerLeaf: Region = [...outerEdge, ...flow([-56, 33], [-28.3, 46.1], [[-5, 66]]), seg([-5, 66], [-15, 71])];
const outerRib = thickSeg([-49, 39.9], [-28.5, 54.7], white);
const innerEdge = flow([-11, 68], [-26.5, 49], [[-29.5, 21.5]]);
const innerLeaf: Region = [...innerEdge, ...flow([-29.5, 21.5], [-17, 33], [[-2, 48]]), seg([-2, 48], [-1.5, 66]), seg([-1.5, 66], [-11, 68])];
const innerRib = thickSeg([-10.5, 58.5], [-25.5, 33.5], white);
const leafLine = along(innerEdge, 0.08, 0.62, white / 2);
const shaftLine = thickSeg([-(spoke + white) / 2, 44.5], [-(spoke + white) / 2, 63], white);
const cap: Region = [...flow([17, 70.5], [0, 75.5], [[-17, 70.5]]), ...flow([-17, 70.5], [0, 64.5], [[17, 70.5]])];
const shaft = thickSeg([0, 5], [0, 70], spoke);
const arm: Region = [
  seg([-2, 0], [-5, spoke / 2]),
  seg([-5, spoke / 2], [-49.6, spoke / 2]),
  seg([-49.6, spoke / 2], [-48.15, 0]),
  seg([-48.15, 0], [-46.7, -spoke / 2]),
  seg([-46.7, -spoke / 2], [-5, -spoke / 2]),
  seg([-5, -spoke / 2], [-2, 0]),
];

const parts: Region[] = [cap, shaft, arm, vane, ...sides(outerLeaf), ...sides(innerLeaf)].flatMap(both);
const lines: Region[] = [vaneRib, rootLine, webLine, shortLine, longLine, ...sides(outerRib), ...sides(innerRib), ...sides(leafLine), ...sides(shaftLine)].flatMap(both);
const bead = disc([0, 0], 11);
const edge = disc([0, 0], rim);
const ink = carveWhere(
  [edge, field, bead, ...parts, ...lines].flat(),
  (p) => inside(edge, p) && !lines.some((line) => inside(line, p)) && (!inside(field, p) || inside(bead, p) || parts.some((part) => inside(part, p))),
);

export const yotsuHaneBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill(motif, toPath(ink, { k }), "evenodd");
};
