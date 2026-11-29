// Kerria flowers from the 1892 book.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcA, arcTo, bowedArc, carve, circleCircle, disc, inside, lineCircle, lineLine, mirrored, nearest, onCircle, pieceEnd, reversed, rotated, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const kerria = "kerria";
const origin: V = [0, 0];
const LINE = 2;

const up = (r: number, deg: number): V => onCircle(origin, r, (90 - deg) * DEG);

/** A point just to the left of the middle of a piece, as it runs. */
function beside(p: Piece, d: number): V {
  if (p.t === "L") {
    const along = vunit(vsub(p.b, p.a));

    return vadd(vmul(vadd(p.a, p.b), 0.5), [-along[1] * d, along[0] * d]);
  }
  const mid = (p.a0 + p.a1) / 2;

  return onCircle(p.c, p.r + (p.a1 > p.a0 ? -d : d), mid);
}

/**
 * The outline a line's width outside a closed outline: each straight edge is moved out on a parallel line, each arc is taken from
 * the circle about the same centre, and each corner is where two of these meet.
 */
function grown(loop: Region, d: number): Region {
  const out = loop.map((p) => (inside(loop, beside(p, 1e-3)) ? -d : d));
  const moved = loop.map((p, i): Piece => {
    if (p.t === "L") {
      const shift = vsub(beside(p, out[i]), vmul(vadd(p.a, p.b), 0.5));

      return seg(vadd(p.a, shift), vadd(p.b, shift));
    }

    return { ...p, r: p.r + (p.a1 > p.a0 ? -out[i] : out[i]) };
  });
  const corners = moved.map((p, i) => {
    const q = moved[(i + 1) % moved.length];
    const hint = pieceEnd(loop[i]);
    if (p.t === "L" && q.t === "L") return lineLine(p.a, p.b, q.a, q.b);
    if (p.t === "L" && q.t === "A") return nearest(lineCircle(p.a, p.b, q.c, q.r), hint);
    if (p.t === "A" && q.t === "L") return nearest(lineCircle(q.a, q.b, p.c, p.r), hint);
    if (p.t === "A" && q.t === "A") return nearest(circleCircle(p.c, p.r, q.c, q.r), hint);

    return hint;
  });

  return moved.map((p, i): Piece => {
    const from = corners[(i + moved.length - 1) % moved.length];
    const to = corners[i];

    return p.t === "L" ? seg(from, to) : arcTo({ c: p.c, r: p.r }, from, to, p.a1 > p.a0);
  });
}

/** The flower seen from behind: twelve petal points on the rim, a pointed sepal in each notch between two of them, six creases and the six-pointed calyx. */
export function uraYamabukiBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 100;
  const edge = Array.from({ length: 24 }, (_, i) => up(i % 2 === 0 ? 80.5 : 96, 15 + 15 * i));
  const rim: Region = edge.map((from, i) => seg(from, edge[(i + 1) % 24]));
  const creases = [30, 90, 150, 210, 270, 330].map((deg) => thickSeg(up(20, deg), up(64, deg), LINE));
  const star: Region = Array.from({ length: 12 }, (_, i) => seg(up(i % 2 === 0 ? 13 : 28, 30 * i), up(i % 2 === 0 ? 28 : 13, 30 * (i + 1))));
  const tip: V[] = [[0, 98], [9, 85], [0, 72], [-9, 85]];
  const sepal: Region = tip.map((from, i) => bowedArc(from, tip[(i + 1) % 4], -0.3));
  const room = grown(sepal, LINE);
  const turns = Array.from({ length: 12 }, (_, i) => 15 + 30 * i);

  c.fill(kerria, toPath(carve([rim], [...creases, grown(star, LINE), ...turns.map((turn) => room.map((p) => rotated(p, -turn * DEG)))]), { k }), "evenodd");
  c.fill(kerria, toPath([star], { k }));
  for (const turn of turns) c.group(() => c.fill(kerria, toPath([sepal], { k, turn })));
}

