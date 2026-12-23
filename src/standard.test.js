// The family's must-have list for a package (kazoku-ui docs/package-standard.md). scripts/check-standard.mjs is kazoku-ui 1.12.0's
// templates/check-standard.mjs, copied unchanged and held to one recorded hash.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { STANDARD_VERSION, standardProblems } from "../scripts/check-standard.mjs";

describe("the family's must-have list", () => {
  it("is checked by kazoku-ui's file, byte for byte", () => {
    expect(STANDARD_VERSION).toBe("2026-12-23");
    expect(createHash("sha256").update(readFileSync("scripts/check-standard.mjs")).digest("hex")).toBe("36c90330c484c04fa4d332658c21e90c9310f9397bc4fa823e325de34eab97ec");
  });

  it("has nothing missing here", () => {
    expect(standardProblems(".")).toEqual([]);
  });
});
