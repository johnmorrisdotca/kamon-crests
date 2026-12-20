// なすびきり, frame 24, right page, first row, fourth cell from the right.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carve, disc, mirrored, pieceEnd, pieceStart, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const at = ([x, y]: V): V => [x - 175, 152 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const curve = (a: V, m: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (m[0] - a[0]) - dx * (m[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const stroke = (a: V, m: V, b: V, width: number): Region => {
  const edge = curve(a, m, b);
  return edge.t === "L" ? thickSeg(edge.a, edge.b, width) :
    thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
};
const mirror = (loop: Region): Region => reversedRun(loop.map(mirrored));

const K = 0.587;
const LINE = WEIGHT.thread / K;
const SEAM = 3.3;

/** A pen line through measured points: each is reached by the one arc, or the straight line, that leaves the last point along the pen's heading. */
const penLine = (start: V, towards: V, points: V[]): Piece[] => {
  let p = at(start);
  let t = vunit(vsub(at(towards), p));

  return points.map((point) => {
    const q = at(point);
    const d = vsub(q, p);
    const u = vunit(d);
    const off = d[1] * t[0] - d[0] * t[1];
    const r = Math.abs(off) < 1e-9 ? 0 : (d[0] * d[0] + d[1] * d[1]) / (2 * off);
    const piece = r === 0 ? seg(p, q) : arcTo({ c: [p[0] - t[1] * r, p[1] + t[0] * r], r: Math.abs(r) }, p, q, r > 0);
    const along = t[0] * u[0] + t[1] * u[1];
    t = [2 * along * u[0] - t[0], 2 * along * u[1] - t[1]];
    p = q;

    return piece;
  });
};

const beside = (p: Piece, d: number): Piece => {
  if (p.t === "A") return { ...p, r: p.r + (p.a1 > p.a0 ? -d : d) };
  const u = vunit(vsub(p.b, p.a));
  const n: V = [-u[1] * d, u[0] * d];

  return seg(vadd(p.a, n), vadd(p.b, n));
};

/** The pen line inked `w` wide, its ends cut square. */
const inked = (line: Piece[], w: number): Region => {
  const left = line.map((p) => beside(p, w / 2));
  const right = reversedRun(line.map((p) => beside(p, -w / 2)));

  return [...left, seg(pieceEnd(left[left.length - 1]), pieceStart(right[0])), ...right, seg(pieceEnd(right[right.length - 1]), pieceStart(left[0]))];
};

