// かさね三ッふんどう, frame 32 L r3c4. Three scale weights set a third of a turn apart, each lying over the next one round.
import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, pieceEnd, rotated, thickArc, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const BODY = 50;
const OUT = 42;
const NOTCH = 15;
const GAP = 1.65;
const centre: V = [0, OUT];

export function kasaneMitsuFundoBuild(c: Builder): void {
  c.guideCircle(C0, R);
  // One weight: a disc with a round notch at each end. Its inner notch sits on the middle of the crest, where the three weights' notches fall together.
  const body = carve([disc(centre, BODY)], [disc([0, 0], NOTCH), disc([0, 2 * OUT], NOTCH)]);
  // The weight that lies over this one, and the white line along its round edge.
  const over = body.map((loop) => loop.map((piece) => rotated(piece, -120 * DEG)));
  const clearance = over.flatMap((loop) => loop.flatMap((edge) => (edge.t === "A" && edge.r === BODY
    ? [thickArc(edge.c, edge.r, 2 * GAP, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1)), disc(pieceEnd(edge), GAP)]
    : [])));
  const ink = carve(body, [...over, ...clearance]);
  for (const turn of [0, 120, 240]) c.fill("weight", toPath(ink, { k: 1, turn }), "evenodd");
}
