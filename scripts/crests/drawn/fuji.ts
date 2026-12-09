// Wisteria from the labelled 1892 crest book, with y up in the drawing frame.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { arcA, carve, carveWhere, circleThrough, DEG, disc, inside, mirrored, onPage, reversed, reversedRun, rotated, seg, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";
import { cordBand } from "../library/cord-band.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";

const PART = "wisteria";
const at = (r: number, angle: number): V => [r * Math.sin(angle * DEG), r * Math.cos(angle * DEG)];

/** Strike a bow through two marks with a given rise to the left of the chord. */
const bow = (a: V, b: V, rise: number) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const chord = Math.hypot(dx, dy);
  const r = chord ** 2 / (8 * Math.abs(rise)) + Math.abs(rise) / 2;
  const side = Math.sign(rise);
  const centre: V = [(a[0] + b[0]) / 2 + (side * dy * r) / chord, (a[1] + b[1]) / 2 - (side * dx * r) / chord];
  return shortArc(circleThrough(a, b, r, centre), a, b);
};

const leaf = (foot: V, tip: V, left: number, right: number, vein: number): Region[] => {
  const blade = [bow(foot, tip, left), bow(tip, foot, right)];
  const along = (n: number): V => [foot[0] + n * (tip[0] - foot[0]), foot[1] + n * (tip[1] - foot[1])];
  const ray = bow(along(0.12), along(0.87), vein);
  const slit = ray.t === "A" ? thickArc(ray.c, ray.r, 2.1, ray.a0, ray.a1) : thickSeg(along(0.12), along(0.87), 2.1);
  return carve([blade], [slit]);
};

const roundedFloret = (foot: V, tip: V, next: V, heel: V, side: number): Region =>
  [bow(foot, tip, -1.65), bow(tip, next, side * 3.0), bow(next, heel, 1.65), bow(heel, foot, -side * 0.72)];

/** Two plump rows follow the same stem, with short bowed divisions across the florets. */
const hangingCluster = (outerCount = 10, innerCount = 8, outerStart = 30, innerStart = 58): Region[] => {
  const point = (r: number, angle: number): V => {
    const [x, y] = at(r, angle);
    return [x, y + 4];
  };
  const spine = (angle: number): number => 60 + ((angle - 30) * 21) / 142;
  const outerRim = (t: number): number => 87 + 4 * Math.sin(t * Math.PI) + 2.3 * t;
  const innerRim = (t: number): number => 42.5 + 29 * t;

  const row = (first: number, last: number, count: number, inside: boolean): Region[] => {
    const pitch = (last - first) / count;
    const side = inside ? -1 : 1;
    const skew = inside ? 5.4 : 3.8;
    const rim = inside ? innerRim : outerRim;

    return Array.from({ length: count }, (_, i): Region => {
      const a = first + i * pitch + 0.64;
      const b = first + (i + 1) * pitch - 0.64;
      const foot = point(spine(a) + side * 0.95, a);
      const heel = point(spine(b) + side * 0.95, b);
      const tip = point(rim(i / count), a + skew);
      const next = point(rim((i + 1) / count), b + skew);
      return roundedFloret(foot, tip, next, heel, side);
    });
  };

  return [...row(outerStart, 170.1, outerCount, false), ...row(innerStart, 171.2, innerCount, true)];
};

/** Three leaves and the knot, above the two racemes of 下り藤. */
const hangingCrown = (): Region[] => {
  const side = leaf([8, 21], [59, 17], 15.3, 10.5, 3.2);
  const knot: V[] = [[-5.5, 19], [5.5, 19], [5, 8], [7.7, 0], [-7.7, 0], [-5, 8]];
  const upperEdge: V[] = [[5, 89], [21, 86], [37, 78], [48, 66], [53, 52]];
  const shoulder: Region = upperEdge.slice(0, -1).map((point, i) => bow(point, upperEdge[i + 1], 2.5));
  shoulder.push(bow([53, 52], [28, 38], 2.9), bow([28, 38], [10, 32], 2.1), bow([10, 32], [5, 89], -14.7));
  return [
    ...leaf([0, 29], [0, 94], 14.3, 14.3, 0.5),
    shoulder,
    shoulder.map(mirrored),
    ...side,
    ...side.map((loop) => loop.map(mirrored)),
    knot.map((p, i) => seg(p, knot[(i + 1) % knot.length])),
  ];
};

export const sagariFujiBuild = (c: Builder): void => {
  c.precision(3);
  const placing: Placing = { k: 0.97 };
  const clearance = [bow([6.4, 21.4], [61.6, 16.9], 17), bow([61.6, 16.9], [6.4, 21.4], 12)];
  const cluster = hangingCluster().flatMap((floret) => carve([floret], [clearance]));
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  for (const mirror of [false, true]) {
    const side = { ...placing, mirror };
    c.guideCircle(onPage([0, 4], side), 70 * placing.k);
    c.fill(PART, toPath(cluster, side));
  }
  c.fill(PART, toPath(hangingCrown(), placing));
};

/** Three long leaves rise from a short stalk below the upward racemes. */
const risingCrown = (height: number, breadth: number): Region[] => {
  const root: V = [0, -86];
  const side = leaf([7, -88], [81, -35], 11.5, 13.8, 2.9);
  const knot: V[] = [[-7, -94], [7, -94], [6, -82], [-6, -82]];
  return [
    ...leaf([0, -81], [0, height], breadth, breadth, 0.8),
    ...side,
    ...side.map((loop) => loop.map(mirrored)),
    knot.map((point, i) => seg(point, knot[(i + 1) % knot.length])),
    disc(root, 5.5),
  ];
};

