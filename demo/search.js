// The Search page: one box, and what it finds across the catalogue, the parts, the Samurai, the 1892 book and the guides, in groups.
// "All" shows each group's best few, with its count and a way to see the rest; a group's own button shows every one of its results.
// Everything runs in the browser, on a search typed or chosen; nothing is fetched on a timer.
import "./dist/element-define.js";
import { searchKamon } from "./dist/search.js";
import { WORDS } from "./words.js";

const $ = (id) => document.getElementById(id);
const make = (tag, props, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

const KINDS = ["crests", "motifs", "parts", "samurai", "frames", "book", "variants", "docs"];
const HEADINGS = {
  crests: "search_group_crests", motifs: "search_group_motifs", parts: "tab_parts", samurai: "search_group_samurai",
  frames: "search_group_frames", book: "search_group_book", variants: "origin_variant", docs: "search_group_docs",
};
const PICTURES = new Set(["crests", "variants"]);
const PREVIEW = { pictures: 6, rows: 5 };
const EVERY = 100000;
const EXAMPLES = { en: ["葵", "kiri", "three hollyhock leaves in a ring", "Tokugawa", "丸に", "butterfly"], ja: ["葵", "桐", "丸に三つ葉葵", "徳川", "蝶", "巴"] };
const docs = "https://github.com/johnmorrisdotca/kamon-crests/blob/main/docs/";

const input = $("group-search");
const asked = new URLSearchParams(location.search);
const state = {
  query: (asked.get("q") ?? "").trim().slice(0, 80),
  group: KINDS.includes(asked.get("group")) ? asked.get("group") : "all",
  groups: [],
  message: "",
  pending: false,
};
input.value = state.query;
const language = familyLanguage({ id: "kamon-crests", words: WORDS, onChange: () => render() });
const say = (key, n) => {
  const text = WORDS[language.lang][key] ?? WORDS.en[key] ?? "";
  return n === undefined ? text : text.replace("{n}", n.toLocaleString(language.lang));
};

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

// The name in the page's language, and the other language's beside it when it says something more.
const names = ({ name, id }) => {
  const lang = language.lang;
  const other = lang === "ja" ? "en" : "ja";
  const first = name[lang] ?? name[other] ?? id;
  const firstLang = name[lang] !== null ? lang : name[other] !== null ? other : "en";
  const second = name[lang] !== null && name[other] !== null && name[other] !== first ? name[other] : null;
  return { first, firstLang, second, other };
};
const crestOf = ({ target }) => target.kind === "crest" ? target.crestId : target.kind === "book-cell" ? target.crestId : null;

const tile = (item) => {
  const { first, firstLang } = names(item);
  const picture = document.createElement("kamon-crest");
  picture.setAttribute("crest", crestOf(item));
  picture.setAttribute("size", "56");
  picture.setAttribute("aria-hidden", "true");
  return make("li", {}, make("a", { className: "search-tile", href: destination(item.target) }, picture, make("span", { className: "name", textContent: first, lang: firstLang })));
};
const row = (item) => {
  const { first, firstLang, second, other } = names(item);
  const link = make("a", { className: "search-row", href: destination(item.target) }, make("span", { className: "name", textContent: first, lang: firstLang }));
  if (second !== null) link.append(make("span", { className: "also", textContent: second, lang: other }));
  return make("li", {}, link);
};
const items = (kind, list) => {
  const pictures = PICTURES.has(kind) && list.every((item) => crestOf(item) !== null);
  return make("ul", { className: pictures ? "search-tiles" : "search-rows", role: "list" }, ...list.map(pictures ? tile : row));
};
const heading = (kind, count, level) => make(level, { className: "search-heading", tabIndex: -1 },
  make("span", { textContent: say(HEADINGS[kind]) }), " ", make("span", { className: "n", textContent: count.toLocaleString(language.lang) }));

// Choosing a group keeps focus on its button in the row; "Show all" takes it to the group's heading.
const choose = (group, from) => {
  state.group = group;
  remember();
  render();
  if (from === "row") $("search-groups").querySelector(`[data-group="${group}"]`).focus();
  else $("search-results").querySelector(".search-heading").focus();
};

const example = (text) => {
  const link = make("a", { href: `?q=${encodeURIComponent(text)}`, textContent: text, lang: /[\u3040-\u9fff]/u.test(text) ? "ja" : "en" });
  link.addEventListener("click", (event) => {
    event.preventDefault();
    input.value = text;
    input.focus();
    ask(text, true);
  });
  return make("li", {}, link);
};

const groupButton = (group, label, count) => {
  const node = make("button", { type: "button" }, make("span", { textContent: label }));
  if (count !== undefined) node.append(make("span", { className: "n", textContent: count.toLocaleString(language.lang) }));
  node.dataset.group = group;
  node.setAttribute("aria-pressed", String(state.group === group));
  node.addEventListener("click", () => choose(group, "row"));
  return node;
};

function render() {
  $("search-lang").value = language.lang;
  const { groups, message } = state;
  const shown = state.group === "all" ? null : groups.find(({ kind }) => kind === state.group) ?? null;
  const total = groups.reduce((sum, { count }) => sum + count, 0);
  // The status line and the row of groups keep their place while a search is pending, so nothing above the results moves.
  $("search-status").textContent = state.pending ? say("search_loading") : message !== "" ? say(message)
    : groups.length > 0 ? say("search_found", total).replace("{g}", groups.length.toLocaleString(language.lang)) : "";
  $("search-try").hidden = state.query !== "";
  $("search-examples").replaceChildren(...(EXAMPLES[language.lang] ?? EXAMPLES.en).map(example));
  const bar = $("search-groups");
  bar.hidden = state.query === "";
  bar.replaceChildren(...groups.length === 0 ? [] : [groupButton("all", say("search_group_all")), ...groups.map(({ kind, count }) => groupButton(kind, say(HEADINGS[kind]), count))]);
  const results = $("search-results");
  results.className = shown === null ? "search-overview" : "search-full";
  if (shown !== null) {
    results.replaceChildren(make("section", { className: "search-group" }, heading(shown.kind, shown.count, "h3"), items(shown.kind, shown.items)));
    results.firstElementChild.dataset.group = shown.kind;
    return;
  }
  results.replaceChildren(...groups.map(({ kind, count, items: found }) => {
    const preview = found.slice(0, PICTURES.has(kind) ? PREVIEW.pictures : PREVIEW.rows);
    const card = make("section", { className: "search-group" }, heading(kind, count, "h3"), items(kind, preview));
    card.dataset.group = kind;
    if (count > preview.length) {
      const more = make("button", { type: "button", className: "fam-button search-more", textContent: say("search_show_all", count) });
      more.addEventListener("click", () => choose(kind, true));
      card.append(more);
    }
    return card;
  }));
}

function remember() {
  const address = new URL(location.href);
  const params = address.searchParams;
  if (state.query === "") params.delete("q");
  else params.set("q", state.query);
  if (state.group === "all") params.delete("group");
  else params.set("group", state.group);
  params.set("lang", language.lang);
  history.replaceState(null, "", address);
}

// Each accepted query takes a new number at once, so a search still loading for an older one can never show its results.
let request = 0;
async function run(mine) {
  const query = state.query;
  let groups = [];
  let message = "";
  if (query !== "") {
    try {
      groups = await searchKamon(query, EVERY);
      if (groups.length === 0) message = "search_none";
    } catch {
      message = "search_error";
    }
  }
  if (mine !== request) return;
  state.groups = groups;
  state.message = message;
  state.pending = false;
  if (state.group !== "all" && !groups.some(({ kind }) => kind === state.group)) {
    state.group = "all";
    remember();
  }
  render();
}

let typing = null;
const ask = (text, now) => {
  const query = text.trim().slice(0, 80);
  if (query === state.query && !now) return;
  const mine = ++request;
  clearTimeout(typing);
  state.query = query;
  state.group = "all";
  state.pending = query !== "";
  remember();
  render();
  if (now) void run(mine);
  else typing = setTimeout(() => run(mine), 200);
};
// Japanese typed through an input method is searched once it is committed, not at each kana on the way.
input.addEventListener("input", (event) => {
  if (!event.isComposing) ask(input.value, false);
});
input.addEventListener("compositionend", () => ask(input.value, false));
$("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  ask(input.value, true);
});

state.pending = state.query !== "";
render();
if (state.query === "") input.focus();
else void run(++request);
