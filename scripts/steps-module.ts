import { relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSync } from "esbuild";

import type { Construction, Guide } from "../src/render.ts";
import { stepsOf } from "../src/render.ts";
import { openGuide } from "../src/unpack.ts";
import type { PackedGuide } from "../src/unpack.ts";
import type { CrestDef } from "./crests/types.ts";

// Match the built steps-module size limit. The bound includes the drawing code,
// the placement data and the text, all bundled into the same module.
const LIMIT = 50 * 1024;

function bundle(source: string): string {
  return buildSync({
    stdin: { contents: source, loader: "ts", resolveDir: resolve("src/steps") },
    write: false,
    bundle: true,
    format: "esm",
    platform: "neutral",
    target: "es2022",
    charset: "utf8",
    minifyWhitespace: true,
  }).outputFiles[0].text;
}

const n3 = (n: number): string => String(Math.round(n * 1000) / 1000);
const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

/** A guide in the short form `openGuide` reads, or the guide itself when that would not open into it exactly. */
const packGuide = (guide: Guide, parts: string[]): PackedGuide => {
  const part = parts.indexOf(guide.part ?? "");
  const circle = guide.type === "circle" && guide.at !== undefined ? /^M[-\d.]+ (-?[\d.]+)a([\d.]+) [\d.]+ 0 1 1 0 ([\d.]+) /.exec(guide.d) : null;
  let packed: (number | string)[];
  if (circle !== null) {
    const [y, r] = [guide.at![1], Number(circle[2])];
    const [across, top] = [Number(circle[3]), Number(circle[1])];
    packed = [guide.at![0], y, r, guide.width ?? 0, part, guide.unit ?? 0, across, top];
    if (String(top) === n3(y - r)) packed.pop();
    if (packed.length === 7 && String(across) === n3(2 * r)) packed.pop();
    while (packed.length > 4 && packed.length < 7 && packed[packed.length - 1] === 0) packed.pop();
  } else if (guide.type === "line") {
    packed = [guide.d, part, guide.unit ?? 0];
    while (packed.length > 1 && packed[packed.length - 1] === 0) packed.pop();
  } else return guide;

  return same(openGuide(packed as PackedGuide, parts), guide) ? (packed as PackedGuide) : guide;
};

/** The construction's guides in short form, its shapes as they are, and its steps left to `stepsOf` when they are the ones it lays out. */
const packedSource = (construction: Construction): { imports: string; lead: string; expression: string } => {
  const parts = [...new Set(construction.guides.map((guide) => guide.part ?? ""))];
  const guides = construction.guides.map((guide) => packGuide(guide, parts));
  const steps = same(stepsOf(construction.guides, construction.shapes), construction.steps) ? "stepsOf(guides, shapes)" : JSON.stringify(construction.steps);

  return {
    imports: `import { stepsOf } from "../render";\nimport type { Guide, Shape } from "../render";\nimport { openGuides } from "../unpack";\n`,
    lead: `\n// The guides in short form (see openGuides), opened when the module loads; the shapes as they are.\nconst guides: Guide[] = openGuides(${JSON.stringify(parts)}, ${JSON.stringify(guides)});\nconst shapes: Shape[] = ${JSON.stringify(construction.shapes)};\n`,
    expression: `{ guides, shapes, steps: ${steps} }`,
  };
};

/**
 * The steps module: the construction written out in full, or with its guides in short form when that makes the module smaller,
 * or, for a drawing with a replay export whose construction in full is over the limit, its replay.
 */
export async function stepsModuleSource(header: string, def: CrestDef, construction: Construction): Promise<string> {
  const render = (expression: string, imports = "", lead = ""): string => `${header}import type { Construction } from "../render";
${imports}${lead}
/**
 * How ${def.name.en} (\`${def.id}\`) is constructed: its ${construction.guides.length} layout guides, its ${construction.shapes.length} shapes and the ${construction.steps.length} steps that draw them in order.
 *
 * @example
 * \`\`\`ts no-run
 * import construction from "@johnmorrisdotca/kamon-crests/steps/${def.id}";
 *
 * console.log(construction.steps.length); // ${construction.steps.length}
 * \`\`\`
 */
const construction: Construction = ${expression};

/**
 * How ${def.name.en} (\`${def.id}\`) is constructed, in a line in each language: the text a crest's card shows beside its steps.
 * It is here, not on the crest's record, so that the manifest stays small; \`crestConstruction()\` loads it.
 *
 * @example
 * \`\`\`ts no-run
 * import { description } from "@johnmorrisdotca/kamon-crests/steps/${def.id}";
 *
 * console.log(description.en.length > 30, description.ja.endsWith("。")); // true true
 * \`\`\`
 */
const description: { en: string; ja: string } = ${JSON.stringify(def.construction)};

export default construction;
export { construction, description };
`;

  const serialized = JSON.stringify(construction);
  const literal = render(serialized);
  const literalBytes = Buffer.byteLength(bundle(literal));
  const placement = def.placementBuild;
  if (!placement || construction.redrawing || literalBytes < LIMIT) {
    if (construction.redrawing || !same(Object.keys(construction), ["guides", "shapes", "steps"])) return literal;
    const short = packedSource(construction);
    const packed = render(short.expression, short.imports, short.lead);
    const built = bundle(packed);
    if (Buffer.byteLength(built) >= literalBytes) return literal;
    const opened = await import(`data:text/javascript;base64,${Buffer.from(built).toString("base64")}`);
    if (JSON.stringify(opened.default) !== serialized) throw new Error(`${def.id}: its short-form guides opened into a different construction`);

    return packed;
  }

  const source = relative("src/steps", fileURLToPath(placement.module)).replaceAll("\\", "/");
  const module = source.startsWith(".") ? source : `./${source}`;
  const imports = `import { make } from "../../scripts/construct/make.ts";\nimport * as placement from ${JSON.stringify(module)};\n`;
  const compact = render(`make({ build: placement[${JSON.stringify(placement.export)}] })`, imports);
  const built = bundle(compact);
  if (Buffer.byteLength(built) >= LIMIT) throw new Error(`${def.id}: its bundled placement construction is over 50 KB`);

  // Verify the source that a consumer actually loads, including bundling and the order of all records.
  const replayed = await import(`data:text/javascript;base64,${Buffer.from(built).toString("base64")}`);
  if (JSON.stringify(replayed.default) !== serialized) throw new Error(`${def.id}: its placement replay changed the construction`);

  return compact;
}