const risingFuji = (c: Builder, height: number, breadth: number, outerCount: number, innerCount: number): void => {
  c.precision(3);
  const k = 0.97;
  const clearance = [bow([6, -90], [82.6, -33], 13.1), bow([82.6, -33], [6, -90], 15.4)]
    .map((piece) => rotated(mirrored(piece), Math.PI));
  const cluster = hangingCluster(outerCount, innerCount, 39, 64).flatMap((floret) => carve([floret], [clearance]));
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  for (const mirror of [false, true]) c.fill(PART, toPath(cluster, { k, mirror, turn: 180 }));
  c.fill(PART, toPath(risingCrown(height, breadth), { k }));
};

export const agariFujiBuild = (c: Builder): void => risingFuji(c, 7, 21.2, 10, 8);

/** The hanging flowers and braided tendrils in frame 32, right page, top row, third cell. */
export const tsuruFujiBuild = (c: Builder): void => {
  c.precision(4);
  const k = 0.575;
  const fromCell = ([x, y]: V): V => [x - 167, 155 - y];
  const curve = (a: V, b: V, rise: number) => bow(fromCell(a), fromCell(b), rise);
  const band = (a: V, b: V, rise: number, width: number): Region => {
    const edge = curve(a, b, rise);
    return edge.t === "A" ? thickArc(edge.c, edge.r, Math.min(width, 1.8 * edge.r), edge.a0, edge.a1) : thickSeg(edge.a, edge.b, width);
  };
  const lens = (a: V, b: V, first: number, second: number): Region => [curve(a, b, first), curve(b, a, second)];
  const flip = (loop: Region): Region => reversedRun(loop.map(mirrored));
  const ink = (loops: Region[], mirror = false): void => c.fill(PART, toPath(mirror ? loops.map(flip) : loops, { k }), "evenodd");

  // Each measured station reaches either the white stalk or the adjoining petal. The lower flowers narrow into the turn.
  const roots: V[] = [[237, 89], [266, 102], [281, 118], [287, 143], [286, 176], [279, 203], [265, 229], [242, 254], [211, 279], [169, 284]];
  const rim: V[] = [[270, 43], [311, 101], [323, 142], [321, 178], [309, 219], [288, 252], [263, 280], [239, 293], [204, 303], [169, 307]];
  const nextTo = (a: V, b: V, padding: number): V => {
    const portion = padding / Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [a[0] + (b[0] - a[0]) * portion, a[1] + (b[1] - a[1]) * portion];
  };
  const outer = roots.slice(0, -1).map((start, i): Region => {
    const root = nextTo(start, roots[i + 1], 2.1);
    const heel = nextTo(roots[i + 1], start, 2.1);
    const tip = nextTo(rim[i], rim[i + 1], 2.1);
    const end = nextTo(rim[i + 1], rim[i], 2.1);
    return [curve(root, tip, 2.8), curve(tip, end, 4.5), curve(end, heel, -2.8), curve(heel, root, 1.0)];
  });
  const shoulder: Region = [curve([174, 4], [268, 46], 18), curve([268, 46], [232, 89], 13), curve([232, 89], [209, 99], 4), curve([209, 99], [174, 4], -18)];
  const inRoots: V[] = [[281, 147], [280, 172], [272, 195], [257, 220], [241, 242], [215, 263], [189, 276]];
  const inTips: V[] = [[247, 151], [238, 177], [231, 194], [222, 213], [207, 237], [202, 252], [183, 267]];
  const inner = inRoots.slice(0, -1).map((start, i): Region => {
    const a = nextTo(start, inRoots[i + 1], 2.8);
    const b = nextTo(inRoots[i + 1], start, 2.8);
    const u = nextTo(inTips[i], inTips[i + 1], 2.8);
    const v = nextTo(inTips[i + 1], inTips[i], 2.8);
    return [curve(a, b, 0.7), curve(b, v, 1.1), curve(v, u, 4), curve(u, a, 1.1)];
  });
  const sideLeaf = lens([180, 137], [279, 119], 18, 24);
  const sideVeins = [band([184, 134], [277, 121], -4, 3.9), ...([
    [[198, 131], [219, 110]], [[216, 126], [240, 105]], [[236, 123], [257, 109]],
    [[202, 130], [226, 145]], [[223, 126], [250, 145]], [[245, 123], [269, 135]],
  ] satisfies [V, V][]).map(([a, b]) => band(a, b, 3, 3.4))];
  const topLeaf = lens([167, 117], [167, 1], 42, 42);
  const topVeins = [thickSeg(fromCell([167, 119]), fromCell([167, 0]), 4.2), ...([
    [[167, 104], [198, 63]], [[167, 79], [192, 38]], [[167, 44], [181, 12]],
  ] satisfies [V, V][]).flatMap(([a, b]) => {
    const slit = band(a, b, -5, 3.5);
    return [slit, flip(slit)];
  })];
  const sideInk = carve([sideLeaf], sideVeins).map(reversedRun);
  const petals = [...outer, shoulder, ...inner];
  const stalk = band([286, 147], [217, 272], 20, 7);
  const sideClearance = lens([177, 138], [285, 118], 25, 28);
  const topClearance = lens([167, 120], [167, -6], 46, 46);
  const shoulderGap = band([229, 90], [269, 43], -12, 4);
  const right = [...carve(petals, [sideClearance, topClearance, shoulderGap]).map(reversedRun), ...carve([stalk], [sideClearance]).map(reversedRun), ...sideInk];

  const braid = (width: number): Region[] => [
    band([154, 140], [167, 153], -2, width), band([167, 153], [167, 197], 11, width),
    band([167, 197], [167, 244], -11, width), band([167, 244], [192, 252], -4, width),
    band([192, 252], [192, 240], -7.8, width),
    ...([[167, 153], [167, 197], [167, 244], [192, 252], [192, 240]] satisfies V[]).map((p) => disc(fromCell(p), width / 2)),
  ];
  const vine = braid(6.4);
  const offset = braid(13.5);
  const joins = [disc(fromCell([167, 153]), 13), disc(fromCell([167, 244]), 13)];
  const middle = disc(fromCell([167, 197]), 14);
  const strand = (ribbon: Region[], margin: Region[], windows: Region[]): Region[] => carveWhere(
    [...ribbon.flat(), ...margin.flat(), ...windows.flat()],
    (p) => ribbon.some((part) => inside(part, p)) && !(windows.some((window) => inside(window, p)) && margin.some((part) => inside(part, p))),
  ).map(reversedRun);
  const tendrils = [...strand(vine, offset.map(flip), joins), ...strand(vine.map(flip), offset, [middle])];
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  ink([...carve([topLeaf], topVeins).map(reversedRun), reversedRun(disc(fromCell([167, 130]), 7.4)), ...tendrils]);
  ink(right);
  ink(right, true);
};

