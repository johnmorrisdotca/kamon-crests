import { searchKamon } from "./dist/search.js";
import { WORDS } from "./words.js";

const input = document.getElementById("group-search");
const status = document.getElementById("search-status");
const results = document.getElementById("search-results");
const headings = {
  crests: "tab_catalogue", motifs: "search_group_motifs", parts: "tab_parts", samurai: "search_group_samurai",
  frames: "search_group_frames", book: "search_group_book", variants: "origin_variant", docs: "search_group_docs",
};
const docs = "https://github.com/johnmorrisdotca/kamon-crests/blob/main/docs/";
const query = (new URLSearchParams(location.search).get("q") ?? "").trim().slice(0, 80);
input.value = query;
let groups = [];
let message = "";
const language = familyLanguage({ id: "kamon-crests", words: WORDS, onChange: () => render() });

function destination(target) {
  const address = new URL("./", location.href);
  const params = address.searchParams;
  params.set("lang", language.lang);
  switch (target.kind) {
    case "crest":
      params.set("open", target.crestId);
      break;
    case "catalogue": {
      const keys = { motifFamily: "motifFamily", motif: "motif", frame: "frame", arrangement: "arr", turn: "turn", text: "q" };
      for (const [key, value] of Object.entries(target.filter)) {
        if (key === "ring") params.set("frame", "ring");
        else params.set(keys[key], value);
      }
      break;
    }
    case "construction-part":
      if (target.crestIds.length === 0) return `${docs}parts-library.md`;
      params.set("open", target.crestIds[0]);
      break;
    case "person":
      params.set("tab", "samurai");
      address.hash = `sam-${target.personId}`;
      break;
    case "clan":
      params.set("tab", "samurai");
      params.set("q", target.house);
      break;
    case "book-page":
    case "book-cell":
      params.set("tab", "book");
      params.set("frame", target.frame);
      params.set("page", target.page);
      if (target.kind === "book-cell") address.hash = `cell-${target.frame}-${target.page}-${target.row}-${target.col}`;
      break;
    case "guide":
      return `${docs}guides/${language.lang === "ja" ? "ja/" : ""}${target.guideId}.md`;
  }
  return address.href;
}

function render() {
  const lang = language.lang;
  document.getElementById("search-lang").value = lang;
  const say = (key) => WORDS[lang][key];
  status.textContent = say(message) ?? "";
  status.hidden = message === "";
  results.replaceChildren(...groups.map(({ kind, count, items }) => {
    const section = document.createElement("section");
    section.dataset.group = kind;
    const heading = document.createElement("h3");
    heading.textContent = `${say(headings[kind])} (${count.toLocaleString(lang)})`;
    const list = document.createElement("ul");
    for (const { id, name, target } of items) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = destination(target);
      link.textContent = name[lang] ?? name.ja ?? name.en ?? id;
      link.lang = name[lang] !== null ? lang : name.ja !== null ? "ja" : "en";
      item.append(link);
      list.append(item);
    }
    section.append(heading, list);
    return section;
  }));
}

if (query !== "") {
  try {
    groups = await searchKamon(query);
    if (groups.length === 0) message = "search_none";
  } catch {
    message = "search_error";
  }
}
render();
