// The Build page's logic (demo/compose.ts): a crest composed from the package's own drawings is still a compass-and-ruler construction.
// A composed crest is held to what every crest is held to: arcs of circles struck first and ruled lines, nothing outside the page,
// guides before ink, each shape drawn once. One copy with no frame is the catalogue's crest itself, and one in a ring is the catalogue's
// ringed crest where that is drawn the same way. The names, and the crests of the catalogue that have the same parts, are the grammar's.
import { describe, expect, it } from "vitest";

import { RING_GAP as BUILDER_GAP, RING_WEIGHT as BUILDER_WEIGHT } from "../scripts/construct/builder.ts";
import { inside, pieceStart } from "../scripts/construct/compass.ts";
import { Path } from "../scripts/construct/geo.ts";
import { behind, edgesOf, halfOf } from "../scripts/construct/playground.ts";
import { offGuides, unstruck } from "../scripts/test-helpers";
import { WORDS } from "../scripts/demo-words.ts";
import { ARRANGEMENT_COUNTS, COUNTS, FRAME_IDS, RING_GAP, RING_WEIGHT, bareUnit, canBuild, clusterOf, compose, layOut, nameOf, parsePath, placePath, placings, reachOf, ringOf, roomOf, sameDrawing, sameParts, unitFor, unitsOf, writePath } from "../demo/compose.ts";
import { STEP_LOADERS } from "./data/loaders.data";
import { MANIFEST } from "./manifest";
import { MOTIFS, TURNS, countName } from "./parts";
import { animatedSvg, fullBuilt, staticSvg, stepsOf } from "./render";
import { lateWhiteLines, orderFills } from "./white-order";

const TOOLS = { fullBuilt, orderFills, stepsOf };
const record = (id) => MANIFEST.find((one) => one.id === id);
const construction = async (id) => (await STEP_LOADERS[id]()).default;
const units = unitsOf(MANIFEST);
const unitConstructions = new Map(await Promise.all([...units.values()].map(async (one) => [one.id, await construction(one.id)])));
const say = (key, values, lang) => WORDS[lang][key].replace(/\{(\w+)\}/g, (_whole, name) => String(values?.[name] ?? ""));
const nameIn = (spec, lang) => nameOf(spec, { motifs: MOTIFS, turns: TURNS }, say, countName, lang);
const specOf = (id, rest) => ({ unit: record(id), frame: "none", arrangement: "single", count: 1, mirror: false, ...rest });

describe("path data", () => {
  it("is read and written as the package writes it: every shape and guide written to two decimals comes back the same", () => {
    let held = 0;
    for (const one of unitConstructions.values()) {
      for (const { d } of [...one.shapes, ...one.guides]) {
        if (/\.\d{3}/.test(d)) continue;
        expect(writePath(parsePath(d), 2)).toBe(d);
        held += 1;
      }
    }
    expect(held).toBeGreaterThan(2000);
  });

  it.each([0.004, 0.005, 0.006])("preserves the representable vertical run %s", (run) => {
    const d = `M38.399 107.299l11.258-6.5 0.249-0.144v${run}z`;
    const path = new Path().M([38.399, 107.299]).L([49.657, 100.799]).L([49.906, 100.655])
      .L([49.906, 100.655 + run]).Z();

    expect(placePath(d, { k: 1 })).toBe(d);
    expect(writePath(parsePath(d))).toBe(d);
    expect(path.d(3)).toBe(writePath(parsePath(d), 3));
  });

  it("uses the same shorthand at the ruler tolerance after translation", () => {
    const d = "M38.399 107.299l1 0.005";

    expect(placePath(d, { k: 1, dx: 80 })).toBe("M118.399 107.299l1 0.005");
  });

  it("places by mirroring, scaling, moving and turning, and a mirror turns every arc the other way round", () => {
    const [move, arc] = parsePath(placePath("M100 0a50 50 0 0 1 50 50", { k: 0.5, flip: true }));
    expect(move.p).toEqual([100, 50]);
    expect(arc).toMatchObject({ c: "A", r: 25, large: 0, sweep: 0, p: [75, 75] });
    // A quarter turn clockwise takes the point above the centre to the right of it.
    expect(parsePath(placePath("M100 20", { k: 1, turn: 90 }))[0].p.map(Math.round)).toEqual([180, 100]);
    expect(parsePath(placePath("M100 20", { k: 0.5, dx: 10, dy: -5 }))[0].p).toEqual([110, 55]);
  });

  it("finds exactly how far a drawing reaches from the centre", () => {
    expect(reachOf((unitConstructions.get("janome") ?? { shapes: [] }).shapes)).toBeCloseTo(96, 6);
    expect(reachOf(unitConstructions.get("ume-bachi").shapes)).toBeCloseTo(90, 2);
  });
});

