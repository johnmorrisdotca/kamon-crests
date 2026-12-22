import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

export interface ReviewFamily {
  id: string;
  en: string;
  ja: string;
  count: number;
  rows: string[];
}

const cell = (text: string): string => text.replace(/\|/g, "\\|").replace(/\r?\n/g, "<br>");
export const reviewRow = (...cells: string[]): string => `| ${cells.map(cell).join(" | ")} |`;
const dataRows = (markdown: string): string[] => markdown.split(/\r?\n/).filter((line) =>
  line.startsWith("| ") && !/^\| (?:Where |Kind |Family |--- )/.test(line));

export function reviewBaseline() {
  const tags = execFileSync("git", ["tag", "--merged", "HEAD", "--sort=-version:refname", "--list", "v*"], { encoding: "utf8" });
  const tag = tags.split("\n").find((one) => /^v\d+\.\d+\.\d+$/.test(one));
  const read = (...paths: string[]): string => {
    if (tag === undefined || paths.length === 0) return "";
    const result = spawnSync("git", ["show", ...paths.map((path) => `${tag}:${path}`)], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
    if (result.error) throw result.error;
    if (result.status === 0) return result.stdout;
    if (/does not exist in|exists on disk, but not in/.test(result.stderr)) return "";
    throw new Error(result.stderr);
  };
  const paths = (dir: string): string[] => tag === undefined ? []
    : execFileSync("git", ["ls-tree", "-r", "--name-only", tag, "--", dir], { encoding: "utf8" }).trim().split("\n").filter(Boolean);
  return { tag, read, paths };
}

export function writeReviewSheets(
  lang: string,
  columns: string[],
  families: ReviewFamily[],
  shared: string[],
  baseline: ReturnType<typeof reviewBaseline>,
  legacyRows: readonly string[],
  captions?: readonly string[],
): void {
  const dir = `docs/strings/${lang}`;
  const files = new Map<string, string>();
  const generated = "Written by `pnpm data`. Corrections go in the source.";
  const table = (rows: readonly string[], headings = columns): string =>
    [reviewRow(...headings), reviewRow(...headings.map(() => "---")), ...rows].join("\n");
  const index = families.map(({ id, en, ja, count }) => reviewRow(`[${en}](${id}.md)`, ja, String(count)));
  files.set("README.md", `# String review (${lang})

${generated} See [changes since the last release](CHANGED.md).${captions === undefined ? "" : " See [captions, parts and controls](captions.md)."}

${table(index, ["Family", "日本語", "Crests"])}

## Shared strings

${table(shared)}
`);
  for (const { id, en, ja, rows } of families) {
    files.set(`${id}.md`, `# ${en} · ${ja}

${generated} [Review index](README.md).

${table(rows)}
`);
  }

  if (captions !== undefined) {
    files.set("captions.md", `# Captions, parts and controls (${lang})

${generated} [Review index](README.md).
In captions, \`{n}\`, \`{total}\`, \`{width}\` and \`{name}\` mark numbers or part names filled in by the player.

${table(captions)}
`);
  }

  const previous = baseline.paths(dir).filter((file) => !file.endsWith("/CHANGED.md"));
  const released = new Set(previous.length === 0 ? legacyRows : dataRows(baseline.read(...previous)));
  const changed = [...shared, ...families.flatMap(({ rows }) => rows), ...(captions ?? [])].filter((row) => !released.has(row));
  files.set("CHANGED.md", `# String changes (${lang})

${baseline.tag === undefined ? "No release tag was found. All current rows are shown." : `New and changed rows since \`${baseline.tag}\`.`}
[Review index](README.md).

${changed.length === 0 ? "No strings have changed." : table(changed)}
`);

  mkdirSync(dir, { recursive: true });
  for (const file of readdirSync(dir)) {
    if (file.endsWith(".md") && !files.has(file)) rmSync(`${dir}/${file}`);
  }
  for (const [file, markdown] of files) writeFileSync(`${dir}/${file}`, markdown);
}

export const legacyJapaneseRows = (baseline: ReturnType<typeof reviewBaseline>): string[] =>
  dataRows(baseline.read("docs/strings-ja.md"));
