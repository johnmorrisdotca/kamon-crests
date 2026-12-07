// Four-lobed 木瓜, measured from the 1892 crest book (frame 44). The flower and curled band follow the same
// construction as the five-lobed Oda quince, with a wide side and a short upright side read separately from the book.
import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, circleCircle, circleThrough, disc, lineCircle, nearest, onCircle, reversedRun, rotated, seg, shortArc, toPath, touch, vadd, vdist, vmul } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";
import { curledBand } from "./quince-band.ts";

interface Scallops {
  tip: Circle;
  shoulder: Circle;
}

export interface Lobe {
  crown: Circle;
  shoulderWidth: number;
  shoulderX: number;
  cut: Circle;
  band: Circle;
  bandHalfWidth: number;
  bandAngle: number;
  petalTip: Circle;
  petalShoulder: Circle;
  petalJoin: number;
  seam: number;
  stamenLength: number;
  scallops?: Scallops;
  parting?: number;
}

const ORIGINAL_UPRIGHT: Lobe = {
  crown: { c: [0, -5], r: 85 }, shoulderWidth: 27, shoulderX: 27,
  cut: { c: [0, 2], r: 52 }, band: { c: [0, 1], r: 44 }, bandHalfWidth: 4, bandAngle: 51,
  petalTip: { c: [0, 29], r: 9 }, petalShoulder: { c: [12, 21], r: 10 }, petalJoin: 22, seam: 0.84, stamenLength: 20,
};
const ORIGINAL_SIDE: Lobe = {
  crown: { c: [0, 55], r: 45 }, shoulderWidth: 25, shoulderX: 18,
  cut: { c: [0, 4], r: 58 }, band: { c: [0, 4], r: 48 }, bandHalfWidth: 4, bandAngle: 54,
  petalTip: { c: [0, 38], r: 10 }, petalShoulder: { c: [12, 27], r: 11 }, petalJoin: 26, seam: 1 / ORIGINAL_UPRIGHT.seam, stamenLength: 24,
};

// Frame 44's plain 木瓜, with the side tips at 100. The white between each lobe and its band is 2.5 wide.
export const UPRIGHT: Lobe = {
  ...ORIGINAL_UPRIGHT, cut: { c: [0, -4], r: 52.5 }, band: { c: [0, -4], r: 47.5 }, bandHalfWidth: 2.5, bandAngle: 54,
};
export const SIDE: Lobe = {
  ...ORIGINAL_SIDE, cut: { c: [0, 26], r: 37 }, band: { c: [0, 26], r: 32 }, bandHalfWidth: 2.5, bandAngle: 42,
  // Carry the petal's base past the stamen to fill the tiny hole between the shoulder and tip circles.
  petalJoin: 29,
};

const RINGED_UPRIGHT: Lobe = {
  ...UPRIGHT, crown: { c: [0, 9], r: 85 }, shoulderX: 29, cut: { c: [0, 3], r: 52.5 }, band: { c: [0, 3], r: 47.5 },
};

const HUT_UPRIGHT: Lobe = { ...UPRIGHT, crown: { c: [0, -1], r: 85 }, shoulderX: 28 };
const HUT_BOTTOM: Lobe = {
  ...UPRIGHT, crown: { c: [0, -7], r: 85 }, shoulderX: 26, cut: { c: [0, -5], r: 52.5 }, band: { c: [0, -5], r: 47.5 },
  petalTip: { c: [0, 27], r: 9 }, stamenLength: 19,
};

const KARA_TIP: Circle = { c: [0, 58], r: 20 };
const KARA_UPRIGHT_SHOULDER: Circle = { c: [27, 47], r: 21 };
const KARA_SIDE_SHOULDER: Circle = { c: [22, 58], r: 23 };
const KARA_PARTING_WIDTH = 2.5;
/** Where a side lobe's shoulder crosses the upright lobe's, read in the upright lobe's frame: the white line that parts them runs from there to the centre. */
const KARA_NOTCH = nearest(circleCircle(KARA_UPRIGHT_SHOULDER.c, KARA_UPRIGHT_SHOULDER.r, [KARA_SIDE_SHOULDER.c[1], KARA_SIDE_SHOULDER.c[0]], KARA_SIDE_SHOULDER.r), [60, 60]);
const KARA_PARTING = Math.atan2(KARA_NOTCH[0], KARA_NOTCH[1]);
const KARA_UPRIGHT: Lobe = {
  ...ORIGINAL_UPRIGHT, cut: { c: [0, 0], r: 46 }, band: { c: [0, 0], r: 41 }, bandHalfWidth: 2.5, bandAngle: 54, petalTip: { c: [0, 27], r: 9 }, petalShoulder: { c: [11, 19], r: 9 },
  scallops: { tip: KARA_TIP, shoulder: KARA_UPRIGHT_SHOULDER }, parting: KARA_PARTING,
};
const KARA_SIDE: Lobe = {
  ...ORIGINAL_SIDE, cut: { c: [0, 28], r: 32 }, band: { c: [0, 28], r: 27 }, bandHalfWidth: 2.5, bandAngle: 26, petalShoulder: { c: [12, 25], r: 10 }, petalJoin: 29,
  scallops: { tip: { c: [0, 76], r: 24 }, shoulder: KARA_SIDE_SHOULDER }, parting: Math.PI / 2 - KARA_PARTING,
};