describe("cutting one copy by another", () => {
  const grid = Array.from({ length: 48 * 48 }, (_, i) => [(i % 48) * 4 - 93.7183, Math.floor(i / 48) * 4 - 93.3142]);
  // A point right on an edge may fall to either side: it is wrong only where the points beside it are too.
  const wrongAt = (wrong) => grid.filter(([x, y]) => [-0.05, 0, 0.05].every((d) => wrong([x + d, y + 0.6 * d]) && wrong([x - 0.6 * d, y + d])));
  const inkOf = (shapes) => {
    const outlines = shapes.map((shape) => edgesOf(parsePath(shape.d)));
    return (p) => outlines.some((edges) => inside(edges, p));
  };
  const shapesOf = async (motif) => fullBuilt(bareUnit(units.get(motif), unitConstructions.get(units.get(motif).id), TOOLS, motif)).shapes.filter((shape) => shape.kind === "fill");

  it("reads an arc along the way it is drawn, short or long, to either side", () => {
    for (const [large, sweep, x, y] of [[0, 0, 107.071, 92.929], [0, 1, 102.929, 97.071], [1, 0, 117.071, 82.929], [1, 1, 92.929, 107.071]]) {
      const [arc] = edgesOf(parsePath(`M110 100A10 10 0 ${large} ${sweep} 100 90`));
      expect(Math.abs(arc.a1 - arc.a0) * arc.r).toBeCloseTo((large ? 15 : 5) * Math.PI, 6);
      const middle = (arc.a0 + arc.a1) / 2;
      expect(Math.hypot(arc.c[0] + arc.r * Math.cos(middle) + 100 - x, 100 - arc.c[1] - arc.r * Math.sin(middle) - y)).toBeLessThan(0.001);
    }
  });

  it("keeps exactly the upper half of a motif, also where its edges only just touch the cut", async () => {
    for (const motif of ["butterfly", "tomoe", "fire-bell", "war-fan", "dharma-wheel"]) {
      const shapes = await shapesOf(motif);
      const whole = inkOf(shapes);
      const half = inkOf(halfOf(shapes, "top", parsePath));
      expect(wrongAt((p) => half(p) !== (p[1] > 0 && whole(p))), motif).toEqual([]);
    }
  });

  it("cuts the front copy and a narrow gap out of the back one, and nothing else", async () => {
    for (const motif of ["crane", "spatterdock", "ginger-whirl"]) {
      const shapes = await shapesOf(motif);
      const turned = shapes.map((shape) => ({ ...shape, d: placePath(shape.d, { k: 1, spin: 90 }) }));
      const front = inkOf(shapes);
      const back = inkOf(turned);
      const cut = inkOf(behind(turned, shapes, parsePath));
      const corners = shapes.flatMap((shape) => edgesOf(parsePath(shape.d)).map(pieceStart));
      const around = (p) => corners.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1.4) || [0.5, 0.9, 1.3, 1.6].some((r) => Array.from({ length: 24 }, (_, i) => (i * Math.PI) / 12).some((a) => front([p[0] + r * Math.cos(a), p[1] + r * Math.sin(a)])));
      expect(wrongAt((p) => cut(p) && (front(p) || !back(p))), motif).toEqual([]);
      expect(wrongAt((p) => back(p) && !cut(p) && !front(p) && !around(p)), motif).toEqual([]);
    }
  }, 30000);
});

describe("the frames", () => {
  it("are the weights and the white gap the builder's rings are made with", () => {
    expect(RING_WEIGHT["ring-thin"]).toBe(BUILDER_WEIGHT["ring-thin"]);
    expect(RING_WEIGHT["ring-medium"]).toBe(BUILDER_WEIGHT["ring-medium"]);
    expect(RING_GAP).toBe(BUILDER_GAP);
    expect(FRAME_IDS).toEqual(["none", "ring-thread", "ring-thin", "ring-medium", "ring-thick", "lozenge", "hexagon", "iori", "mokko"]);
  });

  it("are drawn as the catalogue draws them: the same shape, the same two circles, for each ring", async () => {
    for (const [frame, id] of [["ring-thin", "eiraku-sen"], ["ring-medium", "maru-ni-ume-bachi"]]) {
      const made = ringOf(frame);
      const real = await construction(id);
      expect(made.shape.d).toBe(real.shapes[0].d);
      expect(made.shape.rule).toBe("evenodd");
      expect(made.guides.map((g) => g.d)).toEqual(real.guides.filter((g) => g.part === "frame").map((g) => g.d));
    }
  });

  it("leave the room inside the ring less the white gap, and the whole layout circle with none", () => {
    expect(roomOf("none")).toBe(96);
    expect(roomOf("ring-medium")).toBeCloseTo(96 - 16.8 - 3.5, 9);
    expect(roomOf("ring-thin")).toBeCloseTo(96 - 6.4 - 3.5, 9);
  });
});

describe("what can be built", () => {
  it("is the counts each arrangement can really be set out at, and no others", () => {
    expect(Object.keys(ARRANGEMENT_COUNTS)).toEqual(["single", "radial", "ring", "rows", "facing", "triangle", "head-in", "tail-in", "crossed", "opposed", "apart", "chasing", "split", "stacked"]);
    for (const [arrangement, counts] of Object.entries(ARRANGEMENT_COUNTS)) for (const n of COUNTS) expect(canBuild(arrangement, n)).toBe(counts.includes(n));
    expect(() => compose({ unit: unitConstructions.get("janome"), arrangement: "facing", count: 3 }, TOOLS)).toThrow(RangeError);
    expect(() => compose({ unit: unitConstructions.get("janome"), frame: "unknown" }, TOOLS)).toThrow(RangeError);
  });

  it("sets copies out in circles that touch one another and the room, and a row across its diameter", () => {
    for (const arrangement of ["radial", "ring"]) {
      for (const n of ARRANGEMENT_COUNTS[arrangement]) {
        for (const room of [96, 75.7]) {
          const places = placings(arrangement, n, room, 90, true);
          const r = places[0].k * 96;
          expect(places).toHaveLength(n);
          // Each copy's circle touches the room's, and the next copy's.
          expect(places[0].pitch + r).toBeCloseTo(room, 9);
          const [a, b] = [places[0], places[1]];
          expect(Math.hypot(a.dx - b.dx, a.dy - b.dy)).toBeCloseTo(2 * r, 9);
        }
      }
    }
    for (const n of ARRANGEMENT_COUNTS.rows) {
      const places = placings("rows", n, 96, 90, false);
      const r = places[0].k * 96;
      expect(places[0].dx - r).toBeCloseTo(-96, 9);
      expect(places[n - 1].dx + r).toBeCloseTo(96, 9);
    }
  });
});

