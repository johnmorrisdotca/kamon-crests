import { describe, expect, it } from "vitest";

import { carve, seg, thickArc, thickSeg, toPath } from "../scripts/construct/compass";
import { make } from "../scripts/construct/make";
import { piecesOf, tagsOf } from "../scripts/test-helpers";
import { animatedSvg, fullBuilt, stepSvg } from "./animate";
import { CREST_IDS } from "./data/ids.data";
import { STEP_LOADERS } from "./data/loaders.data";
import { whiteEdges } from "./render";

// A white line is never inked: the pen rules its two edges, thin, and the strip between them stays paper.
const pen = (width: number): string => String(Math.round(Math.min(0.5, width / 3) * 1000) / 1000);
type Piece = ReturnType<typeof piecesOf>[number];
/** How far a point stands from a straight run or a compass arc, measured to the run itself and no further than its ends. */
const awayFrom = (p: [number, number], piece: Piece): number => {
  const [[ax, ay], [bx, by]] = [piece.a, piece.b];
  const [dx, dy] = [bx - ax, by - ay];
  const side = (q: readonly number[]): number => dx * (q[1] - ay) - dy * (q[0] - ax);
  const bend = piece.t === "A" ? side(piece.mid) : 0;
  if (piece.t === "A" && Math.abs(bend) > 1e-9) {
    const [mx, my] = piece.mid;
    const d = 2 * (ax * (my - by) + mx * (by - ay) + bx * (ay - my));
    const cx = ((ax * ax + ay * ay) * (my - by) + (mx * mx + my * my) * (by - ay) + (bx * bx + by * by) * (ay - my)) / d;
    const cy = ((ax * ax + ay * ay) * (bx - mx) + (mx * mx + my * my) * (ax - bx) + (bx * bx + by * by) * (mx - ax)) / d;
    const [round, reach] = [Math.hypot(ax - cx, ay - cy), Math.hypot(p[0] - cx, p[1] - cy)];
    // The nearest point of the whole circle is on the arc when it lies on the arc's side of the chord.
    if (side([cx + ((p[0] - cx) * round) / reach, cy + ((p[1] - cy) * round) / reach]) * bend >= 0) return Math.abs(reach - round);

    return Math.min(Math.hypot(p[0] - ax, p[1] - ay), Math.hypot(p[0] - bx, p[1] - by));
  }
  const along = Math.min(1, Math.max(0, ((p[0] - ax) * dx + (p[1] - ay) * dy) / (dx * dx + dy * dy)));

  return Math.hypot(p[0] - ax - along * dx, p[1] - ay - along * dy);
};
/** The middle of a run: where an edge stands exactly half the line's width from the run it is the edge of. */
const middleOf = (piece: Piece): [number, number] => piece.t === "A" ? [piece.mid[0], piece.mid[1]] : [(piece.a[0] + piece.b[0]) / 2, (piece.a[1] + piece.b[1]) / 2];

it("carries the centre and width of a straight and curved cut through clipping, mirroring and scale", () => {
  const outer = [seg([-40, -40], [40, -40]), seg([40, -40], [40, 40]), seg([40, 40], [-40, 40]), seg([-40, 40], [-40, -40])];
  const slit = thickSeg([-50, -20], [20, -20], 4);
  const curved = thickArc([0, 0], 20, 2, 0, Math.PI / 2);
  const construction = make({ build(builder) {
    builder.zoom(0.5);
    builder.fill("test", toPath(carve([outer], [slit, curved]), { k: 1, mirror: true }));
    builder.fill("test", toPath([thickSeg([0, -55], [20, -55], 4)], { k: 1 }));
  } });
  const [cut, solid] = construction.shapes;
  expect(cut.white).toHaveLength(2);
  const [straight, arc] = cut.white!.slice().sort(([a], [b]) => +a.includes("a") - +b.includes("a"));
  expect(straight[1]).toBe(2);
  expect(piecesOf(straight[0])).toEqual([{ t: "L", a: [120, 110], b: [90, 110] }]);
  expect(arc[1]).toBe(1);
  expect(piecesOf(arc[0])).toEqual([expect.objectContaining({ t: "A", a: [90, 100], b: [100, 90], r: 10 })]);
  expect(piecesOf(cut.outline!).every((piece) => piece.t === "L" && ![109, 110, 111].includes(piece.a[1]) || piece.t === "L" && piece.a[0] === piece.b[0])).toBe(true);
  expect(solid.outline).toBeUndefined();
  expect(solid.white).toBeUndefined();
  const held = construction.steps.findIndex((step) => step.op === "white" && step.line === cut.white!.indexOf(arc));
  const frame = tagsOf(stepSvg(construction, held, { guides: false }));
  expect(frame.some((tag) => tag.attributes.d === whiteEdges(arc[0], 1) && tag.attributes["stroke-width"] === pen(1))).toBe(true);
  // The line down the middle of the strip is never drawn.
  expect(frame.some((tag) => tag.attributes.d === arc[0])).toBe(false);
});