const HOTTA_UPRIGHT: Lobe = {
  ...ORIGINAL_UPRIGHT, crown: { c: [0, 62], r: 34 }, shoulderWidth: 27, shoulderX: 5,
  cut: { c: [0, 12], r: 58 }, band: { c: [0, 12], r: 50 }, bandAngle: 51,
  petalTip: { c: [0, 43], r: 9 }, petalShoulder: { c: [12, 32], r: 11 }, petalJoin: 26, seam: 1.22, stamenLength: 25,
};
const HOTTA_SIDE: Lobe = {
  ...ORIGINAL_SIDE, crown: { c: [0, 14], r: 70 }, shoulderWidth: 24, shoulderX: 29,
  cut: { c: [0, 7], r: 49 }, band: { c: [0, 7], r: 42 }, bandAngle: 53,
  petalTip: { c: [0, 31], r: 8 }, petalShoulder: { c: [14, 22], r: 10 }, petalJoin: 23, seam: 1 / HOTTA_UPRIGHT.seam, stamenLength: 20,
};

const LOBES = {
  plain: [UPRIGHT, SIDE, UPRIGHT, SIDE],
  ringed: [RINGED_UPRIGHT, SIDE, RINGED_UPRIGHT, SIDE],
  hut: [HUT_UPRIGHT, SIDE, HUT_BOTTOM, SIDE],
  kara: [KARA_UPRIGHT, KARA_SIDE, KARA_UPRIGHT, KARA_SIDE],
};
const CENTRE: V = [0, 0];
const QUARTERS = [0, 90, 180, 270];
const HEART_RADIUS = 9;
const HEART_GAP = 2;
const STEM_HALF_WIDTH = 2;
const mirror = ([x, y]: V): V => [-x, y];
const mirroredCircle = (circle: Circle): Circle => ({ c: mirror(circle.c), r: circle.r });

/** The concave inside edge of a lobe meets two round shoulders tangent to its broad crown. */
const shell = ({ crown, shoulderWidth, shoulderX, cut }: Lobe): Region => {
  const tangentDistance = crown.r - shoulderWidth;
  const right: Circle = { c: [shoulderX, crown.c[1] + Math.sqrt(tangentDistance ** 2 - shoulderX ** 2)], r: shoulderWidth };
  const left = mirroredCircle(right);
  const crownJoin = touch(crown, right);
  const cutJoin = nearest(circleCircle(right.c, right.r, cut.c, cut.r), [52, 23]);

  return [shortArc(crown, mirror(crownJoin), crownJoin), shortArc(right, crownJoin, cutJoin), shortArc(cut, cutJoin, mirror(cutJoin)), shortArc(left, mirror(cutJoin), mirror(crownJoin))];
};

/** The three round ends of a scalloped lobe run into the same concave cut as the plain lobe, and stop at half a white line short of each parting. */
const outerLobe = (lobe: Lobe): Region[] => {
  if (lobe.scallops === undefined) return [shell(lobe)];
  const { tip, shoulder } = lobe.scallops;
  const cut = lobe.cut;
  const scallops = [tip, shoulder, mirroredCircle(shoulder)];
  if (lobe.parting === undefined) return carve(scallops.map(({ c, r }) => disc(c, r)), [disc(cut.c, cut.r)]);
  const half = KARA_PARTING_WIDTH / 2;
  const edges = [lobe.parting, -lobe.parting].map((a) => ({ along: [Math.sin(a), Math.cos(a)] as V, towardAxis: [-Math.sign(a) * Math.cos(a), Math.sign(a) * Math.sin(a)] as V }));

  return carveWhere([
    ...scallops.flatMap(({ c, r }) => disc(c, r)), ...disc(cut.c, cut.r),
    ...edges.map(({ along, towardAxis }) => seg(vmul(towardAxis, half), vadd(vmul(along, 120), vmul(towardAxis, half)))),
  ], (point) => scallops.some(({ c, r }) => vdist(c, point) < r) && vdist(cut.c, point) > cut.r
    && edges.every(({ towardAxis }) => point[0] * towardAxis[0] + point[1] * towardAxis[1] > half));
};