/** The band `w` wide along a run of ruled lines, its corners mitred and its ends cut square. */
function band(points: V[], w: number): Region {
  const side = (d: number): V[] => {
    const lines = points.slice(1).map((to, i): [V, V] => {
      const along = vunit(vsub(to, points[i]));
      const shift: V = [-along[1] * d, along[0] * d];

      return [vadd(points[i], shift), vadd(to, shift)];
    });

    return [lines[0][0], ...lines.slice(1).map((line, i) => lineLine(lines[i][0], lines[i][1], line[0], line[1])), lines[lines.length - 1][1]];
  };
  const loop = [...side(w / 2), ...side(-w / 2).reverse()];

  return loop.map((from, i) => seg(from, loop[(i + 1) % loop.length]));
}

/**
 * Three flowers seen from the side, their feet at the middle: each is a cup with nine round bumps on its rim, a zigzag line across
 * it, a crown of three points on the zigzag and a winged calyx at its foot. A three-armed piece fills the space between the cups.
 */
export function mitsuYamabukiBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 104.4;
  const SEAM = 59.4;
  const foot: V = [0, 25];
  const valleys = Array.from({ length: 10 }, (_, i) => up(97, -SEAM + (2 * SEAM * i) / 9));
  const cup: Region = [...valleys.slice(1).map((to, i) => bowedArc(valleys[i], to, 8)), seg(valleys[9], foot), seg(foot, valleys[0])];
  const zigzag = band([-57, -45, -36, -27, -18, -9, 0, 9, 18, 27, 36, 45, 57].map((deg, i) => up(i === 0 || i === 12 ? 74 : i % 2 === 1 ? 61 : 72, deg)), LINE);
  const crown = band([up(61, -9), [-18, 82], [-8, 77], [0, 89], [8, 77], [18, 82], up(61, 9)], LINE);
  const half: [V, number][] = [[[0, 52], 0], [[4, 46], 0], [[9, 50], 0], [[12, 44], 1.5], [[28, 46], 1.5], [[13, 38], 0.5], [[19, 30], 2], [[0, 10], 0]];
  const right = half.slice(1).map(([to, _], i) => bowedArc(half[i][0], to, half[i][1]));
  const calyx: Region = [...right, ...right.map((p) => reversed(mirrored(p))).reverse()];
  const room = grown(calyx, LINE);
  const turns = [0, 120, 240];
  const sides = [240, 120, 0].flatMap((turn) => [seg(valleys[9], foot), seg(foot, valleys[0])].map((p) => rotated(p, -turn * DEG)));
  const moved = sides.map((p): [V, V] => {
    if (p.t !== "L") throw new Error("a cup's side is a ruled line");
    const along = vunit(vsub(p.b, p.a));
    const shift: V = [-along[1] * LINE, along[0] * LINE];

    return [vadd(p.a, shift), vadd(p.b, shift)];
  });
  const corners = moved.map((line, i) => { const next = moved[(i + 1) % 6]; return lineLine(line[0], line[1], next[0], next[1]); });
  const star: Region = corners.map((from, i) => seg(from, corners[(i + 1) % 6]));

  for (const turn of turns) {
    c.group(() => {
      c.fill(kerria, toPath(carve([cup], [zigzag, crown, room]), { k, turn }), "evenodd");
      c.fill(kerria, toPath([calyx], { k, turn }));
    });
  }
  c.fill(kerria, toPath(carve([star], turns.map((turn) => room.map((p) => rotated(p, -turn * DEG)))), { k }), "evenodd");
}

const VEIN = 2;

/** A pointed shape of two equal arcs. */
const lens = (a: V, b: V, bow: number): Region => [bowedArc(a, b, bow), bowedArc(b, a, bow)];

