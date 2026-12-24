// What the embed page's address and the demo's "Put it in your page" panel share: the choices of one embedded crest, the
// element's attributes for them, and the code for each way a page is made.
import type { SnippetSpec } from "@johnmorrisdotca/kazoku-ui/embed-panel";

export const PACKAGE = "@johnmorrisdotca/kamon-crests";
export const CDN = `https://cdn.jsdelivr.net/npm/${PACKAGE}@1`;
export const SITE = "https://johnmorrisdotca.github.io/kamon-crests/";

/** The languages the element's controls speak; "" leaves the element to read the page's. */
export const EMBED_LANGUAGES = ["", "en", "ja", "zh-Hans", "zh-Hant", "de", "fr", "es", "ko"] as const;

export type EmbedChoice = { crest: string; play: boolean; guides: boolean; controls: boolean; color: string; background: string; lang: string };

export const attrsOf = (choice: EmbedChoice): [string, string][] => {
  const attrs: [string, string][] = [["crest", choice.crest]];
  if (choice.play) attrs.push(["animate", ""]);
  if (!choice.guides) attrs.push(["guides", "off"]);
  if (choice.controls) attrs.push(["controls", ""]);
  if (choice.color !== "") attrs.push(["color", choice.color]);
  if (choice.background !== "") attrs.push(["background", choice.background]);
  if (choice.lang !== "") attrs.push(["lang", choice.lang]);

  return attrs;
};

export const queryOf = (choice: EmbedChoice): string => new URLSearchParams(attrsOf(choice).map(([name, value]) => [name, value === "" ? "1" : value])).toString();

export const choiceOf = (query: URLSearchParams): EmbedChoice => ({
  crest: (query.get("crest") ?? "").trim(),
  play: query.get("animate") === "1",
  guides: query.get("guides") !== "off",
  controls: query.get("controls") === "1",
  color: query.get("color") ?? "",
  background: query.get("background") ?? "",
  lang: query.get("lang") ?? "",
});

export const specOf = (choice: EmbedChoice, size: number, title: string, preview: boolean): SnippetSpec => ({
  package: PACKAGE,
  cdn: CDN,
  tag: "kamon-crest",
  element: "element/define",
  entries: [],
  attrs: [...attrsOf(choice), ["size", String(size)]],
  name: "crest",
  iframe: { src: `${preview ? "" : SITE}embed.html?${queryOf(choice)}`, title, width: size, height: size },
});

/** The tabs this package writes itself; the rest are kazoku-ui's `embedSnippet`. */
export const ownCode = (kind: string, choice: EmbedChoice, size: number): string | null => {
  const quoted = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  // The built file itself, not the CDN's rebundled "+esm": it loads each crest from the files beside it.
  if (kind === "html") {
    const attrs = [...attrsOf(choice), ["size", String(size)]].map(([name, value]) => (value === "" ? name : `${name}="${quoted(value)}"`)).join(" ");

    return `<script type="module" src="${CDN}/dist/element-define.js"></script>\n\n<kamon-crest ${attrs}></kamon-crest>`;
  }
  if (kind === "svg") return `import svg from "${PACKAGE}/crests/${choice.crest}";`;
  if (kind === "load") return `import { crest, crestSteps } from "${PACKAGE}/load";\n\nconst svg = await crest("${choice.crest}");\nconst steps = await crestSteps("${choice.crest}"); // the construction`;

  return null;
};