/** The filled rising sprays in the thin ring of 安藤ふぢ. */
export const andoFujiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.56;
  const p = ([x, y]: V): V => [x - 167, 162 - y];
  const curve = (from: V, to: V, rise: number) => bow(p(from), p(to), rise);
  const face = (foot: V, upper: V, lower: V, swell: number): Region => [
    curve(foot, upper, 1.3), curve(upper, lower, swell), curve(lower, foot, 2.8),
  ];
  // From the top down, each measured seat touches the thin stem only where the print joins it.
  const outer: [V, V, V, number][] = [
    [[217, 30], [183, 9], [207, 10], 4],
    [[239, 53], [226, 19], [244, 27], 5],
    [[259, 78], [253, 36], [269, 47], 5],
    [[272, 105], [276, 59], [288, 78], 6],
    [[280, 132], [296, 87], [307, 112], 6],
    [[281, 160], [304, 123], [316, 150], 6],
    [[275, 186], [308, 157], [316, 180], 6],
    [[261, 211], [301, 188], [309, 210], 5],
  ];
  const inner: [V, V, V, number][] = [
    [[220, 40], [205, 25], [184, 35], 4],
    [[241, 64], [220, 46], [203, 55], 5],
    [[258, 88], [238, 67], [219, 78], 5],
    [[267, 114], [251, 92], [231, 105], 6],
    [[269, 141], [255, 122], [235, 135], 7],
    [[262, 169], [250, 146], [226, 162], 7],
  ];
  const low = face([201, 238], [213, 179], [245, 186], 8);
  const stemEdge = curve([183, 10], [250, 232], 63);
  if (stemEdge.t !== "A") throw new Error("Wisteria stalk needs a bow");
  const stem = thickArc(stemEdge.c, stemEdge.r, 5, stemEdge.a0, stemEdge.a1);
  const flip = (loop: Region): Region => reversedRun(loop.map(mirrored));
  const leaf: Region = [curve([186, 274], [291, 229], 25), curve([291, 229], [186, 274], 28)];
  const leafGap: Region = [curve([183, 276], [294, 227], 28), curve([294, 227], [183, 276], 30)];
  const side = carve([stem, ...outer.map((row) => face(...row)), ...inner.map(([foot, upper, lower, swell]) => face(foot, lower, upper, swell)), low], [leafGap]).map(reversedRun);
  const vein = curve([191, 271], [281, 232], 6);
  if (vein.t !== "A") throw new Error("Wisteria rib needs a bow");
  const rib = thickArc(vein.c, vein.r, 6.5, vein.a0, vein.a1);
  const sideLeaf = carve([leaf], [rib]).map(reversedRun);

  const blade: Region = [curve([167, 277], [167, 143], 30), curve([167, 143], [167, 277], 30)];
  const midrib = thickSeg(p([167, 278]), p([167, 148]), 7);
  const heart = carve([
    disc(p([167, 290]), 14), disc(p([148, 291]), 8), disc(p([186, 291]), 8), disc(p([167, 302]), 10),
    thickSeg(p([148, 291]), p([186, 291]), 12),
  ], []);
  c.ring("ring-thread");
  c.guideLine([100, 4], [100, 196]);
  c.fill("wisteria", toPath([...carve([blade], [midrib]), ...heart].map(reversedRun), { k }), "evenodd");
  const right = [...side, ...sideLeaf];
  c.fill("wisteria", toPath(right, { k }), "evenodd");
  c.fill("wisteria", toPath(right.map(flip), { k }), "evenodd");
};

/** The two inward-facing flowers and four bowed branches of 藤花菱. */
export const fujiHanabishiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.60;
  const tip: V = [0, 135];
  const side: V = [153, 0];
  const outside: V = [25, tip[1] * (1 - 25 / side[0])];
  const outer: Region = [seg(outside, side), bow(side, [20, 110], 13), seg([20, 110], outside)];
  const innerTip: V = [147, 0];
  const inner: Region = [bow([19, 106], innerTip, -19), bow(innerTip, [14, 105], 24), seg([14, 105], [19, 106])];
  const vine = [outer, inner];
  const leftJoin: V = [-outside[0], outside[1]];
  const capEdge = bow(outside, leftJoin, 7);
  const cap: Region = [seg(tip, outside), capEdge, seg(leftJoin, tip)];
  const bloomRight: Region = [
    bow([0, 108], [16, 106], -2),
    bow([16, 106], [44, 51], -13),
    bow([44, 51], [25, 24], 15),
  ];
  const bloom = [...bloomRight, bow([25, 24], [-25, 24], 20.5), ...reversedRun(bloomRight.map(mirrored))];
  const slit: Region = [seg([-4.5, 114], [-4.5, 61]), arcA([0, 61], 4.5, Math.PI, 2 * Math.PI), seg([4.5, 61], [4.5, 114]), seg([4.5, 114], [-4.5, 114])];
  const capGap = capEdge.t === "A" ? thickArc(capEdge.c, capEdge.r, 7, capEdge.a0, capEdge.a1) : [];
  const petals = carve([bloom], [slit, capGap]).map(reversedRun);
  c.guideCircle(C0, 96);
  c.guideCircle(C0, side[0] * k);
  c.guideCircle(C0, tip[1] * k);
  c.guideSpokes(4, 0, 96);
  const placing = { k };
  const flip = (loop: Region) => reversedRun(loop.map(mirrored));
  c.fill("wisteria", toPath([cap, ...petals, ...vine, ...vine.map(flip)], placing), "evenodd");
  c.fill("wisteria", toPath([cap, ...petals, ...vine, ...vine.map(flip)].map((loop) => loop.map((edge) => rotated(edge, Math.PI))), placing), "evenodd");
};

