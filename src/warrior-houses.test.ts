import { describe, expect, it } from "vitest";

import { crestHouses, houseCrests, MANIFEST, manifest, WARRIOR_HOUSES, warriorHouse } from "./manifest";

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

  it("gives each house its own id in lower-case ASCII", () => {
    for (const { id, ja } of WARRIOR_HOUSES) expect(id, ja).toMatch(/^[a-z]+(-[a-z]+)*$/);
    expect(new Set(WARRIOR_HOUSES.map((house) => house.id)).size).toBe(WARRIOR_HOUSES.length);
  });

  it("links each house to existing crests, with a source for each link", () => {
    for (const house of WARRIOR_HOUSES) {
      expect(house.crests.length, house.ja).toBeGreaterThan(0);
      expect(new Set(house.crests.map(({ id }) => id)).size, house.ja).toBe(house.crests.length);
      for (const { id, sources } of house.crests) {
        const link = `${house.ja} on ${id}`;
        const crest = manifest(id);
        expect(crest?.id, link).toBe(id);
        expect(sources.length, link).toBeGreaterThan(0);
        for (const { title, url } of sources) {
          expect(title.en.trim(), link).not.toBe("");
          expect(title.ja.trim(), link).not.toBe("");
          expect(url, link).toMatch(/^https?:\/\/\S+$/);
        }
      }
    }
  });

  it("tags a record's family with a house id for every link in the list, and for nothing else", () => {
    const links = WARRIOR_HOUSES.flatMap((house) => house.crests.map(({ id }) => `${house.id} ${id}`));
    const tagged = MANIFEST.flatMap((record) => record.families.flatMap(({ house }) => (house === undefined ? [] : [`${house} ${record.id}`])));
    expect(tagged.sort()).toEqual(links.sort());
    for (const record of MANIFEST) {
      for (const family of record.families) {
        if (family.house !== undefined) expect(family.ja, `${family.house} on ${record.id}`).toBe(warriorHouse(family.house)?.ja);
      }
    }
  });

  it("looks up exactly a house's links, and exactly a crest's houses", () => {
    for (const house of WARRIOR_HOUSES) {
      expect(warriorHouse(house.id), house.id).toBe(house);
      expect(houseCrests(house.id).map(({ id }) => id).sort(), house.id).toEqual(house.crests.map(({ id }) => id).sort());
    }
    for (const record of MANIFEST) {
      const linked = WARRIOR_HOUSES.filter((house) => house.crests.some(({ id }) => id === record.id));
      expect(crestHouses(record.id).map(({ id }) => id).sort(), record.id).toEqual(linked.map(({ id }) => id).sort());
    }
    expect(warriorHouse(" Hojo-Odawara ")?.ja).toBe("後北条");
    expect(warriorHouse("nope")).toBeNull();
    expect(houseCrests("nope")).toEqual([]);
    expect(crestHouses("nope")).toEqual([]);
    expect(() => warriorHouse(1 as unknown as string)).toThrow(TypeError);
  });

  it("keeps the corrected scales separate by house", () => {
    expect(manifest("mitsu-uroko")?.families.map(({ ja }) => ja)).not.toContain("福島");
    expect(manifest("hojo-uroko")?.families.map(({ ja }) => ja)).not.toContain("北条");
  });
});
