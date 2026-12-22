// 丸ニ葉つきなすび and 三ッよせつるなすび, frame 24, right page.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { arcA, arcTo, carve, disc, lineCircle, lineLine, mirrored, pieceEnd, pieceStart, reversedRun, seg, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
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
const ELBOW = 4;
const RETURN = 3.5;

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

  // The calyx and the stalk are one block; the narrow gap to each side of it, out to the leaf, is ground.
  const crown: V[] = [[29, -6.5], [18.5, -6.5], [9, -14.7], [0, -0.5], [-9, -14.7], [-18.5, -6.5], [-29, -6.5]];
  const side: Piece[] = [
    curve([-29, -6.5], [-25, -17.5], [-17, -24.5]),
    curve([-17, -24.5], [-15.5, -38], [-11.5, -52]),
    ...lines([[-11.5, -52], [-11.5, -57], [-7, -63], [-7, -73.5], [0, -73.5]]),
  ];
  const block: Region = [...side, ...reversedRun(side.map(mirrored)), ...lines(crown)];
  const cup: Piece[] = [curve([-24.5, -6.5], [-14.5, -17.5], [-5.5, -24]), ...lines([[-5.5, -24], [-5.5, -52], [-11.5, -52]])];
  const gap: Region = [...side.slice(0, 2), ...lines([[-11.5, -52], [-5.5, -52], [-5.5, -24]]), ...reversedRun([cup[0]]), seg([-24.5, -6.5], [-29, -6.5])];
  const inner = [...both(cup), ...pen(lines(crown), LINE), gap, mirror(gap)];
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

