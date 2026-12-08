import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carveWhere, disc, inside, lineCircle, nearest, pieceEnd, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

// むすびのし, frame 26 R r1c4. Stations are full-resolution cell pixels, with the origin moved to the middle of the round.
const point = ([x, y]: V): V => [x - 174, 181 - y];
const line = (a: V, b: V): Piece => seg(point(a), point(b));
const arc = (a: V, b: V, rise: number): Piece => bowedArc(point(a), point(b), rise);
const inkEdge = 151;
const gap = 3.6;

function parting(edges: Piece[]): Region[] {
  return edges.flatMap((edge, i) => [
    edge.t === "A" ? thickArc(edge.c, edge.r, gap, edge.a0, edge.a1) : thickSeg(edge.a, edge.b, gap),
    ...(i < edges.length - 1 ? [disc(pieceEnd(edge), gap / 2)] : []),
  ]);
}

export function musubiNoshiBuild(c: Builder): void {
  // The points and return folds interrupt the course above the knot.
  const upperLeft = [
    line([178, 29], [157, 55]), arc([157, 55], [96, 80], -1.8),
    arc([96, 80], [36, 182], -18), arc([36, 182], [67, 262], -9),
  ];
  const upperRight = [
    line([178, 29], [201, 56]), arc([201, 56], [263, 83], 2.2),
    arc([263, 83], [309, 178], 13), arc([309, 178], [294, 246], 6),
  ];
  const shoulder = upperLeft[2];
  if (shoulder.t !== "A") throw new Error("The shoulder follows a circle.");
  const flapTip = point([98, 85]);
  const flapRoot = nearest(lineCircle(flapTip, point([56, 125]), shoulder.c, shoulder.r), point([56, 125]));
  const folds = [
    [arc([79, 251], [97, 115], 33), arc([97, 115], [143, 85], 2.4), line([143, 85], [166, 102]), arc([166, 102], [80, 173], -13), arc([80, 173], [88, 235], -4)],
    [arc([286, 231], [250, 106], -21), arc([250, 106], [208, 85], -1.5), line([208, 85], [183, 100]), arc([183, 100], [248, 149], 11), arc([248, 149], [268, 223], 6)],
    [seg(flapRoot, flapTip), line([98, 85], [124, 96])],
    [line([84, 108], [98, 114])],
    [line([222, 93], [250, 82]), arc([250, 82], [292, 117], 6)],
    [line([127, 123], [145, 134]), line([145, 134], [198, 107])],
    [line([158, 111], [202, 136]), line([202, 136], [218, 119])],
    [arc([89, 231], [119, 161], 12), line([119, 161], [143, 145]), line([143, 145], [169, 170])],
    [arc([104, 225], [134, 170], 6), line([134, 170], [119, 161])],
    [line([213, 141], [191, 167]), line([191, 167], [208, 178]), line([208, 178], [226, 153]), arc([226, 153], [267, 220], 10)],
    [arc([220, 172], [250, 217], 5), arc([250, 217], [244, 255], 4)],
    [line([116, 226], [131, 195]), line([131, 195], [162, 213])],
    [arc([214, 193], [188, 216], 4), line([188, 216], [204, 227]), line([204, 227], [230, 201]), arc([230, 201], [234, 260], 6)],
  ];

  // Three equally wide courses in each wrap, laid over the lines of the round.
  const wraps = [
    { edge: arc([110, 243], [45, 302], 2.5), width: 31 },
    { edge: arc([247, 235], [325, 285], 4), width: 29 },
  ];
  const cover: Region[] = [];
  const ribbon: Region[] = [];
  for (const { edge, width } of wraps) {
    if (edge.t !== "A") throw new Error("The wraps follow circles.");
    const cap = Math.sign(edge.a1 - edge.a0) * gap / edge.r;
    cover.push(thickArc(edge.c, edge.r, width + gap, edge.a0 - cap, edge.a1));
    for (const lane of [-1, 0, 1]) {
      ribbon.push(thickArc(edge.c, edge.r + lane * width / 3, width / 3 - gap, edge.a0, edge.a1));
    }
  }

  const foot = [
    [arc([99, 268], [269, 262], -26)],
    [arc([90, 280], [283, 272], -31)],
    [arc([80, 287], [294, 282], -35)],
  ];
  const lowFold = [arc([152, 274], [131, 220], 14), line([131, 220], [153, 228])];
  const lowEdge = [arc([105, 246], [254, 243], -30)];
  const innerRight = [arc([221, 215], [220, 265], 6)];
  const cuts = [upperLeft, upperRight, ...folds, ...foot, lowFold, lowEdge, innerRight].flatMap(parting);
  const outside = disc([0, 0], inkEdge);
  const ink = carveWhere(
    [outside, ...cuts, ...cover, ...ribbon].flat(),
    (p) => inside(outside, p) && (ribbon.some((region) => inside(region, p))
      || !cover.some((region) => inside(region, p)) && !cuts.some((region) => inside(region, p))),
  );
  c.precision(3);
  c.guideCircle(C0, R);
  layerParts(c, () => fillPart(c, "noshi", ink, { k: R / inkEdge }), true);
}
