import { describe, expect, it } from "vitest";

import { make } from "../scripts/construct/make";
import type { CrestDef } from "../scripts/crests/types";
import { repeatedCircles, repeatedPlacement, singlePlacement } from "../scripts/fixtures/repeated-placement";
import { stepsModuleSource } from "../scripts/steps-module";

const fixture: CrestDef = {
  id: "placement-fixture",
  name: { en: "Berry placements", ja: "実の置き方" },
  reading: "みのおきかた",
  romaji: "mi no okikata",
  frame: "none",
  motifs: [{ motif: "nanten", count: 84, arrangement: "single" }],
  families: [],
  build: repeatedPlacement,
  construction: { en: "Place a row of compass berries seven times.", ja: "コンパスで描いた実を七列並べます。" },
  placementBuild: {
    module: new URL("../scripts/fixtures/repeated-placement.ts", import.meta.url),
    export: "repeatedPlacement",
  },
};

describe("placement steps", () => {
  it("keeps a smaller steps module byte-identical to the ordinary literal", async () => {
    const single = { ...fixture, build: singlePlacement };
    const construction = make(single);
    const literal = await stepsModuleSource("", { ...single, placementBuild: undefined }, construction);

    await expect(stepsModuleSource("", single, construction)).resolves.toBe(literal);
  });

  it("bundles and verifies an exact replay when the literal library construction exceeds the ceiling", async () => {
    const construction = make(fixture);
    expect(Buffer.byteLength(JSON.stringify(construction))).toBeGreaterThan(50 * 1024);
    const compact = await stepsModuleSource("", fixture, construction);

    expect(compact).toContain('make({ build: placement["repeatedPlacement"] })');
    expect(compact).not.toContain(JSON.stringify(construction));
    await expect(stepsModuleSource("", { ...fixture, placementBuild: undefined }, construction)).resolves.toContain("openGuides(");
  });

  it("writes the guides in short form when that is smaller, and the module opens into exactly the construction", async () => {
    const construction = make(fixture);
    const source = await stepsModuleSource("", { ...fixture, placementBuild: undefined }, construction);

    expect(source).toContain("steps: stepsOf(guides, shapes)");
    expect(Buffer.byteLength(source)).toBeLessThan(Buffer.byteLength(JSON.stringify(construction)) / 2);
  });

  it("also replays an explicit drawing that uses no stock parts", async () => {
    const circles = { ...fixture, build: repeatedCircles, placementBuild: { ...fixture.placementBuild!, export: "repeatedCircles" } };
    const construction = make(circles, (parts) => expect(parts.size).toBe(0));

    expect(Buffer.byteLength(JSON.stringify(construction))).toBeGreaterThan(50 * 1024);
    const compact = await stepsModuleSource("", circles, construction);
    expect(compact).toContain('make({ build: placement["repeatedCircles"] })');
    expect(compact).not.toContain(JSON.stringify(construction));
  });

  it("rejects a placement export that replays a different construction", async () => {
    const different = { ...fixture, placementBuild: { ...fixture.placementBuild!, export: "singlePlacement" } };

    await expect(stepsModuleSource("", different, make(fixture))).rejects.toThrow("its placement replay changed the construction");
  });
});