/** A stem `w` wide along a bowed arc. */
function stem(a: V, b: V, bow: number, w: number): Region {
  const arc = bowedArc(a, b, bow);
  if (arc.t !== "A") throw new Error("a stem is a bowed arc");

  return thickArc(arc.c, arc.r, w, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
}

/** A toothed leaf from its base to its tip, `w` to each side, with a midrib and pairs of side veins left white. */
function leaf(base: V, tip: V, w: number, veins: number[]): { rim: Region; cuts: Region[] } {
  const length = Math.hypot(tip[0] - base[0], tip[1] - base[1]);
  const along = vunit(vsub(tip, base));
  const at = (t: number, s: number): V => vadd(vadd(base, vmul(along, t * length)), [-along[1] * s, along[0] * s]);
  const marks: [number, number, number][] = [[0, 0, 0], [0.34, 1, 0.06], [0.39, 0.62, 0], [0.62, 0.85, 0.02], [0.66, 0.5, 0], [0.84, 0.58, 0.012], [0.87, 0.32, 0], [1, 0, 0.006]];
  const left = marks.slice(1).map(([t, s, bow], i) => bowedArc(at(marks[i][0], marks[i][1] * w), at(t, s * w), bow * length));
  const right = marks.slice(1).map(([t, s, bow], i) => bowedArc(at(t, -s * w), at(marks[i][0], -marks[i][1] * w), bow * length)).reverse();
  const cuts = [lens(at(0.07, 0), at(0.9, 0), VEIN / 2)];
  for (const t of veins) for (const side of [1, -1]) cuts.push(lens(at(t, side * 2.4), at(t + 0.14, side * w * 0.52), VEIN / 2));

  return { rim: [...left, ...right], cuts };
}

/** A half-open flower: narrow petals fanned from a round calyx. */
function bud(base: V, petals: [number, number][]): Region[] {
  return [disc(base, 5), ...petals.map(([deg, length]) => lens(vadd(base, up(8, deg)), vadd(base, up(length, deg)), 3.3))];
}

export function yamabukiNoMaruBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 102;
  const ink = (regions: Region[]): void => { c.fill(kerria, toPath(regions, { k }), "evenodd"); };
  const heart: V = [8, -12];
  const from = (r: number, deg: number): V => vadd(heart, up(r, deg));

  c.group(() => {
    ink([thickArc(origin, 100.5, 3, -248 * DEG, 35 * DEG)]);
    const top: [number, number, number][] = [[44, 102, 0], [26, 86, 1.5], [22, 93.5, 0], [6, 85, 1.5], [2, 93, 0], [-12, 86, 1.5], [-15, 93.5, 0], [-24, 98, 1], [-24, 102, 0]];
    ink(carve([[arcA(origin, 102, 114 * DEG, 46 * DEG), ...top.slice(1).map(([deg, r, bow], i) => bowedArc(up(top[i][1], top[i][0]), up(r, deg), bow))]], [thickArc(origin, 97, VEIN, 62 * DEG, 100 * DEG)]));
    ink([stem([64, 76], [6, 71], -2, 2.5)]);
    ink([stem([73, 69], [60, 66], 0.5, 2.5)]);
    ink([stem([-46, 87], [-46, 36], -9, 2.5)]);
    ink([stem([86, 50], [58, 30], -4, 2.5)]);
    ink([stem([86, 20], [60, 17], 3, 2.5)]);
    ink([disc([58, 19.5], 3)]);
    ink([stem([2, -97], [56, -76], 3, 2.5)]);
    for (const part of bud([8, 66], [[261, 50], [241, 47], [221, 41], [201, 35], [181, 29]])) ink([part]);
    for (const part of bud([60, 66], [[262, 30], [239, 31], [216, 30], [193, 27]])) ink([part]);
    const left = leaf([-87, 47], [-52, -27], 17, [0.16, 0.44]);
    ink(carve([left.rim], left.cuts));
    const unit = leaf([-2, -94], [-78, -34], 17, [0.16, 0.44]);
    ink(carve([unit.rim], unit.cuts));
    c.fill(kerria, toPath(carve([unit.rim], unit.cuts), { k, turn: -36, mirror: true }), "evenodd");
    const over = grown(unit.rim, LINE);
    const overRight = grown(unit.rim.map((p) => rotated(mirrored(p), 36 * DEG)), LINE);
    ink(carve([lens([-12, -74], [-30, -42], 5)], [over, lens([-14.2, -70.2], [-27.3, -46.8], VEIN / 2)]));
    ink(carve([[arcA(origin, 97, (90 - 190) * DEG, (90 - 232) * DEG), bowedArc(up(97, 232), up(97, 190), 3)]], [over]));
    ink(carve([[arcA(origin, 97, (90 - 100) * DEG, (90 - 165) * DEG), bowedArc(up(97, 165), up(97, 100), -3)]], [overRight]));
    ink(carve([[bowedArc([1, -98], [-2, -52], 1), seg([-2, -52], [17, -52]), bowedArc([17, -52], [1, -98], 5)]], [disc(heart, 47.5)]));
    for (let i = 0; i < 10; i += 1) {
      const turn = 18 + 36 * i;
      ink([[bowedArc(from(27, turn - 15), from(45, turn), 3.5), bowedArc(from(45, turn), from(27, turn + 15), 3.5), arcA(heart, 27, (90 - turn - 15) * DEG, (90 - turn + 15) * DEG)]]);
    }
    for (let i = 0; i < 8; i += 1) {
      const turn = 22.5 + 45 * i;
      ink([[bowedArc(from(10.5, turn - 19), from(25, turn), 3), bowedArc(from(25, turn), from(10.5, turn + 19), 3), arcA(heart, 10.5, (90 - turn - 19) * DEG, (90 - turn + 19) * DEG)]]);
    }
    ink(carve([disc(heart, 8.5)], [0, 120, 240].map((deg) => disc(from(4.6, deg), 1.3))));
  });
}

