// Every way of using the package that the guides show, run against the package as npm packs it: the files in examples/ are copied
// beside the packed package (.usage/node_modules/@johnmorrisdotca/kamon-crests), and each one is run, type-checked or built. The
// ones with a page are opened in a browser, which must show a crest. The guides must hold the files' text word for word, so what a
// reader copies is what was tested. `pnpm test:usage` builds the site first. One browser, one page at a time.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, relative } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { acquireBrowserLock } from "@johnmorrisdotca/kazoku-ui/testing";
import { type Browser, chromium, type Page } from "@playwright/test";
import { build as esbuild } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (...parts: string[]) => join(root, ...parts);
const usage = at(".usage");
const NAME = "@johnmorrisdotca/kamon-crests";
const require = createRequire(import.meta.url);
const windows = process.platform === "win32";

const results: string[] = [];
const failures: string[] = [];
const step = async (name: string, run: () => unknown): Promise<void> => {
  try {
    await run();
    results.push(`ok   ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error instanceof Error ? (error.stack ?? error.message) : String(error)}`);
    results.push(`FAIL ${name}`);
  }
  console.log(results.at(-1));
};

// The package as npm packs it, installed beside the examples. Its own package.json keeps a file here from finding the source tree by the package's name.
rmSync(usage, { recursive: true, force: true });
mkdirSync(usage, { recursive: true });
writeFileSync(join(usage, "package.json"), JSON.stringify({ name: "usage", type: "module" }));
const packed = JSON.parse(execFileSync("npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", usage], { cwd: root, encoding: "utf8", shell: windows, maxBuffer: 64 * 1024 * 1024 })) as { filename: string }[];
const installed = join(usage, "node_modules", "@johnmorrisdotca", "kamon-crests");
mkdirSync(installed, { recursive: true });
execFileSync("tar", ["-xzf", join(usage, packed[0].filename), "-C", installed, "--strip-components=1"]);
cpSync(at("examples"), join(usage, "examples"), { recursive: true });
const examples = (...parts: string[]) => join(usage, "examples", ...parts);

const node = (file: string) => execFileSync(process.execPath, [file], { cwd: usage, encoding: "utf8" }).trim();
const typeCheck = (folder: string, include: string[], options: object = {}) => {
  writeFileSync(join(folder, "tsconfig.json"), JSON.stringify({ compilerOptions: { target: "ES2022", module: "esnext", moduleResolution: "bundler", strict: true, noEmit: true, lib: ["es2023", "dom", "dom.iterable"], types: [], skipLibCheck: true, ...options }, include }));
  try {
    execFileSync(process.execPath, [require.resolve("typescript/bin/tsc"), "-p", join(folder, "tsconfig.json")], { cwd: usage, encoding: "utf8", stdio: "pipe" });
  } catch (error) {
    throw new Error((error as { stdout?: string }).stdout ?? String(error));
  }
};

// A page is a folder of built files, served to the browser by the test itself, without a port.
const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const serve = (page: Page, prefix: string, folder: string) =>
  page.route(`${prefix}**`, (route) => {
    const pathname = new URL(route.request().url()).pathname.slice(new URL(prefix).pathname.length);
    const file = join(folder, decodeURIComponent(pathname === "" ? "index.html" : pathname));

    return existsSync(file) ? route.fulfill({ body: readFileSync(file), contentType: TYPES[extname(file)] ?? "application/octet-stream" }) : route.fulfill({ status: 404, body: "" });
  });

