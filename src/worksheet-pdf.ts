import { edgesOf, pointAt } from "./path-geometry";
import type { Shape } from "./render";

export const pt = (mm: number): number => Math.round((mm * 720000) / 25.4) / 10000;
const round = (n: number): number => Math.round(n * 10000) / 10000;
const pair = ([x, y]: [number, number]): string => `${round(x)} ${round(y)}`;

// A PDF has cubic curves but no circular arc. Keep the original ends and tangents.
export const path = (d: string): string => {
  const commands: string[] = [];
  let sub = -1;
  for (const edge of edgesOf(d, 0)) {
    if (edge.sub !== sub) {
      sub = edge.sub;
      commands.push(`${pair(edge.a)} m`);
    }
    if (edge.via) commands.push(`${pair(edge.via[0])} ${pair(edge.via[1])} ${pair(edge.b)} c`);
    else if (edge.c) {
      const count = Math.ceil(Math.abs(edge.da!) / (Math.PI / 2));
      const handle = (4 / 3) * edge.r! * Math.tan(edge.da! / (4 * count));
      for (let i = 0; i < count; i++) {
        const a = edge.a0! + (edge.da! * i) / count;
        const b = edge.a0! + (edge.da! * (i + 1)) / count;
        const start = pointAt(edge, i / count);
        const end = i + 1 === count ? edge.b : pointAt(edge, (i + 1) / count);
        const first = pair([start[0] - handle * Math.sin(a), start[1] + handle * Math.cos(a)]);
        const second = pair([end[0] + handle * Math.sin(b), end[1] - handle * Math.cos(b)]);
        commands.push(`${first} ${second} ${pair(end)} c`);
      }
    } else commands.push(`${pair(edge.b)} l`);
  }
  return commands.join("\n");
};

export const artwork = (shapes: readonly Shape[], outline = false): string =>
  shapes.map((shape) => {
    const drawing = path(shape.d);
    if (shape.kind === "stroke") return `${shape.width ?? 1} w ${shape.cap === "butt" ? 0 : 1} J\n${drawing} S`;
    if (outline) return `0.55 w\n${drawing} S`;
    return `${drawing} ${shape.rule === "evenodd" ? "f*" : "f"}`;
  }).join("\n");

const hex = (text: string): string => text.split("").map((letter) => letter.charCodeAt(0).toString(16).padStart(4, "0")).join("");
const latin = (text: string): string => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘]/g, "'").replace(/[–—]/g, "-").replace(/[^ -~]/g, "?").replace(/[()\\]/g, "\\$&");

export const text = (value: string, x: number, y: number, size: number, japanese = false): string => {
  const run = japanese ? `/J ${size} Tf <${hex(value)}>` : value.split(/([\u3040-\u30ff\u3400-\u9fff]+)/).flatMap((part, index) => {
    if (!part) return [];
    return index % 2 ? `/J ${size} Tf <${hex(part)}>` : `/L ${size} Tf (${latin(part)})`;
  }).join(" Tj ");
  const line = `BT ${pt(x)} ${pt(y)} Td ${run} Tj ET`;
  if (japanese || /^[ -~]*$/.test(value)) return line;
  return `/Span << /ActualText <feff${hex(value)}> >> BDC\n${line}\nEMC`;
};

const stream = (body: string): string => `<< /Length ${body.length} >>\nstream\n${body}\nendstream`;

// A range may change only the last byte, with at most 100 ranges in each block.
const unicodeRanges = (): string => {
  const blocks: string[] = [];
  for (let first = 0; first < 256; first += 100) {
    const lines: string[] = [];
    for (let i = first; i < Math.min(first + 100, 256); i++) {
      const high = i.toString(16).padStart(2, "0");
      lines.push(`<${high}00> <${high}ff> <${high}00>`);
    }
    blocks.push(`${lines.length} beginbfrange\n${lines.join("\n")}\nendbfrange`);
  }
  return blocks.join("\n");
};

// The streams use ASCII throughout, including hex for Japanese, so string offsets are byte offsets.
export function pdf(pages: string[], width: number, height: number): Uint8Array<ArrayBuffer> {
  const japanese = pages.some((page) => page.includes("/J "));
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>",
    "",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  ];
  if (japanese) {
    objects.push(
      "<< /Type /Font /Subtype /Type0 /BaseFont /HeiseiKakuGo-W5 /Encoding /UniJIS-UTF16-H /DescendantFonts [5 0 R] /ToUnicode 6 0 R >>",
      "<< /Type /Font /Subtype /CIDFontType0 /BaseFont /HeiseiKakuGo-W5 /CIDSystemInfo << /Registry (Adobe) /Ordering (Japan1) /Supplement 6 >> /FontDescriptor 7 0 R /DW 1000 /W [1 95 500] >>",
      stream(`/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def
/CMapName /WorksheetUnicode def
/CMapType 2 def
1 begincodespacerange
<0000> <ffff>
endcodespacerange
${unicodeRanges()}
endcmap
CMapName currentdict /CMap defineresource pop
end
end`),
      "<< /Type /FontDescriptor /FontName /HeiseiKakuGo-W5 /Flags 4 /FontBBox [-92 -250 1010 922] /ItalicAngle 0 /Ascent 752 /Descent -221 /CapHeight 737 /StemV 114 >>",
    );
  }
  const kids: string[] = [];
  const fonts = japanese ? "/L 3 0 R /J 4 0 R" : "/L 3 0 R";
  for (const page of pages) {
    kids.push(`${objects.length + 1} 0 R`);
    objects.push(
      `<< /Type /Page /Parent 2 0 R /Contents ${objects.length + 2} 0 R >>`,
      stream(page),
    );
  }
  objects[1] = `<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(" ")}] /MediaBox [0 0 ${pt(width)} ${pt(height)}] /Resources << /Font << ${fonts} >> >> >>`;
  const header = "%PDF-1.7\n";
  let start = header.length;
  const offsets = ["0000000000 65535 f \n"];
  for (const [index, object] of objects.entries()) {
    offsets.push(`${String(start).padStart(10, "0")} 00000 n \n`);
    objects[index] = `${index + 1} 0 obj\n${object}\nendobj\n`;
    start += objects[index].length;
  }
  const trailer = `xref\n0 ${offsets.length}\n${offsets.join("")}trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
  // The catalogue spans many pages. Write each object straight into the final buffer.
  const bytes = new Uint8Array(start + trailer.length);
  const encoder = new TextEncoder();
  let offset = 0;
  for (const chunk of [header, ...objects, trailer]) {
    offset += encoder.encodeInto(chunk, bytes.subarray(offset)).written;
  }
  return bytes;
}