it("gives a white line its two edges, each half its width from the middle on its own side", () => {
  expect(whiteEdges("M100 34v15", 2.4)).toBe("M98.8 34l0 15m2.4 -15l0 15");
  expect(whiteEdges("M90 100a10 10 0 0 1 10-10", 1)).toBe("M90.5 100a9.5 9.5 0 0 1 9.5 -9.5m-10.5 9.5a10.5 10.5 0 0 1 10.5 -10.5");
  // Two runs: both edges of the first, then both of the second.
  expect(piecesOf(whiteEdges("M10 10h20m10 0v20", 2))).toEqual([
    { t: "L", a: [10, 11], b: [30, 11] },
    { t: "L", a: [10, 9], b: [30, 9] },
    { t: "L", a: [39, 10], b: [39, 30] },
    { t: "L", a: [41, 10], b: [41, 30] },
  ]);
});

const constructions = await Promise.all(CREST_IDS.map(async (id) => [id, (await STEP_LOADERS[id]()).default] as const));

describe("white lines", () => {
  for (const [id, construction] of constructions) {
    it(`${id} rules the two edges of each white line, never the strip between them, and omits them from the outline`, () => {
      const expected = construction.shapes.flatMap((shape, i) => (shape.white ?? []).map(([d, w], j) => [`${i}-${j}`, whiteEdges(d, w), pen(w)]));
      // No ink where the crest is white: each edge stands half the line's width from its middle, and nothing is ruled down the middle.
      for (const shape of construction.shapes) {
        for (const [d, w] of shape.white ?? []) {
          const middle = piecesOf(d);
          const edges = piecesOf(whiteEdges(d, w));
          expect(edges.length).toBeGreaterThanOrEqual(middle.length);
          // A scrap a tenth long is left where another part crosses the line: too short to be read back as a run.
          for (const edge of edges.filter((piece) => Math.hypot(piece.b[0] - piece.a[0], piece.b[1] - piece.a[1]) >= 0.1)) expect(Math.abs(Math.min(...middle.map((piece) => awayFrom(middleOf(edge), piece))) - w / 2)).toBeLessThan(0.02);
        }
      }
      // Held at its last white line, and as line art, a still frame shows no stroke of a white line's own width: edges only.
      const last = construction.steps.map((step) => step.op).lastIndexOf("white");
      if (last >= 0) {
        const lines = new Set(construction.shapes.flatMap((shape) => (shape.white ?? []).map(([d]) => d)));
        for (const frame of [stepSvg(construction, last, { guides: false }), stepSvg(construction, construction.steps.length - 1, { guides: false, fill: false })]) {
          for (const { attributes } of tagsOf(frame)) {
            expect(lines.has(attributes.d)).toBe(false);
            if (attributes.fill === "none" && attributes["stroke-width"] !== undefined) expect(Number(attributes["stroke-width"])).toBeLessThanOrEqual(1.3);
          }
        }
      }
      for (const built of new Set([construction, fullBuilt(construction)])) {
        const steps = built.steps.flatMap((step) => step.op === "white" ? [`${step.shape}-${step.line}`] : []);
        expect(steps.sort()).toEqual(expected.map(([key]) => key).sort());
      }
      if (expected.length === 0 && !construction.shapes.some((shape) => shape.outline !== undefined)) return;
      const tags = tagsOf(animatedSvg(construction, { id: "t", guides: false, compassArm: false }));
      const strokes = tags.flatMap(({ attributes }) => {
        const key = /^t-b(\d+-\d+) t-b$/.exec(attributes.class ?? "")?.[1];

        return key === undefined ? [] : [[key, attributes.d, attributes["stroke-width"]]];
      });
      expect(strokes.sort()).toEqual(expected.sort());
      construction.shapes.forEach((shape, i) => {
        if (shape.outline === undefined) return;
        expect(tags.find(({ attributes }) => attributes.class === `t-s${i} t-v`)?.attributes.d).toBe(shape.d);
        const outline = tags.flatMap(({ attributes }) => (new RegExp(`^t-o${i}-\\d+ t-b$`).test(attributes.class ?? "") ? piecesOf(attributes.d) : []));
        const edges = piecesOf(shape.outline);
        expect(outline).toHaveLength(edges.length);
        outline.forEach((edge, n) => {
          expect(edge.t).toBe(edges[n].t);
          // The player writes each subpath's absolute start to three decimal places and the rest relative to it, so the rounding adds up along a long subpath.
          for (const point of ["a", "b"] as const) for (const axis of [0, 1]) expect(Math.abs(edge[point][axis] - edges[n][point][axis])).toBeLessThan(0.005);
        });
      });
    });
  }
});
