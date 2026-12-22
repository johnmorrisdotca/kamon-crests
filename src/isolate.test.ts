// A part shown alone: every shape and guide says which part and which unit it is, and every part on a crest's card has something to show.
import { describe, expect, it } from "vitest";

import { ALL } from "../scripts/crests/index";
import { offGuides, repeatOf, tagsOf } from "../scripts/test-helpers";
import { isolated } from "./animate";
import { CREST_IDS } from "./data/ids.data";
import { STEP_LOADERS } from "./data/loaders.data";
import { manifest } from "./manifest";
import { term } from "./parts";
import { animatedSvg, stepSvg, stepsOf } from "./render";
import type { Construction } from "./render";
import { partsOf } from "./search";

/** Whether a guide is a circle about the crest's centre (a circle is written from its top). */
const aboutCentre = (d: string): boolean => {
  const top = /^M100 ([\d.]+)a([\d.]+) /.exec(d);

  return top !== null && Math.abs(Number(top[1]) + Number(top[2]) - 100) < 0.01;
};

const constructions = await Promise.all(CREST_IDS.map(async (id) => [id, (await STEP_LOADERS[id]()).default] as const));
const vectorisedIds = new Set(ALL.filter(({ source }) => source?.vectorised === true).map(({ id }) => id));
const by = Object.fromEntries(constructions) as Record<string, Construction>;
// `placed` is a guide struck again where a turn takes the unit: it sits in a group that turns it there.
const paths = (svg: string): { d: string; faint: boolean; guide: boolean; placed: boolean }[] => {
  let turned = false;

  return tagsOf(svg).flatMap((tag) => {
    if (tag.name === "g") turned = tag.attributes.transform !== undefined;
    const guide = tag.attributes.fill === "none" || /-g\b/.test(tag.attributes.class ?? "");

    return tag.name === "path" ? [{ d: tag.attributes.d, faint: tag.attributes.opacity === ".12", guide, placed: guide && turned }] : [];
  });
};

