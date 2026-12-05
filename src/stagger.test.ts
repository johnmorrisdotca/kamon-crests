// No mark is seen before its own step, with the run or without it. The quickening run is an option: off, a step's marks arrive
// together; on, a step that brings in many marks brings them in one after another, faster and faster, without changing any time.
import { describe, expect, it } from "vitest";

import { animatedSvg, durationOf, stepTimes } from "./render";
import type { Construction } from "./render";
import edaMaruNanten from "./steps/eda-maru-nanten";
import janome from "./steps/janome";
import kagome from "./steps/kagome";
import maruNiMaribasami from "./steps/maru-ni-maribasami";
import ogi from "./steps/ogi";

/** The second each mark of a step arrives at (its last stop still unseen), in the order they are written, or none where the step's marks share one animation. */
const arrivals = (svg: string, step: number, seconds: number): number[] =>
  [...svg.matchAll(new RegExp(`@keyframes t-c${step}-\\d+\\{0%\\{opacity:0;stroke-dashoffset:1\\}([\\d.]+)%\\{opacity:0;`, "g"))].map((found) => (Number(found[1]) / 100) * seconds);
/** The gaps between one arrival and the next. */
const gaps = (times: number[]): number[] => times.slice(1).map((time, k) => time - times[k]);
const many = (construction: Construction, op: "centres" | "mark" | "trace"): number =>
  construction.steps.findIndex((step) => step.op === op && (step.op === "centres" ? step.guides.length : step.op === "mark" ? (construction.guides[step.guide].marks?.length ?? 0) : step.op === "trace" ? step.shapes.length : 0) > 4);

