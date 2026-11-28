import { bowedArc, carve, seg, thickArc } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

// The rise, top, body edge and cut stations come from 22 R1 C3 鶴びし,
// measured in the 307-pixel span of the labelled cell. Rise and side
// stations are fractions of the span. Body stations and bows use pixels.
const rise = .452;
const bookSpan = 307;
const bookPaper = 4.6;
const point = ([x, y]: V): V => [(x - 159) / bookSpan, (160 - y) / bookSpan];
const onSide = (station: number): V => [station / 2, rise * (1 - station)];

const top = onSide(.267);
// The field ends where these bands meet the lozenge border near its point.
const tip = onSide(.926);
const base = point([301, 156.5]);
const bodyEdge: V[] = [[204, 128], [196, 110], [188, 93], [187, 77], [186, 63]];
const outline: Region = [
  seg(top, tip),
  seg(tip, base),
  bowedArc(base, point(bodyEdge[0]), -5.3 / bookSpan),
  ...bodyEdge.slice(0, -1).map((from, i) => bowedArc(point(from), point(bodyEdge[i + 1]), 1.5 / bookSpan)),
  seg(point(bodyEdge[bodyEdge.length - 1]), top),
];

// The six cuts belong to the outer wing. The apex finger feathers, the
// lozenge's ruled border and the heavy lower arc belong to the assembly.
const stations: readonly (readonly [body: V, side: number, bow: number, tipExtension?: number])[] = [
  [[188, 71], .366, 1.1], [[191, 79], .435, 1.3], [[197, 86], .536, 1.9],
  [[202, 99], .630, 3.5], [[208, 110], .763, 6.4, .24], [[214, 120], .903, 6.1],
];

function featherCuts(paper: number): Region[] {
  return stations.map(([body, side, bow, tipExtension = .16]) => {
    const cut = bowedArc(point(body), onSide(side), bow / bookSpan);
    if (cut.t !== "A") throw new Error("crane-wing-diamond: a feather division needs a compass arc");
    const sweep = cut.a1 - cut.a0;

    // Extend each cut beyond both carving edges. The penultimate tip runs
    // farther so its end clears the next cut at the outer edge.
    return thickArc(cut.c, cut.r, paper, cut.a0 - .30 * sweep, cut.a1 + tipExtension * sweep);
  });
}

interface CornerOptions extends PartOptions {
  /** Reflect to the upper left corner before applying the turn. */
  mirror?: boolean;
}

/**
 * Centre and size refer to the whole lozenge. The unmirrored wing fills its
 * upper right corner. Paper is in crest units and defaults to the width of
 * the printed gaps, 4.6 pixels in the 307-pixel span of 鶴びし.
 */
export const craneWingDiamond = definePart<CornerOptions>({
  id: "crane-wing-diamond",
  name: { en: "Crane wing at a lozenge corner", ja: "菱の角に収めた鶴の翼" },
  description: {
    en: "Six bowed paper gaps divide the wing field, with ink and paper close in width toward the corner.",
    ja: "翼に弧を描くすき間を六本入れ、角の近くまで羽とすき間の幅をおおむねそろえます。",
  },
  families: ["tsuru"],
  sources: [{ frame: 22, page: "R", row: 1, col: 3, label: "鶴びし" }],
  stock: true,
  sampleSize: 163,
  sampleOptions: { motif: "crane" },
  build(c, at, turn, size, { motif, keyline, mirror, paper = size * bookPaper / bookSpan }) {
    fillPart(c, motif, carve([outline], featherCuts(paper / size)), { at, turn, k: size, mirror }, keyline);
  },
});

export default craneWingDiamond;
