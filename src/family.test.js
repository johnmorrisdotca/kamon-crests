import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { familyBlockOf, familyReadmeBlock } from "@johnmorrisdotca/kazoku-ui/family-readme";
import { FAMILY, FAMILY_GROUPS, familyFooter } from "@johnmorrisdotca/kazoku-ui/family-template";
import { WORDS } from "../scripts/demo-words.ts";

describe("the shared family list", () => {
  it("registers Kamon Crests in the shared template and README writer", () => {
    expect(FAMILY.find(({ id }) => id === "kamon-crests")).toEqual({ id: "kamon-crests", name: "Kamon Crests", kana: "家紋" });
    expect(familyReadmeBlock("kamon-crests")).toContain("This package is Kamon Crests.");
  });
  it("lists every member once, grouped and alphabetical", () => {
    expect(FAMILY_GROUPS.flatMap((group) => group.members)).toEqual(FAMILY.map((one) => one.id));
    expect(new Set(FAMILY.map((one) => one.id)).size).toBe(FAMILY.length);
    for (const group of FAMILY_GROUPS) expect(group.members).toEqual([...group.members].sort());
    const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));
    expect(credits.en).toBe(WORDS.en.credits);
    expect(credits.ja).toBe(WORDS.ja.credits);
    const footer = familyFooter({ id: "kamon-crests", credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href });
    expect(footer).toContain(credits.en);
    expect(footer).toContain(credits.ja);
    expect(footer).toContain(credits.href);
    expect(footer).toContain('href="https://spxis.github.io/rest-in-pieces/"');
    expect(footer.match(/aria-current="page"/g)).toHaveLength(1);
  });
  it("keeps the README list generated from the shared template", () => {
    expect(familyBlockOf(readFileSync("README.md", "utf8"))).toBe(familyReadmeBlock("kamon-crests"));
  });
});