describe("every crest's parts", () => {
  for (const [id, construction] of constructions) {
    const record = manifest(id)!;
    const listed = [...record.motifs.map((use) => use.motif), ...(record.frame === "none" ? [] : ["frame"])];

    it(`${id} tags every shape and every guide with its part and its unit`, () => {
      for (const shape of construction.shapes) {
        expect(listed, shape.d.slice(0, 20)).toContain(shape.part);
        expect(Number.isInteger(shape.unit) && shape.unit! >= 0, "unit").toBe(true);
        // The unit that is drawn is 0, and only a shape turned to another place is another unit.
        expect(shape.unit === 0, "unit 0").toBe(shape.turn === undefined);
      }
      for (const guide of construction.guides) {
        expect(listed, guide.d.slice(0, 20)).toContain(guide.part);
        expect(guide.unit).toBe(0);
      }
      for (const part of listed) {
        const units = construction.shapes.filter((shape) => shape.part === part).map((shape) => shape.unit!);
        expect(units).toContain(0);
        // Units are numbered with none left out, and the shapes of one place are one unit.
        expect([...new Set(units)].sort((a, b) => a - b)).toEqual(Array.from({ length: Math.max(...units) + 1 }, (_, i) => i));
        const places = construction.shapes.filter((shape) => shape.part === part && shape.turn !== undefined);
        for (const shape of places) for (const other of places) expect(shape.unit === other.unit).toBe(shape.turn === other.turn && shape.flip === other.flip);
      }
    });

    it(`${id} shows each part alone the way the crest is built: every arc and straight edge inked on a circle or line struck before it`, () => {
      if (construction.redrawing === true) return;
      for (const part of partsOf(record)) {
        if (part.kind === "frame") continue;
        const shown = isolated(construction, part.kind === "motif" ? part.id : part.of!, part.kind === "count" || part.kind === "arrangement" ? part.kind : undefined);
        // The rest of the crest is faint, never inked here: only what the view inks is held to its guides.
        const inks = new Set(shown.steps.flatMap((step) => (step.op === "trace" || step.op === "draw" || step.op === "turn" ? step.shapes : [])));
        const inked = { ...shown, shapes: shown.shapes.map((shape, i) => (inks.has(i) && !(vectorisedIds.has(id) && /c/i.test(shape.d)) ? shape : { ...shape, d: "" })) };
        expect(offGuides(inked), `${part.kind} ${part.id}`).toEqual({ arcs: 0, edges: 0, ends: 0, curves: 0 });
      }
    });

    it(`${id} rests the count of each part on one of the motif, solid, with nothing of its other places on the page`, () => {
      if (construction.redrawing === true) return;
      for (const part of new Set(construction.shapes.map((shape) => shape.part))) {
        const shown = isolated(construction, part, "count");
        const unit = repeatOf(construction, part);
        const solid = tagsOf(stepSvg(shown, shown.rest!, { widthsKey: false })).filter((tag) => tag.name === "path" && tag.attributes.fill !== "none" && tag.attributes.opacity !== ".12");
        const filled = shown.steps.slice(0, shown.rest! + 1).flatMap((step) => (step.op === "draw" || (step.op === "turn" && step.outlineOnly !== true) ? step.shapes : []));
        expect([...filled].sort((a, b) => a - b), part).toEqual(unit);
        expect(solid.length, part).toBe(unit.filter((i) => construction.shapes[i].kind === "fill").length);
        const begun = shown.steps.slice(0, shown.rest! + 1).flatMap((step) => ("shapes" in step ? step.shapes : []));
        for (const i of begun) expect(construction.shapes[i].turn ?? 0, part).toBe(0);
        // Every shape of the part is still filled once by the end.
        const all = shown.steps.flatMap((step) => (step.op === "draw" || (step.op === "turn" && step.outlineOnly !== true) ? step.shapes : []));
        expect(all.sort((a, b) => a - b), part).toEqual(construction.shapes.flatMap((shape, i) => (shape.part === part ? [i] : [])));
      }
    });

    it(`${id} has, for every part on its card, a shape to show alone or a stated reason`, () => {
      // A crest still being redrawn has no steps, so nothing of it is shown alone yet: its card shows it finished.
      if (construction.redrawing === true) return;
      for (const part of partsOf(record)) {
        const shown = part.kind === "frame" ? isolated(construction, "frame") : isolated(construction, part.kind === "motif" ? part.id : part.of!, part.kind === "count" || part.kind === "arrangement" ? part.kind : undefined);
        const full = paths(stepSvg(shown, shown.rest!)).filter((path) => !path.guide && !path.faint);
        if (part.kind === "frame" && record.frame === "none") {
          // The stated reason: the frame's own name and line say there is none.
          expect(full).toEqual([]);
          expect(shown.steps).toEqual([]);
          expect(term("none")).toMatchObject({ en: "No frame", about: { en: expect.stringContaining("nothing round it") } });
          continue;
        }
        expect(full.length, `${part.kind} ${part.id}`).toBeGreaterThan(0);
      }
    });
  }
});

/** The steps the whole crest takes before a part begins (a frame's circles, struck first), which a part shown alone strikes too. */
const lead = (construction: Construction, part: string): Construction["steps"] => {
  const mine = (i: number): boolean => construction.guides[i].part === part;
  const begins = construction.steps.findIndex((step) => ((step.op === "guide" || step.op === "mark") && mine(step.guide)) || (step.op === "centres" && step.guides.some(mine)) || ((step.op === "trace" || step.op === "thicken") && step.shapes.some((i) => construction.shapes[i].part === part)));

  return construction.steps.slice(0, begins).filter((step) => step.op === "guide" || step.op === "mark" || step.op === "centres");
};
/** The guides a part shown alone strikes: those struck before it begins, then its own. */
const struckFor = (construction: Construction, part: string): string[] => {
  const early = new Set(lead(construction, part).flatMap((step) => (step.op === "guide" || step.op === "mark" ? [step.guide] : [])));

  return construction.guides.filter((guide, i) => early.has(i) || guide.part === part).map((guide) => guide.d);
};

