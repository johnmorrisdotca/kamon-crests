import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { FAMILIES } from "../scripts/crests/families";
import { TAG_DEFINITIONS } from "../scripts/crests/tags";
import { MANIFEST, MOTIF_FAMILIES, TAGS, manifest, motifFamily } from "./manifest";

describe("crest tags", () => {
  it("exports a unique, bilingual vocabulary with valid parent chains and search words", () => {
    const byId = new Map(TAGS.map((tag) => [tag.id, tag]));
    expect(byId.size).toBe(TAGS.length);
    expect(TAGS).toEqual(TAG_DEFINITIONS.map(({ search: _search, ...tag }) => tag));
    for (const { id, en, ja, reading, search } of TAG_DEFINITIONS) {
      expect(id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(en.trim(), id).not.toBe("");
      expect(ja.trim(), id).not.toBe("");
      expect(reading, id).toMatch(/^[ぁ-ゖー]+$/u);
      expect(search.en.length, id).toBeGreaterThan(0);
      expect(search.ja.length, id).toBeGreaterThan(0);
      const seen = new Set<string>();
      for (let current: string | undefined = id; current !== undefined; current = byId.get(current)?.parent) {
        expect(byId.has(current), current).toBe(true);
        expect(seen.has(current), id).toBe(false);
        seen.add(current);
      }
    }
  });

  it("assigns every tag to a family and gives every crest its family's tags and their parents", () => {
    const byId = new Map(TAGS.map((tag) => [tag.id, tag]));
    expect(new Set(MOTIF_FAMILIES.flatMap(({ tags }) => tags))).toEqual(new Set(byId.keys()));
    for (const family of FAMILIES) {
      expect(family.tags.length, family.id).toBeGreaterThan(0);
      expect(motifFamily(family.id)?.tags, family.id).toEqual(expect.arrayContaining([...family.tags]));
    }
    for (const { id, tags, family } of MANIFEST) {
      expect(tags.length, id).toBeGreaterThan(0);
      expect(tags, id).toEqual([...new Set(tags)].sort());
      expect(motifFamily(family)?.tags.every((tag) => tags.includes(tag)), id).toBe(true);
      for (const tag of tags) {
        expect(byId.has(tag), id).toBe(true);
        const parent = byId.get(tag)?.parent;
        if (parent !== undefined) expect(tags, id).toContain(parent);
      }
    }
  });

  it("combines motif families and includes distinct parts of a mixed family", () => {
    expect(manifest("fukura-suzume")?.tags).toEqual(["animal", "bird"]);
    expect(manifest("yoshida-zasa")?.tags).toEqual(["animal", "bird", "grass-and-leaf", "plant"]);
    expect(manifest("nami-ni-chidori")?.tags).toEqual(["animal", "bird", "water"]);
    expect(manifest("hinomaru-ogi")?.tags).toContain("sun-moon-and-stars");
    expect(manifest("i-no-ji-bishi")?.tags).toContain("written-character");
    expect(manifest("hitotsu-bishi")?.tags).toEqual(["geometric-shape"]);
  });

  it("lists the Japanese labels, readings and search words for review", () => {
    const strings = readFileSync(new URL("../docs/strings/ja/README.md", import.meta.url), "utf8");
    for (const { id, en, ja, reading, search } of TAG_DEFINITIONS) {
      expect(strings).toContain(`| tag \`${id}\` | ${ja} (${reading}) | ${en} |`);
      expect(strings).toContain(`| search: tag \`${id}\` | ${search.ja.join(" / ")} | ${search.en.join(" / ")} |`);
    }
  });
});
