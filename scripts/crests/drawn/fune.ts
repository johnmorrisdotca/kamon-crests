import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, reversedRun, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

// Measurements of the mast, deck and hull from the cell in frame 32.
const at = ([x, y]: V): V => [x - 193, 155 - y];
const line = (a: V, b: V): Piece => seg(at(a), at(b));
const curve = (a: V, mid: V, b: V): Piece => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const rise = (dy * (mid[0] - a[0]) - dx * (mid[1] - a[1])) / Math.hypot(dx, dy);

  return bowedArc(at(a), at(b), rise);
};
const band = (edge: Piece, width: number): Region => edge.t === "L"
  ? thickSeg(edge.a, edge.b, width)
  : thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1));
const balanced = (half: Region): Region => [...half, ...reversedRun(half.map(mirrored))];

export function funeBuild(c: Builder): void {
  c.precision(3);
  const place = { k: 0.60 };
  const hull = balanced([
    curve([193, 191], [111, 179], [40, 142]),
    curve([40, 142], [60, 194], [102, 241]),
    curve([102, 241], [148, 256], [193, 259]),
  ]);
  const seam = [
    curve([193, 248], [149, 245], [108, 233]),
    curve([108, 233], [73, 196], [53, 161]),
  ];
  const seamCuts = seam.flatMap((edge) => [band(edge, 4), band(mirrored(edge), 4)]);
  const seamJoins = ([[193, 248], [108, 233], [53, 161]] as V[]).flatMap(([x, y]) => [
    disc(at([x, y]), 2), disc(at([386 - x, y]), 2),
  ]);
  const stitches: [V, V][] = [
    [[64, 169], [72, 173]],
    [[82, 177], [91, 181]],
    [[106, 190], [116, 194]],
    [[132, 199], [143, 202]],
    [[154, 206], [165, 207]],
    [[177, 209], [187, 210]],
  ];
  const stitchCuts = stitches.flatMap(([a, b]) => {
    const strip = band(line(a, b), 4);

    return [strip, strip.map(mirrored)];
  });
  const stays = [
    curve([193, 68], [173, 109], [146, 140]),
    curve([146, 140], [117, 156], [88, 172]),
  ];
  layerParts(c, () => {
    fillPart(c, "ship", [band(line([193, 50], [193, 193]), 5)], place);
    fillPart(c, "ship", [band(line([174, 51], [212, 51]), 4)], place);
    for (const edge of stays) {
      fillPart(c, "ship", [band(edge, 4.5)], place);
      fillPart(c, "ship", [band(mirrored(edge), 4.5)], place);
    }
    fillPart(c, "ship", [disc(at([146, 140]), 2.25), disc(at([240, 140]), 2.25)], place);
    fillPart(c, "ship", carve([hull], [...seamCuts, ...seamJoins, ...stitchCuts]), place);
  }, true);
}
