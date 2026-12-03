// Every crest has a revision, counted by `pnpm data` from the fingerprint of its drawing: it moves when the drawing does, and for nothing else.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { LEDGER, NEXT, currentOf, hashOf, readLedger, shippedText, updateLedger } from "../scripts/revisions.mjs";
import type { Ledger } from "../scripts/revisions.mjs";
import { RENAMED } from "../scripts/crests/renamed";
import { LOADERS } from "./data/loaders.data";
import { MANIFEST } from "./manifest";
import type { RevisionsFile } from "./manifest.types";

const entry = (revision: number, version: string, hash: string) => ({ revision, version, hash });

describe("the revision ledger, as it is updated", () => {
  const released: Ledger = { janome: [entry(1, "1.0.0", "aaaa")], kiri: [entry(1, "1.0.0", "bbbb"), entry(2, "1.2.0", "cccc")] };

  it("leaves every crest as it was when no drawing changed", () => {
    expect(updateLedger(released, { janome: "aaaa", kiri: "cccc" })).toEqual(released);
  });

  it("takes a new crest in at revision 1, marked next until a release stamps it", () => {
    const next = updateLedger(released, { janome: "aaaa", kiri: "cccc", fuji: "dddd" });
    expect(next.fuji).toEqual([entry(1, NEXT, "dddd")]);
    expect(updateLedger(next, { janome: "aaaa", kiri: "cccc", fuji: "dddd" }, { release: true, version: "1.1.0" }).fuji).toEqual([entry(1, "1.1.0", "dddd")]);
  });

  it("gives a crest whose drawing changed its next revision, and no other crest", () => {
    const next = updateLedger(released, { janome: "eeee", kiri: "cccc" });
    expect(next.janome).toEqual([entry(1, "1.0.0", "aaaa"), entry(2, NEXT, "eeee")]);
    expect(next.kiri).toEqual(released.kiri);
    expect(currentOf(next.janome)).toEqual({ revision: 2, revisedIn: NEXT });
  });

  it("keeps one revision for a drawing changed twice before a release, and none for one changed back", () => {
    const once = updateLedger(released, { janome: "eeee", kiri: "cccc" });
    const twice = updateLedger(once, { janome: "ffff", kiri: "cccc" });
    expect(twice.janome).toEqual([entry(1, "1.0.0", "aaaa"), entry(2, NEXT, "ffff")]);
    expect(updateLedger(twice, { janome: "aaaa", kiri: "cccc" }).janome).toEqual(released.janome);
  });

  it("stamps the revisions marked next with the release's version, and no others", () => {
    const changed = updateLedger(released, { janome: "eeee", kiri: "cccc" });
    const stamped = updateLedger(changed, { janome: "eeee", kiri: "cccc" }, { release: true, version: "1.1.0" });
    expect(stamped.janome).toEqual([entry(1, "1.0.0", "aaaa"), entry(2, "1.1.0", "eeee")]);
    expect(stamped.kiri).toEqual(released.kiri);
  });

  it("does not change the ledger it was given", () => {
    const before = structuredClone(released);
    updateLedger(released, { janome: "eeee", kiri: "zzzz", fuji: "dddd" }, { release: true, version: "1.1.0" });
    expect(released).toEqual(before);
  });

  it("refuses a released id that is neither a crest nor renamed: an id is never removed", () => {
    expect(() => updateLedger(released, { janome: "aaaa" })).toThrow(/kiri/);
    expect(updateLedger(released, { janome: "aaaa", "kiri-new": "cccc" }, { renamed: { kiri: "kiri-new" } })["kiri-new"]).toEqual(released.kiri);
  });

  it("fingerprints the SVG alone, the same each time", () => {
    expect(hashOf("<svg/>")).toBe(hashOf("<svg/>"));
    expect(hashOf("<svg/>")).not.toBe(hashOf("<svg />"));
    expect(hashOf("<svg/>")).toMatch(/^[0-9a-f]{16}$/);
  });
});

describe("the revision ledger, as it stands", () => {
  const ledger = readLedger();

  it("holds every crest, at the fingerprint of the drawing it has now (if not: pnpm data)", async () => {
    for (const record of MANIFEST) {
      const svg = (await LOADERS[record.id]()).default;
      expect(ledger[record.id], record.id).toBeDefined();
      expect(ledger[record.id].at(-1)?.hash, `${record.id} is drawn differently from its last revision: run pnpm data`).toBe(hashOf(svg));
    }
  });

  it("holds no id that is not a crest: ids are never removed or renamed away", () => {
    const ids = new Set(MANIFEST.map((record) => record.id));
    for (const id of Object.keys(ledger)) expect(ids.has(id), `${id} is in ${LEDGER} but is not a crest`).toBe(true);
    for (const [old, now] of Object.entries(RENAMED)) {
      expect(ids.has(old), `${old} is renamed, so it is no crest`).toBe(false);
      expect(ids.has(now), `${old} is renamed to ${now}, which is no crest`).toBe(true);
    }
  });

  it("numbers each crest's revisions 1, 2, 3 in order, with a version that never goes back", () => {
    for (const [id, entries] of Object.entries(ledger)) {
      expect(entries.map((one) => one.revision), id).toEqual(entries.map((_, at) => at + 1));
      for (const one of entries.slice(0, -1)) expect(one.version, `${id}: only the latest revision can be marked ${NEXT}`).not.toBe(NEXT);
    }
  });

  it("is on the records, each crest's revision and the version it first shipped in", () => {
    for (const record of MANIFEST) expect({ revision: record.revision, revisedIn: record.revisedIn }, record.id).toEqual(currentOf(ledger[record.id]));
  });

  it("has no revision marked next once the changelog's Unreleased is empty (a release: run pnpm data --release)", () => {
    const log = readFileSync("CHANGELOG.md", "utf8").replace(/\r\n/g, "\n");
    const unreleased = log.split(/^## \[Unreleased\]\n/m)[1]?.split(/^## \[/m)[0].trim() ?? "";
    const waiting = Object.entries(ledger).filter(([, entries]) => entries.some((one) => one.version === NEXT)).map(([id]) => id);
    if (unreleased === "") expect(waiting, "a release has revisions not yet stamped with its version: run pnpm data --release").toEqual([]);
  });
});

describe("the built revisions.json", () => {
  it("lists every crest's current revision and its history, for the package's own version", () => {
    if (!existsSync("dist/revisions.json")) throw new Error("dist/revisions.json is not built: run pnpm build first (pnpm check does)");
    const file = JSON.parse(readFileSync("dist/revisions.json", "utf8")) as RevisionsFile;
    const ledger = readLedger();
    expect(file.version).toBe((JSON.parse(readFileSync("package.json", "utf8")) as { version: string }).version);
    expect(Object.keys(file.crests).sort()).toEqual(MANIFEST.map((record) => record.id).sort());
    for (const record of MANIFEST) expect(file.crests[record.id], record.id).toEqual({ revision: record.revision, revisedIn: record.revisedIn, history: ledger[record.id] });
    expect(readFileSync("dist/revisions.json", "utf8")).toBe(shippedText(ledger, file.version));
  });

  it("is in the packed package, and package.json exports it", () => {
    const packed = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })) as { files: { path: string }[] }[];
    expect(packed[0].files.map((file) => file.path)).toContain("dist/revisions.json");
    expect((JSON.parse(readFileSync("package.json", "utf8")) as { exports: Record<string, string> }).exports["./revisions.json"]).toBe("./dist/revisions.json");
  }, 60_000);
});