/** Two wisteria stems curl past one another around the hub of 二ッふぢともゑ. */
export const futatsuFujiDomoeBuild = (c: Builder): void => {
  c.precision(4);
  const k = 0.595;
  const p = ([x, y]: V): V => [x - 172, 152 - y];
  const curve = (a: V, b: V, rise: number) => bow(p(a), p(b), rise);
  const joints: V[] = [[171, 124], [147, 73], [53, 117], [71, 228], [157, 278], [235, 286]];
  const rises = [-12, -29, -17, -10, -5];
  const cord = (width: number) => [
    ...rises.map((rise, i): Region => {
      const b = curve(joints[i], joints[i + 1], rise);
      return b.t === "A" ? thickArc(b.c, b.r, width, b.a0, b.a1) : thickSeg(b.a, b.b, width);
    }),
    ...joints.slice(1).map((mark) => disc(p(mark), width / 2 + 0.08)),
  ];
  const petal = (root1: V, root2: V, tip1: V, tip2: V, swell: number): Region => {
    const corners = [root1, tip1, tip2, root2];
    const average: V = [corners.reduce((sum, pt) => sum + pt[0] / 4, 0), corners.reduce((sum, pt) => sum + pt[1] / 4, 0)];
    const inset = ([x, y]: V): V => [x * 0.94 + average[0] * 0.06, y * 0.94 + average[1] * 0.06];
    const boundary = corners.map(inset);
    const winding = boundary.reduce((area, pt, i) => {
      const next = boundary[(i + 1) % boundary.length];
      return area + pt[0] * next[1] - pt[1] * next[0];
    }, 0);
    const sign = Math.sign(winding);
    const [a, b, d, e] = boundary;
    return [curve(a, b, sign * 1), curve(b, d, sign * swell), curve(d, e, -sign * 1), curve(e, a, sign * 2)];
  };
  const outer: [V, V, V, V, number][] = [
    [[152, 69], [111, 53], [175, 14], [114, 9], 8],
    [[110, 53], [80, 67], [105, 10], [62, 24], 9],
    [[80, 65], [56, 94], [60, 27], [34, 57], 9],
    [[55, 98], [46, 131], [34, 63], [21, 96], 8],
    [[48, 136], [46, 165], [21, 99], [18, 135], 6],
    [[46, 169], [49, 196], [17, 139], [21, 176], 7],
    [[51, 199], [64, 226], [22, 181], [30, 215], 7],
    [[67, 228], [92, 253], [33, 219], [54, 245], 7],
    [[94, 252], [126, 271], [56, 250], [79, 272], 7],
    [[131, 272], [174, 284], [88, 274], [117, 294], 7],
  ];
  const inner: [V, V, V, V, number][] = [
    [[148, 79], [163, 129], [122, 81], [142, 137], 10],
    [[115, 67], [123, 136], [87, 79], [101, 139], 10],
    [[73, 88], [85, 142], [65, 111], [65, 151], 7],
    [[57, 152], [61, 185], [82, 154], [86, 180], 7],
    [[63, 188], [79, 218], [91, 178], [100, 210], 8],
    [[80, 221], [114, 249], [103, 210], [120, 224], 8],
  ];
  const leaf: Region = [curve([147, 151], [84, 151], 9), curve([84, 151], [147, 151], 9)];
  const midrib = thickSeg(p([79, 151]), p([150, 151]), 4);
  const spin = (loop: Region): Region => loop.map((edge) => rotated(edge, Math.PI));
  const lobe: Region = [
    curve([92, 165], [144, 163], 6), curve([144, 163], [164, 202], 9),
    curve([164, 202], [128, 229], 9), curve([128, 229], [92, 165], 7),
  ];
  const footLobe: Region = [
    curve([121, 235], [165, 215], 6), curve([165, 215], [186, 251], 8),
    curve([186, 251], [166, 274], 9), curve([166, 274], [121, 235], 7),
  ];
  const sprays = [...outer, ...inner].map((row) => petal(...row));
  sprays.push(lobe, footLobe);

  const branches = carve(cord(5.5), []);
  const clearances = [...cord(12), ...cord(12).map(spin)];
  const clipped = sprays.flatMap((floret) => carve([floret], clearances));
  const divisions = [
    { arc: curve([106, 247], [169, 198], 12), width: 5.2 },
    { arc: curve([89, 158], [116, 232], -7), width: 6.5 },
  ].flatMap(({ arc, width }) => arc.t === "A" ? [thickArc(arc.c, arc.r, width, arc.a0, arc.a1)] : []);
  const left = [...carve(clipped, divisions), ...branches, ...carve([leaf], [midrib])].map(reversedRun);
  c.guideCircle(C0, 96);
  c.guideSpokes(4, 0, 96);
  c.fill("wisteria", toPath([reversedRun(disc([0, 0], 22))], { k }), "evenodd");
  c.fill("wisteria", toPath(left, { k }), "evenodd");
  c.fill("wisteria", toPath(left.map(spin), { k }), "evenodd");
};