describe("composing", () => {
  const unframed = MANIFEST.filter((one) => one.frame === "none" && one.motifs.length === 1 && one.redrawing !== true);

  it("has unframed crests and units across the catalogue", () => {
    expect(unframed.length).toBeGreaterThan(90);
    expect(units.size).toBeGreaterThan(60);
  });

  it.each(unframed.map((one) => one.id))("keeps %s exact with one copy and no frame", async (id) => {
    const unit = await construction(id);
    const made = compose({ unit, frame: "none", arrangement: "single", count: 1 }, TOOLS);
    expect(made.shapes.map((s) => [s.d, s.group, s.unit, s.turn, s.flip, s.part]), id).toEqual(unit.shapes.map((s) => [s.d, s.group, s.unit, s.turn, s.flip, s.part]));
    expect(made.guides.filter((g) => g.type === "circle").map((g) => [g.d, g.width, g.part]), id).toEqual(unit.guides.filter((g) => g.type === "circle").map((g) => [g.d, g.width, g.part]));
    expect(made.guides.filter((g) => g.type === "line").map((g) => g.d).sort(), id).toEqual(unit.guides.filter((g) => g.type === "line").map((g) => g.d).sort());
    expect(made.steps, id).toEqual(unit.steps);
  });

  it("is the catalogue's ringed crest, to a few hundredths, where that crest is its twin drawn the same way", async () => {
    const same = [];
    for (const ringed of MANIFEST) {
      if (!ringed.frame.startsWith("ring-") || !FRAME_IDS.includes(ringed.frame) || ringed.variantKind !== "frame") continue;
      const base = record(ringed.base);
      if (!units.has(base.motifs[0]?.motif) || base.frame !== "none" || base.motifs.length !== 1 || base.redrawing === true) continue;
      const made = compose({ unit: await construction(base.id), frame: ringed.frame, arrangement: "single", count: 1 }, TOOLS);
      if (sameDrawing(made.shapes, (await construction(ringed.id)).shapes, 0.05)) same.push(ringed.id);
    }
    expect(same.length).toBeGreaterThanOrEqual(14);
    for (const id of ["maru-ni-katabami", "maru-ni-kikyo", "maru-ni-mitsu-icho"]) expect(same).toContain(id);
  });

  it("keeps maru-ni-hidari-manji drawn from its own cell, not as the plain manji in a ring", async () => {
    const made = compose({ unit: await construction("hidari-manji"), frame: "ring-medium", arrangement: "single", count: 1 }, TOOLS);
    expect(sameDrawing(made.shapes, (await construction("maru-ni-hidari-manji")).shapes, 0.05)).toBe(false);
  });

  it("keeps maru-ni-ume-bachi drawn from its own cell, not as the plain plum bowl in a ring", async () => {
    const made = compose({ unit: await construction("ume-bachi"), frame: "ring-medium", arrangement: "single", count: 1 }, TOOLS);
    expect(sameDrawing(made.shapes, (await construction("maru-ni-ume-bachi")).shapes, 0.05)).toBe(false);
  });

  it("keeps maru-ni-narabi-ya drawn from its own cell, not as the plain pair in a ring", async () => {
    const made = compose({ unit: await construction("narabi-ya"), frame: "ring-medium", arrangement: "single", count: 1 }, TOOLS);
    expect(sameDrawing(made.shapes, (await construction("maru-ni-narabi-ya")).shapes, 0.05)).toBe(false);
  });

  it("draws the ringed left three-comma tomoe from its own proportions", async () => {
    const id = "maru-ni-hidari-mitsu-tomoe";
    const unit = await construction("hidari-mitsu-tomoe");
    const ringed = compose({ unit, frame: "ring-medium", arrangement: "single", count: 1 }, TOOLS);
    expect(record(id).variantKind).toBe("form");
    expect(sameDrawing(ringed.shapes, (await construction(id)).shapes, 0.05)).toBe(false);
  });

  it.each(["maru-ni-omodaka", "itowa-ni-omodaka", "maru-ni-agehacho"])("keeps the independently drawn book form of %s", async (id) => {
    const ringed = record(id);
    const plain = await construction(ringed.base);
    const made = compose({ unit: plain, frame: ringed.frame, arrangement: "single", count: 1 }, TOOLS);
    const motif = (shapes) => shapes.filter((shape) => shape.part !== "frame");
    const drawn = await construction(ringed.id);

    expect(ringed.variantKind).toBe("form");
    expect(sameDrawing(made.shapes, drawn.shapes, 0.05)).toBe(false);
    expect(sameDrawing(motif(made.shapes), motif(drawn.shapes), 0.05)).toBe(false);
  });

  const COMBOS = [
    { frame: "ring-medium", arrangement: "ring", count: 3 },
    { frame: "none", arrangement: "radial", count: 4, mirror: true },
    { frame: "ring-thin", arrangement: "rows", count: 3 },
    { frame: "none", arrangement: "facing", count: 2 },
    { frame: "ring-medium", arrangement: "single", count: 1 },
    { frame: "ring-thin", arrangement: "radial", count: 7 },
  ];

  // A vectorised book contour has curves no circle struck, so it is composed as drawn and has no struck guides to check.
  const struckUnits = [...units].filter(([, one]) => one.frame === "none" && one.motifs.length === 1 && !unitConstructions.get(one.id).shapes.some(({ d }) => /c/i.test(d)));

  it.each(struckUnits)("draws %s in the page with struck guides in six arrangements", (motif, one) => {
    const unit = unitConstructions.get(one.id);
    for (const combo of COMBOS) {
      const made = compose({ unit, ...combo }, TOOLS);
      const label = `${motif} ${JSON.stringify(combo)}`;
      const bad = unstruck(made);
      expect(bad.arcs + bad.lines + bad.bare, label).toBe(0);
      const off = offGuides(made);
      expect(off.arcs + off.edges + off.curves, label).toBe(0);
      for (const { d } of [...made.shapes, ...made.guides]) expect(d, label).not.toMatch(/[^MmLlHhVvAaZz\d\s.,-]/);
      expect(reachOf(made.shapes), label).toBeLessThan(99);
      // The compass widths are numbered from 1, the smallest first, and each circle says where it stands.
      const circles = made.guides.filter((g) => g.type === "circle");
      const widths = [...new Set(circles.map((g) => g.width))].sort((a, b) => a - b);
      expect(widths, label).toEqual(widths.map((_, i) => i + 1));
      for (const g of circles) expect(g.at, label).toHaveLength(2);
    }
  });

  it("has guides before ink and each shape drawn exactly once, so the animation plays", () => {
    for (const id of ["ume-bachi", "hitotsu-tsuru-aoi", "hidari-hitotsu-tomoe", "kikyo", "agehacho", "mitsu-uroko"]) {
      const unit = unitConstructions.get(id);
      for (const combo of COMBOS) {
        const made = compose({ unit, ...combo }, TOOLS);
        const lastGuide = Math.max(...made.steps.flatMap((step, i) => (step.op === "guide" || step.op === "mark" || step.op === "centres" ? [i] : [])));
        const firstInk = made.steps.findIndex((step) => step.op === "trace");
        expect(lastGuide, `${id} ${JSON.stringify(combo)}`).toBeLessThan(firstInk);
        const drawn = made.steps.flatMap((step) => (step.op === "draw" || (step.op === "turn" && step.outlineOnly !== true) ? step.shapes : [])).sort((a, b) => a - b);
        expect(drawn).toEqual(made.shapes.map((_, i) => i));
        const svg = animatedSvg(made, { id: "kc-test", speed: 4 });
        expect(svg).toContain("@keyframes");
        expect(svg).not.toMatch(/NaN|undefined/);
        expect(staticSvg(made)).not.toMatch(/NaN|undefined/);
      }
    }
  });

  it.each([
    ["chigai-icho", { frame: "ring-medium" }],
    ["mitsu-tsuru-aoi-maru", { frame: "ring-thin" }],
    ["mitsu-tsuru-aoi-maru", { arrangement: "radial", count: 3 }],
    ["mitsu-tsuru-aoi-maru", { frame: "ring-thin", arrangement: "radial", count: 5, mirror: true }],
    ["mitsu-tsuru-aoi-maru", { arrangement: "facing", count: 2 }],
  ])("rules both edges of a white line before any fill across it: %s %o", async (id, combo) => {
    const made = compose({ unit: await construction(id), ...combo }, TOOLS);
    // Laid out without waiting, a fill comes before a white line across it, so each of these needs the order.
    const unordered = stepsOf(made.guides, made.shapes);
    expect(lateWhiteLines(made.shapes, unordered).size).toBeGreaterThan(0);
    for (const built of [made, fullBuilt(made)]) expect([...lateWhiteLines(built.shapes, built.steps)]).toEqual([]);
    const filled = (steps) => steps.flatMap((step) => (step.op === "draw" || (step.op === "turn" && step.outlineOnly !== true) ? step.shapes : [])).sort((a, b) => a - b);
    expect(filled(made.steps)).toEqual(made.shapes.map((_, i) => i));
    const ruled = (steps) => steps.filter((step) => step.op === "white");
    expect(ruled(made.steps)).toEqual(ruled(unordered));
  });

  it("keeps white lines before the fills across them for every motif, frame and arrangement", () => {
    for (const [motif, one] of units) {
      const unit = bareUnit(one, unitConstructions.get(one.id), TOOLS, motif);
      for (const combo of COMBOS) {
        const made = compose({ unit, ...combo }, TOOLS);
        expect([...lateWhiteLines(made.shapes, made.steps)], `${motif} ${JSON.stringify(combo)}`).toEqual([]);
      }
    }
  });

  it("builds the first copy in full and the others as it turned, or mirrored, never as copies that move", () => {
    const turned = compose({ unit: unitConstructions.get("hidari-hitotsu-tomoe"), frame: "ring-medium", arrangement: "radial", count: 3 }, TOOLS);
    const [frame, first, second, third] = turned.shapes;
    expect([frame.part, first.unit, second.unit, third.unit]).toEqual(["frame", 0, 1, 2]);
    expect([first.turn, second.turn, third.turn]).toEqual([undefined, 120, -120]);
    expect(second.d).toBe(placePath(first.d, { k: 1, turn: 120 }, 3));
    expect(turned.steps.filter((step) => step.op === "turn")).toHaveLength(1);
    // Only the first copy's circles are struck: the others are shown by the turn, not struck again where the first was turned to.
    const own = turned.guides.filter((g) => g.part !== "frame" && g.type === "circle" && Math.hypot(g.at[0] - 100, g.at[1] - 100) > 1);
    expect(own.length).toBeGreaterThan(0);
    for (const g of own) for (const angle of [120, -120]) {
      const [dx, dy, a] = [g.at[0] - 100, g.at[1] - 100, (angle * Math.PI) / 180];
      const there = [100 + dx * Math.cos(a) - dy * Math.sin(a), 100 + dx * Math.sin(a) + dy * Math.cos(a)];
      expect(turned.guides.some((other) => other.type === "circle" && other.width === g.width && Math.hypot(other.at[0] - there[0], other.at[1] - there[1]) < 0.1)).toBe(false);
    }
    const pair = compose({ unit: unitConstructions.get("hidari-hitotsu-tomoe"), arrangement: "facing", count: 2 }, TOOLS);
    expect(pair.shapes.map((s) => [s.unit, s.turn, s.flip])).toEqual([[0, undefined, undefined], [1, 0, true]]);
    expect(unstruck(pair).arcs).toBe(0);
  });

  it("turns a left tomoe into a right one when it is mirrored", async () => {
    const mirrored = compose({ unit: await construction("hidari-futatsu-tomoe"), mirror: true }, TOOLS);
    expect(sameDrawing(mirrored.shapes, (await construction("migi-futatsu-tomoe")).shapes, 0.1)).toBe(true);
  });

  it("draws the ringed right three-comma tomoe from its own proportions", async () => {
    const id = "maru-ni-migi-mitsu-tomoe";
    const unit = await construction("migi-mitsu-tomoe");
    const ringed = compose({ unit, frame: "ring-medium", arrangement: "single", count: 1 }, TOOLS);
    expect(record(id).variantKind).toBe("form");
    expect(sameDrawing(ringed.shapes, (await construction(id)).shapes, 0.05)).toBe(false);
  });

  it("gives the animation its order: the circles by compass width, and the lines after", () => {
    const made = compose({ unit: unitConstructions.get("kikyo"), frame: "ring-medium", arrangement: "ring", count: 5 }, TOOLS);
    const kinds = made.guides.map((g) => g.type);
    expect(kinds.indexOf("line")).toBeGreaterThan(kinds.lastIndexOf("circle"));
    expect(made.guides[0].d).toBe(ringOf("ring-medium").guides[0].d);
  });

  it("keeps the builder's order for the underdrawing: every crest's guides laid out again come out the same circles in the same order, and the same lines", async () => {
    for (const one of MANIFEST) {
      if (one.redrawing === true) continue;
      const real = await construction(one.id);
      const again = layOut(real.guides.map((g) => ({ ...g })));
      expect(again.filter((g) => g.type === "circle").map((g) => [g.d, g.width, g.part]), one.id).toEqual(real.guides.filter((g) => g.type === "circle").map((g) => [g.d, g.width, g.part]));
      expect(again.filter((g) => g.type === "line").map((g) => g.d).sort(), one.id).toEqual(real.guides.filter((g) => g.type === "line").map((g) => g.d).sort());
    }
  });
});

