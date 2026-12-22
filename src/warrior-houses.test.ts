import { describe, expect, it } from "vitest";

import { manifest, WARRIOR_HOUSES } from "./manifest";

describe("warrior houses", () => {
  it("lists each Japanese name once and gives each house a reading and bilingual description", () => {
    expect(WARRIOR_HOUSES.length).toBeGreaterThan(0);
    expect(new Set(WARRIOR_HOUSES.map((house) => house.ja)).size).toBe(WARRIOR_HOUSES.length);
    for (const { en, ja, reading, about } of WARRIOR_HOUSES) {
      expect(en.trim(), ja).not.toBe("");
      expect(ja.trim(), en).not.toBe("");
      expect(reading, ja).toMatch(/^[ぁ-ゖー]+$/);
      expect(about.en.trim(), ja).not.toBe("");
      expect(about.ja.trim(), ja).not.toBe("");
    }
  });

  it("links each house to existing crests that name it, with a source for each link", () => {
    for (const house of WARRIOR_HOUSES) {
      expect(house.crests.length, house.ja).toBeGreaterThan(0);
      expect(new Set(house.crests.map(({ id }) => id)).size, house.ja).toBe(house.crests.length);
      for (const { id, sources } of house.crests) {
        const link = `${house.ja} on ${id}`;
        const crest = manifest(id);
        expect(crest?.id, link).toBe(id);
        expect(crest?.families.map(({ ja }) => ja), link).toContain(house.ja);
        expect(sources.length, link).toBeGreaterThan(0);
        for (const { title, url } of sources) {
          expect(title.en.trim(), link).not.toBe("");
          expect(title.ja.trim(), link).not.toBe("");
          expect(url, link).toMatch(/^https?:\/\/\S+$/);
        }
      }
    }
  });

  it("keeps the corrected scales separate by house", () => {
    expect(manifest("mitsu-uroko")?.families.map(({ ja }) => ja)).not.toContain("福島");
    expect(manifest("hojo-uroko")?.families.map(({ ja }) => ja)).not.toContain("北条");
  });
});
