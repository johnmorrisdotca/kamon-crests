// The optional export entry prepares finished artwork from the same paths as the catalogue.
import { crestConstruction, crestSteps } from "./load.js";
import { manifest } from "./manifest.js";
import { edgesOf, pointAt, TAU } from "./path-geometry";
import { staticSvg, stepsOf, VIEW_BOX } from "./render";
import type { Shape } from "./render";
import { escapeText } from "./svg";
import { VERSION } from "./version";

/**
 * Artwork and size choices shared by both export formats. Lengths for crop and padding are in the original 200-unit drawing.
 *
 * @example
 * ```ts
 * import type { CrestExportOptions } from "@johnmorrisdotca/kamon-crests/export";
 *
 * const options: CrestExportOptions = { color: "#264568", ring: false, crop: "ink", padding: 6, millimeters: 80 };
 * ```
 */
export interface CrestExportOptions {
  /** A trusted, previously released drawing of the requested crest. Omit to export the current drawing. */
  drawing?: { revision: number; shapes: readonly Shape[]; description: { en: string; ja: string } };
  /** Ink as a CSS hex or rgb colour. Defaults to black. */
  color?: string;
  /** Paper above transparency, as a CSS hex or rgb colour. Leave out for transparency. */
  background?: string;
  /** Swap ink and paper. With default colours the artwork is white on black. */
  reversed?: boolean;
  /** When reversing, paint the original ink as a disc centred on the artwork's original page, using this radius in drawing units. */
  discRadius?: number;
  /** Ink inside the reversed disc when it differs from the paper outside it. */
  discColor?: string;
  /** Leave out the separate enclosing ring when the crest has a ring and other parts. */
  ring?: boolean;
  /** Export just this shape part, such as "frame" or "tomoe". */
  part?: string;
  /** With a part selected, export the first repeat as shown by the construction player's Count choice. */
  firstUnit?: boolean;
  /** Use outlines in place of filled shapes. Existing strokes retain their weight. */
  fill?: boolean;
  /** Keep the original view box by default, or fit a square around the ink. */
  crop?: "original" | "ink";
  /** Minimum space around the ink when cropped. Defaults to 4 units. */
  padding?: number;
  /** SVG print width and height. Leave out for a scalable SVG without fixed dimensions. */
  millimeters?: number;
  /** Which language comes first in the bilingual title and description. */
  language?: "en" | "ja";
}

/**
 * One exported drawing and its suggested filename. The payload is SVG text or a PNG Blob.
 *
 * @example
 * ```ts
 * import { exportCrestSvg, type CrestExport } from "@johnmorrisdotca/kamon-crests/export";
 *
 * const file: CrestExport<string> | null = await exportCrestSvg("kikyo");
 * console.log(file?.filename);
 * ```
 */
export interface CrestExport<Data> {
  id: string;
  /** Revision of the source drawing. */
  revision: number;
  /** Package version that prepared the file. */
  version: string;
  filename: string;
  data: Data;
}

const channel = String.raw`(?:\d+(?:\.\d*)?|\.\d+)%?`;
const rgb = new RegExp(String.raw`^rgba?\(\s*(?:${channel}(?:\s*,\s*${channel}){2,3}|${channel}(?:\s+${channel}){2}(?:\s*/\s*${channel})?)\s*\)$`, "i");
const hex = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const colour = (value: string): string => {
  if (typeof value !== "string" || (!hex.test(value) && !rgb.test(value))) {
    throw new TypeError("Export colours must be hex or rgb colours");
  }

  return value;
};

const inRange = (value: number, min: number, max: number, name: string): number => {
  if (!Number.isFinite(value) || value < min || value > max) throw new RangeError(`${name} must be between ${min} and ${max}`);

  return value;
};

