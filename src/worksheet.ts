import { fullBuilt, stepCaption } from "./animate.js";
import type { CrestExport } from "./export";
import { crestSteps } from "./load.js";
import { MANIFEST, manifest } from "./manifest.js";
import type { CrestRecord } from "./manifest.types";
import { edgesOf } from "./path-geometry";
import type { Construction } from "./render";
import { VERSION } from "./version";
import { artwork, path, pdf, pt, text } from "./worksheet-pdf";

/**
 * Paper and language for printable crest worksheets.
 *
 * @example
 * ```ts
 * import type { WorksheetOptions } from "@johnmorrisdotca/kamon-crests/export";
 *
 * const options: WorksheetOptions = { paper: "letter", lang: "ja" };
 * ```
 */
export interface WorksheetOptions {
  /** Portrait A4 by default, or US Letter. */
  paper?: "a4" | "letter";
  /** English by default, or Japanese. */
  lang?: "en" | "ja";
}

const words = {
  en: {
    title: "How to draw",
    finished: "Finished crest",
    guides: "Construction",
    outline: "Outline",
    print: "Print at 100% (actual size). Check this line with a ruler.",
    widths: "Compass widths",
    measure: "Set the compass between the two ticks. Match the number to a centre dot.",
    detail: "Enlarged construction",
    detailHint: "See the larger view at the end.",
    detailMeasure: "Use the widths below for this view. The steps give positions on the main drawing.",
    close: "Enlarged centres",
    closeHint: "See close centres at the end.",
    closeMeasure: "Each cross marks a centre. The numbers and positions refer to the main drawing.",
    gap: "width",
    steps: "Steps",
    coordinates: "Positions in mm from the middle cross. Positive values go right and down.",
    trace: "Trace the outline. Follow the numbered parts in order and leave the gaps white.",
    part: "Trace and fill",
  },
  ja: {
    title: "家紋の描き方",
    finished: "完成図",
    guides: "作図",
    outline: "輪郭",
    print: "実際のサイズ（100%）で印刷し、定規でこの線の長さを確かめます。",
    widths: "コンパスの幅",
    measure: "両端の目盛りにコンパスを合わせ、同じ番号の点に針を置きます。",
    detail: "作図の拡大図",
    detailHint: "最後に拡大図があります。",
    detailMeasure: "この図には下の目盛りを使います。手順の位置は元の図での位置です。",
    close: "中心の拡大図",
    closeHint: "中心が近い所は、最後の拡大図で。",
    closeMeasure: "十字が中心です。番号と位置は元の図に合わせています。",
    gap: "幅",
    steps: "手順",
    coordinates: "中央の十字からの距離です。右と下がプラスで、単位はミリです。",
    trace: "番号の順に輪郭をなぞり、すき間は白く残します。",
    part: "なぞって塗る",
  },
};

const dimensions = ({ paper = "a4", lang = "en" }: WorksheetOptions) => {
  if (paper !== "a4" && paper !== "letter") throw new TypeError("paper must be a4 or letter");
  if (lang !== "en" && lang !== "ja") throw new TypeError("lang must be en or ja");
  return { paper, lang, width: paper === "a4" ? 210 : 215.9, height: paper === "a4" ? 297 : 279.4 };
};

const number = (n: number): string => String(Math.round(n * 1000) / 1000);
const rule = (x: number, y: number, length: number): string => {
  const left = pt(x);
  const right = pt(x + length);
  const bottom = pt(y - 1.5);
  const top = pt(y + 1.5);
  return `0.5 w ${left} ${pt(y)} m ${right} ${pt(y)} l ${left} ${bottom} m ${left} ${top} l ${right} ${bottom} m ${right} ${top} l S`;
};

const picture = (drawing: string, x: number, y: number, scale: number): string => {
  const factor = Math.round((scale * 72 * 1e6) / 25.4) / 1e6;
  return `q ${factor} 0 0 -${factor} ${pt(x)} ${pt(y)} cm 1 j 1 J\n${drawing}\nQ`;
};

const cross = (x: number, y: number, arm: number): string =>
  `0 G 0.6 w ${x - arm} ${y} m ${x + arm} ${y} l ${x} ${y - arm} m ${x} ${y + arm} l S`;

interface Dot {
  x: number;
  y: number;
  label: string;
}

