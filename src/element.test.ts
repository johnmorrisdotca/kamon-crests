// Importing the element where there is no browser does nothing and throws nothing; the element itself is played in a real browser by e2e/.
import { describe, expect, it } from "vitest";

import { CREST_ELEMENT_ATTRIBUTES, CREST_ELEMENT_NAME, defineCrest, langOf } from "./element";
import type { KamonCrestAttributes } from "./element";

describe("the element's module", () => {
  it("names the tag and its attributes, and registers nothing without a browser", () => {
    expect(CREST_ELEMENT_NAME).toBe("kamon-crest");
    expect(CREST_ELEMENT_ATTRIBUTES).toEqual(expect.arrayContaining(["crest", "size", "animate", "speed", "loop", "color"]));
    expect(() => defineCrest()).not.toThrow();
  });

  it("types every attribute the element observes, and no other", () => {
    type Observed = (typeof CREST_ELEMENT_ATTRIBUTES)[number] | "widths-key" | "ink-draw" | "rub-out-seconds" | "full-build";
    const typed: Record<keyof KamonCrestAttributes, true> = {} as Record<Observed, true>;
    const observed: Record<Observed, true> = {} as Record<keyof KamonCrestAttributes, true>;
    expect([typed, observed]).toHaveLength(2);
  });

  it("reads a language tag as one of the eight languages", () => {
    expect(langOf("zh-TW")).toBe("zh-Hant");
    expect(langOf("zh-HK")).toBe("zh-Hant");
    expect(langOf("zh-MO")).toBe("zh-Hant");
    expect(langOf("zh-Hant")).toBe("zh-Hant");
    expect(langOf("zh-hant-TW")).toBe("zh-Hant");
    expect(langOf("zh-CN")).toBe("zh-Hans");
    expect(langOf("zh-SG")).toBe("zh-Hans");
    expect(langOf("zh")).toBe("zh-Hans");
    expect(langOf("zh-Hans")).toBe("zh-Hans");
    expect(langOf("zh-hans-CN")).toBe("zh-Hans");
    expect(langOf("de-AT")).toBe("de");
    expect(langOf("de_AT")).toBe("de");
    expect(langOf("fr-CA")).toBe("fr");
    expect(langOf("es-MX")).toBe("es");
    expect(langOf("ko-KR")).toBe("ko");
    expect(langOf("ja-JP")).toBe("ja");
    expect(langOf("en-GB")).toBe("en");
    expect(langOf("pt")).toBe("en");
    expect(langOf("")).toBe("en");
  });
});