/** The separated florets and open stems in frame 32, right page, third row, fourth cell. */
export const sagariBaraFujiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.58;
  const p = ([x, y]: V): V => [x - 172, 151 - y];
  const curve = (a: V, b: V, rise: number) => bow(p(a), p(b), rise);
  const band = (a: V, b: V, rise: number, weight: number): Region => {
    const bowEdge = curve(a, b, rise);
    return bowEdge.t === "A" ? thickArc(bowEdge.c, bowEdge.r, weight, bowEdge.a0, bowEdge.a1) : thickSeg(bowEdge.a, bowEdge.b, weight);
  };
  const blade = (a: V, b: V, first: number, second: number): Region => [curve(a, b, first), curve(b, a, second)];
  const flip = (loop: Region): Region => reversedRun(loop.map(mirrored));
  // Rounded petal bells, tilted towards successive stations along the stalk.
  const bell = (base: V, end: V, width: number) => {
    const a = p(base);
    const b = p(end);
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u: V = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
    const n: V = [-u[1], u[0]];
    const shoulder = (side: number): V => [b[0] + n[0] * side * width, b[1] + n[1] * side * width];
    return [bow(a, shoulder(0.50), 3), bow(shoulder(0.50), shoulder(-0.50), width / 3), bow(shoulder(-0.50), a, 3)];
  };
  const outer: [V, V, number][] = [
    [[279, 119], [311, 122], 52],
    [[279, 169], [301, 184], 38], [[258, 218], [277, 236], 32], [[232, 255], [246, 269], 26],
  ];
  const inner: [V, V, number][] = [
    [[278, 155], [253, 166], 30], [[266, 194], [245, 204], 28], [[244, 225], [226, 236], 22],
  ];
  const waist: Region = [curve([181, 294], [217, 265], 13), curve([217, 265], [226, 284], 8), curve([226, 284], [181, 294], 8)];
  const sprig: Region = [
    curve([237, 65], [210, 20], 11), curve([210, 20], [233, 12], 9),
    curve([233, 12], [266, 30], 7), curve([266, 30], [291, 54], 6),
    curve([291, 54], [272, 69], 7), curve([272, 69], [237, 65], 3),
  ];
  const stem = band([211, 56], [220, 264], 68, 5.2);
  const stemGap = band([211, 54], [221, 266], 68, 11.5);
  const florets = [sprig, ...[...outer, ...inner].map((entry) => bell(...entry)), waist];

  const side = blade([193, 123], [283, 119], 29, 15);
  const sideGap = blade([182, 123], [286, 119], 32, 18);
  const rib = band([184, 124], [284, 118], 10, 4.1);
  const right = [
    ...florets.flatMap((floret) => carve([floret], [sideGap, stemGap])),
    ...carve([stem], [sideGap]), ...carve([side], [rib]),
  ].map(reversedRun);
  const upright = blade([172, 108], [172, 0], 35, 35);
  const midrib = thickSeg(p([172, 112]), p([172, 0]), 4.3);
  const knot: Region = [
    curve([172, 111], [197, 128], 10), curve([197, 128], [183, 142], 2),
    seg(p([183, 142]), p([184, 156])), seg(p([184, 156]), p([160, 156])),
    seg(p([160, 156]), p([161, 142])), curve([161, 142], [147, 128], 2), curve([147, 128], [172, 111], 10),
  ];
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  c.fill("wisteria", toPath([...carve([upright], [midrib]).map(reversedRun), knot], { k }), "evenodd");
  c.fill("wisteria", toPath(right, { k }), "evenodd");
  c.fill("wisteria", toPath(right.map(flip), { k }), "evenodd");
};

