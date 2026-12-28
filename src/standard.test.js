// The family's must-have list for a package (kazoku-ui docs/package-standard.md). scripts/check-standard.mjs is kazoku-ui 2.1.0's
// templates/check-standard.mjs, copied unchanged and held to one recorded hash.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { STANDARD_VERSION, standardProblems } from "../scripts/check-standard.mjs";

describe("the family's must-have list", () => {
  it("is checked by kazoku-ui's file, byte for byte", () => {
    expect(STANDARD_VERSION).toBe("2026-12-28");
    expect(createHash("sha256").update(readFileSync("scripts/check-standard.mjs")).digest("hex")).toBe("92606382af40e00e2bc7066de3eea9b834cdf6882caa6e28d7f483fb122b8da4");
  });

  it("has nothing missing here", () => {
    expect(standardProblems(".")).toEqual([]);
  });
});