describe("isolated", () => {
  const cross = by["maru-ni-juji"];
  const aoi = by["mitsuba-aoi"];

  it("keeps one part's steps, in order, after what the crest strikes before the part begins, with a rest before the guides are rubbed out, and changes nothing it is given", () => {
    const before = JSON.stringify(cross);
    const shown = isolated(cross, "cross");
    expect(JSON.stringify(cross)).toBe(before);
    expect(shown.shapes).toBe(cross.shapes);
    for (const step of shown.steps) {
      if (step.op === "guide") expect(struckFor(cross, "cross")).toContain(cross.guides[step.guide].d);
      if (step.op === "draw" || step.op === "turn") for (const i of step.shapes) expect(cross.shapes[i].part).toBe("cross");
    }
    expect(shown.steps.map((step) => step.op).filter((op) => op === "guide").length).toBe(struckFor(cross, "cross").length);
    // The cross's arms end on the ring's inner circle: it is struck first, as the crest strikes it.
    expect(struckFor(cross, "cross").length).toBeGreaterThan(cross.guides.filter((guide) => guide.part === "cross").length);
    expect(shown.steps[shown.steps.length - 1]).toEqual({ op: "fade" });
    expect(shown.rest).toBe(shown.steps.length - 2);
    const frame = isolated(cross, "frame");
    // Each has its own thickening and its own rubbing out, where the whole crest has one of each.
    expect(frame.steps.length + shown.steps.length).toBe(cross.steps.length + 2 + lead(cross, "cross").length);
  });

  it("draws the part at full strength on the guides it is drawn on, and the rest of the crest faint, on a still frame", () => {
    const shown = isolated(cross, "cross");
    const still = paths(stepSvg(shown, shown.rest!));
    expect(still.filter((path) => path.faint).map((path) => path.d)).toEqual(cross.shapes.filter((shape) => shape.part === "frame").map((shape) => shape.d));
    expect(still.filter((path) => !path.faint && !path.guide).map((path) => path.d)).toEqual(cross.shapes.filter((shape) => shape.part === "cross").map((shape) => shape.d));
    expect(still.filter((path) => path.guide && !path.placed).map((path) => path.d)).toEqual(struckFor(cross, "cross"));
    // Stepped back to the empty page, the rest of the crest is still there, faint, and nothing else.
    expect(paths(stepSvg(shown, -1)).every((path) => path.faint)).toBe(true);
    expect(paths(stepSvg(shown, -1))).toHaveLength(cross.shapes.filter((shape) => shape.part === "frame").length);
    // The whole construction has no faint shape at any step.
    for (let i = -1; i < cross.steps.length; i += 1) expect(stepSvg(cross, i)).not.toContain('opacity=".12"');
  });

  it("animates only the part's steps, the rest of the crest faint and still", () => {
    const shown = isolated(cross, "cross");
    const moving = tagsOf(animatedSvg(shown, { id: "t" })).filter((tag) => tag.name === "path");
    expect(moving.filter((tag) => tag.attributes.opacity === ".12").map((tag) => tag.attributes.d)).toEqual(cross.shapes.filter((shape) => shape.part === "frame").map((shape) => shape.d));
    expect(moving.filter((tag) => tag.attributes.opacity === ".12").every((tag) => tag.attributes.class === undefined)).toBe(true);
    expect(moving.filter((tag) => /^t-g\d+/.test(tag.attributes.class ?? "")).map((tag) => tag.attributes.d)).toEqual(struckFor(cross, "cross"));
    expect(animatedSvg(cross, { id: "t" })).not.toContain('opacity=".12"');
  });

  it("rests a count on one of the motif, with the turn to its other places as the next step", () => {
    const shown = isolated(aoi, "hollyhock", "count");
    const next = shown.steps[shown.rest! + 1];
    expect(next.op).toBe("turn");
    const still = paths(stepSvg(shown, shown.rest!)).filter((path) => !path.guide);
    // One leaf: the half that is drawn and its flip, and none of the leaves turned to the other two places.
    const leaf = aoi.shapes.filter((shape) => shape.turn === undefined || shape.turn === 0).map((shape) => shape.d);
    expect(still.map((path) => path.d)).toEqual(leaf);
    expect(leaf.length).toBeLessThan(aoi.shapes.length);
    const built = shown.steps.length - 2;
    expect(paths(stepSvg(shown, built)).filter((path) => !path.guide)).toHaveLength(aoi.shapes.length);
    // The half leaf's own guides are struck again for its flip, and then at each of the two other places for both halves, but for a guide that would land on one already there: the mirrored circles, and the lines through the centre.
    const own = aoi.guides.filter((guide) => guide.part === "hollyhock" && !aboutCentre(guide.d)).map((guide) => guide.d);
    const mirror = shown.steps.findIndex((step) => step.op === "turn");
    expect(paths(stepSvg(shown, mirror - 1)).some((path) => path.placed)).toBe(false);
    const flipped = paths(stepSvg(shown, shown.rest!)).filter((path) => path.placed).map((path) => path.d);
    expect(flipped.every((d) => own.includes(d))).toBe(true);
    expect(flipped).toHaveLength(own.length - 11);
    expect(paths(stepSvg(shown, built)).filter((path) => path.placed)).toHaveLength((own.length - 11) * 3 + (own.length - 3) * 2);
    // A motif that is not repeated rests with all of it drawn.
    const one = isolated(by.janome, "snake-eye", "count");
    expect(paths(stepSvg(one, one.rest!)).filter((path) => !path.guide && !path.faint)).toHaveLength(by.janome.shapes.length);
  });

  it("shows an arrangement by its lines, ruled full length after the part's own guides: a line for each place, and the mirror line of each flip", () => {
    const shown = isolated(aoi, "hollyhock", "arrangement");
    const axes = shown.guides.slice(aoi.guides.length);
    // Three leaves, each the mirror of the next: every place's line is a mirror line too, so three lines, clockwise from 12 o'clock.
    expect(axes.map((guide) => guide.d)).toEqual(["M100 4L100 196", "M183.14 52L16.86 148", "M183.14 148L16.86 52"]);
    expect(axes.every((guide) => guide.type === "line" && guide.part === "hollyhock")).toBe(true);
    const ruled = shown.steps.filter((step) => step.op === "guide").map((step) => (step as { guide: number }).guide);
    // The leaf's own circles and lines first, as the crest strikes them, then the axes, then the ink.
    expect(ruled.slice(-axes.length)).toEqual(axes.map((_, i) => aoi.guides.length + i));
    expect(ruled.slice(0, -axes.length).map((i) => aoi.guides[i].d)).toEqual(struckFor(aoi, "hollyhock"));
    expect(paths(stepSvg(shown, shown.rest!)).filter((path) => !path.guide && !path.faint)).toHaveLength(aoi.shapes.length);
    // Five petals turned and never flipped: five spokes and no more.
    const five = isolated(by.kikyo, "bellflower", "arrangement");
    expect(five.guides.slice(by.kikyo.guides.length)).toHaveLength(5);
    // Every line of every arrangement is ruled full length: through the centre, from the outer guide circle to the other side.
    for (const [id, construction] of constructions) {
      for (const part of new Set(construction.shapes.filter((shape) => shape.turn !== undefined).map((shape) => shape.part))) {
        for (const guide of isolated(construction, part, "arrangement").guides.slice(construction.guides.length)) {
          const [x1, y1, x2, y2] = /^M(-?[\d.]+) (-?[\d.]+)L(-?[\d.]+) (-?[\d.]+)$/.exec(guide.d)!.slice(1).map(Number);
          expect(Math.hypot(x1 - x2, y1 - y2), `${id} ${guide.d}`).toBeCloseTo(192, 1);
          expect(Math.hypot((x1 + x2) / 2 - 100, (y1 + y2) / 2 - 100), `${id} ${guide.d}`).toBeLessThan(0.02);
        }
      }
    }
    // Nothing turned: no line, and the motif is still shown.
    const none = isolated(by.janome, "snake-eye", "arrangement");
    expect(none.guides).toHaveLength(by.janome.guides.length);
    expect(none.steps.map((step) => step.op).filter((op) => op !== "guide" && op !== "centres")).toEqual(["trace", "thicken", "draw", "fade"]);
  });

  it("has no steps for a part with no shape, and the whole crest is faint", () => {
    const shown = isolated(aoi, "frame");
    expect(shown.steps).toEqual([]);
    expect(shown.rest).toBe(-1);
    expect(paths(stepSvg(shown, shown.rest!)).every((path) => path.faint)).toBe(true);
    expect(stepsOf(aoi.guides, aoi.shapes)).toEqual(aoi.steps);
  });
});