describe("the motifs", () => {
  it("prefer an unframed drawing of one motif and include the parts of other crests", () => {
    for (const [motif, one] of units) {
      expect(one.motifs.some((part) => part.motif === motif)).toBe(true);
      expect(one.redrawing).not.toBe(true);
      const unit = bareUnit(one, unitConstructions.get(one.id), TOOLS, motif);
      expect(unit.shapes.length, motif).toBeGreaterThan(0);
      expect(unit.shapes.some((s) => s.part === "frame"), motif).toBe(false);
      if (one.motifs.length > 1) expect(unit.shapes.every((s) => s.part === motif), motif).toBe(true);
    }
    expect(unitFor(MANIFEST, "tomoe").id).toBe("hidari-hitotsu-tomoe");
    expect(unitFor(MANIFEST, "plum").id).toBe("ume-bachi");
    expect(unitFor(MANIFEST, "karahana").id).toBe("karahana");
    expect(unitFor(MANIFEST, "wisteria").id).toBe("sagari-fuji");
    const available = MANIFEST.filter((entry) => (entry.frame === "none" || entry.frame in RING_WEIGHT) && entry.redrawing !== true);
    expect(new Set(units.keys())).toEqual(new Set(available.flatMap((entry) => entry.motifs.map((part) => part.motif))));
  });

  it("takes the mountain path out of its ring and the swallow out of the waves", () => {
    const mountain = units.get("mountain-path");
    expect(mountain.id).toBe("maru-ni-yamamichi");
    const bare = bareUnit(mountain, unitConstructions.get(mountain.id), TOOLS);
    expect(reachOf(bare.shapes)).toBeCloseTo(96, 1);
    expect(bare.guides.some((g) => g.part === "frame")).toBe(false);
    const swallow = units.get("swallow");
    expect(swallow.id).toBe("nami-ni-tsubame");
    const birds = bareUnit(swallow, unitConstructions.get(swallow.id), TOOLS, "swallow");
    expect(birds.shapes.every((s) => s.part === "swallow")).toBe(true);
    expect(nameIn(specOf(swallow.id, { motif: "swallow" }), "ja")).toBe("燕");
  });
});