export function nasuKiriBuild(c: Builder): void {
  c.precision(4);
  const place = { k: K };
  const fill = (loops: Region[]): void => c.fill("eggplant", toPath(loops, place), "evenodd");

  // The tall shoot: its stem, the round bud at its top, and at each side a closed leaf-bud and a spiral.
  const stem = thickSeg(at([175, 60]), at([175, 139]), 9);
  const bud: Region = [
    curve([154, 42], [154, 16], [175, 6]),
    curve([175, 6], [195, 16], [198, 41]),
    curve([198, 41], [189, 52], [180, 64]),
    line([180, 64], [170, 64]),
    curve([170, 64], [164, 51], [154, 42]),
  ];
  const budSeam: [V, V][] = [
    [[151, 40], [169, 45]], [[169, 45], [176, 33]],
    [[176, 33], [186, 45]], [[186, 45], [200, 40]],
  ];
  // A side bud is a circle and the two lines that touch it from a point on the stem; a white zigzag parts the bud from its sheath.
  const round = { c: at([135.5, 58]), r: 17 };
  const root = at([171, 81.5]);
  const towards = Math.atan2(root[1] - round.c[1], root[0] - round.c[0]);
  const open = Math.acos(round.r / Math.hypot(root[0] - round.c[0], root[1] - round.c[1]));
  const touch = (side: number): V => [round.c[0] + round.r * Math.cos(towards + side * open), round.c[1] + round.r * Math.sin(towards + side * open)];
  const sideBud: Region = [seg(root, touch(1)), arcTo(round, touch(1), touch(-1), true), seg(touch(-1), root)];
  const zigzag = ([[158, 58.5], [138, 58.5], [142, 68.5], [137.5, 78.5]] as V[]).map(at);
  const notch = [...zigzag.slice(1).map((q, i) => thickSeg(zigzag[i], q, SEAM)), disc(zigzag[1], SEAM / 2), disc(zigzag[2], SEAM / 2)];
  const buds = carve([sideBud], notch);
  // Each spiral is struck in half turns of shrinking width, and ends in a small hook.
  const stemCurl = inked(penLine([173, 126.5], [173, 110], [[139, 92.5], [139, 122.5], [132.9, 105.7]]), LINE);
  // A side fruit's tendril: a stalk that forks into an outer and an inner spiral, with one arch over the two.
  const fork: V = [68, 102.5];
  const tendril = carve([
    thickSeg(at([76.5, 138]), at(fork), LINE),
    inked(penLine(fork, [64, 99.5], [[47, 96], [47, 125], [41.2, 109.1]]), LINE),
    inked(penLine(fork, [71.54, 93.15], [[95.5, 83.5], [95.5, 109.5], [101, 94.5]]), LINE),
    stroke([46.5, 96.5], [66, 74.7], [82.5, 86.5], LINE),
  ], []);
  c.group(() => {
    fill([reversedRun(stem)]);
    fill(carve([bud], budSeam.map(([a, b]) => thickSeg(at(a), at(b), 3.5))).map(reversedRun));
    fill(buds.map(reversedRun));
    fill(buds.map((loop) => loop.map(mirrored)));
    fill([reversedRun(stemCurl)]);
    fill([stemCurl.map(mirrored)]);
    fill(tendril.map(reversedRun));
    fill(tendril.map((loop) => loop.map(mirrored)));
  });

  // A sideways fruit and its three pointed calyx leaves.
  const fruit: Region = [
    curve([150, 148], [109, 130], [67, 134]),
    curve([67, 134], [35, 151], [21, 182]),
    curve([21, 182], [25, 215], [48, 236]),
    curve([48, 236], [82, 248], [116, 239]),
    curve([116, 239], [135, 218], [140, 191]),
    curve([140, 191], [151, 163], [150, 148]),
  ];
  const sideCalyx: Region = [
    curve([161, 148], [124, 133], [92, 129]),
    line([92, 129], [103, 141]),
    line([103, 141], [115, 145]),
    line([115, 145], [101, 150]),
    line([101, 150], [87, 165]),
    line([87, 165], [104, 172]),
    line([104, 172], [121, 173]),
    line([121, 173], [126, 192]),
    curve([126, 192], [142, 172], [163, 161]), line([163, 161], [161, 148]),
  ];
  const front: Region = [
    curve([175, 167], [143, 183], [124, 217]),
    curve([124, 217], [115, 267], [130, 289]),
    curve([130, 289], [175, 303], [220, 289]),
    curve([220, 289], [235, 267], [226, 217]),
    curve([226, 217], [207, 183], [175, 167]),
  ];
  const frontCalyx: Region = [
    curve([175, 154], [145, 176], [125, 204]),
    line([125, 204], [145, 200]), line([145, 200], [159, 191]),
    line([159, 191], [162, 206]), line([162, 206], [175, 220]),
    line([175, 220], [188, 206]), line([188, 206], [191, 191]),
    line([191, 191], [205, 200]), line([205, 200], [225, 204]),
    curve([225, 204], [205, 176], [175, 154]),
  ];
  c.group(() => layerParts(c, () => {
    fillPart(c, "eggplant", [fruit], place);
    fillPart(c, "eggplant", [mirror(fruit)], place);
    fillPart(c, "eggplant", [front], place, 2);
    fillPart(c, "eggplant", [sideCalyx], place, 1.65);
    fillPart(c, "eggplant", [mirror(sideCalyx)], place, 1.65);
    fillPart(c, "eggplant", [frontCalyx], place, 1.65);
    fillPart(c, "eggplant", [disc(at([175, 154]), 20)], place, 1.65);
  }, true));
}
