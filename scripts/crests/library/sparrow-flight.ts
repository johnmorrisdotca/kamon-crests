import { DEG, arcA, bowedArc, carve, carveWhere, disc, inside, onCircle, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface FlightOptions extends PartOptions {
  mirror?: boolean;
}

type Station = readonly [x: number, y: number, bow: number];
const span = 43;
const fromCell = (x: number, y: number): V => [(x - 48) / span, (68 - y) / span];

// The rounded brow and breast enclose the beak; three short rounded steps finish the tail.
const stations: readonly Station[] = [
  [70, 69.5, -.25], [65.4, 67.6, -.9], [61.2, 63.7, -.75], [55.7, 63.6, .33], [51.3, 65, .68],
  [40, 61.2, -.55], [34.7, 55.7, -.4], [32.25, 51.55, -.91], [30.55, 52.15, -.53],
  [31.75, 56.65, .27], [29.7, 55.15, -.72], [28.85, 56.9, -.35],
  [30.05, 59.25, .19], [27.55, 58.35, -.8], [26.75, 60.05, -.43], [29.3, 63.4, .75],
  [36.3, 67.7, .63], [44.5, 70.8, .63], [52.5, 76.4, .83],
  [60.8, 76.1, .75], [65.6, 72.5, .6],
];
function traced(marks: readonly Station[], grid: (x: number, y: number) => V, scale = 1): Region {
  return marks.map(([x, y, bow], index) => {
    const [toX, toY] = marks[(index + 1) % marks.length];
    return bowedArc(grid(x, y), grid(toX, toY), bow * scale);
  });
}
const profile = traced(stations, fromCell, 1 / span);

// Equal twelve-degree quills stop below the rounded, swept outer edge.
const fan = traced([
  [0, 0, .04], [-.235, .37, .035], [-.247, .62, .055],
  [-.088, .866, .045], [.151, .989, .03], [.221, .846, .028],
  [.221, .48, .022], [.142, .187, -.007],
], (x, y) => [x, y]);
const hub: V = [.052, .136];
const ends = [.63, .784, .746, .55];

function wing(paper: number): Region[] {
  const grooves = ends.map((length, index) => {
    const angle = (76 + 12 * index) * DEG;
    return thickSeg(onCircle(hub, .26, angle), onCircle(hub, length, angle), paper);
  });
  return carve([fan], grooves);
}

function cheek(paper: number): Region {
  const arc = bowedArc(fromCell(56, 72), fromCell(61, 72.5), -.8 / span);
  if (arc.t !== "A") throw new Error("sparrow-flight: the cheek must be an arc");
  return thickArc(arc.c, arc.r, paper, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1));
}

/** Size is the horizontal reach from the back of the tail to the tip of the beak. */
export const sparrowFlight = definePart<FlightOptions>({
  id: "sparrow-flight",
  name: { en: "Sparrow in side flight", ja: "横向きの飛び雀" },
  description: {
    en: "A rounded sparrow head and a stepped tail lie across two wings, each broken into five evenly spread feathers.",
    ja: "丸い頭と丸い段をつけた尾を持つ雀の体に、羽を五枚ずつ等間隔に開いた翼二つを添えます。",
  },
  families: ["suzume", "sasa"],
  sources: [
    { frame: 38, page: "R", row: 2, col: 3, label: "吉田ささ" },
    { frame: 45, page: "L", row: 1, col: 2, label: "ふくらすずめ" },
  ],
  stock: true,
  sampleSize: 123,
  sampleOptions: { motif: "sparrow" },
  build(c, at, turn, size, { motif, mirror, paper = PAPER, keyline }) {
    const root = fromCell(54, 69);
    const reach = 25.5 / span;
    const wings = wing(paper / (size * reach));
    const front = carve([profile], [disc(fromCell(61.8, 67.1), 1.12 / span), cheek(paper / size)]);
    // The five sectors are equally ruled, as on the published puffed sparrow. Its profile is different.
    // Keep the wing regions in the common body frame so the same placement mirrors the whole bird.
    const inBody = (tilt: number, loop: Region): Region => loop.map((piece) => {
      const shift = ([x, y]: V): V => {
        const angle = tilt * DEG;
        return [root[0] + reach * (x * Math.cos(angle) + y * Math.sin(angle)),
          root[1] + reach * (-x * Math.sin(angle) + y * Math.cos(angle))];
      };
      return piece.t === "L"
        ? seg(shift(piece.a), shift(piece.b))
        : arcA(shift(piece.c), reach * piece.r, piece.a0 - tilt * DEG, piece.a1 - tilt * DEG);
    });
    const pieces = [...[8, 172].map((tilt) => wings.map((loop) => inBody(tilt, loop))), front];
    const silhouette = carveWhere(pieces.flat(2), (point) =>
      pieces.some((ink) => ink.filter((loop) => inside(loop, point)).length % 2 === 1),
    );
    fillPart(c, motif, silhouette, { k: size, at, turn, mirror }, keyline);
  },
});

export default sparrowFlight;
