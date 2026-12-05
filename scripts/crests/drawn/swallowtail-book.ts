import type { Builder } from "../../construct/builder.ts";
import {
  DEG, arcA, bowedArc, carve, disc, pieceEnd, pieceStart, thickSeg,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

type MarkPoint = readonly [x: number, y: number];
export type Mark = readonly [x: number, y: number, bow: number];
export type Stroke = readonly [from: MarkPoint, to: MarkPoint, bow: number];
/** An eye: a white round with a black pupil. With a `turn`, two white arcs lie under it, turned that many degrees. */
export type Eye = readonly [centre: MarkPoint, radius: number, inner: number, turn?: number];
export type Stem = readonly [stroke: Stroke, ink: number];
export type Curl = readonly [centre: MarkPoint, radius: number, start: number, end: number, ink: number];

interface Wing {
  marks: readonly Mark[];
  cuts: readonly Stroke[];
  eyes?: readonly Eye[];
}

export interface SwallowtailCell {
  centre: MarkPoint;
  radius: number;
  wings: readonly Wing[];
  stems: readonly Stem[];
  curls: readonly Curl[];
  legs: readonly (readonly Mark[])[];
  legCuts: readonly Stroke[];
  head: readonly Mark[];
  headCuts: readonly Stroke[];
  headEye: Eye;
}

function band(piece: Piece, width: number): Region {
  if (piece.t === "L") return thickSeg(piece.a, piece.b, width);
  const { c, r, a0, a1 } = piece;
  const half = width / 2;
  const cap = Math.sign(a1 - a0) * Math.PI;
  return [
    arcA(c, r + half, a0, a1), arcA(pieceEnd(piece), half, a1, a1 + cap),
    arcA(c, r - half, a1, a0), arcA(pieceStart(piece), half, a0 + Math.PI, a0 + Math.PI + cap),
  ];
}

/** Compose the wings and head from the measurements of one labelled cell. */
export function drawSwallowtail(c: Builder, cell: SwallowtailCell, innerRim?: number): void {
  const motif = "butterfly";
  const unit = R / cell.radius;
  const placing = { k: 1 };
  const at = ([x, y]: MarkPoint): V => [(x - cell.centre[0]) * unit, (cell.centre[1] - y) * unit];
  const outline = (marks: readonly Mark[]): Region => marks.map(([x, y, bow], i) => {
    const [nx, ny] = marks[(i + 1) % marks.length];
    return bowedArc(at([x, y]), at([nx, ny]), bow * unit);
  });
  const stroke = ([from, to, bow]: Stroke, width: number = PAPER): Region => band(bowedArc(at(from), at(to), bow * unit), width);
  const stitch = (strokes: readonly Stroke[]): Region[] => strokes.map((one) => stroke(one));
  const pupil = ([centre, , inner]: Eye): Region => disc(at(centre), inner * unit);
  const eyeMarks = ([centre, radius, , turn]: Eye): Region[] => {
    const spot = at(centre);
    if (turn === undefined) return [disc(spot, radius * unit)];
    const angle = turn * DEG;
    return [
      disc(spot, radius * unit),
      band(arcA(spot, (radius + 5) * unit, -130 * DEG + angle, -52 * DEG + angle), PAPER),
      band(arcA(spot, (radius + 10) * unit, -120 * DEG + angle, -65 * DEG + angle), PAPER),
    ];
  };
  const feelers = [
    ...cell.stems.map(([marks, ink]) => stroke(marks, ink)),
    ...cell.curls.map(([centre, radius, start, end, ink]) => band(arcA(at(centre), radius * unit, start * DEG, end * DEG), ink)),
  ];
  // Where a wing or leg reaches the ring, the sheet keeps one paper line clear of it.
  const rimPaper = innerRim === undefined ? [] : [[...disc([0, 0], R * 2), ...disc([0, 0], innerRim - PAPER)]];
  c.precision(3);
  c.group(() => layerParts(c, () => {
    fillPart(c, motif, carve(feelers, rimPaper), placing);
    for (const { marks, cuts, eyes = [] } of cell.wings) {
      const feathers = carve([outline(marks)], [...stitch(cuts), ...eyes.flatMap(eyeMarks), ...rimPaper]);
      fillPart(c, motif, [...feathers, ...eyes.map(pupil)], placing, PAPER);
    }
    fillPart(c, motif, carve(cell.legs.map(outline), [...stitch(cell.legCuts), ...rimPaper]), placing, PAPER);
    const face = carve([outline(cell.head)], [disc(at(cell.headEye[0]), cell.headEye[1] * unit), ...stitch(cell.headCuts), ...rimPaper]);
    fillPart(c, motif, [...face, pupil(cell.headEye)], placing, PAPER);
  }));
}