describe("what the catalogue says of it", () => {
  const found = (id, rest) => sameParts(MANIFEST, specOf(id, rest)).map((one) => one.id);

  it("finds the crest with the same frame, motif, count and arrangement", () => {
    expect(found("ume-bachi", { frame: "ring-medium" })).toEqual(["maru-ni-ume-bachi"]);
    expect(found("karahana", { arrangement: "ring", count: 3 })).toEqual(["mitsumori-karahana"]);
    expect(found("hidari-hitotsu-tomoe", { frame: "ring-medium", arrangement: "radial", count: 3 })).toEqual(["maru-ni-hidari-mitsu-tomoe"]);
    expect(found("hidari-hitotsu-tomoe", { frame: "ring-medium", arrangement: "radial", count: 3, mirror: true })).toEqual(["maru-ni-migi-mitsu-tomoe"]);
    expect(found("hidari-hitotsu-tomoe", { arrangement: "ring", count: 3 })).toEqual(["mitsumori-hitotsu-tomoe"]);
    expect(found("hidari-hitotsu-tomoe", { arrangement: "ring", count: 7 })).toEqual(["tomoe-shichiyo"]);
  });

  it("recognises the source drawing and a circle turned in place", () => {
    expect(found("kage-no-masu", { form: "solid" })).toEqual(["kage-no-masu"]);
    expect(found("janome", { angle: 90 })).toEqual(["janome"]);
  });

  it("finds nothing where the parts are not a crest's: a count that is not the motif's, an upright cluster of a turned motif, a mirror the catalogue does not name", () => {
    expect(found("ume-bachi", { arrangement: "ring", count: 3 })).toEqual([]);
    expect(found("hidari-hitotsu-tomoe", { arrangement: "ring", count: 3, mirror: true })).toEqual([]);
    expect(found("hidari-manji", { mirror: true })).toEqual([]);
    expect(found("janome", { arrangement: "rows", count: 4 })).toEqual([]);
  });

  it("knows a drawing from another: a ring's twin is the same, a cluster set out its own way is not", async () => {
    const one = compose({ unit: unitConstructions.get("mitsu-icho"), frame: "ring-medium" }, TOOLS);
    expect(sameDrawing(one.shapes, (await construction("maru-ni-mitsu-icho")).shapes)).toBe(true);
    const three = compose({ unit: unitConstructions.get("karahana"), arrangement: "ring", count: 3 }, TOOLS);
    expect(sameDrawing(three.shapes, (await construction("mitsumori-karahana")).shapes)).toBe(false);
  });
});