const croppedBox = (shapes: readonly Shape[], fill: boolean, padding: number, disc?: number): number[] => {
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  const mark = (x: number, y: number, stroke: number): void => {
    box[0] = Math.min(box[0], x - stroke);
    box[1] = Math.min(box[1], y - stroke);
    box[2] = Math.max(box[2], x + stroke);
    box[3] = Math.max(box[3], y + stroke);
  };
  for (const shape of shapes) {
    // The path renderer uses round stroke caps and joins. Allow half the stroke outside the path.
    const stroke = shape.kind === "stroke" ? (shape.width ?? 0) / 2 : fill ? 0 : 0.3;
    for (const edge of edgesOf(shape.d, 0)) {
      mark(...edge.a, stroke);
      mark(...edge.b, stroke);
      if (edge.c !== undefined) {
        const { c, r = 0, a0 = 0, da = 0 } = edge;
        for (const angle of [-Math.PI / 2, 0, Math.PI / 2, Math.PI]) {
          const turn = ((angle - a0) * Math.sign(da) + TAU) % TAU;
          if (turn < Math.abs(da)) mark(c[0] + r * Math.cos(angle), c[1] + r * Math.sin(angle), stroke);
        }
      }
      if (edge.via === undefined) continue;
      for (const axis of [0, 1]) {
        // Roots of the cubic's derivative in this coordinate.
        const [p0, p1, p2, p3] = [edge.a[axis], edge.via[0][axis], edge.via[1][axis], edge.b[axis]];
        const a = p3 - 3 * p2 + 3 * p1 - p0;
        const b = 2 * (p2 - 2 * p1 + p0);
        const c = p1 - p0;
        const root = Math.sqrt(b * b - 4 * a * c);
        const times = Math.abs(a) < 1e-10 ? [-c / b] : [(-b + root) / (2 * a), (-b - root) / (2 * a)];
        for (const t of times) if (t > 0 && t < 1) mark(...pointAt(edge, t), stroke);
      }
    }
  }
  if (disc !== undefined) mark(100, 100, disc);
  if (!box.every(Number.isFinite)) throw new RangeError("The selection has no artwork to crop");
  // Round outwards so that a zero-padding crop cannot clip ink.
  const span = Math.max(box[2] - box[0], box[3] - box[1]) + 2 * padding;
  const x = Math.floor(((box[0] + box[2] - span) / 2) * 1000) / 1000;
  const y = Math.floor(((box[1] + box[3] - span) / 2) * 1000) / 1000;
  const size = Math.ceil(Math.max(box[2] + padding - x, box[3] + padding - y) * 1000) / 1000;

  return [x, y, size, size];
};

/**
 * Export finished, bilingual SVG artwork by crest id. Runs in a browser or on a server.
 *
 * @param id - A crest id, including a previously published spelling.
 * @param options - Appearance, artwork selection, crop and optional print dimensions.
 * @returns The SVG and its filename, or `null` when the id is unknown.
 * @throws TypeError for an invalid colour or id, or RangeError for invalid dimensions or an empty part selection.
 *
 * @example
 * ```ts
 * import { exportCrestSvg } from "@johnmorrisdotca/kamon-crests/export";
 *
 * const file = await exportCrestSvg("maru-ni-juji", { ring: false, crop: "ink", millimeters: 60 });
 * console.log(file?.filename, file?.data);
 * ```
 */
