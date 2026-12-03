// How long the guides take to be rubbed out at the end is set by `rubOutSeconds`, 0.7 left out, and the timings and the
// keyframes agree.
import { describe, expect, it } from "vitest";

import { animatedSvg, durationOf, stepTimes } from "./render";
import janome from "./steps/janome";

const fadeAt = janome.steps.findIndex((step) => step.op === "fade");
/** The seconds at which a guide's keyframes end the rubbing out, read from its last stop before 100%. */
const rubbedOutBy = (svg: string, seconds: number): number => {
  const [, stops] = /@keyframes [\w-]+-g\d+\{(.*?\}\})/.exec(svg) ?? [];
  const percents = [...stops.matchAll(/([\d.]+)%/g)].map((stop) => Number(stop[1])).filter((percent) => percent < 100);

  return (Math.max(...percents) / 100) * seconds;
};

describe("the seconds the guides take to be rubbed out", () => {
  it("is 0.7 when it is left out, so nothing changes for what is there", () => {
    expect(fadeAt).toBeGreaterThan(0);
    expect(durationOf({ ...janome, rubOutSeconds: 0.7 })).toBe(durationOf(janome));
    expect(stepTimes({ ...janome, rubOutSeconds: 0.7 })).toEqual(stepTimes(janome));
    expect(animatedSvg(janome, { rubOutSeconds: 0.7 })).toBe(animatedSvg(janome));
    expect(durationOf(janome)).toBeCloseTo(stepTimes(janome)[fadeAt] + 0.3 + 0.7 + 0.3, 6);
  });

  it("lengthens the whole drawing by the extra seconds, and moves no step before the rubbing out", () => {
    const plain = stepTimes(janome);
    const slow = stepTimes({ ...janome, rubOutSeconds: 3.7 });
    expect(slow).toEqual(plain);
    expect(durationOf({ ...janome, rubOutSeconds: 3.7 })).toBeCloseTo(durationOf(janome) + 3, 6);
    expect(durationOf({ ...janome, rubOutSeconds: 0 })).toBeCloseTo(durationOf(janome) - 0.7, 6);
  });

  it("moves where the guides' keyframes end the rubbing out to match", () => {
    for (const rub of [0, 0.7, 2, 5]) {
      const seconds = durationOf({ ...janome, rubOutSeconds: rub });
      const svg = animatedSvg(janome, { rubOutSeconds: rub });
      expect(rubbedOutBy(svg, seconds)).toBeCloseTo(stepTimes(janome)[fadeAt] + 0.3 + rub, 1);
    }
    expect(animatedSvg(janome, { rubOutSeconds: 4 })).not.toBe(animatedSvg(janome));
  });

  it("is the same through the option as it is set on the construction", () => {
    expect(animatedSvg(janome, { rubOutSeconds: 3 })).toBe(animatedSvg({ ...janome, rubOutSeconds: 3 }));
  });

  it("is held between 0 and 10, and 0.7 when it is not a number", () => {
    expect(durationOf({ ...janome, rubOutSeconds: 99 })).toBeCloseTo(durationOf(janome) + 9.3, 6);
    expect(durationOf({ ...janome, rubOutSeconds: -4 })).toBe(durationOf({ ...janome, rubOutSeconds: 0 }));
    expect(durationOf({ ...janome, rubOutSeconds: Number.NaN })).toBe(durationOf(janome));
    expect(durationOf({ ...janome, rubOutSeconds: Infinity })).toBe(durationOf(janome));
  });
});
