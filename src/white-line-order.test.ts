import { describe, expect, it } from "vitest";

import { lateWhiteLines, orderFills } from "../scripts/construct/white-order";
import { CREST_IDS } from "./data/ids.data";
import { STEP_LOADERS } from "./data/loaders.data";
import { fullBuilt } from "./render";
import type { Shape, Step } from "./render";

const fill: Step = { op: "draw", part: "test", shapes: [0] };
const rule: Step = { op: "white", shape: 1, line: 0 };
const strip: Shape = { part: "test", group: 1, kind: "fill", d: "", white: [["M10 10h20", 2]] };
const square = (d: string, rule?: "evenodd"): Shape => ({ part: "test", group: 0, kind: "fill", d, rule });

it("waits for the full strip, including crossings away from its centre", () => {
  const offCentre = square("M15 10.2h5v2h-5z");
  expect(lateWhiteLines([offCentre, strip], [fill, rule])).toEqual(new Map([[0, 1]]));
  expect(orderFills([offCentre, strip], [fill, rule])).toEqual([rule, fill]);
  expect(lateWhiteLines([offCentre, strip], [rule, fill]).size).toBe(0);
});

it("allows a fill at the strip's edge or around a hole that contains the strip", () => {
  const beside = square("M10 11h20v2h-20z");
  const around = square("M0 0h40v20h-40zM9 8h22v4h-22z", "evenodd");
  for (const shape of [beside, around]) expect(lateWhiteLines([shape, strip], [fill, rule]).size).toBe(0);
});

it("leaves a waiting turn's outlines where they were, clockwise, and keeps the relative order of fills", () => {
  const turn: Step = { op: "turn", shapes: [0, 3] };
  const next: Step = { op: "draw", part: "test", shapes: [2] };
  const shapes = [{ ...square("M15 8h5v4h-5z"), turn: -90 }, strip, square("M40 40h5v5h-5z"), { ...square("M60 60h5v5h-5z"), turn: 90 }];
  expect(orderFills(shapes, [turn, next, rule])).toEqual([
    { op: "turn", shapes: [3], outlineOnly: true },
    { op: "turn", shapes: [0], outlineOnly: true },
    rule,
    { op: "draw", part: "test", shapes: [3] },
    { op: "draw", part: "test", shapes: [0] },
    next,
  ]);
});

describe("white lines before crossing fills", () => {
  for (const id of CREST_IDS) {
    it(`${id} rules white-line edges before any fill across the strip in either build`, async () => {
      const { default: construction } = await STEP_LOADERS[id]();
      for (const [mode, built] of [["quick", construction], ["full", fullBuilt(construction)]] as const) {
        const late = [...lateWhiteLines(built.shapes, built.steps)];
        expect(late, `${mode} build (fill step, later ruling step)`).toEqual([]);
      }
    });
  }
});