// A chain of overlapping squares belongs in one view, even if its ends are apart.
const crowded = (dots: Dot[], scale: number): Dot[][] => {
  const remaining = new Set(dots);
  const groups: Dot[][] = [];
  for (const dot of dots) {
    if (!remaining.delete(dot)) continue;
    const group = [dot];
    for (const point of group) {
      for (const next of remaining) {
        if (Math.abs(point.x - next.x) * scale >= 0.8 || Math.abs(point.y - next.y) * scale >= 0.8) continue;
        group.push(next);
        remaining.delete(next);
      }
    }
    if (group.length > 1) groups.push(group.sort((a, b) => a.y - b.y || a.x - b.x));
  }
  return groups;
};

const sheets = (record: CrestRecord, source: Construction, { width, height, lang }: ReturnType<typeof dimensions>): string[] => {
  const construction = fullBuilt(source);
  const { guides, shapes, steps } = construction;
  const ja = lang === "ja";
  const labels = words[lang];
  const radii = new Map<number, number>();
  const centres = new Map<string, { x: number; y: number; widths: Set<number> }>();
  let left = 0;
  let top = 0;
  let right = 200;
  let bottom = 200;
  for (const guide of guides) {
    if (guide.type !== "circle" || !guide.at || guide.width === undefined) continue;
    const [x, y] = guide.at;
    radii.set(guide.width, Number(/a([\d.]+)/.exec(guide.d)![1]));
    const key = String(guide.at);
    const centre = centres.get(key) ?? { x, y, widths: new Set<number>() };
    centre.widths.add(guide.width);
    centres.set(key, centre);
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  // Leave room for the compass points outside the crest and keep even the longest opening on paper.
  const largest = Math.max(1, ...radii.values());
  const scale = Math.min(0.55, 110 / (right - left), 110 / (bottom - top), 145 / largest);
  const pages: string[] = [];
  let page: string[] = [];
  let y = 0;
  const write = (value: string, x: number, at: number, size = 10) => {
    page.push(text(value, x, at, size, ja));
  };
  const start = () => {
    if (page.length) pages.push(page.join("\n"));
    page = ["0 G 0 g"];
    y = height - 20;
    const name = record.name[lang];
    write(name, 14, y, Math.min(17, Math.floor((width - 60) * 2.8 / name.length)));
    page.push(text(`No. ${record.no}   /   ${pages.length + 1}`, width - 42, y, 10));
    write(labels.title, 14, y - 7, 11);
    write(labels.print, 14, 23, 9);
    page.push(rule(14, 16, 100), text("100 mm", 118, 15, 9));
    y -= 16;
  };
  const heading = (label: string, instruction: string) => {
    write(label, 14, y, 13);
    write(instruction, 14, y - 6, 9);
    y -= 13;
  };
  start();
  const finished = artwork(shapes);
  const outline = artwork(shapes, true);
  const lines = guides.map((guide) => `${path(guide.d)} S`).join("\n");
  const preview = guides.length ? `0.6 G 0.6 w\n${lines}\n0 G\n${outline}` : outline;
  const side = width - 62;
  write(labels.finished, side, y, 10);
  page.push(picture(finished, side, y - 3, 0.23));
  write(guides.length ? labels.guides : labels.outline, side, y - 57, 10);
  page.push(`q ${pt(side)} ${pt(y - 106)} ${pt(46)} ${pt(46)} re W n`, picture(preview, side, y - 60, 0.23), "Q");
  const x0 = 73 - ((left + right) * scale) / 2;
  const y0 = y - 57 + ((top + bottom) * scale) / 2;
  const drawing = guides.length ? `0.65 G ${number(0.11 / scale)} w\n${lines}` : `0.55 G\n${outline}`;
  page.push(`q ${pt(13)} ${pt(y - 116)} ${pt(120)} ${pt(118)} re W n`, picture(drawing, x0, y0, scale));
  const x = pt(x0 + 100 * scale);
  const middle = pt(y0 - 100 * scale);
  page.push(cross(x, middle, 5));
  const starts = steps.length ? [] : shapes.map((shape) => edgesOf(shape.d, 0)[0].a);
  const dots = [...centres.values()].map(({ x, y, widths }) => ({ x, y, label: [...widths].join("/") }));
  const groups = crowded(dots, scale);
  const enlarge = guides.length > 0 && scale < 0.2;
  starts.forEach(([x, y], index) => dots.push({ x, y, label: String(index + 1) }));
  const placed: { x: number; y: number; width: number }[] = [];
  for (const dot of dots) {
    const cx = x0 + dot.x * scale;
    const cy = y0 - dot.y * scale;
    const width = dot.label.length * 1.5;
    page.push(`0 g ${pt(cx - 0.4)} ${pt(cy - 0.4)} ${pt(0.8)} ${pt(0.8)} re f`);
    const positions = [
      { x: cx + 1.2, y: cy + 1 },
      { x: cx - 1.2 - width, y: cy + 1 },
      { x: cx + 1.2, y: cy - 2.5 },
      { x: cx - 1.2 - width, y: cy - 2.5 },
    ];
    const fits = positions.filter((p) => p.x >= 13 && p.x + width <= 133 && p.y < y);
    const pos = fits.find((p) => placed.every((other) =>
      Math.abs(other.y - p.y) > 2.5 || other.x + other.width < p.x || p.x + width < other.x
    )) ?? fits[0];
    if (pos) {
      placed.push({ ...pos, width });
      page.push(text(dot.label, pos.x, pos.y, 7));
    }
  }
  for (const guide of guides) {
    for (const [mx, my] of guide.marks ?? []) {
      page.push(`0 G 0.5 w ${pt(x0 + mx * scale - 0.5)} ${pt(y0 - my * scale - 0.5)} ${pt(1)} ${pt(1)} re S`);
    }
  }
  page.push("Q");
  if (enlarge) write(labels.detailHint, side, y - 112, 8);
  if (groups.length) write(labels.closeHint, side, y - 118, 8);
  y -= 123;
  const openings = (size: number, detail = false) => {
    heading(labels.widths, labels.measure);
    for (const [index, radius] of [...radii].sort(([a], [b]) => a - b)) {
      if (y < 32) {
        start();
        heading(labels.widths, labels.measure);
      }
      const length = radius * size;
      page.push(text(String(index), 14, y - 1, 10), rule(detail ? 22 : 28, y, length),
        text(`${number(length)} mm`, detail ? 185 : 177, y - 1, detail ? 8 : 9));
      y -= 8;
    }
    y -= 3;
  };
  if (radii.size) openings(scale);
  const position = ([x, down]: [number, number]) => `(${number((x - 100) * scale)}, ${number((down - 100) * scale)})`;
  const instructions = steps.map((step) => {
    const caption = stepCaption(step, construction, lang);
    if (step.op === "white") {
      const [d, width] = shapes[step.shape].white![step.line];
      const edges = edgesOf(d, 0);
      const ends = `${position(edges[0].a)} - ${position(edges[edges.length - 1].b)}`;
      return `${caption} ${ends} ${labels.gap} ${number(width * scale)} mm`;
    }
    if (step.op !== "guide") return caption;
    const guide = guides[step.guide];
    if (guide.at) return `${caption}  ${position(guide.at)}`;
    const edge = edgesOf(guide.d, 0)[0];
    return `${caption}  ${position(edge.a)} - ${position(edge.b)}`;
  });
  for (const start of starts) instructions.push(`${labels.part} ${position(start)}`);
  const stepHeading = () => heading(labels.steps, steps.length ? labels.coordinates : labels.trace);
  if (y < 52) start();
  stepHeading();
  for (const [index, instruction] of instructions.entries()) {
    const rows: string[] = [];
    let line = "";
    for (const word of ja ? instruction.match(/\([^()]*\)|[\w.-]+|./g)! : instruction.split(/(?<= )/)) {
      if (line && line.length + word.length > (ja ? 44 : 78)) {
        rows.push(line.trimEnd());
        line = "";
      }
      line += word;
    }
    rows.push(line);
    if (y - rows.length * 5 < 27) {
      start();
      stepHeading();
    }
    page.push(text(`${index + 1}.`, 14, y, 9));
    for (const row of rows) {
      write(row, 27, y, 9);
      y -= 5;
    }
    y -= 1;
  }
  if (enlarge) {
    start();
    heading(labels.detail, labels.detailMeasure);
    const size = Math.min(0.55, scale * 3, 160 / largest);
    const centre = width / 2;
    const detail = `0.45 G ${number(0.06 / size)} w\n${lines}`;
    page.push(`q ${pt(14)} ${pt(y - 112)} ${pt(width - 28)} ${pt(112)} re W n`,
      picture(detail, centre - 100 * size, y - 56 + 100 * size, size),
      cross(pt(centre), pt(y - 56), 5), "Q");
    y -= 120;
    openings(size, true);
  }
  for (const [index, group] of groups.entries()) {
    const xs = group.map((dot) => dot.x);
    const ys = group.map((dot) => dot.y);
    const span = Math.max(...ys) - Math.min(...ys);
    const size = Math.min(12, 50 / (Math.max(...xs) - Math.min(...xs)), 45 / span);
    const space = Math.max(22, span * size + 10, group.length * 7 + 6);
    if (index === 0 || y - space < 30) {
      start();
      heading(labels.close, labels.closeMeasure);
    }
    const midX = (Math.min(...xs) + Math.max(...xs)) / 2;
    const midY = (Math.min(...ys) + Math.max(...ys)) / 2;
    for (const [row, dot] of group.entries()) {
      const cx = pt(45 + (dot.x - midX) * size);
      const cy = pt(y - space / 2 - (dot.y - midY) * size);
      const labelY = y - space / 2 + ((group.length - 1) / 2 - row) * 7;
      page.push(cross(cx, cy, 2), `0.6 G 0.35 w ${cx + 2} ${cy} m ${pt(77)} ${pt(labelY)} l S`,
        text(`${dot.label}   ${position([dot.x, dot.y])}`, 80, labelY - 1, 9));
    }
    y -= space;
  }
  pages.push(page.join("\n"));
  return pages;
};

/**
 * A vector PDF with the finished crest, its construction, numbered compass widths and steps.
 * Print at 100% and check the 100 mm line before setting the compass.
 *
 * @param id - The crest id, loosely written, as for `crestSteps`.
 * @param options - Paper and language. Defaults to A4 and English.
 * @returns The PDF bytes in `data`, with a filename and the drawing's revision, or `null` for an unknown crest.
 * @throws TypeError for an invalid id type, paper or language.
 *
 * @example
 * ```ts
 * import { crestWorksheet } from "@johnmorrisdotca/kamon-crests/export";
 *
 * const sheet = await crestWorksheet("katabami", { paper: "a4", lang: "ja" });
 * console.log(sheet?.filename);
 * ```
 */
export async function crestWorksheet(id: string, options: WorksheetOptions = {}): Promise<CrestExport<Uint8Array<ArrayBuffer>> | null> {
  const size = dimensions(options);
  const record = manifest(id);
  if (!record) return null;
  const construction = (await crestSteps(record.id))!;
  const { width, height, lang, paper } = size;
  const data = pdf(sheets(record, construction, size), width, height);
  const filename = `${record.id}-r${record.revision}-v${VERSION}-${lang}-${paper}.pdf`;
  return { id: record.id, revision: record.revision, version: VERSION, filename, data };
}

/**
 * One vector PDF of the worksheets in catalogue order, or a selection in the order given.
 *
 * @param options - Paper and language. Defaults to A4 and English.
 * @param ids - The crest ids to include. Omit for the whole catalogue.
 * @returns The PDF bytes in `data` and a suggested `filename`.
 * @throws TypeError for invalid options, an empty list or an unknown crest.
 *
 * @example
 * ```ts
 * import { crestBooklet } from "@johnmorrisdotca/kamon-crests/export";
 *
 * const book = await crestBooklet({ paper: "letter" }, ["janome", "katabami"]);
 * console.log(book.filename);
 * ```
 */
export async function crestBooklet(options: WorksheetOptions = {}, ids?: readonly string[]): Promise<{ filename: string; data: Uint8Array<ArrayBuffer> }> {
  const size = dimensions(options);
  const records = ids === undefined ? MANIFEST : ids.map((id) => {
    const record = manifest(id);
    if (!record) throw new TypeError(`Unknown crest: ${id}`);
    return record;
  });
  if (!records.length) throw new TypeError("Choose at least one crest");
  const pages: string[] = [];
  for (const record of records) {
    const construction = (await crestSteps(record.id))!;
    pages.push(...sheets(record, construction, size));
  }
  const { width, height, lang, paper } = size;
  return { filename: `kamon-worksheets-v${VERSION}-${lang}-${paper}.pdf`, data: pdf(pages, width, height) };
}
