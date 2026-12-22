import type { Builder } from "../../construct/builder.ts";
import {
  arcTo, bowedArc, carveWhere, disc, inside, reversed, seg, thickArc, thickSeg,
  toPath, vadd, vlen, vmul, vsub, vunit,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { PAPER } from "../library/part.ts";

// 21 L4 C4 中陰つるの丸, 1892. Points are read in the frame's pixels. The
// outer line is 316 pixels across and 308.5 down, as every circle on the
// page is, so each direction has its own scale and the ring comes out round.
const point = ([x, y]: readonly [number, number]): V => [(x - 420) * R / 158, (1385.25 - y) * R / 154.25];
const inner = R - 10.6;
const motif = "crane";

type Mark = readonly [x: number, y: number, corner?: "corner"];

const dot = (a: V, b: V): number => a[0] * b[0] + a[1] * b[1];

/** The direction a circle through three points leaves the first one in, towards the second. */
function leaving(from: V, to: V, far: V): V {
  const a = vsub(to, from);
  const b = vsub(far, from);

  return vunit(vsub(vmul(a, 1 / dot(a, a)), vmul(b, 1 / dot(b, b))));
}

function arcFrom(from: V, heading: V, to: V): Piece {
  const normal: V = [-heading[1], heading[0]];
  const chord = vsub(to, from);
  const rise = dot(chord, normal);
  if (Math.abs(rise) < 1e-6 * vlen(chord)) return seg(from, to);
  const radius = dot(chord, chord) / (2 * rise);

  return arcTo({ c: vadd(from, vmul(normal, radius)), r: Math.abs(radius) }, from, to, radius > 0);
}

/** Two compass arcs from one point to the next that keep the heading at both. */
function pair(from: V, out: V, to: V, into: V): Piece[] {
  const chord = vsub(to, from);
  const turn = 2 * (1 - dot(out, into));
  const along = dot(chord, vadd(out, into));
  const reach = turn < 1e-9 ? dot(chord, chord) / (4 * dot(chord, into)) : (Math.sqrt(along * along + turn * dot(chord, chord)) - along) / turn;
  const join = vmul(vadd(vadd(from, vmul(out, reach)), vsub(to, vmul(into, reach))), .5);

  return [arcFrom(from, out, join), reversed(arcFrom(to, vmul(into, -1), join))];
}

/** A closed outline through the measured points, smooth except at the marked corners. */
function outline(marks: readonly Mark[]): Region {
  const points = marks.map(([x, y]) => point([x, y]));
  const count = points.length;
  const at = (i: number): V => points[(i + count) % count];
  const corner = (i: number): boolean => marks[(i + count) % count][2] === "corner";
  const heading = (i: number, forward: boolean): V => {
    const step = forward ? 1 : -1;
    if (!corner(i)) {
      const before = vsub(at(i), at(i - 1));
      const after = vsub(at(i + 1), at(i));

      return vunit(vadd(vmul(before, 1 / dot(before, before)), vmul(after, 1 / dot(after, after))));
    }
    if (corner(i + step)) return vmul(vunit(vsub(at(i + step), at(i))), step);

    return vmul(leaving(at(i), at(i + step), at(i + 2 * step)), step);
  };

  return points.flatMap((from, i) => (corner(i) && corner(i + 1) ? [seg(from, at(i + 1))] : pair(from, heading(i, true), at(i + 1), heading(i + 1, false))));
}

function hair(from: readonly [number, number], to: readonly [number, number], bow: number): Region {
  const guide = bowedArc(point(from), point(to), bow);

  return guide.t === "A" ? thickArc(guide.c, guide.r, PAPER, guide.a0, guide.a1) : thickSeg(point(from), point(to), PAPER);
}

// The large opening: down the inside of the left wing feather, round its cut
// end, up into the head past the eye, down the neck to the tail, and round
// the tail's point. Its left side lies outside the ring's inner circle.
const opening = outline([
  [355, 1253, "corner"], [351, 1263], [342, 1282], [337, 1298], [336, 1314], [338, 1330], [342, 1346],
  [350, 1362], [359, 1378], [374, 1391.5], [390, 1396], [406, 1398], [418.5, 1402, "corner"],
  [413, 1383, "corner"], [399, 1379.5, "corner"],
  [401, 1369], [408, 1361], [416, 1352], [421.5, 1342], [423.5, 1330], [421, 1321], [415, 1312.5],
  [406, 1305], [397, 1302, "corner"],
  [401, 1296], [407, 1288.5], [414, 1283.5], [422, 1282], [430, 1286], [437, 1297], [439.5, 1307],
  [437, 1318], [433.5, 1330], [432.5, 1343], [434.5, 1356], [441, 1370], [451.3, 1386], [459.5, 1402],
  [465, 1418], [468.5, 1432], [469, 1450], [468, 1466], [463, 1480], [455.5, 1490], [447, 1500],
  [439, 1507], [431, 1511, "corner"],
  [422, 1499], [414, 1493], [400, 1486.5], [386, 1482.5], [370, 1480, "corner"],
  [382, 1487.5], [394, 1495], [406, 1505], [414, 1514], [424, 1528, "corner"],
  [424, 1600, "corner"], [150, 1600, "corner"], [150, 1200, "corner"], [355, 1200, "corner"],
]);

// The opening on the right, between the ring and the short wing feather and neck.
const side = outline([
  [464, 1251, "corner"], [469, 1257], [477, 1266], [483, 1274], [489.5, 1290], [493.5, 1306],
  [494.5, 1322], [491.5, 1338], [484.5, 1354], [478, 1363.5], [470, 1369.5], [461, 1373, "corner"],
  [463.5, 1378], [471, 1394], [479, 1410], [484.5, 1426], [486, 1442], [485.5, 1458], [482.5, 1474],
  [475.5, 1490], [468, 1498], [460, 1506], [449, 1516], [437, 1527, "corner"],
  [437, 1600, "corner"], [700, 1600, "corner"], [700, 1200, "corner"], [464, 1200, "corner"],
]);

// The channel round the head: under the bill, over the crown and down the back of the neck.
const channel = outline([
  [377, 1376, "corner"], [366.5, 1370], [359, 1358], [354, 1344], [352, 1328], [353, 1310],
  [357.5, 1290], [365, 1278], [375, 1266], [382, 1263.5], [390, 1261.5], [399, 1260],
  [409.5, 1262.5, "corner"],
  [414, 1258.5], [422, 1259.5], [430, 1261.5], [438, 1264.5], [446, 1269], [453, 1272], [464, 1282],
  [471, 1298], [474.5, 1314], [474.5, 1330], [470.5, 1346], [463, 1358], [455, 1363, "corner"],
  [449, 1354], [447.5, 1340], [450, 1330], [455, 1314], [457, 1304], [454, 1291], [448.5, 1282],
  [438, 1275], [430, 1272], [422, 1270], [414, 1269], [406, 1272], [398, 1275], [390, 1280.5],
  [382, 1289], [377, 1298], [375.5, 1306, "corner"], [368, 1312.5, "corner"],
  [364.5, 1322], [362.5, 1332], [361.5, 1344, "corner"],
  [372, 1330], [382, 1322], [390, 1318], [398, 1318.5], [404.5, 1322], [408, 1332], [405, 1345],
  [398, 1354], [389.5, 1362], [381.5, 1370],
]);

// Printed lines between two inked pieces: the folded wing tips at the top,
// the throat against the left feather, the right feather against the neck,
// and the tail over the ring.
const hairs = [
  hair([408.5, 1236.5], [383, 1254.5], 0),
  hair([383, 1254.5], [376.3, 1266.3], 0),
  hair([408.5, 1236.5], [439, 1253.5], 0),
  hair([439, 1253.5], [452.3, 1272.6], 1),
  hair([393, 1247.5], [409.5, 1263.5], -1),
  hair([425, 1245.8], [409.5, 1263.5], 1),
  hair([376, 1375.5], [401.5, 1379.9], -.7),
  hair([456, 1361.8], [462.3, 1375], 0),
  hair([420, 1522.6], [431, 1534], 0),
  disc(point([431, 1534]), PAPER / 2),
  hair([447.5, 1517.6], [437, 1527], 0),
  disc(point([437, 1527]), PAPER / 2),
];

const eye = point([421.5, 1301.25]);
const marks = [disc([0, 0], R), disc([0, 0], inner), disc(eye, 5.8), disc(eye, 3.4), disc(eye, 1.3)];
const between = (p: V): number => vlen(vsub(p, eye));
const ink = carveWhere(
  [...marks, opening, side, channel, ...hairs].flat(),
  (p) => {
    if (vlen(p) >= R) return false;
    const from = between(p);
    if (from < 1.3 || (from > 3.4 && from < 5.8)) return true;
    if (vlen(p) < inner && (inside(opening, p) || inside(side, p))) return false;

    return !inside(channel, p) && !hairs.some((line) => inside(line, p));
  },
);

export function chukageTsuruNoMaruBuild(c: Builder): void {
  c.precision(3);
  c.group(() => c.fill(motif, toPath(ink, { k: 1 }), "evenodd"));
}
