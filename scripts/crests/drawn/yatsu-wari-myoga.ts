// 丸に八ッわりめうが, frame 41 of the 1891 book, right page.
import type { Builder } from "../../construct/builder.ts";
import {
  DEG, bowedArc, carve, circleCircle, circleThrough, disc, mirrored,
  nearest, onCircle, reversedRun, shortArc, thickArc, toPath,
} from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";

type Arc = Extract<Piece, { t: "A" }>;

const rim: Circle = { c: [0, 0], r: 100 };
const curl: Circle = { c: [16, -76], r: 16 };
const foot: Circle = { c: [16, -12], r: 80 };
const contact: V = [0, -76];
const heel: V = [16, -92];
const shoulder: V = [80, -60];
const crown: V = [0, 100];
const lensTop: V = [0, 5];
const lensBottom: V = [0, -73];
const lens = circleThrough(lensTop, lensBottom, 60, [-46, -34]);

const leaf: Circle = { c: [100, -61], r: 61 };
const knee: V = [51.2, -24.4];
const roll = onCircle(curl.c, curl.r, 30 * DEG);
const arches: Circle[] = [
  { c: [0, -63], r: 68 },
  { c: [0, -9.1], r: 53.1 },
  { c: [0, 29], r: 46 },
];
const scaleEnds: V[] = [[36, -5], [33, 32], [22, 69]];
const rimAngles = [28, 53, 73];
const scaleRadii = [75, 64, 47];
const spearTips: V[] = [[0, 44], [0, 75], crown];
const spearWidths = [10, 8, 6];
const spearBows = [2.5, 2, 1.5];

function upperPoint(circle: Circle, x: number): V {
  return [x, circle.c[1] + Math.sqrt(circle.r ** 2 - x ** 2)];
}

function crossing(a: Circle, b: Circle, hint: V): V {
  return nearest(circleCircle(a.c, a.r, b.c, b.r), hint);
}

function stroke(piece: Piece, width = 2): Region {
  const arc = piece as Arc;
  return thickArc(arc.c, arc.r, width, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
}

export function yatsuWariMyogaBuild(c: Builder, reach: number): void {
  const k = reach / 100;
  const right = [
    shortArc(curl, contact, heel),
    shortArc(foot, heel, shoulder),
    shortArc(rim, shoulder, crown),
  ];
  const outline = [...right, ...reversedRun(right.map(mirrored))];

  // The two arcs of the leaf share a normal at the knee.
  const dx = roll[0] - knee[0];
  const dy = roll[1] - knee[1];
  const radius = (dx * dx + dy * dy) / (2 * (0.8 * dx - 0.6 * dy));
  const bend: Circle = { c: [knee[0] + 0.8 * radius, knee[1] - 0.6 * radius], r: radius };
  const curlJoin = crossing(curl, lens, [5, -65]);
  const side: Region[] = [
    stroke(shortArc(lens, lensBottom, lensTop)),
    stroke(shortArc(curl, curlJoin, roll)),
    stroke(shortArc(bend, roll, knee)),
    stroke(shortArc(leaf, knee, [100, 0])),
    disc(roll, 1),
  ];
  const cuts: Region[] = [disc(lensBottom, 1)];
  let flank = leaf;
  for (let i = 0; i < arches.length; i++) {
    const arch = arches[i];
    const end = crossing(arch, flank, [[54, -22], [45, 19], [38, 55]][i] as V);
    cuts.push(stroke(shortArc(arch, [-end[0], end[1]], end)));
    const base = upperPoint(arch, scaleEnds[i][0]);
    const outer = onCircle(rim.c, rim.r, rimAngles[i] * DEG);
    flank = circleThrough(base, outer, scaleRadii[i], [110, 0]);
    side.push(stroke(shortArc(flank, base, outer)));
    const spearBase = upperPoint(arch, spearWidths[i]);
    side.push(stroke(bowedArc(spearTips[i], spearBase, spearBows[i]), 1.6));
  }
  cuts.push(...side, ...side.map(region => region.map(mirrored)));
  c.precision(3);
  c.fill("ginger", toPath(carve([outline], cuts), { k }), "evenodd");
}
