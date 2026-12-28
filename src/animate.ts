/** The construction animation, step by step, as an SVG string. */
// The entry @johnmorrisdotca/kamon-crests/animate: the construction animation, for a site that draws a crest's steps
// itself or wants the SVG of the animation as a string. Pure functions on strings; the animation is SVG and CSS, no script.

import { CAPTIONS, type CaptionKey } from "./caption-strings.js";
import { termName } from "./parts.js";
import type { Lang } from "./parts.js";
import { animatedSvg, durationOf, EXITS, firstRepeat, fullBuilt, loopSeconds, sameSecond, sameStep, staticSvg, stepSvg, stepsOf, stepTimes, withoutGuides } from "./render";
import type { AnimateOptions, Construction, Exit, Guide, Shape, Step } from "./render";

/**
 * The words that say what a step does, for a caption under the drawing, naming the phase it belongs to: the underdrawing
 * ("Guide lines: set the compass to width 2, put its point on 2, strike the circle", "Guide lines: rule the parallel lines, edge
 * to edge, from the top down"), "Trace only what is needed", "Thicken the outline", "Fill the wood sorrel", "Finished: erase the
 * guide lines".
 *
 * A step of a place built in full (`fullBuilt`) says which place first: "Place 3 of 5, clockwise: Guide lines: set the compass to width 1, put its point on 1, strike the circle".
 *
 * @param step - One of a construction's `steps`.
 * @param construction - The construction it belongs to.
 * @param lang - `en`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `fr`, `es` or `ko`; English when left out.
 * @returns A short sentence.
 *
 * @example
 * ```ts
 * import { stepCaption } from "@johnmorrisdotca/kamon-crests/animate";
 * import { crestSteps } from "@johnmorrisdotca/kamon-crests/load";
 *
 * const construction = await crestSteps("maru-ni-juji");
 * console.log(construction && stepCaption(construction.steps[1], construction, "en")); // "Guide lines: set the compass to width 1, put its point on 1, strike the circle"
 * ```
 */
export const stepCaption = (step: Step, construction: Construction, lang: Lang = "en"): string => {
  const say = (key: CaptionKey, values: Record<string, string | number | undefined> = {}): string => CAPTIONS[lang][key].replace(/\{([a-z]+)\}/g, (_slot, name: string) => {
    const value = values[name];

    return value === undefined ? "undefined" : String(value);
  });
  // A step of a place built in full says which place it is, then what the step does as the unit's did.
  if (step.place !== undefined) return say("place", { n: step.place[0], total: step.place[1] }) + stepCaption({ ...step, place: undefined }, construction, lang);
  const named = (part: string): string => {
    const name = termName(part, lang);

    if (lang === "en") return name.toLowerCase();

    return lang === "es" || lang === "fr" ? name.charAt(0).toLowerCase() + name.slice(1) : name;
  };
  const under = (key: CaptionKey, values: Record<string, string | number | undefined> = {}): string => say("under") + say(key, values);
  if (step.op === "centres") {
    const width = construction.guides[step.guides[0]]?.width;

    return under(step.guides.length === 1 ? "centreOne" : "centreMany", { width });
  }
  if (step.op === "mark") {
    const width = construction.guides[step.guide]?.width;

    return under("mark", { width });
  }
  if (step.op === "guide") {
    const guide = construction.guides[step.guide];
    if (guide?.type !== "circle") {
      // A line through the centre is one of a round of them; any other is one of a set of parallels.
      const [x, y, dx, dy = 0] = (guide?.d.match(/-?[\d.]+/g) ?? []).map(Number);
      const across = /h/.test(guide?.d ?? "") ? [dx, 0] : /v/.test(guide?.d ?? "") ? [0, dx] : [dx, dy];
      const centred = Math.abs((x - 100) * across[1] - (y - 100) * across[0]) < 0.05 * Math.hypot(across[0], across[1]);

      return under(centred ? "ruleCentre" : "ruleParallel");
    }
    if (guide.width === undefined) return under("circle");
    if (guide.gap === true) return under("gap", { width: guide.width });

    return under("strike", { width: guide.width });
  }
  if (step.op === "trace") return say("trace", { name: named(construction.shapes[step.shapes[0]]?.part ?? "") });
  if (step.op === "white") return lang === "ja" ? "白い線の両側を引く" : "Rule the two edges of the white line";
  if (step.op === "thicken") return say("thicken");
  if (step.op === "fade") return say("fade");
  if (step.op === "turn") {
    return step.shapes.every((i) => construction.shapes[i]?.flip === true && construction.shapes[i].turn === 0) ? say("mirror") : say("turn");
  }

  return say("fill", { name: named(step.part) });
};