let browser: Promise<Browser> | undefined;
const opened = async (run: (page: Page) => Promise<void>): Promise<void> => {
  browser ??= acquireBrowserLock().then(() => chromium.launch());
  const context = await (await browser).newContext({ viewport: { width: 800, height: 700 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  try {
    await run(page);
  } finally {
    await context.close();
  }
  if (errors.length > 0) throw new Error(`the page reported errors:\n${errors.join("\n")}`);
};
const seesCrest = (page: Page) => page.locator("kamon-crest svg path").first().waitFor({ state: "attached", timeout: 30_000 });
const openBuilt = (folder: string) =>
  opened(async (page) => {
    await serve(page, "https://app.test/", folder);
    await page.goto("https://app.test/");
    await seesCrest(page);
  });
const openFile = async (page: Page, file: string) => {
  await page.route("https://page.test/", (route) => route.fulfill({ body: readFileSync(file), contentType: "text/html" }));
  await page.goto("https://page.test/");
};

await step("script tag (jsDelivr)", () =>
  opened(async (page) => {
    await serve(page, "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kamon-crests@1/", installed);
    await openFile(page, examples("cdn.html"));
    await seesCrest(page);
  }),
);

await step("iframe", () => {
  if (!existsSync(at("site", "embed.html"))) throw new Error("site/ is not built: `pnpm test:usage` builds it");

  return opened(async (page) => {
    await serve(page, "https://johnmorrisdotca.github.io/kamon-crests/", at("site"));
    await openFile(page, examples("iframe.html"));
    const crest = page.frameLocator("iframe").locator("kamon-crest");
    await crest.locator("svg").waitFor({ timeout: 30_000 });
    if ((await crest.getAttribute("color")) !== "#8a1c1c") throw new Error("the embed page ignored the colour");
  });
});

await step("ES module in Node", () => {
  const out = node(examples("node", "crest.mjs"));
  if (out !== "true true") throw new Error(`unexpected output: ${out}`);
});

await step("TypeScript", () => {
  typeCheck(examples("typescript"), ["index.ts"]);
  const out = node(examples("typescript", "index.ts"));
  if (!/^mitsuba-aoi \d+$/.test(out)) throw new Error(`unexpected output: ${out}`);
});

const { build: viteBuild } = await import("vite");
const viteApp = async (name: string, plugins: unknown[] = []) => {
  const out = join(usage, "out", name);
  await viteBuild({ root: examples(name), plugins: plugins as never[], logLevel: "warn", build: { outDir: out, emptyOutDir: true }, base: "./", configFile: false });
  await openBuilt(out);
};

await step("Vite", () => {
  typeCheck(examples("vite"), ["main.ts"]);

  return viteApp("vite");
});
await step("React", () => {
  typeCheck(examples("react"), ["main.tsx", "Crest.tsx"], { jsx: "react-jsx" });

  return viteApp("react");
});
await step("Vue", async () => viteApp("vue", [(await import("@vitejs/plugin-vue")).default()]));
await step("Svelte", async () => viteApp("svelte", [(await import("@sveltejs/vite-plugin-svelte")).svelte()]));
await step("Angular", async () => {
  const out = join(usage, "out", "angular");
  typeCheck(examples("angular"), ["main.ts"], { experimentalDecorators: true, useDefineForClassFields: false });
  await esbuild({ entryPoints: [examples("angular", "main.ts")], outdir: out, bundle: true, splitting: true, format: "esm", tsconfig: examples("angular", "tsconfig.json"), absWorkingDir: root, logLevel: "silent", minify: true });
  writeFileSync(join(out, "index.html"), readFileSync(examples("angular", "index.html")));
  await openBuilt(out);
});

await (await browser)?.close();

// The guides hold what was tested, word for word, in both languages.
const GUIDES: Record<string, string> = {
  "cdn.html": "script-tag",
  "iframe.html": "embed-in-an-iframe",
  "node/crest.mjs": "typescript-and-node",
  "typescript/index.ts": "typescript-and-node",
  "vite/index.html": "bundlers",
  "vite/main.ts": "bundlers",
  "react/Crest.tsx": "frameworks",
  "react/main.tsx": "frameworks",
  "vue/FamilyCrest.vue": "frameworks",
  "vue/main.ts": "frameworks",
  "svelte/Crest.svelte": "frameworks",
  "svelte/main.ts": "frameworks",
  "angular/crest.component.ts": "frameworks",
  "angular/main.ts": "frameworks",
};
// The other frameworks' pages are one empty element and a script tag, which the guides say in words.
const PAGES = new Set(["react/index.html", "vue/index.html", "svelte/index.html", "angular/index.html"]);
await step("guides", () => {
  const problems: string[] = [];
  const text = (file: string) => readFileSync(file, "utf8").replace(/\r\n/g, "\n").trim();
  for (const [file, guide] of Object.entries(GUIDES)) {
    for (const place of [`docs/guides/${guide}.md`, `docs/guides/ja/${guide}.md`]) if (!text(at(place)).includes(text(at("examples", file)))) problems.push(`${place} does not hold examples/${file} word for word`);
  }
  for (const entry of readdirSync(at("examples"), { recursive: true, withFileTypes: true })) {
    const file = relative(at("examples"), join(entry.parentPath, entry.name)).split("\\").join("/");
    if (entry.isFile() && !(file in GUIDES) && !PAGES.has(file)) problems.push(`examples/${file} is not listed in scripts/check-usage.ts: say which guide shows it`);
  }
  if (problems.length > 0) throw new Error(problems.join("\n"));
});

console.log(failures.length === 0 ? `\nusage ok: ${results.length} checks of ${NAME}` : `\n${failures.length} failed:\n- ${failures.join("\n- ")}`);
if (failures.length > 0) process.exit(1);