/** The bulb turns inward at each end of the band and leaves a small open notch. */
const curl = ({ band: { c, r }, bandHalfWidth, bandAngle }: Lobe, gap = 0): Region[] => {
  const angle = (bandAngle - 4.5) * Math.PI / 180;
  const outer = { c, r: r + bandHalfWidth + gap };
  const inner = { c, r: r - bandHalfWidth - gap };
  const bulb = { c: onCircle(c, r - 2, angle), r: bandHalfWidth + 2.2 + gap };

  return curledBand(outer, inner, bulb, 5.5, gap === 0 ? 2.8 : 0);
};

/** The petal's three round ends, the seam beside each neighbour, and the narrow, round-ended stamen. */
const petal = ({ petalTip, petalShoulder, petalJoin, seam, stamenLength }: Lobe): Region[] => {
  const lobes = [petalTip, petalShoulder, mirroredCircle(petalShoulder)];
  const stamen: V = [0, stamenLength];
  const halfSeam = Math.hypot(1, seam) * 0.85;
  const inside = (circle: Circle, point: V): boolean => vdist(circle.c, point) < circle.r;

  return carveWhere([
    ...disc(CENTRE, HEART_RADIUS + HEART_GAP), ...disc(CENTRE, petalJoin), ...lobes.flatMap(({ c, r }) => disc(c, r)), ...disc(stamen, STEM_HALF_WIDTH),
    seg([0, halfSeam], [100, seam * 100 + halfSeam]), seg([0, halfSeam], [-100, seam * 100 + halfSeam]),
    seg([STEM_HALF_WIDTH, 0], [STEM_HALF_WIDTH, stamenLength]), seg([-STEM_HALF_WIDTH, 0], [-STEM_HALF_WIDTH, stamenLength]),
  ], (point) => {
    const [x, y] = point;
    const d = vdist(CENTRE, point);
    const inStamen = Math.abs(x) < STEM_HALF_WIDTH && y < stamenLength || vdist(stamen, point) < STEM_HALF_WIDTH;

    return y > Math.abs(x) * seam + halfSeam && d > HEART_RADIUS + HEART_GAP && !inStamen && (d < petalJoin || lobes.some((circle) => inside(circle, point)));
  });
};

/** One lobe of the quince with its curled band, and the flower's petal that stands in it, about a centre at the origin. */
export const mokkoUnit = (lobe: Lobe): { frame: Region[]; flower: Region[] } => ({ frame: [...outerLobe(lobe), ...curl(lobe)], flower: petal(lobe) });
/** The radius of the quince flower's heart. */
export const MOKKO_HEART = HEART_RADIUS;

export const fourLobedMokko = (c: Builder, reach: number, at: V = CENTRE, form: keyof typeof LOBES = "plain"): void => {
  const units = LOBES[form].map((lobe, index) => {
    const shell = outerLobe(lobe);
    const flower = petal(lobe);

    return {
      frame: [...(form === "kara" ? shell.map(reversedRun) : shell), ...curl(lobe).map(reversedRun)],
      flower: form === "kara" || index % 2 === 1 ? flower.map(reversedRun) : flower,
    };
  });
  const placing: Placing = { k: reach / 100, at };
  for (const turn of QUARTERS) c.fill("quince-lobes", toPath(units[turn / 90].frame, { ...placing, turn }));
  for (const turn of QUARTERS) c.fill("karahana", toPath(units[turn / 90].flower, { ...placing, turn }));
  const heart = disc(CENTRE, HEART_RADIUS);
  c.fill("karahana", toPath([form === "kara" ? reversedRun(heart) : heart], placing));
};