const turned = ([x, y]: V, degrees: number): V => {
  const a = degrees * Math.PI / 180;

  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const polar = (c: V, r: number, degrees: number): V => [c[0] + r * Math.cos(degrees * Math.PI / 180), c[1] + r * Math.sin(degrees * Math.PI / 180)];

export function mitsuYoseTsuruNasubiBuild(c: Builder): void {
  c.precision(3);
  const OUTER = 96;
  const INNER = 88;
  const O: V = [0, 0];

  // The fruit, and the calyx's three points over it.
  const heart: V = [0, 34.5];
  const tip = polar(heart, 28.4, 33);
  const crown: V[] = [tip, [8.1, 61.4], [0, 45.2], [-8.1, 61.4], [-tip[0], tip[1]]];

  // The calyx narrows to a stalk that runs into the vine: a flank that bows out, then a hollow that meets the stalk's side.
  const flank = curve([8.5, 77.5], [17.8, 64.6], tip) as Extract<Piece, { t: "A" }>;
  const out: V = [(8.5 - flank.c[0]) / flank.r, (77.5 - flank.c[1]) / flank.r];
  const hollow = { c: [8.5 + out[0] * (8.5 - 5.6) / (1 - out[0]), 77.5 + out[1] * (8.5 - 5.6) / (1 - out[0])] as V, r: (8.5 - 5.6) / (1 - out[0]) };
  const neck: V = [5.6, hollow.c[1]];
  const top: V = [5.6, Math.sqrt(INNER * INNER - 5.6 * 5.6)];
  const right: Piece[] = [seg(top, neck), arcTo(hollow, neck, [8.5, 77.5], true), flank];

  // Where the vine leaves the circle: a stem down the inside of the next vine's end, a round knob at its foot, and a branch with its own knob.
  const far = { c: [-67.9, 21.3] as V, r: 8.6 };
  const near = { c: [-48.2, 48.5] as V, r: 7.6 };
  const fork: V = [-68.5, Math.sqrt(INNER * INNER - 68.5 * 68.5)];
  const away = Math.hypot(near.c[0] - fork[0], near.c[1] - fork[1]);
  const along = Math.atan2(near.c[1] - fork[1], near.c[0] - fork[0]) + Math.asin(near.r / away);
  const over: V = [fork[0] + Math.sqrt(away * away - near.r * near.r) * Math.cos(along), fork[1] + Math.sqrt(away * away - near.r * near.r) * Math.sin(along)];
  const under: V = [-68.5, 47.5];
  const cusp = lineCircle(under, [under[0] + Math.cos(along), under[1] + Math.sin(along)], near.c, near.r).sort((p, q) => p[0] - q[0])[0];
  const heel: V = [-68.5, far.c[1] + Math.sqrt(far.r * far.r - 0.6 * 0.6)];
  // The inside corner of the fork is rounded: an arc that touches the branch's lower edge and the stem's side.
  const half = (along + Math.PI / 2) / 2;
  const reach = ELBOW / Math.tan(half);
  const elbow = curve(
    [under[0] + reach * Math.cos(along), under[1] + reach * Math.sin(along)],
    [under[0] + (ELBOW / Math.sin(half) - ELBOW) * Math.cos(along - half), under[1] + (ELBOW / Math.sin(half) - ELBOW) * Math.sin(along - half)],
    [under[0], under[1] - reach],
  );
  const bend = { c: [-56.5, Math.sqrt(76 * 76 - 56.5 * 56.5)] as V, r: 20 };
  const leave: V = [bend.c[0] * OUTER / 76, bend.c[1] * OUTER / 76];

  // The other end of the vine stops behind the next stem, a little inside the circle.
  const dent = { c: polar(O, OUTER - 22, 37), r: 22 };
  const face = (y: number): V => turned([-78.5, y], -120);
  const dentEnd = face(turned(dent.c, 120)[1] + Math.sqrt(22 * 22 - (-78.5 - turned(dent.c, 120)[0]) ** 2));
  const faceEnd = face(Math.sqrt(INNER * INNER - 78.5 * 78.5));

  const vine: Region = [
    ...right,
    ...lines(crown),
    ...reversedRun(right.map(mirrored)),
    arcTo({ c: O, r: INNER }, [-top[0], top[1]], fork, true),
    seg(fork, over),
    arcTo(near, over, cusp, false),
    seg(cusp, pieceStart(elbow)),
    elbow,
    seg(pieceEnd(elbow), heel),
    arcTo(far, heel, [-76.5, far.c[1]], false),
    seg([-76.5, far.c[1]], [-76.5, bend.c[1]]),
    arcTo(bend, [-76.5, bend.c[1]], leave, false),
    arcTo({ c: O, r: OUTER }, leave, polar(O, OUTER, 37), false),
    arcTo(dent, polar(O, OUTER, 37), dentEnd, false),
    seg(dentEnd, faceEnd),
    arcTo({ c: O, r: INNER }, faceEnd, top, true),
  ];
  const seam = pen(lines(crown), LINE);
  // Where the print's line turns back into each knob: a white line that leaves the stem's edge and curls a third of a turn to the left.
  const back = (from: V, heading: number): Region[] => {
    const about: V = [from[0] - RETURN * Math.sin(heading), from[1] + RETURN * Math.cos(heading)];
    const at = (turn: number): V => [about[0] + RETURN * Math.cos(heading - Math.PI / 2 + turn), about[1] + RETURN * Math.sin(heading - Math.PI / 2 + turn)];

    return pen([curve(from, at(Math.PI / 3), at(2 * Math.PI / 3))], LINE);
  };
  const curl = [...back(heel, -Math.PI / 2), ...back(cusp, along)];
  const fruit = carve([disc(heart, 28.4)], [vine, ...seam]);
  const stem = carve([vine], [...seam, ...curl]);

  c.guideCircle([100, 100], OUTER);
  c.guideCircle([100, 100], INNER);
  for (const turn of [0, 120, 240]) {
    c.fill("eggplant", toPath(fruit, { k: 1, turn }), "evenodd");
    c.fill("eggplant", toPath(stem, { k: 1, turn }), "evenodd");
  }
}
