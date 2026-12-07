import { describe, expect, it } from "vitest";

import { tagsOf } from "../scripts/test-helpers";
import { exportCrestPng, exportCrestSvg } from "./export";
import { crest } from "./load";
import { manifest } from "./manifest";
import { VERSION } from "./version";

describe("crest artwork exports", () => {
  it("keeps the exact original paths, with bilingual metadata, transparent paper and a traceable filename", async () => {
    const file = (await exportCrestSvg(" Maru Ni Juji "))!;
    expect(file).toMatchObject({
      id: "maru-ni-juji",
      revision: manifest("maru-ni-juji")!.revision,
      version: VERSION,
      filename: `maru-ni-juji-r${manifest("maru-ni-juji")!.revision}-v${VERSION}.svg`,
    });
    expect(file.data).toContain("<title>Cross in a circle · 丸に十字</title>");
    expect(file.data).toMatch(/<desc>[^<]+[。]<\/desc>/);
    expect(file.data).not.toMatch(/<rect|currentColor|<style|@keyframes/);
    const paths = (svg: string) => tagsOf(svg).filter(({ name }) => name === "path");
    expect(paths(file.data)).toEqual(paths((await crest(file.id))!));
    expect(tagsOf(file.data)[0].attributes).not.toHaveProperty("width");
  });

  it("removes just a separate ring, fits the remaining ink, and extends the paper to the crop edges", async () => {
    const file = (await exportCrestSvg("maru-ni-juji", { ring: false, crop: "ink", padding: 3, color: "#123456", background: "#abcdef", millimeters: 80, language: "ja" }))!;
    const [svg, , , paper, cross] = tagsOf(file.data);
    expect(file.filename).toContain("maru-ni-juji-no-ring-");
    expect(file.data).toContain("<title>丸に十字 · Cross in a circle</title>");
    expect(svg.attributes).toMatchObject({ viewBox: "9 9 182 182", fill: "#123456", width: "80mm", height: "80mm" });
    expect(paper).toMatchObject({ name: "rect", attributes: { x: "9", y: "9", width: "182", height: "182", fill: "#abcdef" } });
    expect(cross.attributes.d).toMatch(/^M91\.5 12/);
    const snake = (await exportCrestSvg("janome", { ring: false, crop: "ink", padding: 0 }))!;
    expect(tagsOf(snake.data)[0].attributes.viewBox).toBe("4 4 192 192");
    expect(tagsOf(snake.data).filter(({ name }) => name === "path")).toHaveLength(1);
  });

  it("exports a part or a first repeat, outlines and white-on-black artwork", async () => {
    const id = "hidari-mitsu-tomoe";
    const reversed = (await exportCrestSvg(id, { reversed: true }))!;
    expect(reversed.data).toContain('fill="#ffffff"');
    expect(reversed.data).toContain('<rect width="200" height="200" fill="#000000"/>');
    const part = (await exportCrestSvg(id, { part: "tomoe", firstUnit: true, crop: "ink", fill: false }))!;
    expect(part.data).toContain('<path fill="none" stroke="#000000" stroke-width=".6"');
    expect(tagsOf(part.data).filter(({ name }) => name === "path")).toHaveLength(1);
  });

  it("rejects unsupported artwork selections and unsafe colours, and reports unknown IDs", async () => {
    await expect(exportCrestSvg("unknown-crest")).resolves.toBeNull();
    await expect(exportCrestSvg("janome", { part: "unknown-part" })).rejects.toThrow(RangeError);
    await expect(exportCrestSvg("janome", { color: 'red" onclick="bad' })).rejects.toThrow(TypeError);
    await expect(exportCrestSvg("janome", { padding: -1 })).rejects.toThrow(RangeError);
    await expect(exportCrestPng("janome", 4097)).rejects.toThrow(RangeError);
  });
});