/**
 * The step a given time into the animation is at.
 *
 * @param construction - A construction.
 * @param seconds - Seconds from the start, at speed 1.
 * @returns The index of the step that has begun most recently, or -1 before the first.
 *
 * @example
 * ```ts
 * import { stepAt } from "@johnmorrisdotca/kamon-crests/animate";
 * import { crestSteps } from "@johnmorrisdotca/kamon-crests/load";
 *
 * const construction = await crestSteps("janome");
 * console.log(construction && stepAt(construction, 0));   // -1
 * console.log(construction && stepAt(construction, 99));  // the last step
 * ```
 */
export const stepAt = (construction: Construction, seconds: number): number => {
  const times = stepTimes(construction);
  let at = -1;
  for (let i = 0; i < times.length; i += 1) if (times[i] <= seconds) at = i;

  return at;
};

/**
 * One part of a crest shown alone: the same construction with only that part's steps, so that drawing it (`stepSvg`,
 * `animatedSvg`) strikes that part's guides and draws that part's shapes, the unit first and then its turn, and leaves the rest
 * of the crest faint. `rest` is the step to hold it at: everything of the part drawn and its guides still there.
 *
 * - `count` rests on one of the motif (the unit, and its other half where it is flipped over), before the step that turns it to its other places.
 * - `arrangement` strikes, in place of the part's own guides, the lines of its arrangement: a spoke for each place the unit is turned to, and the mirror line of each flip.
 *
 * A part with no shape (the frame of a crest that has none) has no steps, and the whole crest is faint.
 *
 * @param construction - A crest's construction (`crestSteps()` loads it).
 * @param part - "frame", or a motif's id.
 * @param show - `count` or `arrangement`, for that side of a motif; left out, the part as it is.
 * @returns A new construction; the one given is not changed.
 *
 * @example
 * ```ts
 * import { isolated, stepSvg } from "@johnmorrisdotca/kamon-crests/animate";
 * import construction from "@johnmorrisdotca/kamon-crests/steps/maru-ni-juji";
 *
 * const cross = isolated(construction, "cross");
 * console.log(cross.steps.length < construction.steps.length);            // true: the ring's steps are left out
 * console.log(stepSvg(cross, cross.rest ?? 0).includes('opacity=".12"')); // true: the ring is there, faint
 * ```
 */
