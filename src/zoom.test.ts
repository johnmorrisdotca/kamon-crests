// The zoom is an option: off, the drawing is the one pinned here; on, the view eases in on the part a run of steps builds and
// back out, cuts off nothing that is being drawn, changes no time, and ends whole.
import { createHash } from "node:crypto";

import { describe, expect, it } from "vitest";

import { animatedSvg, durationOf, fullBuilt, stepsOf, stepSvg, stepTimes } from "./render";
import type { Construction, Guide, Shape } from "./render";
import janome from "./steps/janome";
import kagome from "./steps/kagome";
import kikyo from "./steps/kikyo";
import maruNiMokko from "./steps/maru-ni-mokko";

const WHOLE = "translate(0px,0px) scale(1)";

/** A construction written here, so that no redrawn crest changes it: a ring, six dots across the top, and a ruled line. */
const dots: [number, number][] = [[60, 50], [80, 40], [100, 36], [120, 40], [140, 50], [150, 70]];
const round = (x: number, y: number, r: number): string => `M${x} ${y - r}a${r} ${r} 0 1 1 0 ${2 * r} ${r} ${r} 0 1 1 0-${2 * r}z`;
const guides: Guide[] = [
  { type: "circle", d: round(100, 100, 96), part: "frame", unit: 0, at: [100, 100], width: 2 },
  ...dots.map(([x, y]): Guide => ({ type: "circle", d: round(x, y, 10), part: "dot", unit: 0, at: [x, y], width: 1 })),
  { type: "line", d: "M4 100h192", part: "dot", unit: 0 },
];
const shapes: Shape[] = [
  { part: "frame", kind: "fill", d: `${round(100, 100, 96)}M100 14a86 86 0 1 0 0 172 86 86 0 1 0 0-172z`, rule: "evenodd", group: 1, unit: 0 },
  ...dots.map(([x, y]): Shape => ({ part: "dot", kind: "fill", d: round(x, y, 10), group: 2, unit: 0 })),
];
const written: Construction = { guides, shapes, steps: stepsOf(guides, shapes) };

const sha = (text: string): string => createHash("sha256").update(text).digest("hex");

/** The view's stops: the second each is at, how many times larger, and the corner of the page the square starts at. */
const viewsOf = (svg: string, seconds: number): { at: number; scale: number; x: number; y: number }[] => {
  const [, stops = ""] = /@keyframes t-z\{(.*?\})\}/.exec(svg) ?? [];

  return [...stops.matchAll(/([\d.]+)%\{transform:translate\((-?[\d.]+)px,(-?[\d.]+)px\) scale\(([\d.]+)\)/g)].map(([, percent, x, y, scale]) => ({ at: (Number(percent) / 100) * seconds, scale: Number(scale), x: -Number(x) / Number(scale) || 0, y: -Number(y) / Number(scale) || 0 }));
};