describe("the names", () => {
  it("names only the chosen frame when the source has a ring", () => {
    const spec = specOf("futowa-ni-hitotsu-koma");
    expect(nameIn(spec, "en")).toBe("One shogi piece");
    expect(nameIn({ ...spec, frame: "ring-medium" }, "en")).toBe("One shogi piece in a medium ring");
  });

  it("uses the rabbit motif name in combinations while keeping the published crest name", () => {
    const three = specOf("usagi", { arrangement: "ring", count: 3 });
    const five = specOf("usagi", { arrangement: "radial", count: 5 });
    const pair = specOf("usagi", { arrangement: "facing", count: 2 });

    expect(three.unit.name).toMatchObject({ en: "Front-facing rabbit", ja: "真向き兎" });
    expect(nameIn(three, "en")).toBe("Rabbit, three clustered");
    expect(nameIn(three, "ja")).toBe("三つ盛り兎");
    expect(nameIn(five, "ja")).toBe("五つ兎");
    expect(nameIn(pair, "en")).toBe("Rabbit, a facing pair");
  });

  it("are said in the crest grammar, in English and in Japanese", () => {
    const plum = specOf("ume-bachi", { frame: "ring-medium", arrangement: "ring", count: 3 });
    expect(nameIn(plum, "ja")).toBe("丸に三つ盛り梅鉢");
    expect(nameIn(plum, "en")).toBe("Plum bowl, three clustered in a medium ring");
    expect(nameIn(specOf("ume-bachi", { frame: "ring-thin" }), "ja")).toBe("丸に梅鉢");
    expect(nameIn(specOf("karahana", { arrangement: "ring", count: 3 }), "ja")).toBe("三つ盛り唐花");
    expect(nameIn(specOf("karahana", { arrangement: "ring", count: 5 }), "ja")).toBe("五つ盛り唐花");
    expect(nameIn(specOf("karahana", { arrangement: "rows", count: 2 }), "ja")).toBe("二つ並び唐花");
    expect(nameIn(specOf("karahana", { arrangement: "facing", count: 2 }), "ja")).toBe("向かい唐花");
    expect(nameIn(specOf("karahana", { arrangement: "facing", count: 2 }), "en")).toBe("Arabesque flower, a facing pair");
  });

  it("name copies turned about the centre by the count alone, as the crest books do (六つ唐花), and say how in English", () => {
    expect(nameIn(specOf("karahana", { arrangement: "radial", count: 5 }), "ja")).toBe("五つ唐花");
    expect(nameIn(specOf("karahana", { arrangement: "radial", count: 5 }), "en")).toBe("Arabesque flower, five turned about the centre");
    expect(nameIn(specOf("karahana", { frame: "ring-thin", arrangement: "radial", count: 6 }), "ja")).toBe("丸に六つ唐花");
    for (const name of Object.values(WORDS.ja)) expect(name).not.toContain("巡り");
  });

  it("name a motif with a turn by turn, count and motif, exactly as the catalogue names its tomoe", () => {
    expect(nameIn(specOf("hidari-hitotsu-tomoe", { frame: "ring-medium", arrangement: "radial", count: 3 }), "ja")).toBe("丸に左三つ巴");
    expect(nameIn(specOf("hidari-hitotsu-tomoe", { frame: "ring-medium", arrangement: "radial", count: 3, mirror: true }), "ja")).toBe("丸に右三つ巴");
    expect(nameIn(specOf("hidari-hitotsu-tomoe", { mirror: true }), "en")).toBe("Right tomoe");
    expect(nameIn(specOf("hidari-hitotsu-tomoe", { arrangement: "radial", count: 3 }), "en")).toBe("Left tomoe, three turned about the centre");
    // Single and radial tomoe use the directional name. Upright clusters have separate catalogue names.
    let held = 0;
    for (const one of MANIFEST) {
      const use = one.motifs[0];
      if (use.motif !== "tomoe" || one.motifs.length !== 1 || use.turn === undefined) continue;
      if (use.arrangement !== "single" && use.arrangement !== "radial") continue;
      const spec = specOf("hidari-hitotsu-tomoe", { frame: one.frame, arrangement: use.arrangement, count: use.count, mirror: use.turn === "right" });
      expect(sameParts(MANIFEST, spec).map((found) => found.id), one.id).toContain(one.id);
      expect(nameIn(spec, "ja"), one.id).toBe(one.name.ja);
      held += 1;
    }
    expect(held).toBeGreaterThanOrEqual(9);
  });

  it("swap 左 and 右 in a unit's own name when it is mirrored, and say 左右反転 only where there is none", () => {
    expect(nameIn(specOf("hidari-manji", { mirror: true }), "ja")).toBe("右万字");
    expect(nameIn(specOf("hidari-manji", { mirror: true }), "en")).toBe("Right manji");
    expect(nameIn(specOf("hidari-manji", { frame: "ring-medium" }), "ja")).toBe("丸に左万字");
    expect(nameIn(specOf("karigane", { mirror: true }), "ja")).toBe("雁金（左右反転）");
    expect(nameIn(specOf("karigane", { mirror: true }), "en")).toBe("Wild goose (mirrored)");
  });
});

