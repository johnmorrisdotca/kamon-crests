// 丸ニ葉つきなすび, frame 24, right page.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { arcA, arcTo, carve, disc, lineLine, mirrored, pieceEnd, pieceStart, reversedRun, seg, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

/** The arc from `a` to `b` that passes through `m`. */
const curve = (a: V, m: V, b: V): Piece => {
  const normal = (p: V, q: V): [V, V] => [[(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [(p[0] + q[0]) / 2 + p[1] - q[1], (p[1] + q[1]) / 2 + q[0] - p[0]]];
  const c = lineLine(...normal(a, m), ...normal(m, b));

  return arcTo({ c, r: vdist(c, a) }, a, b, (m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0]) > 0);
};
const lines = (points: V[]): Piece[] => points.slice(1).map((point, i) => seg(points[i], point));
const mirror = (loop: Region): Region => reversedRun(loop.map(mirrored));

/** A white line ruled along `run`, `w` wide, round where it turns and where it ends. */
const pen = (run: Piece[], w: number): Region[] => [
  ...run.map((p) => (p.t === "L" ? thickSeg(p.a, p.b, w) : thickArc(p.c, p.r, w, Math.min(p.a0, p.a1), Math.max(p.a0, p.a1)))),
  ...run.map((p) => disc(pieceStart(p), w / 2)),
  disc(pieceEnd(run[run.length - 1]), w / 2),
];

const LINE = 2;

export function maruNiHaTsukiNasubiBuild(c: Builder): void {
  c.precision(3);
  const room = c.ring("ring-medium") - RING_GAP;
  const fill = (loops: Region[]): void => c.fill("eggplant", toPath(loops, { k: 1 }), "evenodd");
  const both = (run: Piece[]): Region[] => [...pen(run, LINE), ...pen(run.map(mirrored), LINE)];

  // The fruit: a half circle over two long flanks, closed behind the calyx.
  const flank = arcTo({ c: [29, 24.5], r: 61.5 }, [-32.5, 24.5], [-25.5, -4.2], true);
  const heel = pieceEnd(flank);
  const fruit: Region = [
    arcA([0, 24.5], 32.5, 0, Math.PI),
    flank,
    curve(heel, [0, -17], [-heel[0], heel[1]]),
    ...reversedRun([mirrored(flank)]),
  ];

  // The calyx, the stalk and the two sheaths beside it are one block; the printed lines inside it are ruled white.
  const crown: V[] = [[29, -6.5], [18.5, -6.5], [9, -14.7], [0, -0.5], [-9, -14.7], [-18.5, -6.5], [-29, -6.5]];
  const side: Piece[] = [
    curve([-29, -6.5], [-25, -17.5], [-17, -24.5]),
    curve([-17, -24.5], [-15.5, -38], [-11.5, -52]),
    ...lines([[-11.5, -52], [-11.5, -57], [-7, -63], [-7, -73.5], [0, -73.5]]),
  ];
  const block: Region = [...side, ...reversedRun(side.map(mirrored)), ...lines(crown)];
  const cup: Piece[] = [curve([-24.5, -6.5], [-14.5, -17.5], [-5.5, -24]), ...lines([[-5.5, -24], [-5.5, -52], [-11.5, -52]])];
  const inner = [...both(cup), ...pen(lines(crown), LINE)];
  const edge = [...both(side.slice(0, 3)), ...pen(lines(crown), LINE)];

  // One leaf, drawn on the left and mirrored: its teeth, the rolled edge along the ring, and its veins.
  const low: V = [room * Math.cos(200.4 * Math.PI / 180), room * Math.sin(200.4 * Math.PI / 180)];
  const foot: V = [room * Math.cos(219.5 * Math.PI / 180), room * Math.sin(219.5 * Math.PI / 180)];
  const leaf: Region = [
    ...lines([[0, -6.5], [-43.5, -5.5], [-51.5, 1], [-57, -2], [-75.3, -4.5]]),
    curve([-75.3, -4.5], [-69.5, -15.5], low),
    arcTo({ c: [0, 0], r: room }, low, foot, true),
    curve(foot, [-49.5, -48.6], [-39, -56.5]),
    seg([-39, -56.5], [-38.5, -61]),
    curve([-38.5, -61], [-25, -57.3], [-11.5, -57]),
    ...lines([[-11.5, -57], [0, -57], [0, -6.5]]),
  ];
  const veins: Region[] = [
    ...pen([curve([-12.5, -52.5], [-46, -22], [-69, -9])], LINE),
    ...pen(lines([[-48.5, -20], [-50.5, -6.5]]), LINE),
    ...pen(lines([[-50, -13.5], [-58, -7.5]]), LINE),
    ...pen(lines([[-49.3, -14], [-37.5, -11.5]]), LINE),
    ...pen([seg([-46, -22], [-50.5, -24.5]), curve([-50.5, -24.5], [-58, -21.6], [-66, -20.5])], LINE),
    ...pen(lines([[-50.5, -24.5], [-63.5, -28]]), LINE),
    ...pen(lines([[-52, -25.5], [-60, -36]]), LINE),
    ...pen(lines([[-26.5, -39.5], [-26, -31], [-30.5, -23]]), LINE),
    ...pen(lines([[-26, -31], [-25.5, -23]]), LINE),
    ...pen(lines([[-26, -31], [-20.5, -26.5]]), LINE),
    ...pen([seg([-26.5, -40.5], [-30, -43]), curve([-30, -43], [-38, -42.8], [-46, -40])], LINE),
    ...pen(lines([[-34.5, -44.5], [-41, -47.5]]), LINE),
    ...pen([curve([-31.5, -44], [-34.5, -50], [-39, -56.5])], LINE),
    ...pen([curve(low, [-62.6, -38.5], foot)], LINE),
  ];
  const blade = carve([leaf], [block, ...edge, ...veins]);

  fill(carve([fruit], [block, ...pen(lines(crown), LINE)]));
  fill(blade);
  fill(blade.map(mirror));
  fill(carve([block], [...inner, ...edge]));
}
