// "Put it in your page", in a crest's window: kazoku-ui's <kazoku-embed-panel>, filled with this package's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { type EmbedKind, embedSnippet } from "@johnmorrisdotca/kazoku-ui/embed-panel";
import type { EmbedPanelElement } from "@johnmorrisdotca/kazoku-ui/embed-panel/element";
import type { Say } from "../scripts/demo-words.js";
import { mountColours } from "./colours.js";
import { byId, make } from "./dom.js";
import { EMBED_LANGUAGES, type EmbedChoice, ownCode, PACKAGE, queryOf, specOf } from "./embed-code.js";

const LANGUAGE_NAMES: Record<string, string> = { en: "English", ja: "日本語", "zh-Hans": "简体中文", "zh-Hant": "繁體中文", de: "Deutsch", fr: "Français", es: "Español", ko: "한국어" };

export function mountEmbed({ say, lang, name }: { say: Say; lang: () => string; name: (id: string) => string }) {
  const panel = byId("embed") as EmbedPanelElement;
  const choice: EmbedChoice = { crest: "", play: true, guides: true, controls: false, color: "", background: "", lang: "" };
  const colours = mountColours({
    container: byId("embed-colours"),
    idPrefix: "embed-",
    say,
    onChange: ({ ink, paper }) => {
      choice.color = ink;
      choice.background = paper;
      update();
    },
  });
  const switches = (["play", "guides", "controls"] as const).map((key) => {
    const button = byId<HTMLButtonElement>(`embed-${key}`);
    button.addEventListener("click", () => {
      choice[key] = !choice[key];
      update();
    });

    return { key, button };
  });
  const languages = EMBED_LANGUAGES.map((code) => {
    const button = make("button", { type: "button", textContent: LANGUAGE_NAMES[code] ?? "" });
    button.dataset.value = code;
    button.dataset.testid = `embed-lang-${code || "page"}`;
    if (code !== "") button.lang = code;
    button.addEventListener("click", () => {
      choice.lang = code;
      update();
    });

    return button;
  });
  byId("embed-languages").append(...languages);

  const update = () => {
    for (const { key, button } of switches) button.setAttribute("aria-pressed", String(choice[key]));
    for (const button of languages) button.setAttribute("aria-pressed", String(button.dataset.value === choice.lang));
    languages[0].textContent = say("embed_lang_page");
    panel.openHref = `embed.html?${queryOf(choice)}`;
    panel.labels = { svg: say("embed_svg"), load: say("embed_load") };
    panel.update();
  };

  panel.generate = ({ kind, size, preview }) => {
    const own = ownCode(kind, choice, size);
    if (own !== null) return own;
    const code = embedSnippet(kind as EmbedKind, specOf(choice, size, name(choice.crest), preview));

    // React's JSX types learn the tag from this import.
    return kind === "react" ? `import "${PACKAGE}/jsx";\n${code}` : code;
  };
  panel.preview = ({ kind, size }) => {
    if (kind === "iframe") return undefined;
    const crest = document.createElement("kamon-crest");
    for (const [attribute, value] of specOf(choice, size, "", true).attrs) crest.setAttribute(attribute, value);
    crest.setAttribute("loading", "eager");

    return crest;
  };
  panel.note = ({ kind }) => (kind === "iframe" ? say("embed_frame_note") : "");
  panel.credits = () => say("embed_credit");

  return {
    show(id: string) {
      choice.crest = id;
      panel.setAttribute("lang", lang());
      colours.refresh();
      update();
    },
  };
}
