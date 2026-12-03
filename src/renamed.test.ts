// A renamed crest keeps its old id: it loads the same crest, the manifest finds it, and its files stand beside the new crest's.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, describe, expect, it, vi } from "vitest";

import { writeRenamedFiles } from "../scripts/renamed-files.mjs";
import { crestId, crestUrl, isCrestId } from "./index";
import { crest, crestConstruction, crestSteps } from "./load";
import { RENAMED_IDS, manifest } from "./manifest";
import { crestName } from "./names";

vi.mock("./data/renamed.data", () => ({ RENAMED: { "old-janome": "janome" } }));

describe("an id that was renamed", () => {
  it("is listed with the id it became", () => {
    expect(RENAMED_IDS).toEqual({ "old-janome": "janome" });
  });

  it("loads the same crest, its construction and its text", async () => {
    expect(await crest("old-janome")).toBe(await crest("janome"));
    expect(await crest(" Old Janome ")).toBe(await crest("janome"));
    expect((await crestSteps("old-janome"))?.steps.length).toBe((await crestSteps("janome"))?.steps.length);
    expect(await crestConstruction("old-janome")).toEqual(await crestConstruction("janome"));
    expect(await crest("old-nope")).toBeNull();
  });

  it("is found in the manifest and the names, as the crest it became", () => {
    expect(manifest("old-janome")?.id).toBe("janome");
    expect(crestName("old-janome", "ja")).toBe("蛇の目");
  });

  it("gives the new id from crestId and crestUrl, and is not itself one of the crest ids", () => {
    expect(crestId("Old Janome")).toBe("janome");
    expect(crestUrl("old-janome", { base: "/c" })).toBe("/c/janome.svg");
    expect(isCrestId("old-janome")).toBe(false);
  });
});

describe("the files of a renamed id", () => {
  const dist = mkdtempSync(join(tmpdir(), "kamon-renamed-"));
  afterAll(() => rmSync(dist, { recursive: true, force: true }));

  it("are the new crest's own, from the module, the steps and the SVG file", async () => {
    for (const folder of ["crests", "steps", "svg"]) mkdirSync(join(dist, folder));
    writeFileSync(join(dist, "crests", "janome.js"), 'const svg = "<svg/>";\nexport { svg as default, svg };\n');
    writeFileSync(join(dist, "steps", "janome.js"), 'const construction = { steps: [] };\nconst description = { en: "a", ja: "b" };\nexport { construction as default, construction, description };\n');
    writeFileSync(join(dist, "svg", "janome.svg"), "<svg/>\n");
    writeRenamedFiles({ "old-janome": "janome" }, dist);
    const module = (await import(join(dist, "crests", "old-janome.js"))) as { default: string; svg: string };
    expect([module.default, module.svg]).toEqual(["<svg/>", "<svg/>"]);
    const steps = (await import(join(dist, "steps", "old-janome.js"))) as { default: unknown; description: { en: string } };
    expect([steps.default, steps.description.en]).toEqual([{ steps: [] }, "a"]);
    expect(readFileSync(join(dist, "svg", "old-janome.svg"), "utf8")).toBe("<svg/>\n");
    expect(readFileSync(join(dist, "crests", "old-janome.d.ts"), "utf8")).toContain('from "./janome.js"');
  });
});
