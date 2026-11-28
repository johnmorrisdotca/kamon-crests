import {
  DEG, arcA, arcTo, bowedArc, carve, circleCircle, disc, lineCircle, lineLine, nearest, onCircle,
  pieceEnd, pieceStart, reversedRun, seg, shortArc, thickArc, thickSeg, vadd, vdist, vsub, vunit,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface FacingNeckOptions extends PartOptions {
  /** Reflect the left-hand bird to the right across the pair's upright axis. */
  mirror?: boolean;
  /** Width of the black neck contour in crest units. */
  contourWidth?: number;
}

// Positions were read on the 350-pixel proof of the labelled 向ひ鶴 cell
// (22 R1 C2), on the same mark grid with its 11-pixel inset omitted.
// The crown top (y=82.5) to the wing root (y=234) measures about 152
// pixels in that grid. The open contour ends stop near y=227.
const reach = 152;
const point = ([x, y]: V): V => [(x - 165) / reach, (158 - y) / reach];
const crown = point([136, 103]);
const radius = 20.5 / reach;
const crownStart = 171 * DEG;
const crownEnd = -7 * DEG;
const outerRoot = point([113, 226]);
const innerRoot = point([124, 228]);
const shoulder = point([106, 165]);
const upperBeak = point([157, 119]);
const beakTip = point([165, 131]);
const lowerBeak = point([152, 137]);
const beakBase = point([147, 124]);
const throat = point([139, 151]);
const lowerNeck = point([147, 206]);

// Seven struck arcs give the neck and crown their long continuous curves.
const contour: Region = [
  bowedArc(outerRoot, shoulder, 2 / reach),
  bowedArc(shoulder, onCircle(crown, radius, crownStart), 3 / reach),
  arcA(crown, radius, crownStart, crownEnd),
  bowedArc(onCircle(crown, radius, crownEnd), upperBeak, -1 / reach),
  seg(upperBeak, beakTip),
  seg(beakTip, lowerBeak),
  bowedArc(lowerBeak, throat, -5 / reach),
  bowedArc(throat, lowerNeck, 7 / reach),
  bowedArc(lowerNeck, innerRoot, 4 / reach),
];
const beak: Region = [
  seg(beakBase, upperBeak), seg(upperBeak, beakTip), seg(beakTip, lowerBeak), seg(lowerBeak, beakBase),
];
const eye = point([141, 97]);
const eyeRadius = 5.8 / reach;
const cheekStart = point([129.5, 118]);
const cheekEnd = point([142, 109]);
const cheek = bowedArc(cheekStart, cheekEnd, -2 / reach);

function band(piece: Piece, width: number): Region {
  return piece.t === "A" ? thickArc(piece.c, piece.r, width, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, width);
}

function tangent(piece: Piece, end: boolean): V {
  if (piece.t === "L") return vunit(vsub(piece.b, piece.a));
  const angle = end ? piece.a1 : piece.a0;
  const direction = Math.sign(piece.a1 - piece.a0);

  return [-direction * Math.sin(angle), direction * Math.cos(angle)];
}

function parallel(piece: Piece, distance: number): Piece {
  if (piece.t === "A") return arcA(piece.c, piece.r - Math.sign(piece.a1 - piece.a0) * distance, piece.a0, piece.a1);
  const [x, y] = tangent(piece, false);
  const shift: V = [-y * distance, x * distance];

  return seg(vadd(piece.a, shift), vadd(piece.b, shift));
}

function intersection(first: Piece, second: Piece, near: V): V {
  if (first.t === "L") {
    if (second.t === "L") return lineLine(first.a, first.b, second.a, second.b);

    return nearest(lineCircle(first.a, first.b, second.c, second.r), near);
  }
  if (second.t === "L") return nearest(lineCircle(second.a, second.b, first.c, first.r), near);

  return nearest(circleCircle(first.c, first.r, second.c, second.r), near);
}

/** Two compass or ruler edges keep their distance from the contour through each join. */
function rail(distance: number): Region {
  const pieces = contour.map((piece) => parallel(piece, distance));
  const joins = pieces.slice(0, -1).map((piece, i) => {
    const next = i + 1;
    const before = pieceEnd(piece);
    const after = pieceStart(pieces[next]);
    if (vdist(before, after) < 1e-8) return { before, after: before };

    const a = tangent(contour[i], true);
    const b = tangent(contour[next], false);
    const centre = pieceEnd(contour[i]);
    if ((a[0] * b[1] - a[1] * b[0]) * distance < 0) {
      return { before, after, round: shortArc({ c: centre, r: Math.abs(distance) }, before, after) };
    }
    const at = intersection(piece, pieces[next], centre);

    return { before: at, after: at };
  });

  return pieces.flatMap((piece, i) => {
    const start = joins[i - 1]?.after ?? pieceStart(piece);
    const end = joins[i]?.before ?? pieceEnd(piece);
    const edge = piece.t === "A" ? arcTo(piece, start, end, piece.a1 > piece.a0) : seg(start, end);
    const round = joins[i]?.round;

    return round === undefined ? [edge] : [edge, round];
  });
}

function openContour(width: number): Region {
  const outside = rail(width / 2);
  const inside = reversedRun(rail(-width / 2));

  return [
    ...outside, seg(pieceEnd(outside[outside.length - 1]), pieceStart(inside[0])),
    ...inside, seg(pieceEnd(inside[inside.length - 1]), pieceStart(outside[0])),
  ];
}

/**
 * Size is the reach from the crown top to the body. The centre is on the
 * pair's axis at about mid-height between them (source y=158). The beak tip
 * is at local x=0. The default is the left neck. The two open contour ends
 * continue into the body's ink.
 */
export const craneFacingNeck = definePart<FacingNeckOptions>({
  id: "crane-facing-neck",
  name: { en: "Facing crane head and neck", ja: "向かい鶴の頭と首" },
  description: {
    en: "Even black curves border a white neck and continue into the body, with a filled pointed beak and a small ringed eye.",
    ja: "首の両側を同じ太さの黒い弧で引き、胴につなぎます。先のとがったくちばしを黒く塗り、小さな輪の目を置きます。",
  },
  families: ["tsuru"],
  sources: [{ frame: 22, page: "R", row: 1, col: 2, label: "向ひ鶴" }],
  stock: true,
  sampleSize: 139,
  sampleOptions: { motif: "crane" },
  build(c, at, turn, size, { motif, keyline, mirror, paper = PAPER, contourWidth = 5 / reach * size }) {
    if (!Number.isFinite(contourWidth) || contourWidth <= 0) throw new Error("crane-facing-neck: contour width must be positive and finite");
    const line = paper / size;
    const edge = contourWidth / size;
    if (line >= eyeRadius) throw new Error("crane-facing-neck: paper width must fit the eye");
    const shell = carve([openContour(edge), beak], []);
    const expression = carve([band(cheek, line), disc(cheekStart, line / 2), disc(cheekEnd, line / 2)], []);
    const ring = [disc(eye, eyeRadius), disc(eye, eyeRadius - line), disc(eye, 1.5 / reach)];

    fillPart(c, motif, [...shell, ...expression, ...ring], { at, turn, k: size, mirror }, keyline);
  },
});

export default craneFacingNeck;
