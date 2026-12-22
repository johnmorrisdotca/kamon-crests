// The Uesugi bamboo grass, 上杉笹: two sparrows beak to beak in a double ring, bamboo-grass leaves behind them. Struck and ruled
// in its own frame: the centre at (0, 0), x to the right, y up, the layout circle at 100. Its proportions were measured from
// the 1892 crest book (伊呂波分新撰紋帳, frame 38, 上杉さゝ). The left half is constructed and the right half is its mirror image.
import type { Builder } from "../../construct/builder.ts";
import { R } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, mirrored, onPage, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { longLast } from "./leafy.ts";

const at = (x: number, y: number, r: number): Circle => ({ c: [x, y], r });
const whole = (circ: Circle): Piece[] => disc(circ.c, circ.r);
const within = (circ: Circle, p: V, grow = 0): boolean => vdist(circ.c, p) < circ.r + grow;
const flip = (circ: Circle): Circle => at(-circ.c[0], circ.c[1], circ.r);

/** A white line between two feathers or two scales, and the white between two parts that lie side by side. */
const LINE = 1.5;
const GAP = 2;
/** The inner ring's outer edge, and how far the leaves reach inside it. */
const INNER = 86;
const REACH = 80;
/** The two birds fill a round about the centre. */
const ROUND = at(0, 0, 55);
/** The white between the birds: an almond above the beaks and a heart below them, each between a circle and its mirror. This is the circle that bounds the left bird. */
const ALMOND = at(12, 27, 32);
const HEART = at(12, -30, 31);
/** The left bird's head, a grid point: the scales, the feathers and the tail are all set out about it. */
const HEAD = at(-21, -2, 15);
/** The beak: ruled from its tip on the axis through two grid points on the head. */
const TIP: V = [0, -2];
const BEAK: [V, V] = [[-9, 4], [-9, -8]];
/** The eye: a white ring round a dot. */
const EYE = at(-16, 4, 4);
const PUPIL = at(-16, 4, 1.5);
/** About the head's centre: the collar of scales from 17 to 22, the feathers from 24 out to the round, and the tail, from the white round the round out to 58. */
const [COLLAR_IN, COLLAR_OUT, FEATHERS, TAIL_OUT] = [17, 22, 24, 58];
/** The white lines between feathers and between scales are ruled through the head's centre, a twenty-fourth of a turn apart. */
const STEP = 15;
/** The tail: four feathers a thirtieth of a turn each, either side of the level line through the head's centre. The angles are clockwise from straight up. */
const TAIL_EDGES = [-66, -114];
const TAIL_LINES = [-78, -90, -102];

/** The leaves. Each is the lens between two circles of one width on grid points. The top leaf stands on the axis with a white midrib; the bottom leaf hangs on it. */
const TOP = at(-52, 45, 70);
const BOTTOM = at(-27, -40, 47);
const MIDRIB = 1.5;
/** The left side's leaves, from the top down: one out to the upper left from behind the top leaf, one out to the lower left from behind the bird, and a narrow one along the foot to the bottom leaf's tip. */
const SIDE: [Circle, Circle][] = [
  [at(-41, 78, 50), at(-29, 9, 50)],
  [at(6, -85, 84), at(-74, 42, 84)],
  [at(32, 61, 144), at(-95, -188, 144)],
];