/** One spiral stalk with the three low leaves in frame 32, right page, top row, fourth cell. */
export const katateFujiBuild = (c: Builder): void => {
  c.precision(4);
  const k = 0.575;
  const p = ([x, y]: V): V => [x - 177, 155 - y];
  const curve = (a: V, b: V, rise: number) => bow(p(a), p(b), rise);
  const lens = (a: V, b: V, rise: number, fall: number): Region => [curve(a, b, rise), curve(b, a, fall)];
  const stemMarks: V[] = [[221, 214], [265, 142], [240, 80], [174, 59], [102, 90], [67, 158], [79, 230], [144, 268], [228, 270], [289, 233], [318, 164], [325, 130]];
  const stemRises = [-7, -8, -7, -8, -7, -7, -8, -7, -6, -8, -2];
  const stalk = (width: number): Region[] => [
    ...stemRises.map((rise, i) => {
      const edge = curve(stemMarks[i], stemMarks[i + 1], rise);
      return edge.t === "A" ? thickArc(edge.c, edge.r, width, edge.a0, edge.a1) : thickSeg(edge.a, edge.b, width);
    }),
    ...stemMarks.slice(1, -1).map((mark) => disc(p(mark), width / 2 + 0.08)),
  ];
  const outer: [V, V, V, V, number][] = [
    [[69, 139], [66, 171], [29, 130], [23, 159], 9], [[66, 176], [70, 200], [24, 165], [30, 199], 6],
    [[71, 206], [83, 229], [31, 203], [41, 233], 10], [[84, 232], [104, 250], [48, 240], [67, 264], 8],
    [[108, 251], [136, 262], [80, 268], [110, 288], 8], [[140, 265], [169, 270], [116, 290], [153, 300], 6],
    [[173, 271], [204, 270], [160, 302], [188, 307], 6], [[208, 270], [237, 264], [195, 304], [231, 292], 6],
    [[240, 260], [265, 248], [236, 289], [262, 278], 6], [[266, 246], [290, 224], [266, 275], [285, 256], 5],
    [[291, 221], [309, 200], [290, 250], [312, 232], 6], [[309, 197], [319, 170], [315, 227], [329, 201], 6],
    [[319, 165], [324, 133], [330, 199], [334, 166], 6],
    [[253, 198], [227, 236], [307, 184], [290, 214], 8],
    [[269, 154], [254, 194], [316, 151], [307, 180], 7],
    [[268, 121], [270, 151], [322, 109], [320, 145], 8],
    [[320, 102], [280, 115], [321, 78], [296, 57], 8], [[279, 112], [256, 86], [296, 55], [276, 36], 9],
    [[254, 83], [230, 67], [272, 35], [243, 25], 9], [[228, 64], [199, 58], [244, 22], [197, 13], 8],
    [[195, 56], [160, 54], [195, 12], [150, 8], 6], [[157, 55], [131, 63], [147, 10], [109, 19], 7],
    [[128, 64], [104, 78], [105, 21], [82, 36], 7], [[100, 79], [79, 99], [77, 38], [53, 64], 7],
    [[78, 103], [70, 133], [50, 68], [35, 104], 8], [[68, 137], [69, 142], [34, 108], [27, 127], 5],
  ];
  const inner: [V, V, V, V, number][] = [
    [[74, 141], [75, 180], [99, 162], [104, 193], 6], [[82, 121], [77, 143], [102, 135], [110, 151], 6],
    [[99, 96], [83, 120], [114, 112], [116, 129], 7], [[126, 80], [103, 95], [131, 106], [119, 115], 7],
    [[161, 68], [128, 76], [162, 104], [141, 108], 8], [[202, 70], [163, 66], [187, 116], [165, 107], 9],
    [[237, 84], [204, 70], [224, 100], [189, 117], 8], [[256, 110], [240, 87], [251, 127], [211, 143], 8],
    [[252, 190], [258, 131], [208, 203], [208, 153], 10],
    [[91, 228], [124, 255], [126, 229], [155, 251], 5],
    [[127, 256], [162, 264], [147, 246], [162, 249], 5],
    [[194, 264], [223, 263], [192, 248], [230, 244], 5],
    [[225, 259], [256, 247], [230, 243], [262, 230], 5],
  ];
  const petal = ([a, b, d, e, width]: [V, V, V, V, number]): Region => {
    const corners = [a, d, e, b];
    const centre: V = [corners.reduce((sum, point) => sum + point[0] / 4, 0), corners.reduce((sum, point) => sum + point[1] / 4, 0)];
    const [u, v, w, x] = corners.map((point): V => [0.94 * point[0] + 0.06 * centre[0], 0.94 * point[1] + 0.06 * centre[1]]);
    const orientation = Math.sign(corners.reduce((sum, point, index) => {
      const next = corners[(index + 1) % corners.length];
      return sum + point[0] * next[1] - point[1] * next[0];
    }, 0));
    return [curve(u, v, 1.5 * orientation), curve(v, w, width * orientation), curve(w, x, -2 * orientation), curve(x, u, 1.3 * orientation)];
  };
  const leafBlade = lens([177, 229], [177, 121], 29, 29);
  const centreRib = thickSeg(p([177, 232]), p([177, 122]), 4.3);
  const blade = lens([190, 246], [274, 214], 23, 16);
  const rib = curve([189, 246], [272, 214], 4);
  const vein = rib.t === "A" ? thickArc(rib.c, rib.r, 4.5, rib.a0, rib.a1) : thickSeg(rib.a, rib.b, 4.5);
  const side = carve([blade], [vein]);
  const flip = (loop: Region): Region => reversedRun(loop.map(mirrored));
  const paper = lens([186, 248], [279, 213], 26, 20);
  const cut = [paper, flip(paper), lens([177, 231], [177, 119], 32, 32)];
  const stem = carve(stalk(5.2), cut);
  const gaps = [...stalk(14), ...cut];
  const flowers = [...outer, ...inner].flatMap((row) => carve([petal(row)], gaps));
  const knotMarks: V[] = [[169, 225], [181, 225], [183, 249], [191, 258], [185, 270], [168, 270], [164, 258]];
  const knot = knotMarks.map((mark, i) => seg(p(mark), p(knotMarks[(i + 1) % knotMarks.length])));
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  c.fill("wisteria", toPath([...carve(flowers, []), ...stem].map(reversedRun), { k }), "evenodd");
  c.fill("wisteria", toPath([...carve([leafBlade], [centreRib]), ...side, ...side.map(flip), knot], { k }), "evenodd");
};

/** Two hanging sprays surround the flared bridge and crown of the Shibata crest. */
export const shibataFujiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.97;
  const leafGap = [bow([5, 24], [63, 17], 18), bow([63, 17], [5, 24], 12)];
  const sprays = hangingCluster(8, 8, 36, 58).flatMap((floret) => carve([floret], [leafGap]));
  const upright = leaf([0, 30], [0, 94], 15.8, 15.8, 0.5);
  const side = leaf([7, 23], [60, 18], 15.8, 10, 3.4);
  const shoulder = [
    bow([7, 91], [33, 87], 3.4),
    bow([33, 87], [56, 65], 7.6),
    bow([56, 65], [46, 44], 2.8),
    bow([46, 44], [12, 32], 3.3),
    bow([12, 32], [7, 91], -12.9),
  ];
  const bridge: Region = [
    bow([-23, -17], [23, -17], -4),
    arcA([23, -25], 8, Math.PI / 2, -Math.PI / 2),
    bow([23, -33], [-23, -33], -4),
    arcA([-23, -25], 8, -Math.PI / 2, -3 * Math.PI / 2),
  ];
  const knot = carve([thickSeg([0, 4], [0, 22], 10.4), thickSeg([-7, 18], [7, 18], 4.5)], []);
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  for (const mirror of [false, true]) c.fill(PART, toPath([...sprays, ...side, shoulder], { k, mirror }));
  c.fill(PART, toPath([...upright, ...knot, bridge], { k }));
};