describe("the zoom, off", () => {
  it("leaves a drawing byte for byte as it is pinned here, with no zoom and no quickening run", () => {
    expect(sha(animatedSvg(written, { id: "t" }))).toBe("7547ddde5a2e2e36d64966dda5d92cc36aec58f51fb58444cbf1f984638ad27c");
    expect(sha(animatedSvg(written, { id: "t", loop: true, exit: "spin", widthsKey: true }))).toBe("b35805caec475f9b679fd9f2078352f94a741e01f562a35fc4d339c4a9c56677");
    expect(sha(animatedSvg(written, { id: "t", inkDraw: true, fullBuild: true }))).toBe("0e40530590ed7e5e15769a8b1944d1710f43b67ee013da43b60f90a93db85f98");
  });

  it("differs from the drawing of 1.0.0 in one thing only: a centre's dot and its number are unseen until their own step", () => {
    // In 1.0.0 a mark was whole when its step began, having come up from the first second; put that one stop back, and the drawing is 1.0.0's, byte for byte.
    const before = (svg: string): string => svg.replace(/(@keyframes t-c\d+\{0%\{opacity:0;stroke-dashoffset:1\}[\d.]+%\{opacity:)0;/g, "$11;");
    expect(sha(before(animatedSvg(written, { id: "t" })))).toBe("9c4b1e27ab4b13ec8d9d1f46fad08d836c65e01e8c15075180572a49d9609f11");
    expect(sha(before(animatedSvg(written, { id: "t", loop: true, exit: "spin", widthsKey: true })))).toBe("dd70d4d684750ebebdbdb99763887b6c063f3ffd17628fa9cdd0d601d0b372a5");
    expect(sha(before(animatedSvg(written, { id: "t", inkDraw: true, fullBuild: true })))).toBe("c4095dfd8b387eecf071a11b2714fa6ef9953c47fc007b9731e7c5cb1d55602c");
  });

  it("is off unless it is asked for, and `false` is the same as left out", () => {
    for (const construction of [janome, kagome, kikyo, maruNiMokko, written]) {
      for (const options of [{}, { loop: true, exit: true }, { widthsKey: true, inkDraw: true }, { fullBuild: true, speed: 2 }]) {
        expect(animatedSvg(construction, { id: "t", ...options, zoom: false })).toBe(animatedSvg(construction, { id: "t", ...options }));
        expect(animatedSvg(construction, { id: "t", ...options })).not.toContain("t-z");
      }
    }
  });
});

describe("the zoom, on", () => {
  const cases: [string, Construction, boolean][] = [
    ["kikyo, every place in full", kikyo, true],
    ["maru-ni-mokko", maruNiMokko, false],
  ];

  for (const [name, source, fullBuild] of cases) {
    const construction = fullBuild ? fullBuilt(source) : source;
    const seconds = durationOf(construction);
    const svg = animatedSvg(source, { id: "t", zoom: true, fullBuild });
    const views = viewsOf(svg, seconds);

    it(`${name}: the view eases in on a part and back out, never more than two and a half times, and never off the page`, () => {
      expect(svg).toContain('<g class="t-z">');
      const inside = views.filter((view) => view.scale !== 1);
      expect(inside.length).toBeGreaterThanOrEqual(2);
      for (const view of inside) {
        expect(view.scale).toBeGreaterThanOrEqual(1.4);
        expect(view.scale).toBeLessThanOrEqual(2.5);
        expect(view.x).toBeGreaterThanOrEqual(0);
        expect(view.y).toBeGreaterThanOrEqual(0);
        expect(view.x + 200 / view.scale).toBeLessThanOrEqual(200.1);
        expect(view.y + 200 / view.scale).toBeLessThanOrEqual(200.1);
      }
      // Each move takes about 0.6 of a second, eased, and the view stays in for a while between: it never jumps.
      views.forEach((view, n) => {
        const before = views[n - 1];
        if (before !== undefined && before.scale !== view.scale) expect(view.at - before.at).toBeCloseTo(0.6, 1);
      });
      expect(svg.match(/transform:translate\(0px,0px\) scale\(1\);animation-timing-function:ease-in-out/g)?.length).toBe(inside.length / 2);
    });

    it(`${name}: the finished crest, the rubbing out and the last frame are whole`, () => {
      const fade = stepTimes(construction)[construction.steps.findIndex((step) => step.op === "fade")];
      expect(Math.max(...views.filter((view) => view.scale !== 1).map((view) => view.at))).toBeLessThan(fade);
      expect(svg).toContain(`@keyframes t-z{0%{transform:${WHOLE}}`);
      expect(svg).toContain(`100%{transform:${WHOLE}}}`);
      // The group has no transform of its own: where the animation is not run, and for a reader who asks for less motion, the crest is whole.
      expect(svg).not.toMatch(/<g class="t-z"[^>]*transform/);
      expect(svg).toContain('@media (prefers-reduced-motion:reduce){[class^="t-"]{animation:none!important}}');
      // With a loop and an exit the crest leaves whole too.
      const looping = animatedSvg(source, { id: "t", zoom: true, fullBuild, loop: true, exit: "scatter" });
      const [, stops = ""] = /@keyframes t-z\{(.*?\})\}/.exec(looping) ?? [];
      const last = [...stops.matchAll(/([\d.]+)%\{transform:translate\(-[\d.]+px/g)].map((stop) => Number(stop[1])).pop() ?? 100;
      expect(last).toBeLessThan((fade / (seconds + 3.5)) * 100);
    });

    it(`${name}: no circle is cut off while it is struck, and no centre while it is marked`, () => {
      const times = stepTimes(construction);
      construction.steps.forEach((step, i) => {
        const points = step.op === "centres" ? step.guides.flatMap((k) => [construction.guides[k].at ?? []]) : [];
        const guide = step.op === "guide" ? construction.guides[step.guide] : undefined;
        const r = guide?.type === "circle" ? Number(/a([\d.]+)/.exec(guide.d)?.[1]) : 0;
        const box = guide?.at !== undefined ? [guide.at[0] - r, guide.at[1] - r, guide.at[0] + r, guide.at[1] + r] : points.length > 0 ? [Math.min(...points.map((p) => p[0])), Math.min(...points.map((p) => p[1])), Math.max(...points.map((p) => p[0])), Math.max(...points.map((p) => p[1]))] : null;
        if (box === null) return;
        const [from, to] = [times[i], times[i] + 0.45];
        // The view between two stops lies between them, so the stops on either side of the step, and any inside it, hold it (the stops are written to a thousandth of a percent).
        const around = views.filter((view, n) => (views[n + 1]?.at ?? Infinity) > from + 0.01 && (views[n - 1]?.at ?? -Infinity) < to - 0.01);
        for (const view of around) {
          expect(view.x).toBeLessThanOrEqual(Math.max(0, box[0]) + 0.1);
          expect(view.y).toBeLessThanOrEqual(Math.max(0, box[1]) + 0.1);
          expect(view.x + 200 / view.scale).toBeGreaterThanOrEqual(Math.min(200, box[2]) - 0.1);
          expect(view.y + 200 / view.scale).toBeGreaterThanOrEqual(Math.min(200, box[3]) - 0.1);
        }
      });
    });

    it(`${name}: the times and the finished crest are the same, and a still step is whole`, () => {
      const plain = animatedSvg(source, { id: "t", fullBuild });
      const [, pace] = /animation:t-g0 ([\d.]+)s/.exec(plain) ?? [];
      expect(svg).toContain(`animation:t-z ${pace}s linear 1 both`);
      // Take the zoom's group, rule and keyframes away, and it is the plain drawing.
      expect(svg.replace('<g class="t-z">', "").replace("</g></svg>", "</svg>").replace(/\.t-z\{[^}]*\}/, "").replace(/@keyframes t-z\{.*?\}\}/, "")).toBe(plain);
      expect(stepSvg(source, 3, { fullBuild })).not.toContain("t-z");
    });
  }

  it("leaves the widths key where it is, outside the zoom, and keeps the zoomed crest off it", () => {
    const svg = animatedSvg(kikyo, { id: "t", zoom: true, fullBuild: true, widthsKey: true });
    expect(svg).toMatch(/<g class="t-zc"><g class="t-z">.*<\/g><\/g><g class="t-k" /);
    expect(svg).toContain("@keyframes t-zc{0%{clip-path:polygon(-999px -999px,999px -999px,999px 999px,-999px 999px) view-box}");
    expect(svg).toContain("{clip-path:polygon(0px 0px,200px 0px,200px 200px,0px 200px) view-box}");
  });

  it("shows whole a crest whose every step spans it", () => {
    expect(animatedSvg(janome, { id: "t", zoom: true })).toBe(animatedSvg(janome, { id: "t" }));
  });
});
