import { describe, expect, it } from "vitest";

import { carve, seg, thickArc, thickSeg, toPath } from "../scripts/construct/compass";
import { make } from "../scripts/construct/make";
import { piecesOf, tagsOf } from "../scripts/test-helpers";
import { animatedSvg, fullBuilt, stepSvg } from "./animate";
import { CREST_IDS } from "./data/ids.data";
import { STEP_LOADERS } from "./data/loaders.data";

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
  expect(tagsOf(stepSvg(construction, held, { guides: false })).some((tag) => tag.attributes.d === arc[0] && tag.attributes["stroke-width"] === "1")).toBe(true);
});

const constructions = await Promise.all(CREST_IDS.map(async (id) => [id, (await STEP_LOADERS[id]()).default] as const));

describe("white lines", () => {
  for (const [id, construction] of constructions) {
    it(`${id} rules each white line once on its centreline and omits its edges from the outline`, () => {
      const expected = construction.shapes.flatMap((shape, i) => (shape.white ?? []).map(([d, w], j) => [`${i}-${j}`, d, String(w)]));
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
