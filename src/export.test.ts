import assert from "node:assert/strict";

import { afterEach, describe, expect, it, vi } from "vitest";

import { repeatOf, tagsOf } from "../scripts/test-helpers";
import { CREST_IDS } from "./data/ids.data";
import { exportCrestPng, exportCrestSvg } from "./export";
import { crest, crestSteps } from "./load";
import { manifest } from "./manifest";
import { staticSvg } from "./render";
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
    const translucent = (await exportCrestSvg(file.id, { color: "rgb(10 20 30 / 0.5)" }))!;
    expect(translucent.data).toContain('fill="rgb(10 20 30 / 0.5)"');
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

  it("exports as the first repeat of every part of every crest the shapes filled before the first turn, whatever order the steps are played in", async () => {
    const paths = (svg: string): string[] => tagsOf(svg).flatMap(({ name, attributes }) => (name === "path" ? [attributes.d] : []));
    const counts: Record<string, number> = {};
    for (const id of CREST_IDS) {
      const construction = (await crestSteps(id))!;
      if (construction.redrawing === true) continue;
      for (const part of new Set(construction.shapes.map((shape) => shape.part))) {
        const unit = repeatOf(construction, part).map((i) => construction.shapes[i]);
        counts[`${id} ${part}`] = unit.length;
        const file = (await exportCrestSvg(id, { part, firstUnit: true }))!;
        expect(paths(file.data), `${id} ${part}`).toEqual(paths(staticSvg({ guides: [], shapes: unit })));
      }
    }
    expect(counts).toMatchObject({ "komori-yukiwa snow-ring": 1, "mitsu-tsuru-aoi-maru hollyhock": 15, "cho-domoe butterfly": 3 });
  });

  it("rejects unsupported artwork selections and unsafe colours, and reports unknown IDs", async () => {
    await expect(exportCrestSvg("unknown-crest")).resolves.toBeNull();
    await expect(exportCrestSvg("janome", { part: "unknown-part" })).rejects.toThrow(RangeError);
    await expect(exportCrestSvg("janome", { color: 'red" onclick="bad' })).rejects.toThrow(TypeError);
    await expect(exportCrestSvg("janome", { color: "rgb(3,,5)" })).rejects.toThrow(TypeError);
    await expect(exportCrestSvg("janome", { padding: -1 })).rejects.toThrow(RangeError);
    await expect(exportCrestPng("janome", 4097)).rejects.toThrow(RangeError);
  });

  it("tags a supplied drawing and uses its original description and paths", async () => {
    const shape = { part: "butterfly", kind: "fill", group: 1, d: "M10 10h80v80h-80z" } as const;
    const file = (await exportCrestSvg("agehacho", { drawing: { revision: 1, shapes: [shape], description: { en: "Earlier drawing.", ja: "以前の図。" } } }))!;
    expect(file.filename).toBe(`agehacho-r1-v${VERSION}.svg`);
    expect(file.revision).toBe(1);
    expect(file.data).toContain("<desc>Earlier drawing. · 以前の図。</desc>");
    expect(tagsOf(file.data).filter(({ name }) => name === "path").map(({ attributes }) => attributes.d)).toEqual([shape.d]);
  });

  it("fits a stroked curve using its extremum between the endpoints and keeps the whole stroke", async () => {
    const shape = { part: "frame", kind: "stroke", width: 4, group: 1, d: "M20 100C20 20 180 20 180 100" } as const;
    const file = await exportCrestSvg("janome", {
      drawing: { revision: 1, shapes: [shape], description: { en: "Ink & paper.", ja: "墨と紙。" } },
      crop: "ink", padding: 0,
    });
    expect(file?.data).toContain('viewBox="18 -12 164 164"');
    expect(file?.data).toContain("Ink &amp; paper. · 墨と紙。");
  });

  it("includes a reversed disc in the crop and separates the disc ink, foreground and paper", async () => {
    const shape = { part: "frame", kind: "fill", group: 1, d: "M75 80h50v30H75Z" } as const;
    const file = await exportCrestSvg("janome", {
      drawing: { revision: 1, shapes: [shape], description: { en: "A rectangle.", ja: "長方形。" } },
      crop: "ink", padding: 0, reversed: true, discRadius: 40,
      color: "#123456", background: "#ffffff", discColor: "#abcdef",
    });
    expect(file?.data).toContain('viewBox="60 60 80 80"');
    expect(file?.data).toContain('<rect x="60" y="60" width="80" height="80" fill="#ffffff"/>');
    expect(file?.data).toContain('<circle cx="100" cy="100" r="40" fill="#123456"/>');
    expect(file?.data).toContain('fill="#abcdef"');
  });
});

describe("PNG export", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const browser = ({ load = true, context = true, blob = new Blob(["artwork"], { type: "image/png" }) }: {
    load?: boolean; context?: boolean; blob?: Blob | null;
  } = {}) => {
    class RasterImage {
      onload?: () => void;
      onerror?: () => void;
      set src(_url: string) {
        if (load) this.onload?.();
        else this.onerror?.();
      }
    }
    const drawImage = vi.fn();
    const toBlob = vi.fn((done: (value: Blob | null) => void) => done(blob));
    const canvas = { width: 0, height: 0, getContext: vi.fn(() => context ? { drawImage } : null), toBlob };
    const createElement = vi.fn(() => canvas);
    vi.stubGlobal("Image", RasterImage);
    vi.stubGlobal("document", { createElement });
    const createUrl = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:artwork");
    const revokeUrl = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
    return { blob, canvas, createElement, createUrl, drawImage, revokeUrl, toBlob };
  };

  it("uses pixel dimensions for the SVG and canvas, returns the encoded PNG and releases the source URL", async () => {
    const raster = browser();
    const file = await exportCrestPng("janome", 256, { millimeters: 80 });
    const svg = raster.createUrl.mock.calls[0][0];
    assert(svg instanceof Blob);
    const source = await svg.text();
    expect(source).toContain('<svg width="256" height="256"');
    expect(source).not.toContain("80mm");
    expect(raster.createElement).toHaveBeenCalledWith("canvas");
    expect(raster.canvas).toMatchObject({ width: 256, height: 256 });
    expect(raster.canvas.getContext).toHaveBeenCalledWith("2d");
    expect(raster.drawImage).toHaveBeenCalledWith(expect.any(Object), 0, 0, 256, 256);
    expect(raster.toBlob).toHaveBeenCalledWith(expect.any(Function), "image/png");
    expect(file).toMatchObject({ filename: `janome-r${manifest("janome")?.revision}-v${VERSION}-256px.png`, data: raster.blob });
    expect(raster.revokeUrl).toHaveBeenCalledExactlyOnceWith("blob:artwork");
  });

  it.each([
    [{ load: false }, "The SVG could not be loaded"],
    [{ context: false }, "A canvas is required to export PNG"],
    [{ blob: null }, "The PNG could not be encoded"],
  ] as const)("releases the source URL if rasterization fails (%j)", async (failure, message) => {
    const { revokeUrl } = browser(failure);
    await expect(exportCrestPng("janome", 128)).rejects.toThrow(message);
    expect(revokeUrl).toHaveBeenCalledExactlyOnceWith("blob:artwork");
  });

  it("does not allocate a browser URL for an unknown crest or a fractional size", async () => {
    const { createUrl } = browser();
    await expect(exportCrestPng("unknown-crest", 128)).resolves.toBeNull();
    await expect(exportCrestPng("janome", 127.5)).rejects.toThrow("pixels must be an integer");
    expect(createUrl).not.toHaveBeenCalled();
  });
});