/** The compact head and flared legs of 大 sit above the three leaves in the Okubo crest. */
export const naitoFujiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.97;
  const clearSide = [bow([6.2, 19.5], [61.3, 14.7], 16.6), bow([61.3, 14.7], [6.2, 19.5], 12.4)];
  const right = hangingCluster(12, 10, 34, 59).flatMap((floret) => carve([floret], [clearSide]));
  const lamina = [bow([4.5, 91], [4.5, 35], 8.2), bow([4.5, 35], [-4.5, 35], 3.1), bow([-4.5, 35], [-4.5, 91], 8.2), bow([-4.5, 91], [4.5, 91], 3.4)];
  const upright = carve([lamina], [thickSeg([0, 37], [0, 90], 2.1)]);
  const side = leaf([8, 19], [59, 15], 14.9, 10.2, 2.9);
  const rim: V[] = [[7, 90], [23, 90], [39, 85], [51, 76], [57, 63], [50, 50], [24, 39], [9, 34]];
  const shoulder = rim.slice(0, -1).map((point, i) => bow(point, rim[i + 1], 2.4));
  shoulder.push(bow(rim[rim.length - 1], rim[0], -9.8));
  const crown = [shoulder, ...side];
  const knot = carve([thickSeg([0, 6], [0, 22], 10.6), thickSeg([-8, 19], [8, 19], 4.3), thickSeg([-5, 5], [5, 5], 4.4)], []);
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  for (const mirror of [false, true]) c.fill(PART, toPath([...right, ...crown], { k, mirror }));
  c.fill(PART, toPath([...upright, ...knot], { k }));
};

/** The two halves of the heart meet below the short stalk between curved upper leaves. */
export const hanaFujiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.97;
  const crown = [bow([0, 73], [23, 80], 6), bow([23, 80], [37, 55], 6.2), bow([37, 55], [0, 17], 6.1)];
  const flower = [...crown, ...crown.map(mirrored).map(reversed).reverse()];
  const tip = [bow([0, 59], [0, 76], 3.2), bow([0, 76], [0, 59], 3.2)];
  const stalk = carve([disc([0, 89], 6.8), thickSeg([0, 76], [0, 90], 3.7)], []);
  const side = leaf([6, 85], [63, 66], 12.7, 6.3, 2.8);
  const gap = [bow([4, 85], [65, 65.5], 14.6), bow([65, 65.5], [4, 85], 8.3)];
  const sprays = hangingCluster(9, 8, 40, 55).flatMap((loop) => carve([loop], [gap]));
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  for (const mirror of [false, true]) c.fill(PART, toPath([...sprays, ...side], { k, mirror }));
  c.fill(PART, toPath([...carve([flower], [tip]), ...stalk], { k }));
};

/** Each spray curls inwards between a leaf crown and its counterpart opposite. */
export const futatsuFujiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.97;
  const wingGap = [bow([-1.8, 46], [43.5, 65], 10.6), bow([43.5, 65], [-1.8, 46], 8.3)];
  const leafGap = [bow([0, 47], [0, 94], 17.2), bow([0, 94], [0, 47], 17.2)];
  const upperGaps = [wingGap, wingGap.map(mirrored), leafGap];
  const gaps = [...upperGaps, ...upperGaps.map((loop) => loop.map((piece) => rotated(piece, Math.PI)))];
  const flower = hangingCluster(11, 9, 9, 33).flatMap((floret) => carve([floret], gaps));
  const side = leaf([0, 47], [41, 64], 8.7, 6.3, 2.3);
  const hook = bow([0, 43], [-8, -16], -16.4);
  const hookInk = hook.t === "A" ? thickArc(hook.c, hook.r, 4.4, hook.a0, hook.a1) : thickSeg([0, 43], [-8, -16], 4.4);
  const small = leaf([0, 47], [0, -1], 7.2, 7.2, 0.6);
  const top = leaf([0, 50], [0, 92], 15.3, 15.3, 0.6);
  const unit = [...flower, ...top, ...small, ...side, ...side.map((loop) => loop.map(mirrored)), hookInk];
  c.guideCircle(C0, 96);
  c.fill(PART, toPath(unit, { k }));
  c.fill(PART, toPath(unit, { k, turn: 180 }));
};

/** The broad legs of 大 flare below its small raised arms. Lines rule the leg bodies, and arcs round their ends. */
export const okuboFujiBuild = (c: Builder): void => {
  risingFuji(c, 1, 18.8, 12, 10);
  const arm = bow([0, 45.5], [19.5, 54.5], -5.6);
  const branch = arm.t === "A" ? thickArc(arm.c, arm.r, 9.5, arm.a0, arm.a1) : thickSeg(arm.a, arm.b, 9.5);
  const leg = [
    bow([0, 34], [15, 36], 3.5),
    bow([15, 36], [26, 25], 3.5),
    seg([26, 25], [37, -3.5]),
    bow([37, -3.5], [24, -6.6], 3.1),
    seg([24, -6.6], [15, 17]),
    bow([15, 17], [0, 22], -3.1),
    seg([0, 22], [0, 34]),
  ];
  const upright = thickSeg([0, 32], [0, 63], 10.4);
  const mark = carve([branch, branch.map(mirrored), leg, leg.map(mirrored), upright], []);
  c.fill(PART, toPath(mark, { k: 0.97 }));
};