describe("the additional choices", () => {
  const unit = unitConstructions.get("janome");

  it("uses the package's weights and leaves space inside every frame", () => {
    expect(RING_WEIGHT).toEqual(BUILDER_WEIGHT);
    for (const frame of FRAME_IDS.slice(1)) {
      const made = compose({ unit, frame }, TOOLS);
      const border = made.shapes.filter((s) => s.part === "frame");
      expect(border.length, frame).toBeGreaterThan(0);
      expect(reachOf(border), frame).toBeLessThan(99);
      expect(made.guides.some((g) => g.part === "frame"), frame).toBe(true);
      expect(made.steps.some((s) => s.op === "draw" && s.part === "frame"), frame).toBe(true);
      if (frame === "hexagon") expect(made.guides.find((g) => g.marks)?.marks).toHaveLength(6);
    }
  });

  it("turns the motif before moving it, leaving the frame fixed", () => {
    expect(parsePath(placePath("M100 20", { k: 0.5, spin: 90, dx: -30 }))[0].p).toEqual([110, 100]);
    const options = { unit: unitConstructions.get("kikyo"), frame: "ring-thin" };
    const plain = compose(options, TOOLS);
    const turned = compose({ ...options, angle: 90 }, TOOLS);
    expect(turned.shapes[0]).toEqual(plain.shapes[0]);
    expect(turned.shapes[1].d).not.toBe(plain.shapes[1].d);
    expect(sameParts(MANIFEST, specOf("kikyo", { frame: "ring-medium", angle: 90 }))).toEqual([]);
  });

  it("points the first copy in, out or along the circle, then turns it round the centre", () => {
    const arrow = { guides: [], shapes: [{ part: "arrow", kind: "fill", group: 1, d: "M100 4l10 96h-20z" }], steps: [] };
    for (const [arrangement, tip] of [["head-in", [100, 100]], ["tail-in", [100, 4]], ["chasing", [148, 52]]]) {
      const made = compose({ unit: arrow, arrangement, count: 2 }, TOOLS);
      expect(parsePath(made.shapes[0].d)[0].p).toEqual(tip);
      expect(made.shapes[1].turn).toBe(180);
    }
    const pair = compose({ unit: arrow, arrangement: "opposed", count: 2 }, TOOLS);
    expect(pair.shapes.map((s) => parsePath(s.d)[0].p)).toEqual([[100, 100], [100, 100]]);
    expect(placings("apart", 3, 96, 96, false)[0].k).toBeLessThan(placings("ring", 3, 96, 96, false)[0].k);
  });

  it("splits the motif with a gap and keeps only the upper half for a peeping crest", () => {
    const split = compose({ unit, arrangement: "split", count: 2, angle: 90 }, TOOLS);
    const coordinates = (made, axis) => made.shapes.flatMap((s) => parsePath(s.d).filter((p) => p.c !== "Z").map((p) => p.p[axis]));
    const x = coordinates(split, 0);
    expect(x.some((v) => v < 94)).toBe(true);
    expect(x.some((v) => v > 106)).toBe(true);
    expect(x.every((v) => v <= 94 || v >= 106)).toBe(true);
    const peek = compose({ unit, form: "peek" }, TOOLS);
    expect(Math.max(...coordinates(peek, 1))).toBeCloseTo(100);
    expect(staticSvg(peek)).toContain("<path");
  });

  it("leaves the ring solid with both weights of outline", () => {
    for (const [form, width] of [["kage", 1.6], ["chukage", 4.8]]) {
      const made = compose({ unit, frame: "ring-medium", form }, TOOLS);
      expect(made.shapes[0].kind).toBe("fill");
      expect(made.shapes[1].width).toBe(width);
      expect(staticSvg(made)).toContain(`stroke-width="${width}"`);
      expect(animatedSvg(made)).toContain("@keyframes");
    }
  });

  it("cuts the back copy where two motifs overlap", () => {
    const bar = { guides: [], shapes: [{ part: "bar", kind: "fill", group: 1, d: "M90 20h20v160h-20z" }], steps: [] };
    for (const arrangement of ["crossed", "stacked"]) {
      const made = compose({ unit: bar, arrangement, count: 2 }, TOOLS);
      expect(made.shapes).toHaveLength(2);
      expect(made.shapes[0].rule).toBe("evenodd");
      const [back, front] = made.shapes.map((shape) => edgesOf(parsePath(shape.d)));
      expect(inside(front, [0, 0])).toBe(true);
      expect(inside(back, [0, 0])).toBe(false);
      // Walk along the back bar from the centre, across the front edge and its paper gap.
      const crossed = arrangement === "crossed";
      const scale = 96 / Math.hypot(10, 80);
      const edge = crossed ? 10 * scale : 80 * 0.7 * scale - 0.3 * 96;
      const point = (distance) => crossed ? [distance * Math.SQRT1_2, -distance * Math.SQRT1_2] : [0, distance];
      expect(inside(front, point(edge + 0.5))).toBe(false);
      expect(inside(back, point(edge + 0.5))).toBe(false);
      expect(inside(back, point(edge + 2))).toBe(true);
      expect(made.steps.filter((s) => s.op === "draw")).toHaveLength(2);
    }
  });

  it("uses the book's three blossoms and names the cluster in both languages", async () => {
    const spec = specOf("ume-bachi", { arrangement: "triangle", count: 3, frame: "ring-medium", cluster: clusterOf(MANIFEST, "plum") });
    expect(clusterOf(MANIFEST, "plum").id).toBe("mitsumori-ume");
    expect(clusterOf(MANIFEST, "karahana").id).toBe("mitsumori-karahana");
    expect(nameIn(spec, "ja")).toBe("丸に三つ盛り梅");
    expect(nameIn(spec, "en")).toBe("Three plum blossoms stacked in a ring");
    const cluster = await construction("mitsumori-ume");
    const plain = { ...spec, frame: "none" };
    const made = compose({ ...plain, unit: unitConstructions.get("ume-bachi"), cluster }, TOOLS);
    expect(sameDrawing(made.shapes, cluster.shapes)).toBe(true);
    expect(sameParts(MANIFEST, plain).map((one) => one.id)).toEqual(["mitsumori-ume"]);
  });

  it("counts the leaves in each gathered copy and the divisions in a split", () => {
    for (const arrangement of ["head-in", "tail-in"]) {
      const spec = specOf("mitsu-icho", { arrangement, count: 3 });
      expect(sameParts(MANIFEST, spec)).toEqual([]);
      const leaves = specOf("omodaka", { arrangement, count: 3 });
      expect(sameParts(MANIFEST, leaves).map((one) => one.id)).toContain("mitsu-yose-omodaka");
    }
    const split = { arrangement: "split", count: 2 };
    expect(sameParts(MANIFEST, specOf("mitsu-icho", split))).toEqual([]);
    expect(sameParts(MANIFEST, specOf("kiri-bishi", split)).map((one) => one.id)).toContain("wari-giri");
  });

  it("distinguishes arc directions and curve controls with the same endpoints", () => {
    const shape = (d) => [{ part: "flower", kind: "fill", group: 1, d }];
    expect(sameDrawing(shape("M50 100a50 50 0 0 1 100 0"), shape("M50 100a50 50 0 0 0 100 0"))).toBe(false);
    expect(sameDrawing(shape("M50 100c10 5 20 5 30 0"), shape("M50 100c10 6 20 5 30 0"))).toBe(false);
  });
});
