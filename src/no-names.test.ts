// No tracked text file names the project's owner. Copyright lines, contact addresses, the citation file, LICENSE, NOTICE,
// package.json and the lockfile are the exceptions; so is generated output, which carries real data.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const name = String.fromCharCode(74, 111, 104, 110);
const word = new RegExp(`\\b${name}\\b`, "i");
const skipped = /^(LICENSE|NOTICE\.md|CITATION\.cff|package\.json|pnpm-lock\.yaml|src\/(crests|steps|data)\/|docs\/(catalogue|sizes|strings-ja)\.md$|docs\/images\/)/;
const email = /[\w.+-]+@[\w.-]+/g;

describe("the repository", () => {
  it("names no one but in copyright lines", () => {
    const files = execFileSync("git", ["ls-files"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).split("\n").filter((file) => file && !skipped.test(file));
    const hits: string[] = [];
    for (const file of files) {
      const text = readFileSync(file);
      if (text.includes(0)) continue;
      text.toString("utf8").split("\n").forEach((line, i) => {
        if (/©|Copyright/.test(line)) return;
        if (word.test(line.replace(email, ""))) hits.push(`${file}:${i + 1}`);
      });
    }
    expect(hits).toEqual([]);
  });
});