/** Hotta's disc has four white cut-outs and a clear field for the bands and the upright flower. */
export const hottaMokkoBuild = (c: Builder, reach: number): void => {
  const lobes = [HOTTA_UPRIGHT, HOTTA_SIDE, HOTTA_UPRIGHT, HOTTA_SIDE];
  const placement: Placing = { k: reach / 100 };
  const openings = QUARTERS.map((turn, index) => shell(lobes[index]).map((piece) => rotated(piece, -turn * Math.PI / 180)));
  const centreField = [...[-19, 19].map((y) => disc([0, y], 47)), disc(CENTRE, 52)];
  const paperAroundBands = QUARTERS.map((turn, index) => {
    const lobe = lobes[index];
    return curl(lobe, 4).map((loop) => loop.map((piece) => rotated(piece, -turn * Math.PI / 180)));
  });
  c.fill("black-disc", toPath(carve([disc(CENTRE, 100)], [...openings, ...centreField, ...paperAroundBands.flat()]), placement));
  for (const turn of QUARTERS) c.fill("quince-lobes", toPath(curl(lobes[turn / 90]), { ...placement, turn }));
  for (const turn of QUARTERS) c.fill("karahana", toPath(petal(lobes[turn / 90]), { ...placement, turn }));
  c.fill("karahana", toPath([disc(CENTRE, HEART_RADIUS)], placement));
};

/** A petal on the upright quince has three nested arcs that follow its outline up from the centre. */
const nestedPetal = (crown: Circle, steps: Circle[], seam: number): Region[] => {
  const gap = 3;
  const halfSeam = Math.hypot(1, seam) * 0.85;
  const foot = 38;

  return carveWhere([
    ...disc(crown.c, crown.r), ...disc(CENTRE, foot),
    ...steps.flatMap(({ c, r }) => [...disc(c, r), ...disc(c, r + gap)]),
    seg([0, halfSeam], [110, seam * 110 + halfSeam]), seg([0, halfSeam], [-110, seam * 110 + halfSeam]),
  ], (p) => p[1] > Math.abs(p[0]) * seam + halfSeam && (vdist(crown.c, p) < crown.r || vdist(CENTRE, p) < foot) && steps.every(({ c, r }) => {
    const d = vdist(c, p);

    return d < r || d > r + gap;
  }));
};

export const tachiMokkoBuild = (c: Builder, reach: number): void => {
  const upright = nestedPetal({ c: [0, 45], r: 41 }, [{ c: [0, 30], r: 23 }, { c: [0, 19], r: 16 }, { c: [0, 10], r: 11 }], 0.83);
  const side = nestedPetal({ c: [0, 58], r: 42 }, [{ c: [0, 33], r: 23 }, { c: [0, 21], r: 17 }, { c: [0, 12], r: 11 }], 1 / 0.83);
  for (const turn of QUARTERS) c.fill("quince-lobes", toPath(turn % 180 === 0 ? upright : side, { k: reach / 100, turn }));
};

/** Each diagonal blade has two long sides and two shorter arcs at its point. Its white edge uses the same centres. */
const sword = (gap: number): Region => {
  const foot: V = [0, 10];
  const shoulder: V = [18, 72];
  const tip: V = [0, 88];
  const edge = circleThrough(foot, shoulder, 126, [112, 18]);
  const head = circleThrough(shoulder, tip, 38, [28, 96]);
  const flank = { ...edge, r: edge.r - gap };
  const point = { ...head, r: head.r - gap };
  const otherFlank = mirroredCircle(flank);
  const otherPoint = mirroredCircle(point);
  const start = nearest(lineCircle([0, 8], [1, 8], flank.c, flank.r), foot);
  const corner = nearest(circleCircle(flank.c, flank.r, point.c, point.r), shoulder);
  const finish = nearest(circleCircle(point.c, point.r, otherPoint.c, otherPoint.r), tip);

  return [shortArc(flank, start, corner), shortArc(point, corner, finish), shortArc(otherPoint, finish, mirror(corner)), shortArc(otherFlank, mirror(corner), mirror(start)), seg(mirror(start), start)];
};

export const kenMokkoBuild = (c: Builder, reach: number): void => {
  c.precision(3);
  const placing: Placing = { k: reach / 100 };
  const spread = (loops: Region[], turn: number): Region[] => loops.map((loop) => loop.map((piece) => rotated(piece, -turn * Math.PI / 180)));
  const blanks = QUARTERS.flatMap((turn) => spread([sword(2)], turn + 45));
  for (const turn of QUARTERS) {
    const lobe = LOBES.plain[turn / 90];
    const segments = [...outerLobe(lobe), ...curl(lobe), ...petal(lobe)];
    c.fill("quince-lobes", toPath(carve(spread(segments, turn), blanks), placing));
  }
  c.fill("quince-lobes", toPath([disc(CENTRE, HEART_RADIUS)], placing));
  for (const turn of QUARTERS) c.fill("sword", toPath(spread(carve([sword(0)], [disc(CENTRE, HEART_RADIUS + HEART_GAP)]), turn + 45), placing));
};
