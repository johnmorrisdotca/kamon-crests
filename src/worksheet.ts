import { fullBuilt, stepCaption } from "./animate.js";
import type { CrestExport } from "./export";
import { crestSteps } from "./load.js";
import { MANIFEST, manifest } from "./manifest.js";
import type { CrestRecord } from "./manifest.types";
import { edgesOf } from "./path-geometry";
import type { Construction, Step } from "./render";
import { VERSION } from "./version";
import { crowded, type Dot, numbered } from "./worksheet-labels";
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
    sections: ["Centres: upper left", "Centres: upper right", "Centres: lower left", "Centres: lower right"],
    sectionMeasure: "Enlarged to find the numbers. Where centres are too close to number, use the positions in the steps.",
    tiny: "Too small for a compass. Draw these freehand:",
    strikes: "Guide lines: strike a circle of each numbered width at its position",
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
    sections: ["中心の拡大図：左上", "中心の拡大図：右上", "中心の拡大図：左下", "中心の拡大図：右下"],
    sectionMeasure: "番号を探すための拡大図です。中心が近すぎて番号のない所は、手順の位置を見ます。",
    tiny: "次の幅はコンパスには小さすぎるので、フリーハンドで描きます。",
    strikes: "下書き：それぞれの位置に針を置き、番号の幅で円を描く",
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

