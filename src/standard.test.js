// The family's must-have list for a package (kazoku-ui docs/package-standard.md). scripts/check-standard.mjs is kazoku-ui 1.17.1's
// templates/check-standard.mjs, copied unchanged and held to one recorded hash.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { STANDARD_VERSION, standardProblems } from "../scripts/check-standard.mjs";

describe("the family's must-have list", () => {
  it("is checked by kazoku-ui's file, byte for byte", () => {
    expect(STANDARD_VERSION).toBe("2026-12-23b");
    expect(createHash("sha256").update(readFileSync("scripts/check-standard.mjs")).digest("hex")).toBe("f27d1ab174c0f1a7dc392af75ff21e7f82b2b0256fe6b78b6af66ade83280931");
  });

  it("has nothing missing here", () => {
    expect(standardProblems(".")).toEqual([]);
  });
});