export async function exportCrestSvg(id: string, options: CrestExportOptions = {}): Promise<CrestExport<string> | null> {
  const record = manifest(id);
  if (record === null) return null;
  const { drawing, part, firstUnit, ring, reversed, discRadius, discColor, fill = true, crop, language, millimeters } = options;
  const [construction, description] = drawing === undefined
    ? await Promise.all([crestSteps(record.id), crestConstruction(record.id)])
    : [{ guides: [], shapes: [...drawing.shapes], steps: firstUnit ? stepsOf([], drawing.shapes) : [] }, drawing.description];
  if (construction === null || description === null) throw new Error("The crest's construction is missing");
  const revision = inRange(drawing?.revision ?? record.revision, 1, record.revision, "revision");
  if (!Number.isInteger(revision)) throw new RangeError("revision must be an integer");
  const ink = colour(options.color ?? "#000000");
  const paper = options.background === undefined ? undefined : colour(options.background);
  const padding = inRange(options.padding ?? 4, 0, 200, "padding");
  const disc = reversed && discRadius !== undefined ? inRange(discRadius, 0.001, 100, "discRadius") : undefined;
  const mm = millimeters === undefined ? undefined : inRange(millimeters, 0.001, 10000, "millimeters");
  const removable = record.frame.startsWith("ring-") && construction.shapes.some((shape) => shape.part !== "frame");
  let shapes = construction.shapes;
  if (part !== undefined) {
    shapes = shapes.filter((shape) => shape.part === part);
    if (firstUnit) {
      const { isolated } = await import("./animate.js");
      const view = isolated(construction, part, "count");
      const selected = new Set(view.steps.slice(0, (view.rest ?? -1) + 1).flatMap((step) => step.op === "draw" || step.op === "turn" ? step.shapes : []));
      if (selected.size > 0) shapes = construction.shapes.filter((_, index) => selected.has(index));
    }
  } else if (ring === false && removable) shapes = shapes.filter((shape) => shape.part !== "frame");
  if (shapes.length === 0) throw new RangeError("The selected part has no artwork");

  const box = crop === "ink" ? croppedBox(shapes, fill, padding, disc) : [0, 0, 200, 200];
  const [x, y, width, height] = box;
  const label = ({ en, ja }: { en: string; ja: string }): string => escapeText(language === "ja" ? `${ja} · ${en}` : `${en} · ${ja}`);
  const dimensions = mm === undefined ? "" : ` width="${mm}mm" height="${mm}mm"`;
  const ground = reversed && disc === undefined ? ink : paper;
  const position = x === 0 && y === 0 ? "" : `x="${x}" y="${y}" `;
  const rect = ground === undefined ? "" : `<rect ${position}width="${width}" height="${height}" fill="${ground}"/>`;
  const circle = disc === undefined ? "" : `<circle cx="100" cy="100" r="${disc}" fill="${ink}"/>`;
  const metadata = `<title>${label(record.name)}</title><desc>${label(description)}</desc>`;
  const foreground = reversed ? (disc !== undefined && discColor !== undefined ? colour(discColor) : paper ?? "#ffffff") : ink;
  const svg = staticSvg({ guides: [], shapes }, { fill })
    .replaceAll("currentColor", foreground)
    .replace(`viewBox="${VIEW_BOX}"`, `viewBox="${box.join(" ")}"${dimensions}`)
    .replace("<svg ", '<svg role="img" ')
    .replace(">", `>${metadata}${rect}${circle}`);
  const detail = part !== undefined ? `-${part}${firstUnit ? "-unit" : ""}` : ring === false && removable ? "-no-ring" : "";

  return { id: record.id, revision, version: VERSION, filename: `${record.id}${detail}-r${revision}-v${VERSION}.svg`, data: svg };
}

/**
 * Export the same artwork as a square PNG, rasterized at the selected size in a browser.
 *
 * @param id - A crest id, including a previously published spelling.
 * @param pixels - Width and height in pixels, an integer from 1 to 4096.
 * @param options - As for `exportCrestSvg`. Print dimensions apply only to SVG.
 * @returns The PNG Blob and its filename, or `null` when the id is unknown.
 * @throws RangeError for an invalid size, or Error when the browser cannot rasterize or save the drawing.
 *
 * @example
 * ```ts no-run
 * import { exportCrestPng } from "@johnmorrisdotca/kamon-crests/export";
 *
 * const file = await exportCrestPng("kikyo", 512, { color: "#264568" });
 * if (file) image.src = URL.createObjectURL(file.data);
 * ```
 */
export async function exportCrestPng(id: string, pixels: number, options: CrestExportOptions = {}): Promise<CrestExport<Blob> | null> {
  if (!Number.isInteger(pixels)) throw new RangeError("pixels must be an integer");
  inRange(pixels, 1, 4096, "pixels");
  const svg = await exportCrestSvg(id, { ...options, millimeters: undefined });
  if (svg === null) return null;
  const image = new Image();
  const sized = svg.data.replace("<svg ", `<svg width="${pixels}" height="${pixels}" `);
  const url = URL.createObjectURL(new Blob([sized], { type: "image/svg+xml" }));
  try {
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("The SVG could not be loaded"));
      image.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = pixels;
    const context = canvas.getContext("2d");
    if (context === null) throw new Error("A canvas is required to export PNG");
    context.drawImage(image, 0, 0, pixels, pixels);
    const data = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => blob === null ? reject(new Error("The PNG could not be encoded")) : resolve(blob), "image/png");
    });

    return { ...svg, filename: svg.filename.replace(/\.svg$/, `-${pixels}px.png`), data };
  } finally {
    URL.revokeObjectURL(url);
  }
}