interface Row {
  from: number;
  to: number;
  caption: string;
  cells: string[];
  columns: number;
}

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
  const enlarge = guides.length > 0 && scale < 0.2;
  starts.forEach(([x, y], index) => dots.push({ x, y, label: String(index + 1) }));
  const main = numbered(dots, (dot) => [x0 + dot.x * scale, y0 - dot.y * scale], { x: 13, y: y - 116, width: 120, height: 118 });
  page.push(...main.marks);
  const near = crowded(dots, scale);
  // A few close centres fit in one list. Any other centre without a number needs an enlarged part of the drawing.
  const hidden = new Set([...main.left, ...near.flat()]);
  const sections = main.left.some((dot) => !near.flat().includes(dot)) || hidden.size > 24;
  const halfWidth = (right - left) / 2;
  const halfHeight = (bottom - top) / 2;
  const room = height - 88;
  const close = Math.min((width - 34) / halfWidth, (room - 6) / halfHeight);
  const tight = sections ? crowded([...hidden], close) : near;
  // The steps give every position, so a long list of close centres adds pages and no help.
  const groups = tight.flat().length > 48 ? [] : tight;
  for (const guide of guides) {
    for (const [mx, my] of guide.marks ?? []) {
      page.push(`0 G 0.5 w ${pt(x0 + mx * scale - 0.5)} ${pt(y0 - my * scale - 0.5)} ${pt(1)} ${pt(1)} re S`);
    }
  }
  page.push("Q");
  if (enlarge) write(labels.detailHint, side, y - 112, 8);
  if (hidden.size) write(labels.closeHint, side, y - 118, 8);
  y -= 123;
  const openings = (size: number) => {
    const title = () => heading(labels.widths, labels.measure);
    const all = [...radii].map(([index, radius]) => ({ index, length: radius * size })).sort((a, b) => a.length - b.length);
    const tiny = all.filter(({ length }) => length < 1);
    const rest = all.slice(tiny.length);
    title();
    while (rest.length) {
      if (y < 32) {
        start();
        title();
      }
      // The short ones share a row. The longest in the row sets how many fit.
      const slot = width - 28;
      const columns = [5, 4, 3, 2].find((count) => 30 + rest[Math.min(count, rest.length) - 1].length <= slot / count) ?? 1;
      for (const [column, { index, length }] of rest.splice(0, columns).entries()) {
        const at = 14 + (column * slot) / columns;
        page.push(text(String(index), at, y - 1, 10), rule(at + 8, y, length),
          text(`${number(length)} mm`, at + 10 + length, y - 1, 8));
      }
      y -= 7;
    }
    if (tiny.length) {
      const rows = [labels.tiny];
      for (const { index, length } of tiny) {
        const next = `${index} (${number(length)} mm)`;
        if (rows.length > 1 && rows[rows.length - 1].length + next.length < 88) rows[rows.length - 1] += `   ${next}`;
        else rows.push(next);
      }
      for (const row of rows) {
        if (y < 32) {
          start();
          title();
        }
        write(row, 14, y - 1, 9);
        y -= 5;
      }
    }
    y -= 3;
  };
  if (radii.size) openings(scale);
  const position = ([x, down]: [number, number]) => `(${number((x - 100) * scale)}, ${number((down - 100) * scale)})`;
  // What one step adds to its caption: where the point goes, or the ends of a line.
  const place = (step: Step): string => {
    if (step.op === "white") {
      const [d, gap] = shapes[step.shape].white![step.line];
      const edges = edgesOf(d, 0);
      return `${position(edges[0].a)} - ${position(edges[edges.length - 1].b)} ${labels.gap} ${number(gap * scale)} mm`;
    }
    if (step.op !== "guide") return "";
    const guide = guides[step.guide];
    if (guide.at) return position(guide.at);
    const edge = edgesOf(guide.d, 0)[0];
    return `${position(edge.a)} - ${position(edge.b)}`;
  };
  const widthOf = (step: Step): number | undefined => {
    const guide = step.op === "guide" ? guides[step.guide] : undefined;
    return guide?.type === "circle" && guide.at && !guide.gap ? guide.width : undefined;
  };
  const rows: Row[] = [];
  for (let at = 0; at < steps.length;) {
    const from = at;
    // Marking a centre and putting the point on it are one line on paper.
    while (at < steps.length - 1 && (steps[at].op === "centres" || steps[at].op === "mark")) at += 1;
    const step = steps[at];
    const caption = stepCaption(step, construction, lang);
    const run = [step];
    let to = at + 1;
    let circles = [step];
    let end = to;
    if (widthOf(step) !== undefined) {
      for (let next = to; next < steps.length && steps[next].place?.[0] === step.place?.[0]; next += 1) {
        if (steps[next].op === "centres" || steps[next].op === "mark") continue;
        if (widthOf(steps[next]) === undefined) break;
        circles.push(steps[next]);
        end = next + 1;
      }
    }
    if (circles.length > 4) {
      const before = caption.slice(0, caption.length - stepCaption({ ...step, place: undefined }, construction, lang).length);
      rows.push({ from, to: end, caption: before + labels.strikes, cells: circles.map((circle) => `${widthOf(circle)}   ${place(circle)}`), columns: 4 });
      at = end;
      continue;
    }
    circles = [];
    while (place(step) && to < steps.length && stepCaption(steps[to], construction, lang) === caption) {
      run.push(steps[to]);
      to += 1;
    }
    const cells = run.map(place);
    if (cells.length === 1 && caption.length + cells[0].length < (ja ? 46 : 94)) rows.push({ from, to, caption: `${caption}  ${cells[0]}`.trimEnd(), cells: [], columns: 1 });
    else rows.push({ from, to, caption, cells: cells.filter(Boolean), columns: widthOf(step) === undefined ? 2 : 4 });
    at = to;
  }
  for (const [index, start] of starts.entries()) rows.push({ from: index, to: index + 1, caption: `${labels.part} ${position(start)}`, cells: [], columns: 1 });
  const stepHeading = () => heading(labels.steps, steps.length ? labels.coordinates : labels.trace);
  if (y < 52) start();
  stepHeading();
  const fit = (space: number) => {
    if (y - space >= 27) return;
    start();
    stepHeading();
  };
  for (const { from, to, caption, cells, columns } of rows) {
    const lines: string[] = [];
    let line = "";
    for (const word of ja ? caption.match(/\([^()]*\)|[\w.-]+|./g)! : caption.split(/(?<= )/)) {
      if (line && line.length + word.length > (ja ? 48 : 96)) {
        lines.push(line.trimEnd());
        line = "";
      }
      line += word;
    }
    lines.push(line);
    fit(lines.length * 4.5 + (cells.length ? 4.5 : 0));
    page.push(text(to - from > 1 ? `${from + 1}-${to}.` : `${to}.`, 14, y, 9));
    for (const row of lines) {
      write(row, 34, y, 9);
      y -= 4.5;
    }
    for (let index = 0; index < cells.length; index += columns) {
      fit(4.5);
      for (const [column, cell] of cells.slice(index, index + columns).entries()) write(cell, 34 + (column * (width - 48)) / columns, y, 8);
      y -= 4.5;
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
    openings(size);
  }
  for (const [index, title] of sections ? labels.sections.entries() : []) {
    const midX = left + halfWidth * (index % 2 ? 1.5 : 0.5);
    const midY = top + halfHeight * (index > 1 ? 1.5 : 0.5);
    const inside = (dot: Dot) => Math.abs(dot.x - midX) <= halfWidth / 2 + 0.01 && Math.abs(dot.y - midY) <= halfHeight / 2 + 0.01;
    if (![...hidden].some(inside)) continue;
    start();
    heading(title, labels.sectionMeasure);
    const area = { x: 14, y: y - room, width: width - 28, height: room };
    const originX = width / 2 - midX * close;
    const originY = y - room / 2 + midY * close;
    page.push(`q ${pt(area.x)} ${pt(area.y)} ${pt(area.width)} ${pt(area.height)} re W n`,
      picture(`0.75 G ${number(0.11 / close)} w\n${lines}`, originX, originY, close),
      ...numbered(dots.filter(inside), (dot) => [originX + dot.x * close, originY - dot.y * close], area).marks, "Q");
    y = 0;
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
 * Returns a vector PDF with the finished crest, its construction, numbered compass widths and steps.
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