const far = (p: V): number => vdist(HEAD.c, p);
/** The point at clock angle `deg` and distance `r` from the head's centre. */
const spokeEnd = (deg: number, r: number): V => [HEAD.c[0] + r * Math.sin(deg * DEG), HEAD.c[1] + r * Math.cos(deg * DEG)];
/** How far a point stands to the left of the line from `a` to `b`. */
const leftOf = (a: V, b: V, p: V): number => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / vdist(a, b);
/** The endless line through two points, as a piece long enough to cross the whole crest. */
const ruled = (a: V, b: V): Piece => {
  const k = 400 / vdist(a, b);

  return seg([a[0] - (b[0] - a[0]) * k, a[1] - (b[1] - a[1]) * k], [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
};
/** The line `off` to the left of the line through the head's centre at clock angle `deg`. */
const beside = (deg: number, off: number): Piece => {
  const [a, b] = [HEAD.c, spokeEnd(deg, 100)];
  const n: V = [(-(b[1] - a[1]) * off) / 100, ((b[0] - a[0]) * off) / 100];

  return ruled([a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]]);
};
const edges = (deg: number): Piece[] => [beside(deg, LINE / 2), beside(deg, -LINE / 2)];
/** Whether a point lies on the white line along the spoke at clock angle `deg`, on either side of the head. */
const onSpoke = (deg: number, p: V): boolean => Math.abs(leftOf(HEAD.c, spokeEnd(deg, 100), p)) < LINE / 2;
/** The spokes: twelve lines through the head's centre. */
const SPOKES = Array.from({ length: 180 / STEP }, (_, i) => i * STEP - 90);

const inBeak = (p: V): boolean => p[0] < 0 && p[0] > HEAD.c[0] && leftOf(TIP, BEAK[0], p) > 0 && leftOf(TIP, BEAK[1], p) < 0;
const inHead = (p: V): boolean => within(HEAD, p) || inBeak(p);
const inTail = (p: V): boolean => far(p) < TAIL_OUT && !within(ROUND, p, GAP) && leftOf(HEAD.c, spokeEnd(TAIL_EDGES[0], 100), p) > 0 && leftOf(HEAD.c, spokeEnd(TAIL_EDGES[1], 100), p) < 0;
const lens = ([a, b]: [Circle, Circle], p: V, grow = 0): boolean => within(a, p, grow) && within(b, p, grow);
const inTop = (p: V, grow = 0): boolean => lens([TOP, flip(TOP)], p, grow);
const inBottom = (p: V, grow = 0): boolean => lens([BOTTOM, flip(BOTTOM)], p, grow);
/** Where a leaf may show: outside the white round the birds, inside the white within the inner ring. */
const leafRoom = (p: V): boolean => vdist([0, 0], p) < REACH && !within(ROUND, p, GAP);
const room: Piece[] = [...disc([0, 0], REACH), ...whole(at(0, 0, ROUND.r + GAP))];

/** The left bird's head, with its beak and its eye. */
const head: Region[] = carveWhere([...whole(HEAD), ruled(TIP, BEAK[0]), ruled(TIP, BEAK[1]), ...whole(EYE), ...whole(PUPIL)], (p) => inHead(p) && (!within(EYE, p) || within(PUPIL, p)));
/** Its collar of scales and its feathers, between the round and the white between the birds. */
const ruff: Region[] = carveWhere(
  [...whole(ROUND), ...whole(ALMOND), ...whole(HEART), ...[COLLAR_IN, COLLAR_OUT, FEATHERS].flatMap((r) => whole(at(HEAD.c[0], HEAD.c[1], r))), ...SPOKES.flatMap((deg) => edges(deg))],
  (p) => {
    if (p[0] > 0 || !within(ROUND, p) || within(ALMOND, p) || within(HEART, p)) return false;
    if (far(p) < COLLAR_IN || (far(p) > COLLAR_OUT && far(p) < FEATHERS)) return false;

    return !SPOKES.some((deg) => onSpoke(deg, p));
  },
);
/** Its tail, out from behind the round. */
const tail: Region[] = carveWhere(
  [...whole(at(0, 0, ROUND.r + GAP)), ...whole(at(HEAD.c[0], HEAD.c[1], TAIL_OUT)), ...TAIL_EDGES.map((deg) => beside(deg, 0)), ...TAIL_LINES.flatMap((deg) => edges(deg))],
  (p) => inTail(p) && p[0] < HEAD.c[0] && !TAIL_LINES.some((deg) => onSpoke(deg, p)),
);
/** The left half of the top leaf. */
const topLeaf: Region[] = carveWhere([...whole(flip(TOP)), ...room, seg([-MIDRIB / 2, -200], [-MIDRIB / 2, 200])], (p) => p[0] < -MIDRIB / 2 && p[1] > 0 && inTop(p) && leafRoom(p));
/** The bottom leaf, whole. */
const bottomLeaf: Region[] = carveWhere([...whole(BOTTOM), ...whole(flip(BOTTOM)), ...room], (p) => p[1] < 0 && inBottom(p) && leafRoom(p));
/** The left side's leaves, each cut two clear of whatever lies over it. */
const sideLeaves: Region[][] = SIDE.map((leaf, i) =>
  carveWhere(
    [
      ...leaf.flatMap(whole),
      ...room,
      ...(i === 0 ? whole(at(-TOP.c[0], TOP.c[1], TOP.r + GAP)) : []),
      ...(i === 2 ? [...whole(at(BOTTOM.c[0], BOTTOM.c[1], BOTTOM.r + GAP)), ...SIDE[1].flatMap((circ) => whole(at(circ.c[0], circ.c[1], circ.r + GAP)))] : []),
    ],
    (p) => p[0] < 0 && lens(leaf, p) && leafRoom(p) && !(i === 0 && inTop(p, GAP)) && !(i === 2 && (inBottom(p, GAP) || lens(SIDE[1], p, GAP))),
  ),
);

/** Draws the Uesugi bamboo grass inside its two rings. */
export const uesugiZasaBuild = (c: Builder, leafPart: string, birdPart: string): void => {
  const here: Placing = { k: R / 100 };
  const other = (loops: Region[]): Region[] => loops.map((loop) => loop.map(mirrored));

  c.ring("ring-thin");
  c.ring("ring-thread", (INNER * R) / 100);
  c.guideLine(onPage([0, 100], here), onPage([0, -100], here));
  c.fill(leafPart, toPath(longLast(bottomLeaf), here));
  // The leaves first, the left side from the top down and then the right side where it stands, as its mirror; then the birds the same way.
  const sides = [(loops: Region[]): Region[] => loops, other];
  for (const side of sides) {
    c.fill(leafPart, toPath(longLast(side(topLeaf)), here));
    for (const leaf of sideLeaves) c.fill(leafPart, toPath(longLast(side(leaf)), here));
  }
  for (const side of sides) {
    c.group(() => {
      c.fill(birdPart, toPath(longLast(side(head)), here));
      c.fill(birdPart, toPath(longLast(side(ruff)), here));
      c.fill(birdPart, toPath(longLast(side(tail)), here));
    });
  }
};
