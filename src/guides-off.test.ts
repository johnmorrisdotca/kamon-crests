// With the guides off, nothing is played that is not seen: the first ink begins at once, the last ends the drawing, and the
// step numbers count only the steps that ink.
import { describe, expect, it, vi } from "vitest";

import { animatedSvg, durationOf, fullBuilt, loopSeconds, sameSecond, sameStep, stepAt, stepCaption, stepSvg, stepTimes, withoutGuides } from "./animate.js";
import type { Construction, Step } from "./animate.js";
import { reguide } from "./element-controls.js";
import { defineCrest } from "./element.js";
import type { Host } from "./element-controls.js";
import * as tools from "./animate.js";
import { crestSteps } from "./load.js";

// Read once from the build of main before this change: the guides on must keep these.
const ON_MAIN = {
  "maru-ni-juji": [7.58, 0.2, 0.5, 0.66, 0.96, 1.12, 1.28, 1.44, 1.6, 1.76, 1.92, 2.08, 2.24, 2.4, 2.56, 3.21, 3.63, 4.73, 5.43, 5.68, 6.28],
  "maru-ni-mitsuba-aoi": [24.3, 0.18, 8.485, 23],
  "mitsu-sasa-rindo": [24.3, 0.134, 8.876, 23],
};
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
  });

  it.each(Object.entries(ON_MAIN))("%s: with the guides on, plays as it did", async (id, [duration, ...starts]) => {
    const whole = await of(id);
    const times = stepTimes(whole);
    expect(durationOf(whole)).toBeCloseTo(duration, 3);
    const picked = starts.length === times.length ? times : [times[0], times[Math.floor(times.length / 2)], times.at(-1)!];
    expect(picked.map((time) => Math.round(time * 1000) / 1000)).toEqual(starts);
  });

  it("keeps how far a step has come, both ways, on a crest held to a time limit", async () => {
    const whole = await of("mitsu-sasa-rindo");
    const inked = withoutGuides(whole);
    const [a, b] = [stepTimes(whole), stepTimes(inked)];
    let stretched = 0;
    for (let i = 0; i + 1 < whole.steps.length; i += 1) {
      const u = inked.steps.indexOf(whole.steps[i]);
      // A turn is long beside the pause after it, so halfway to the next step is partway through it.
      if (u < 0 || whole.steps[i].op !== "turn" || inked.steps[u + 1] !== whole.steps[i + 1]) continue;
      const [on, off] = [a[i + 1] - a[i], b[u + 1] - b[u]];
      if (Math.abs(on - off) > 0.01) stretched += 1;
      expect((sameSecond(whole, inked, a[i] + on / 2) - b[u]) / off).toBeCloseTo(0.5, 6);
      expect((sameSecond(inked, whole, b[u] + off / 2) - a[i]) / on).toBeCloseTo(0.5, 6);
    }
    expect(stretched).toBeGreaterThan(0);
  });

  it("stays consistent with the loop, the speed, the pen's ink and every place built in full, and captions its own steps", async () => {
    const whole = await of("maru-ni-mitsuba-aoi");
    for (const [name, built] of [["plain", whole], ["ink", { ...whole, inkDraw: true }], ["full", fullBuilt(whole)]] as const) {
      const inked = withoutGuides(built);
      const options = { guides: false, inkDraw: name === "ink", fullBuild: name === "full" };
      const seconds = (value: number): string => ` ${Math.round(value * 1000) / 1000}s linear`;
      expect(animatedSvg(whole, options), name).toContain(seconds(durationOf(inked)));
      expect(animatedSvg(whole, { ...options, speed: 2 }), name).toContain(seconds(durationOf(inked) / 2));
      expect(animatedSvg(whole, { ...options, loop: true }), name).toContain(seconds(loopSeconds(inked)));
      expect(inked.steps, name).toHaveLength(built.steps.filter((step) => !HIDDEN.includes(step.op)).length);
      expect(stepTimes(inked), name).toHaveLength(inked.steps.length);
    }
    const inked = withoutGuides(whole);
    expect(inked.steps.map((step) => stepCaption(step, inked))).toEqual(whole.steps.filter((step) => !HIDDEN.includes(step.op)).map((step) => stepCaption(step, whole)));
    expect(stepSvg(inked, inked.steps.length - 1, { guides: false })).toBe(stepSvg(whole, whole.steps.length - 1, { guides: false }));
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

  it("ends once, and says so, when the guides are switched off while they are rubbed out", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance"] });
    const heard: string[] = [];
    class Page {
      attributes = new Map<string, string>([["crest", "maru-ni-juji"], ["animate", ""]]);
      isConnected = true;
      style = { setProperty: () => undefined };
      getAttribute = (name: string): string | null => this.attributes.get(name) ?? null;
      hasAttribute = (name: string): boolean => this.attributes.has(name);
      setAttribute = (name: string, value: string): void => void this.attributes.set(name, value);
      removeAttribute = (name: string): void => void this.attributes.delete(name);
      toggleAttribute = (): void => undefined;
      querySelector = (): null => null;
      closest = (): null => null;
      insertAdjacentHTML = (): void => undefined;
      dispatchEvent = (event: Event): void => void heard.push(event.type);
    }
    let Crest: (new () => Page & { attributeChangedCallback(name: string): void; finished: Promise<void>; ready: Promise<boolean> }) | undefined;
    vi.stubGlobal("HTMLElement", Page);
    vi.stubGlobal("customElements", { get: () => undefined, define: (_: string, made: typeof Crest) => (Crest = made) });
    vi.stubGlobal("document", { documentElement: { lang: "en" } });
    try {
      defineCrest();
      const element = new Crest!();
      element.attributeChangedCallback("crest");
      await element.ready;
      let finished = false;
      void element.finished.then(() => (finished = true));
      await vi.advanceTimersByTimeAsync((durationOf(await of("maru-ni-juji")) - 0.6) * 1000);
      element.setAttribute("guides", "off");
      element.attributeChangedCallback("guides");
      await vi.dynamicImportSettled();
      await vi.advanceTimersByTimeAsync(2000);
      expect(heard.filter((name) => name === "kamon-end")).toHaveLength(1);
      expect(finished).toBe(true);
    } finally {
      vi.useRealTimers();
      vi.unstubAllGlobals();
    }
  });
});