/**
 * The flower in full bloom among its leaves: a double flower at the middle, an upright toothed leaf above it, a long toothed leaf
 * round each side, five stalks below and a small tie at the foot.
 */
export function hanaYamabukiBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  const k = R / 109;
  const ink = (regions: Region[]): void => { c.fill(kerria, toPath(regions, { k }), "evenodd"); };
  const flip = (p: V): V => [-p[0], p[1]];
  const notches = [208, 232, 256, 280, 302, 323, 343];
  const side: Region = [];
  let last = up(99, 186);
  for (const deg of notches) {
    side.push(bowedArc(last, up(103, deg), 4), seg(up(103, deg), up(93, deg + 2)));
    last = up(93, deg + 2);
  }
  side.push(bowedArc(last, [0, 102], 4));
  const outline: Region = [...side, ...side.map((p) => reversed(mirrored(p))).reverse(), seg(flip(up(99, 186)), up(99, 186))];
  const edge: V[] = [[0, 106], [-3, 84], [-14, 80], [-5, 76], [-9, 65], [-20, 60], [-8, 57], [-26, 39]];
  const cuts: Region[] = [[arcA(origin, 49, (90 - 239.7) * DEG, (90 - 480.3) * DEG), seg(up(49, 120.3), [0, -97]), seg([0, -97], up(49, 239.7))], thickSeg([0, 52], [0, 90], VEIN)];
  for (const mirror of [false, true]) {
    const place = (p: V): V => (mirror ? flip(p) : p);
    const turned = (a0: number, a1: number): [number, number] => (mirror ? [(90 + a1 - 360) * DEG, (90 + a0 - 360) * DEG] : [(90 - a1) * DEG, (90 - a0) * DEG]);
    cuts.push(band(edge.map(place), LINE));
    for (const [r, a0, a1] of [[62, 225, 331], [76, 205, 345], [89, 215, 345]]) cuts.push(thickArc(origin, r, VEIN, ...turned(a0, a1)));
  }
  c.group(() => {
    ink(carve([outline], cuts));
    for (const x of [-24, -12, 0, 12, 24]) ink([thickSeg([x, -38], [x / 4, -93], 2.4)]);
    for (const mirror of [false, true]) ink([lens([mirror ? 3 : -3, -100], [mirror ? 32 : -32, -104], 3.5)]);
    ink([disc([0, -101], 5)]);
  });
  for (let i = 0; i < 12; i += 1) {
    const turn = 30 * i;
    c.group(() => {
      c.fill(kerria, toPath([[bowedArc(up(29, -13), up(46, 0), 3.4), bowedArc(up(46, 0), up(29, 13), 3.4), arcA(origin, 29, (90 - 13) * DEG, (90 + 13) * DEG)]], { k, turn }));
      c.fill(kerria, toPath([[bowedArc(up(13.5, -11), up(27, 0), 2.6), bowedArc(up(27, 0), up(13.5, 11), 2.6), arcA(origin, 13.5, (90 - 11) * DEG, (90 + 11) * DEG)]], { k, turn: turn + 15 }));
    });
  }
  c.fill(kerria, toPath(carve([disc(origin, 11.5)], [disc(origin, 1.4), ...[0, 60, 120, 180, 240, 300].map((deg) => disc(up(6.5, deg), 1.4))]), { k }), "evenodd");
}
