import { arcA, carve, disc, seg, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

const pitch = .2;
const rowCounts = [5, 4, 4, 2, 1];
const centres = rowCounts.map((count, row) =>
  Array.from({ length: count }, (_, i): V => {
    const x = (i - (count - 1) / 2) * pitch;
    const lift = 1 - Math.sqrt(1 - x * x);

    return [x, .254 - row * .142 + lift];
  }),
);

/** Two semicircles meet the ruled sides at their tangents. */
function scale(at: V, radius: number): Region {
  const [x, y] = at;
  const crown: V = [x, y + .052];
  const left: V = [x - radius, y];
  const right: V = [x + radius, y];
  const upperLeft: V = [left[0], crown[1]];
  const upperRight: V = [right[0], crown[1]];

  return [arcA(crown, radius, Math.PI, 0), seg(upperRight, right), arcA(at, radius, 0, -Math.PI), seg(left, upperLeft)];
}

function ink(paper: number): Region[] {
  if (paper >= .048) throw new Error("crane-breast: paper is too wide for the breast scales");
  const radius = (pitch - paper) / 2;

  return centres.flatMap((row, i) => {
    const scales = row.map((at) => scale(at, radius));
    const margins = (centres[i - 1] ?? []).map((at) => scale(at, radius + paper));
    const marks = row.flatMap(([x, y]) => {
      const top: V = [x, y + .014];
      const bottom: V = [x, y - .052];

      return [thickSeg(top, bottom, paper), disc(top, paper / 2), disc(bottom, paper / 2)];
    });

    return carve(scales, [...margins, ...marks]);
  });
}

/** The width of five feather pitches gives the size. */
export const craneBreast = definePart<PartOptions>({
  id: "crane-breast",
  name: { en: "Crane breast scales", ja: "鶴の胸の羽" },
  description: {
    en: "Rows of overlapping round feathers narrow toward the foot, with a short cut in each feather.",
    ja: "丸い羽を重ねて下へ細く並べ、一枚ずつ短いすき間を入れます。",
  },
  families: ["tsuru"],
  sources: [
    { frame: 21, page: "L", row: 3, col: 4, label: "鶴の丸" },
    { frame: 22, page: "R", row: 3, col: 1, label: "舞鶴" },
  ],
  stock: true,
  sampleSize: 142,
  sampleOptions: { motif: "crane" },
  build(c, at, turn, size, { motif, keyline, paper = PAPER }) {
    fillPart(c, motif, ink(paper / size), { at, turn, k: size }, keyline);
  },
});

export default craneBreast;