/** Eight rounded sprays curl round the four-petalled flower and its eight fine rays. */
export const yatsuFujiBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.967;
  const diagonal = (loop: Region): Region => loop.map((piece) => rotated(mirrored(piece), -Math.PI / 2));
  const spine = (i: number): number => 82.2 - 2.08 * i;
  const rim = (i: number, inside: boolean): number => inside ? 73.2 - 4.25 * i : 94.6 - 0.22 * i;
  const row = (inside: boolean): Region[] => Array.from({ length: 6 }, (_, i) => {
    const side = inside ? -1 : 1;
    const a = 1.55 + 6.95 * i;
    const b = a + 6.95;
    const lead = inside ? 1.35 : 0.55;
    const foot = at(spine(i) - side * 0.72, a + 0.18);
    const heel = at(spine(i + 1) - side * 0.72, b - 0.17);
    const tip = at(rim(i, inside), a + lead);
    const next = at(rim(i + 1, inside), b + lead - 0.42);
    return roundedFloret(foot, tip, next, heel, side);
  });
  const tendril = thickArc([38, 45], 10.5, 3.1, 132 * DEG, 397 * DEG);
  const side = [...row(false), ...row(true), tendril];
  const spray = [...side, ...side.map(diagonal)];
  const petal = carve([disc([-7.5, 28.5], 14), disc([7.5, 28.5], 14), disc([0, 19], 17.2)], [disc([0, 46.5], 5.6)]);
  const blade = [bow([0, 45], [0, 65], 4.15), bow([0, 65], [0, 45], 4.15)];
  const branch = [bow([0, 43], [13, 54], 3.3), bow([13, 54], [0, 43], 3.3)];
  const turns = [0, 90, 180, 270];
  const petals = turns.flatMap((turn) => petal.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))));
  const veins = Array.from({ length: 8 }, (_, i) => {
    const foot = at(4.8, i * 45);
    const tip = at(i % 2 === 0 ? 21 : 15.5, i * 45);
    return [bow(foot, tip, 1.42), bow(tip, foot, 1.42)];
  });
  const flower = carve([...petals, disc([0, 0], 18.5)], [...veins, disc([0, 0], 3.6)]);
  c.guideCircle(C0, 96);
  c.guideSpokes(8, 0, 96);
  for (const turn of turns) {
    const placing = { k, turn };
    c.fill(PART, toPath(spray, placing));
    c.fill(PART, toPath([blade, branch, branch.map(mirrored)], placing));
  }
  c.fill(PART, toPath(flower, { k }));
};

interface FujiCordRun {
  length: number;
  bend: number;
}

/** A tangent continuation of a cord, used to mark where the crossing changes layers. */
function fujiCordEnd(start: V, turn: number, runs: readonly FujiCordRun[]): { at: V; turn: number } {
  let position = start;
  let heading = (90 - turn) * DEG;
  for (const { length, bend } of runs) {
    const sweep = bend * DEG;
    const next = heading - sweep;
    const distance = sweep === 0 ? length : 2 * (length / sweep) * Math.sin(sweep / 2);
    position = [position[0] + distance * Math.cos((heading + next) / 2), position[1] + distance * Math.sin((heading + next) / 2)];
    heading = next;
  }
  return { at: position, turn: 90 - heading / DEG };
}

/** Opposing racemes end in two pairs of complete, interlaced stalks. */
export const musubiFujiBuild = (c: Builder): void => {
  c.precision(3);
  const right = (outer: boolean): Region[] => {
    const count = outer ? 6 : 5;
    const extent = 89.25;
    const pitch = extent / count;
    const root = (angle: number): number => 57 + 17 * (angle / extent) ** 2;
    const tip = (angle: number): number => outer ? 93.3 : 39 + 32.5 * (angle / extent) ** 1.55;
    const side = outer ? 1 : -1;
    return Array.from({ length: count }, (_, i) => {
      const a = pitch * i + .28;
      const b = pitch * (i + 1) - .28;
      const shoulder = outer ? .18 : .27;
      return roundedFloret(
        at(root(a) + side * .60, a), at(tip(a), a + shoulder),
        at(tip(b), b - shoulder), at(root(b) + side * .60, b), side,
      );
    });
  };
  const outer = right(true);
  const rootCover = outer[4];
  const rightPetals = [...outer.filter((petal) => petal !== rootCover), ...right(false).slice(1)];
  const petals = [...rightPetals, ...rightPetals.map((loop) => loop.map(mirrored))];

  const root: V = [-81.5, 25.3];
  const heading = 47;
  const radius = 23.32;
  const bend = (degrees: number): FujiCordRun => ({ length: radius * degrees * DEG, bend: degrees });
  const approach = { length: 110.4 * 43 * DEG, bend: 43 };
  const lead = [approach, bend(90)];
  const returnRuns: FujiCordRun[] = [bend(86), { length: 7.73, bend: 0 }, { length: 6.65 * 97 * DEG, bend: 97 }];
  const full = [...lead, ...returnRuns];
  const split = fujiCordEnd(root, heading, lead);
  const bridgeHalf = 2.6 / radius / DEG;
  const bridge = fujiCordEnd(root, heading, [approach, bend(90 - bridgeHalf)]);
  const end = fujiCordEnd(root, heading, full);
  const cordWidth = 4.45;

  c.guideCircle(C0, 96);
  for (const turn of [0, 180]) {
    const direction = turn === 0 ? 1 : -1;
    const pose = ([x, y]: V, mirror = false): V => [direction * (mirror ? -x : x), direction * y];
    const cord = (from: V, angle: number, runs: FujiCordRun[], mirror: boolean, keyline: number): void => {
      cordBand.build(c, pose(from, mirror), turn + (mirror ? -angle : angle), runs.reduce((total, run) => total + run.length, 0), {
        motif: PART, width: cordWidth, runs: mirror ? runs.map((run) => ({ ...run, bend: -run.bend })) : runs,
        paper: PAPER, seam: true, keyline,
      });
    };
    c.group(() => layerParts(c, () => {
      fillPart(c, PART, petals, { k: 1, turn });
      leafLens.build(c, pose([0, 78]), turn, 29.5, { motif: PART, width: .37, paper: PAPER, keyline: PAPER });
      cord(root, heading, lead, true, PAPER);
      cord(root, heading, full, false, PAPER);
      cord(split.at, split.turn, returnRuns, true, PAPER);
      cord(bridge.at, bridge.turn, [bend(2 * bridgeHalf)], true, 0);
      fillPart(c, PART, [disc(pose(end.at), 2.38), disc(pose(end.at, true), 2.38)], { k: 1 });
      fillPart(c, PART, [rootCover, rootCover.map(mirrored)], { k: 1, turn });
    }));
  }
};