export const isolated = (construction: Construction, part: string, show?: "count" | "arrangement"): Construction => {
  const guides = [...construction.guides];
  const axes = show === "arrangement";
  const mine = construction.shapes.map((shape) => shape.part === part);
  if (axes) {
    const at = (deg: number): string => `${Math.round(10000 + 9600 * Math.sin((deg * Math.PI) / 180)) / 100} ${Math.round(10000 - 9600 * Math.cos((deg * Math.PI) / 180)) / 100}`;
    const turned = construction.shapes.filter((shape, i) => mine[i] && shape.turn !== undefined);
    // A line for the unit and for each place it is turned to, and a flip's mirror line half its turn round from upright: each ruled
    // full length, edge to edge through the centre, as every line is. A line already ruled (a half turn's, or a mirror on a spoke) is not ruled again.
    const angles = turned.flatMap((shape) => (shape.flip === true ? [shape.turn! / 2] : [0, shape.turn!]));
    const once = new Set(angles.map((deg) => Math.round((((deg % 180) + 180) % 180) * 1000) / 1000));
    // Ruled clockwise from 12 o'clock. An axis is no unit's guide: a turn does not strike it again.
    for (const deg of [...once].sort((a, b) => a - b)) guides.push({ type: "line", d: `M${at(deg)}L${at(deg + 180)}`, part });
  }
  const steps: Step[] = [];
  // The part's own circles and lines are struck as the crest strikes them, whatever is shown, and so is what the crest strikes before
  // the part begins (a frame's circles, which a motif in it reaches to): no ink goes on a page without what it is drawn on.
  const belongs = (i: number): boolean => guides[i]?.part === part;
  const begins = construction.steps.findIndex((step) =>
    ((step.op === "guide" || step.op === "mark") && belongs(step.guide)) ||
    (step.op === "centres" && step.guides.some(belongs)) ||
    ((step.op === "trace" || step.op === "thicken") && step.shapes.some((i) => mine[i])),
  );
  const before = new Set(construction.steps.slice(0, Math.max(0, begins)).flatMap((step) => (step.op === "guide" || step.op === "mark" ? [step.guide] : step.op === "centres" ? step.guides : [])));
  const own = (i: number): boolean => before.has(i) || belongs(i) || guides[i]?.sharedWith === part;
  // The lines of an arrangement are ruled after the part's own guides, before the first trace.
  let ruled = !axes;
  let turned = -1;
  for (const step of construction.steps) {
    if ((step.op === "guide" || step.op === "mark") && own(step.guide)) steps.push(step);
    if (step.op === "centres" && step.guides.some(own)) steps.push({ ...step, guides: step.guides.filter(own) });
    if (step.op === "white" && mine[step.shape]) steps.push(step);
    if ((step.op === "trace" || step.op === "thicken") && step.shapes.some((i) => mine[i])) {
      if (!ruled) for (let i = construction.guides.length; i < guides.length; i += 1) steps.push({ op: "guide", guide: i });
      ruled = true;
      steps.push({ ...step, shapes: step.shapes.filter((i) => mine[i]) });
    }
    if (step.op !== "draw" && step.op !== "turn") continue;
    const shapes = step.shapes.filter((i) => mine[i]);
    // A turn is two steps here: the flip that makes one whole of the motif, then the turn to its other places.
    const whole = step.op === "turn" ? shapes.filter((i) => construction.shapes[i].turn === 0) : shapes;
    const others = shapes.filter((i) => !whole.includes(i));
    if (whole.length > 0) steps.push({ ...step, shapes: whole });
    if (others.length > 0 && turned < 0 && show === "count") turned = steps.length;
    if (others.length > 0) steps.push({ ...step, shapes: others });
  }
  let rest = steps.length - 1;
  if (turned >= 0) {
    // A fill of the one shown can wait for a white line of another place. Here it comes before the turn.
    const unit = new Set(firstRepeat(construction.shapes, part));
    const later = steps.splice(turned);
    const waited = later.filter((step) => (step.op === "white" ? unit.has(step.shape) : "shapes" in step && step.shapes.every((i) => unit.has(i))));
    steps.push(...waited);
    rest = steps.length - 1;
    steps.push(...later.filter((step) => !waited.includes(step)));
  }
  if (steps.some((step) => step.op === "guide")) steps.push({ op: "fade" });

  return { guides, shapes: construction.shapes, steps, rest };
};

export { animatedSvg, durationOf, EXITS, fullBuilt, loopSeconds, sameSecond, sameStep, staticSvg, stepSvg, stepsOf, stepTimes, withoutGuides };
export type { AnimateOptions, Construction, Exit, Guide, Shape, Step };
