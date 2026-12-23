// With the guides off, nothing is played that is not seen: the first ink begins at once, the last ends the drawing, and the
// step numbers count only the steps that ink.
import { describe, expect, it } from "vitest";

import { animatedSvg, durationOf, sameStep, stepAt, stepTimes, withoutGuides } from "./animate.js";
import type { Construction, Step } from "./animate.js";
import { reguide } from "./element-controls.js";
import type { Host } from "./element-controls.js";
import * as tools from "./animate.js";
import { crestSteps } from "./load.js";

const HIDDEN: Step["op"][] = ["centres", "mark", "guide", "fade"];
const of = async (id: string): Promise<Construction> => (await crestSteps(id))!;

describe("the guides off", () => {
  it.each(["maru-ni-juji", "mitsu-icho", "maru-ni-mitsuba-aoi"])("%s: the hidden steps take no time, and the guides on keep theirs", async (id) => {
    const whole = await of(id);
    const inked = withoutGuides(whole);
    expect(inked.steps).toEqual(whole.steps.filter((step) => !HIDDEN.includes(step.op)));
    expect(stepTimes(inked)[0]).toBe(0);
    expect(stepAt(inked, 0)).toBe(0);
    expect(stepAt(inked, durationOf(inked))).toBe(inked.steps.length - 1);
    expect(durationOf(inked)).toBeLessThan(durationOf(whole));
    expect(animatedSvg(whole, { guides: false })).toContain(` ${Math.round(durationOf(inked) * 1000) / 1000}s linear`);
    expect(animatedSvg(whole, { guides: true })).toBe(animatedSvg(whole));
    expect(stepTimes(whole)[0]).toBeGreaterThan(0);
  });

  it("switched while playing or held, goes on with the same ink", async () => {
    const whole = await of("maru-ni-juji");
    const inked = withoutGuides(whole);
    // The first two inking steps, with the guides on and off.
    const on = whole.steps.flatMap((step, i) => (HIDDEN.includes(step.op) ? [] : [i]));
    const off = inked.steps.map((_, i) => i);
    const [a, b] = [on.map((i) => stepTimes(whole)[i]), stepTimes(inked)];
    const switched = async (from: Construction, to: Construction, at: Partial<Host>): Promise<number> => {
      let landed = NaN;
      await reguide({ construction: from, tools, drawing: 0, stepped: null, paused: false, getAttribute: () => "maru-ni-juji", seen: () => to, draw: (_: boolean, second: number) => (landed = second), step: async (n: number) => (landed = n), ...at } as unknown as Host);

      return landed;
    };
    expect(await switched(whole, inked, { second: a[1] + 0.1 })).toBeCloseTo(b[1] + 0.1);
    expect(await switched(inked, whole, { second: b[1] + 0.1 })).toBeCloseTo(a[1] + 0.1);
    expect(await switched(whole, inked, { second: a[0] / 2 })).toBe(0);
    expect(await switched(whole, inked, { second: durationOf(whole) })).toBe(durationOf(inked));
    expect(await switched(inked, whole, { second: durationOf(inked) })).toBe(durationOf(whole));
    expect(await switched(whole, inked, { stepped: on[1], at: on[1] })).toBe(off[1]);
    expect(await switched(inked, whole, { stepped: off[1], at: off[1] })).toBe(on[1]);
    expect(await switched(whole, inked, { stepped: 0, at: 0 })).toBe(-1);
    expect(sameStep(inked, whole, -1)).toBe(-1);
    expect(await switched(inked, whole, { stepped: inked.steps.length - 1, at: inked.steps.length - 1 })).toBe(whole.steps.length - 1);
    expect(await switched(whole, inked, { stepped: whole.steps.length - 1, at: whole.steps.length - 1 })).toBe(inked.steps.length - 1);
  });
});