describe("the quickening run, off", () => {
  it("is off unless it is asked for, and `false` is the same as left out", () => {
    for (const construction of [janome, kagome, maruNiMaribasami, ogi, edaMaruNanten]) {
      for (const options of [{}, { loop: true, exit: true }, { widthsKey: true, inkDraw: true }, { fullBuild: true, speed: 2 }]) {
        expect(animatedSvg(construction, { id: "t", ...options, stagger: false })).toBe(animatedSvg(construction, { id: "t", ...options }));
      }
    }
  });

  it("left out, a step's marks share one animation, and none is seen before the step begins", () => {
    for (const construction of [kagome, maruNiMaribasami, ogi, edaMaruNanten]) {
      const svg = animatedSvg(construction, { id: "t" });
      const seconds = durationOf(construction);
      const times = stepTimes(construction);
      expect(svg).not.toMatch(/@keyframes t-c\d+-\d+\{/);
      let marked = 0;
      construction.steps.forEach((step, i) => {
        if (step.op !== "centres" && step.op !== "mark") return;
        // Unseen from the first second to the step's own, then whole 0.15 of a second on.
        const [, from, to] = new RegExp(`@keyframes t-c${i}\\{0%\\{opacity:0;stroke-dashoffset:1\\}([\\d.]+)%\\{opacity:0;[^}]*\\}([\\d.]+)%\\{opacity:1;`).exec(svg) ?? [];
        expect((Number(from) / 100) * seconds).toBeCloseTo(times[i], 2);
        expect((Number(to) / 100) * seconds).toBeCloseTo(times[i] + 0.15, 2);
        marked += 1;
      });
      expect(marked).toBeGreaterThan(0);
    }
  });
});

describe("the quickening run, on", () => {
  it("brings six centres in one by one, the gaps shrinking, each dot there before its own circle is struck", () => {
    const seconds = durationOf(maruNiMaribasami);
    const times = stepTimes(maruNiMaribasami);
    const step = many(maruNiMaribasami, "centres");
    const centres = maruNiMaribasami.steps[step];
    const at = arrivals(animatedSvg(maruNiMaribasami, { id: "t", stagger: true }), step, seconds);
    expect(centres.op === "centres" && centres.guides.length).toBe(6);
    expect(at.length).toBe(6);
    expect(at[0]).toBeCloseTo(times[step], 2);
    // The first three a readable fifth of a second apart, then closer and closer.
    expect(gaps(at)[0]).toBeGreaterThan(0.15);
    expect(gaps(at)[1]).toBeCloseTo(gaps(at)[0], 2);
    gaps(at).forEach((gap, k) => {
      expect(gap).toBeGreaterThan(0);
      if (k > 0) expect(gap).toBeLessThanOrEqual(gaps(at)[k - 1] + 0.002);
    });
    expect(gaps(at)[4]).toBeLessThan(gaps(at)[0] / 2);
    if (centres.op !== "centres") return;
    centres.guides.forEach((guide, k) => {
      const struck = maruNiMaribasami.steps.findIndex((one) => one.op === "guide" && one.guide === guide);
      expect(at[k]).toBeLessThan(times[struck]);
    });
  });

  it("keeps every one of 86 centres ahead of its circle where the circles come fast, and the last arrive in a rush", () => {
    const seconds = durationOf(edaMaruNanten);
    const times = stepTimes(edaMaruNanten);
    const step = many(edaMaruNanten, "centres");
    const centres = edaMaruNanten.steps[step];
    const at = arrivals(animatedSvg(edaMaruNanten, { id: "t", stagger: true }), step, seconds);
    if (centres.op !== "centres") throw new Error("not a centres step");
    expect(at.length).toBe(centres.guides.length);
    expect(at.length).toBeGreaterThan(80);
    centres.guides.forEach((guide, k) => {
      const struck = edaMaruNanten.steps.findIndex((one) => one.op === "guide" && one.guide === guide);
      expect(at[k]).toBeLessThanOrEqual(times[struck]);
      if (k > 0) expect(at[k]).toBeGreaterThanOrEqual(at[k - 1] - 0.002);
    });
    // The last twenty take less time than the first twenty.
    expect(at[at.length - 1] - at[at.length - 21]).toBeLessThan(at[20] - at[0]);
    expect(at[at.length - 1]).toBeLessThan(times[step] + 2);
  });

  it("steps the compass round a circle point by point, faster and faster, inside the step's own time", () => {
    const seconds = durationOf(kagome);
    const times = stepTimes(kagome);
    const step = many(kagome, "mark");
    const at = arrivals(animatedSvg(kagome, { id: "t", stagger: true }), step, seconds);
    expect(at.length).toBe(6);
    expect(at[0]).toBeCloseTo(times[step], 2);
    gaps(at).forEach((gap, k) => {
      expect(gap).toBeGreaterThan(0);
      if (k > 0) expect(gap).toBeLessThanOrEqual(gaps(at)[k - 1] + 0.002);
    });
    // The step lasts 0.6 of a second, and the last point is whole by its end.
    expect(at[5] + 0.15).toBeLessThanOrEqual(times[step] + 0.6 + 0.002);
    expect(at[5] + 0.15).toBeLessThanOrEqual(times[step + 1] + 0.002);
  });

  it("traces many outlines of one step one after another, faster and faster, inside the step's own time", () => {
    const seconds = durationOf(ogi);
    const times = stepTimes(ogi);
    const step = many(ogi, "trace");
    const traced = ogi.steps[step];
    if (traced.op !== "trace") throw new Error("not a trace step");
    const svg = animatedSvg(ogi, { id: "t", stagger: true });
    const spans = traced.shapes.map((index) => {
      const [, from, to] = new RegExp(`@keyframes t-s${index}\\{0%\\{[^}]*\\}([\\d.]+)%\\{[^}]*stroke-dashoffset:1[^}]*\\}([\\d.]+)%\\{[^}]*stroke-dashoffset:0`).exec(svg) ?? [];

      return [(Number(from) / 100) * seconds, (Number(to) / 100) * seconds];
    });
    expect(spans.length).toBeGreaterThan(4);
    const starts = spans.map(([from]) => from);
    expect(starts[0]).toBeCloseTo(times[step], 2);
    gaps(starts).forEach((gap, k) => {
      expect(gap).toBeGreaterThan(0);
      if (k > 0) expect(gap).toBeLessThanOrEqual(gaps(starts)[k - 1] + 0.002);
    });
    for (const [, to] of spans) expect(to).toBeLessThanOrEqual(times[step] + 0.9 + 0.002);
    // With the pen, the outlines are drawn one after another already, and the run changes nothing.
    expect(animatedSvg(ogi, { id: "t", stagger: true, inkDraw: true }).replace(/@keyframes t-c\d+\{.*?\}\}/g, "")).toBe(animatedSvg(ogi, { id: "t", inkDraw: true }).replace(/@keyframes t-c\d+\{.*?\}\}/g, ""));
  });

  it("shows no mark before its own step, changes no time, and ends as the same finished crest", () => {
    for (const construction of [kagome, maruNiMaribasami, ogi]) {
      const [plain, run] = [animatedSvg(construction, { id: "t" }), animatedSvg(construction, { id: "t", stagger: true })];
      const seconds = durationOf(construction);
      const times = stepTimes(construction);
      construction.steps.forEach((step, i) => {
        if (step.op !== "centres" && step.op !== "mark") return;
        const stops = [...run.matchAll(new RegExp(`@keyframes t-c${i}(?:-\\d+)?\\{0%\\{opacity:0;stroke-dashoffset:1\\}([\\d.]+)%\\{opacity:0;`, "g"))].map((found) => (Number(found[1]) / 100) * seconds);
        expect(stops.length).toBeGreaterThan(0);
        for (const stop of stops) expect(stop).toBeGreaterThanOrEqual(times[i] - 0.002);
      });
      const pace = (svg: string): string | undefined => /animation:t-g0 ([\d.]+)s/.exec(svg)?.[1];
      expect(pace(run)).toBe(pace(plain));
      const paths = (svg: string): string[] => [...svg.matchAll(/ d="([^"]+)"/g)].map((found) => found[1]);
      expect(paths(run)).toEqual(paths(plain));
      expect(run).toContain('@media (prefers-reduced-motion:reduce){[class^="t-"]{animation:none!important}}');
    }
  });
});
