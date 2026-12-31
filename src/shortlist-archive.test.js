import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { expect, it, vi } from "vitest";

import { hashOf } from "../scripts/revisions.mjs";
import { shortlistArchive } from "../scripts/shortlist-archive.mjs";
import { staticSvg } from "./render";

vi.mock("node:child_process", () => ({ spawnSync: vi.fn() }));

it("archives only verified released drawings and reads both published construction formats", () => {
  const folder = mkdtempSync(join(tmpdir(), "kamon-shortlist-"));
  const shapes = [{ part: "frame", kind: "fill", group: 1, d: "M10 10h12v12H10Z" }];
  const description = { en: "A square.", ja: "正方形。" };
  const hash = hashOf(staticSvg({ guides: [], shapes }));
  const compact = `const shapes: Shape[] = ${JSON.stringify(shapes)};\nconst description: { en: string; ja: string } = ${JSON.stringify(description)};`;
  const literal = `const construction: Construction = ${JSON.stringify({ guides: [], shapes })};`;
  const sources = new Map([
    ["v1.0.0:src/steps/square.ts", literal],
    ["v1.1.0:src/steps/square.ts", compact],
    ["v1.2.0:src/steps/square.ts", compact],
  ]);
  vi.mocked(spawnSync).mockImplementation((_, args) => ({ status: 0, stdout: sources.get(args[1]) }));

  try {
    const archive = shortlistArchive({
      square: { history: [
        { revision: 1, version: "1.0.0", hash },
        { revision: 2, version: "1.1.0", hash },
        { revision: 3, version: "1.2.0", hash: "wrong-hash" },
        { revision: 4, version: "1.3.0", hash },
        { revision: 5, version: "1.4.0", hash },
      ] },
    }, folder);

    expect(archive.square).toEqual({
      1: { version: "1.0.0", local: true },
      2: { version: "1.1.0", local: true },
      3: { version: "1.2.0", local: false },
      4: { version: "1.3.0", local: false },
    });
    expect(readdirSync(folder).sort()).toEqual(["square-r1.json", "square-r2.json"]);
    expect(JSON.parse(readFileSync(join(folder, "square-r1.json"), "utf8"))).toEqual({
      revision: 1, shapes, description: { en: "Drawing revision 1.", ja: "図の改訂番号 1。" },
    });
    expect(JSON.parse(readFileSync(join(folder, "square-r2.json"), "utf8"))).toEqual({ revision: 2, shapes, description });
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

it("stops with a message when git cannot read the folder", () => {
  vi.mocked(spawnSync).mockReturnValue({ status: 128, stderr: "dubious ownership" });

  expect(() => shortlistArchive({}, tmpdir())).toThrow("git cannot read the older drawings: dubious ownership");
});
