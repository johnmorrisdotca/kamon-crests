// The demo page's own script: a catalogue of every crest found by its parts, a glossary of the parts, and a panel that draws
// a crest step by step. Everything is drawn from the package's own built files, as a page that installed it would: the
// tiles and the panel are <kamon-crest> elements, the facts are /manifest's, the search is /search's, the parts are /parts'.
// The page's words are set as text, never as HTML.
import "./dist/element-define.js";
import { crestConstruction, crestSteps } from "./dist/load.js";
import { MANIFEST, manifest, motifFamily, variantsOf } from "./dist/manifest.js";
import { ARRANGEMENTS, FRAMES, MOTIFS, TURNS, countName, term } from "./dist/parts.js";
import { fullBuilt, isolated, stepCaption, stepSvg } from "./dist/animate.js";
import { GRADES, facets, findCrests, rankCrests } from "./dist/search.js";
import { BOOK_PARAMS, mountBook } from "./book.js";
import { mountColours } from "./colours.js";
import { copyText, mountExportPanel } from "./export-panel.js";
import { keepOpen, mountFold, wasOpen } from "./fold.js";
import { japanese as LATEST_JAPANESE, releases as LATEST_RELEASES } from "./latest-data.js";
import { mountSamurai } from "./samurai.js";
import { mountShortlist } from "./shortlist.js";
import { WORDS } from "./words.js";

const $ = (id) => document.getElementById(id);
// Who contributed each crest drawn outside the maintainer, written into the page by scripts/site.mjs.
const CONTRIBUTED = JSON.parse(document.getElementById("contributors-data")?.textContent ?? "{}");
const BOOK_LINKS = JSON.parse($("book-links").textContent);
const language = familyLanguage({ id: "kamon-crests", words: WORDS, onChange: () => render() });
const say = (key, values) => {
  // A key is never shown: a word the language lacks is said in English, and one English lacks too is an error the demo's tests fail on.
  const word = WORDS[language.lang][key] ?? WORDS.en[key] ?? "";
  if (!(key in WORDS.en)) console.error(`The demo has no word for "${key}"`);
  return values === undefined ? word : word.replace(/\{(\w+)\}/g, (whole, name) => String(values[name] ?? ""));
};
const ja = () => language.lang === "ja";
const nameOf = (record) => (ja() ? record.name.ja : record.name.en);
const termName = (one) => (ja() ? one.ja : one.en);
const COUNTS = ["circles", "lines", "arcs", "steps", "widths", "fills"];
// A crest's counts in words: 円 12・直線 6・手順 23・コンパス幅 3種.
const statValue = (stats, key) => {
  if (key !== "symmetry") return `${stats[key]}${key === "widths" && ja() ? "種" : ""}`;
  const bits = [stats.symmetry.turns === 0 ? say("sym_any") : stats.symmetry.turns > 1 ? say("sym_turns", { n: stats.symmetry.turns }) : "", stats.symmetry.mirror ? say("sym_mirror") : ""].filter(Boolean);
  return bits.length === 0 ? say("sym_none") : bits.join(ja() ? "・" : ", ");
};
const statsText = (stats, keys = [...COUNTS, "symmetry"]) => keys.map((key) => `${say(`stat_${key}`)} ${statValue(stats, key)}`).join(ja() ? "・" : " · ");
// A crest's complexity in words: Complexity 59 · Moderate.
const complexityText = (stats) => `${say("complexity")} ${stats.meter}${ja() ? "・" : " · "}${termName(GRADES[stats.grade - 1])}`;
const KINDS = ["plant", "animal", "object", "shape", "sky"];
const FRAME_CHOICES = ["all", "none", "ring", "hexagon", "mokko"];
const TABS = ["catalogue", "samurai", "latest", "book", "complexity", "parts", "shortlist"];
const BROWSE_TABS = ["catalogue", "samurai", "latest", "complexity"];
const FILTERS_KEY = "kamon-catalogue-filters";
const FILTER_DEFAULTS = { frame: "all", kind: "all", motif: "all", count: "any", arrangement: "any", used: false, origin: "all", grouped: false, kana: "", motifFamily: "", turn: "" };
const ORIGIN_CHOICES = ["all", "book", "variant"];
const FILTER_PARAMS = ["by", "order", "q", "frame", "kind", "motif", "count", "arr", "used", "origin", "grouped", "kana", "motifFamily", "turn"];
const KANA = [...new Set(MANIFEST.map(({ name }) => name.reading[0]).filter((kana) => /^[ぁ-ゖ]$/u.test(kana)))].sort((a, b) => a.localeCompare(b, "ja"));
const LATEST_IDS = new Set(LATEST_RELEASES.flatMap(({ entries }) => entries.map(({ id }) => id)));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

const asked = new URLSearchParams(location.search);
const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);
const initialTab = pick(asked.get("tab"), TABS, "catalogue");
const browse = BROWSE_TABS.includes(initialTab) ? asked : new URLSearchParams();
const linkedSimilar = manifest(asked.get("similar") ?? "");
const state = {
  tab: initialTab,
  by: pick(browse.get("by"), ["score", ...COUNTS], "score"),
  order: pick(browse.get("order"), ["asc", "desc"], "asc"),
  query: (browse.get("q") ?? "").slice(0, 80),
  frame: pick(browse.get("frame"), [...FRAME_CHOICES, ...FRAMES.map(({ id }) => id)], FILTER_DEFAULTS.frame),
  kind: pick(browse.get("kind"), ["all", ...KINDS], FILTER_DEFAULTS.kind),
  motif: browse.get("motif") ?? FILTER_DEFAULTS.motif,
  count: browse.get("count") ?? FILTER_DEFAULTS.count,
  arrangement: browse.get("arr") ?? FILTER_DEFAULTS.arrangement,
  used: browse.get("used") === "1",
  origin: pick(browse.get("origin"), ORIGIN_CHOICES, FILTER_DEFAULTS.origin),
  grouped: browse.get("grouped") === "1",
  kana: pick(browse.get("kana"), KANA, FILTER_DEFAULTS.kana),
  motifFamily: motifFamily(browse.get("motifFamily") ?? "")?.id ?? FILTER_DEFAULTS.motifFamily,
  turn: pick(browse.get("turn"), TURNS.map(({ id }) => id), FILTER_DEFAULTS.turn),
  group: pick(asked.get("group"), ["frame", ...KINDS, "arrangement", "turn"], "plant"),
  release: pick(asked.get("release"), LATEST_RELEASES.map(({ version }) => version), null),
  open: linkedSimilar?.id ?? asked.get("open"),
  similar: linkedSimilar !== null,
};
let urlPart = state.similar ? null : asked.get("part");
const remember = (push = false) => {
  const url = new URL(location.href);
  const query = url.searchParams;
  const put = (key, value, plain) => (value === plain || value === "" || value === null || value === false ? query.delete(key) : query.set(key, value === true ? "1" : value));
  for (const key of [...BOOK_PARAMS, ...FILTER_PARAMS, "group", "release"]) query.delete(key);
  put("tab", state.tab, "catalogue");
  if (BROWSE_TABS.includes(state.tab)) {
    if (state.tab === "complexity") {
      put("by", state.by, "score");
      put("order", state.order, "asc");
    }
    put("q", state.query, "");
    put("frame", state.frame, FILTER_DEFAULTS.frame);
    put("kind", state.kind, FILTER_DEFAULTS.kind);
    put("motif", state.motif, FILTER_DEFAULTS.motif);
    put("count", state.count, FILTER_DEFAULTS.count);
    put("arr", state.arrangement, FILTER_DEFAULTS.arrangement);
    put("used", state.used, FILTER_DEFAULTS.used);
    put("origin", state.origin, FILTER_DEFAULTS.origin);
    put("kana", state.kana, FILTER_DEFAULTS.kana);
    put("motifFamily", state.motifFamily, FILTER_DEFAULTS.motifFamily);
    put("turn", state.turn, FILTER_DEFAULTS.turn);
    if (state.tab === "catalogue") put("grouped", state.grouped, FILTER_DEFAULTS.grouped);
  }
  if (state.tab === "latest") put("release", state.release, LATEST_RELEASES[0]?.version);
  if (state.tab === "parts") put("group", state.group, "plant");
  if (state.tab === "book") {
    bookPanel.writeUrl(query);
    url.hash = bookPanel.hash;
  } else if (url.hash.startsWith("#cell-")) {
    url.hash = "";
  }
  put("open", state.similar ? null : state.open, null);
  put("similar", state.similar ? state.open : null, null);
  if (state.similar) {
    query.delete("part");
    query.set("lang", language.lang);
  }
  shortlist.writeUrl(query);
  if (push) history.pushState(null, "", url);
  else history.replaceState(null, "", url);
};

const make = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  for (const kid of kids) node.append(kid);
  return node;
};
const button = (label, pressed, onClick, extra = {}) => {
  const node = make("button", { type: "button", textContent: label, ...extra });
  node.setAttribute("aria-pressed", String(pressed));
  node.addEventListener("click", onClick);
  return node;
};

// The query a set of choices makes, leaving out one facet so that its own chips can show how many each would find.
const queryOf = (skip) => ({
  ...(state.query.trim() === "" ? {} : { text: state.query }),
  ...(skip !== "frame" && state.frame !== "all" ? (state.frame === "ring" ? { ring: true } : { frame: state.frame }) : {}),
  ...(skip !== "kind" && state.kind !== "all" ? { motifKind: state.kind } : {}),
  ...(skip !== "motif" && state.motif !== "all" ? { motif: state.motif } : {}),
  ...(skip !== "count" && state.count !== "any" ? { count: Number(state.count) } : {}),
  ...(skip !== "arrangement" && state.arrangement !== "any" ? { arrangement: state.arrangement } : {}),
  ...(skip !== "used" && state.used ? { usedBy: true } : {}),
  ...(skip !== "origin" && state.origin !== "all" ? { origin: state.origin } : {}),
  ...(state.kana === "" ? {} : { initialKana: state.kana }),
  ...(state.motifFamily === "" ? {} : { motifFamily: state.motifFamily }),
  ...(state.turn === "" ? {} : { turn: state.turn }),
});

const frameName = (id) => FRAME_CHOICES.includes(id) ? say(`frame_${id}`) : termName(term(id));

// The family's header and footer are left alone: `familyLanguage` has filled them, from the family's own words and the page's.
const sayAll = () => {
  const own = (name) => [...document.querySelectorAll(`[${name}]`)].filter((node) => node.closest("header, footer") === null);
  for (const node of own("data-say")) node.textContent = say(node.dataset.say);
  for (const node of own("data-say-label")) node.setAttribute("aria-label", say(node.dataset.sayLabel));
  for (const node of own("data-say-placeholder")) node.setAttribute("placeholder", say(node.dataset.sayPlaceholder));
};

const choiceRow = (host, choices, current, onPick) => {
  host.replaceChildren(
    ...choices.map(([value, label, number]) => {
      const node = button(label, current === value, () => onPick(value), { disabled: number === 0 && current !== value });
      if (number !== undefined) node.append(make("span", { className: "n", textContent: String(number) }));

      return node;
    }),
  );
};

const paintActiveFilters = () => {
  const ranked = state.tab === "complexity";
  const active = [
    ["frame", state.frame !== FILTER_DEFAULTS.frame, frameName(state.frame), FILTER_DEFAULTS.frame],
    ["kind", state.kind !== FILTER_DEFAULTS.kind, say(`kind_${state.kind}`), FILTER_DEFAULTS.kind],
    ["motif", state.motif !== FILTER_DEFAULTS.motif, MOTIFS.find((one) => one.id === state.motif)?.[language.lang] ?? say("motif"), FILTER_DEFAULTS.motif],
    ["count", state.count !== FILTER_DEFAULTS.count, ja() ? countName(Number(state.count), "ja") ?? state.count : state.count, FILTER_DEFAULTS.count],
    ["arrangement", state.arrangement !== FILTER_DEFAULTS.arrangement, ARRANGEMENTS.find((one) => one.id === state.arrangement)?.[language.lang] ?? say("arrangement"), FILTER_DEFAULTS.arrangement],
    ["used", state.used, say("used_yes"), FILTER_DEFAULTS.used],
    ["origin", state.origin !== FILTER_DEFAULTS.origin, say(`origin_${state.origin}`), FILTER_DEFAULTS.origin],
    ["kana", state.kana !== "", state.kana, FILTER_DEFAULTS.kana],
    ["motifFamily", state.motifFamily !== "", motifFamily(state.motifFamily)?.[language.lang], FILTER_DEFAULTS.motifFamily],
    ["turn", state.turn !== "", term(state.turn)?.[language.lang], FILTER_DEFAULTS.turn],
    ["grouped", state.tab === "catalogue" && state.grouped, say("group_motif"), FILTER_DEFAULTS.grouped],
    ["by", ranked && state.by !== "score", say(`stat_${state.by}`), "score"],
    ["order", ranked && state.order !== "asc", say(`order_${state.order}`), "asc"],
  ].filter(([, chosen]) => chosen);
  const list = $("active-filters");
  list.hidden = active.length === 0;
  list.replaceChildren(...active.map(([key, , label, fallback], index) => {
    const remove = make("button", { type: "button", className: "fam-button" },
      label, make("span", { className: "filter-remove", textContent: "×" }));
    remove.setAttribute("aria-label", say("remove_filter", { filter: label }));
    remove.lastChild.setAttribute("aria-hidden", "true");
    remove.addEventListener("click", () => {
      state[key] = fallback;
      refresh();
      (list.children[index]?.firstChild ?? list.lastElementChild?.firstChild ?? $("filters-toggle")).focus();
    });
    return make("li", {}, remove);
  }));
};

const renderFilters = (view, countFacets, found, total, anyShown = found.length > 0) => {
  const ranked = state.tab === "complexity";
  const controls = $("browse-controls");
  const slot = $(`${view}-browse`);
  if (controls.parentElement !== slot) slot.append(controls);
  $("search").value = state.query;
  $("search-lang").value = language.lang;
  $("kana").options[0].textContent = say("search_kana");
  $("kana").value = state.kana;
  $("sort-row").parentElement.hidden = !ranked;
  $("order-row").parentElement.hidden = !ranked;
  choiceRow($("sort-row"), ["score", ...COUNTS].map((key) => [key, say(`stat_${key}`), undefined]), state.by, (value) => {
    state.by = value;
    refresh();
  });
  choiceRow($("order-row"), ["asc", "desc"].map((value) => [value, say(`order_${value}`), undefined]), state.order, (value) => {
    state.order = value;
    refresh();
  });
  const counts = {
    frame: countFacets("frame"),
    kind: countFacets("kind").kinds,
    motif: countFacets("motif").motifs,
    count: countFacets("count").counts,
    arrangement: countFacets("arrangement").arrangements,
    used: Object.values(countFacets("used", { usedBy: true }).frames).reduce((sum, n) => sum + n, 0),
    origin: countFacets("origin").origins,
  };
  const ringTotal = Object.entries(counts.frame.frames).filter(([id]) => id.startsWith("ring-")).reduce((sum, [, n]) => sum + n, 0);
  const frameCount = (id) => id === "all" ? undefined : id === "ring" ? ringTotal : counts.frame.frames[id] ?? 0;
  choiceRow($("frame-row"), [...new Set([...FRAME_CHOICES, state.frame])].filter((id) => frameCount(id) !== 0 || state.frame === id).map((id) => [id, frameName(id), frameCount(id)]), state.frame, (value) => {
    state.frame = value;
    refresh();
  });
  choiceRow($("kind-row"), [["all", say("kind_all"), undefined], ...KINDS.map((kind) => [kind, say(`kind_${kind}`), counts.kind[kind] ?? 0])], state.kind, (value) => {
    state.kind = value;
    if (state.motif !== "all" && value !== "all" && MOTIFS.find((m) => m.id === state.motif)?.kind !== value) state.motif = "all";
    refresh();
  });
  $("motif-row").parentElement.hidden = state.kind === "all";
  const motifs = MOTIFS.filter((one) => (state.kind === "all" || one.kind === state.kind) && ((counts.motif[one.id] ?? 0) > 0 || state.motif === one.id));
  choiceRow($("motif-row"), [["all", say("frame_all"), undefined], ...motifs.map((one) => [one.id, termName(one), counts.motif[one.id] ?? 0])], state.motif, (value) => {
    state.motif = value;
    refresh();
  });
  const numbers = [...new Set(MANIFEST.flatMap((record) => record.motifs.map((use) => use.count)))].sort((a, b) => a - b);
  choiceRow($("count-row"), [["any", say("count_any"), undefined], ...numbers.map((n) => [String(n), ja() ? countName(n, "ja") : String(n), counts.count[String(n)] ?? 0])], state.count, (value) => {
    state.count = value;
    refresh();
  });
  choiceRow($("arrangement-row"), [["any", say("count_any"), undefined], ...ARRANGEMENTS.filter((one) => (counts.arrangement[one.id] ?? 0) > 0 || state.arrangement === one.id).map((one) => [one.id, termName(one), counts.arrangement[one.id] ?? 0])], state.arrangement, (value) => {
    state.arrangement = value;
    refresh();
  });
  choiceRow($("used-row"), [["any", say("used_any"), undefined], ["yes", say("used_yes"), counts.used]], state.used ? "yes" : "any", (value) => {
    state.used = value === "yes";
    refresh();
  });
  choiceRow($("origin-row"), ORIGIN_CHOICES.map((id) => [id, say(`origin_${id}`), id === "all" ? undefined : counts.origin[id] ?? 0]), state.origin, (value) => {
    state.origin = value;
    refresh();
  });
  $("count").textContent = say("shown", { n: found.length, total });
  $("empty").hidden = anyShown;
  $("empty").textContent = say(view === "latest" && total === 0 ? "latest_empty" : "none_found");
  $("grouped-row").parentElement.hidden = state.tab !== "catalogue";
  choiceRow($("grouped-row"), [["motif", say("group_motif"), undefined]], state.grouped ? "motif" : "", () => {
    state.grouped = !state.grouped;
    refresh();
  });
  paintActiveFilters();
};

const crestPicture = (record, size, label) => {
  const picture = document.createElement("kamon-crest");
  picture.setAttribute("crest", record.id);
  picture.setAttribute("size", String(size));
  if (label !== undefined) picture.setAttribute("label", label);
  return picture;
};

const mouseHover = matchMedia("(any-hover: hover)");
let preview = null;
let previewTimer = null;
const stopPreview = () => {
  clearTimeout(previewTimer);
  preview?.picture.removeAttribute("animate");
  preview = null;
};

const previewTile = (tile, picture, tab) => {
  picture.setAttribute("replay", "off");
  picture.setAttribute("guides", "off");
  picture.setAttribute("speed", "2");
  const canPreview = () => state.tab === tab && !document.hidden && !reduced.matches;
  const begin = (delay) => {
    if (preview?.picture === picture || !canPreview()) return;
    stopPreview();
    const active = { picture };
    preview = active;
    const wanted = () => preview === active && picture.isConnected && canPreview();
    const prepared = Promise.all([picture.ready, crestSteps(picture.crest)]).catch(() => [false, null]);
    previewTimer = setTimeout(async () => {
      const [drawn, construction] = await prepared;
      if (!wanted()) return;
      const first = construction?.steps.findIndex((step) => step.op === "trace" || step.op === "draw" || step.op === "turn") ?? -1;
      if (!drawn || first < 0) return stopPreview();
      try {
        // A hidden layout still has a duration. Keep the still until the first outline can be shown, then play from there.
        picture.setAttribute("animate", "");
        await picture.step(first);
        if (wanted()) await picture.play();
      } catch {
        if (wanted()) stopPreview();
      }
    }, delay);
  };
  const end = () => {
    if (preview?.picture === picture) stopPreview();
  };
  tile.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && mouseHover.matches) begin(300);
  });
  tile.addEventListener("pointerleave", end);
  tile.addEventListener("focus", () => {
    if (tile.matches(":focus-visible")) begin(0);
  });
  tile.addEventListener("blur", end);
  picture.addEventListener("kamon-end", end);
};

// One crest's tile: its drawing and name, its catalogue number in the corner, and, where the frame variants are grouped under it, how many.
const crestTile = (record, ranked, inFrames = 0) => {
  const redrawing = ranked && record.redrawing === true;
  const tile = make("button", { type: "button", className: redrawing ? "tile redrawing" : "tile" });
  tile.dataset.testid = `tile-${record.id}`;
  tile.dataset.id = record.id;
  const picture = crestPicture(record, 88, nameOf(record));
  picture.setAttribute("loading", "eager");
  tile.append(make("span", { className: "pic" }, picture), make("span", { className: "label" }, make("span", { className: "name", textContent: nameOf(record) }), make("small", { textContent: ja() ? `${record.name.reading} · ${record.name.romaji}` : `${record.name.ja} · ${record.name.romaji}` })));
  tile.append(make("span", { className: "no", textContent: say("no_label", { n: record.no }) }));
  if (inFrames > 0) tile.append(make("span", { className: "in-frames", textContent: say("frames_badge", { n: inFrames }) }));
  if (record.origin === "variant") tile.querySelector(".label").append(make("small", { className: "variant-mark", title: say("origin_variant_about"), textContent: say("origin_variant_mark") }));
  if (ranked && !redrawing) {
    const bar = make("span", { className: "meter" }, make("i"));
    bar.firstChild.style.width = `${record.stats.meter}%`;
    tile.querySelector(".label").append(bar, make("small", { className: "grade", textContent: complexityText(record.stats) }));
  }
  if (ranked && !redrawing) tile.querySelector(".label").append(make("small", { className: "counts", textContent: statsText(record.stats, [...new Set(["score", state.by, "circles", "lines", "arcs", "steps"])]) }));
  if (redrawing) tile.querySelector(".label").append(make("small", { className: "note", textContent: say("being_redrawn") }));
  if (!ranked && record.redrawing !== true) previewTile(tile, picture, "catalogue");
  tile.addEventListener("click", () => openCrest(record.id));

  return make("li", {}, tile);
};

// With the frame variants grouped, a crest that is only another crest in a frame is counted on the tile of the crest without the frame, if that is in the list.
// Nothing else is ever left out: a crest that differs in its count, its arrangement or its motifs always has its own tile.
const groupFrames = (found) => {
  const present = new Set(found.map((record) => record.id));
  const inFrames = new Map();
  const shown = found.filter((record) => {
    if (record.variantKind !== "frame" || !present.has(record.base)) return true;
    inFrames.set(record.base, (inFrames.get(record.base) ?? 0) + 1);

    return false;
  });

  return { shown, inFrames };
};

// A chapter's name in both languages, the page's own first.
const chapterName = (id) => (ja() ? `${WORDS.ja[`cov_ch_${id}`]} · ${WORDS.en[`cov_ch_${id}`]}` : `${WORDS.en[`cov_ch_${id}`]} · ${WORDS.ja[`cov_ch_${id}`]}`);
// A family's header, as the books open one: its name in both languages, its reading, and how many crests it has (of how many, when a choice has narrowed it).
const familyHeader = (family, n, total) =>
  make(
    "header",
    { className: "family-head" },
    make("h4", { className: "family-name" }, make("span", { textContent: ja() ? `${family.ja}（${family.reading}）` : family.en }), make("small", { className: "family-other", textContent: ja() ? family.en : `${family.ja}（${family.reading}）` })),
    make("span", { className: "family-count", textContent: n === total ? say(n === 1 ? "crest_one" : "crests_with", { n }) : say("shown", { n, total }) }),
  );

// The grid: in the books' order, family by family under their chapters, each family with its header and nothing folded away; ranked by a count, or
// found by a word (which puts a family's crests first), the crests are one list in that order.
const paintGrid = (found, ranked, grouped) => {
  const grid = $("grid");
  grid.dataset.ids = found.map((record) => record.id).join(",");
  const book = !ranked && state.query.trim() === "";
  if (!book) {
    const { shown, inFrames } = grouped ? groupFrames(found) : { shown: found, inFrames: new Map() };
    grid.replaceChildren(make("ul", { className: "grid" }, ...shown.map((record) => crestTile(record, ranked, inFrames.get(record.id) ?? 0))));
    return;
  }
  const families = [];
  for (const record of found) {
    if (families.at(-1)?.id !== record.family) families.push({ id: record.family, records: [] });
    families.at(-1).records.push(record);
  }
  const nodes = [];
  let chapter = null;
  let list = null;
  for (const one of families) {
    const family = motifFamily(one.id);
    if (family.chapter !== chapter) {
      chapter = family.chapter;
      nodes.push(make("h3", { className: "chapter-head", textContent: chapterName(chapter) }), (list = make("div", { className: "family-list" })));
    }
    const { shown, inFrames } = grouped ? groupFrames(one.records) : { shown: one.records, inFrames: new Map() };
    const section = make("section", { className: "family" }, familyHeader(family, one.records.length, MANIFEST.filter((record) => record.family === one.id).length), make("ul", { className: "grid" }, ...shown.map((record) => crestTile(record, ranked, inFrames.get(record.id) ?? 0))));
    section.dataset.testid = `family-${one.id}`;
    list.append(section);
  }
  grid.replaceChildren(...nodes);
};

// The glossary: a kind of part, then each part of it as a card that finds the crests with it.
const renderParts = () => {
  const groups = [["frame", FRAMES], ...KINDS.map((kind) => [kind, MOTIFS.filter((one) => one.kind === kind)]), ["arrangement", ARRANGEMENTS], ["turn", TURNS]];
  choiceRow($("group-row"), groups.map(([id]) => [id, say(`parts_group_${id}`), undefined]), state.group, (value) => {
    state.group = value;
    refresh();
  });
  const list = groups.find(([id]) => id === state.group)?.[1] ?? [];
  const all = facets();
  $("parts-grid").replaceChildren(
    ...list.map((one) => {
      const key = state.group === "frame" ? "frames" : state.group === "arrangement" ? "arrangements" : "motifs";
      const n = state.group === "turn" ? MANIFEST.filter((record) => record.motifs.some((use) => use.turn === one.id)).length : state.group === "frame" && one.id.startsWith("ring-") ? all.frames[one.id] ?? 0 : all[key][one.id] ?? 0;
      const card = make("li", { className: "part-card" });
      card.dataset.testid = `part-${one.id}`;
      const show = make("button", { type: "button", className: "fam-button", textContent: n === 1 ? say("show_crest_one") : say("show_crests", { n }), disabled: n === 0 });
      show.addEventListener("click", () => showWith(state.group === "frame" ? { frame: one.id.startsWith("ring-") ? "ring" : one.id } : state.group === "arrangement" ? { arrangement: one.id } : state.group === "turn" ? { query: one.en } : { motif: one.id }));
      card.append(make("span", { className: "part-ja", lang: "ja", textContent: one.ja }), make("strong", { textContent: ja() ? one.reading : one.en }), make("small", { textContent: `${ja() ? one.en : one.reading} · ${one.romaji}` }), make("p", { textContent: ja() ? one.about.ja : one.about.en }), show);

      return card;
    }),
  );
};

const latestRow = ({ id, status, note }) => {
  const record = manifest(id);
  const family = motifFamily(record.family);
  const { name } = record;
  const picture = make("span", { className: "pic latest-picture" }, crestPicture(record, 72));
  picture.setAttribute("aria-hidden", "true");
  const title = make("strong", { className: "latest-name", lang: language.lang, textContent: nameOf(record) });
  const tag = make("span", { className: `latest-tag latest-tag-${status}`, textContent: say(`latest_${status}`) });
  const other = ja()
    ? [make("span", { lang: "ja", textContent: name.reading }), " · ", make("span", { lang: "en", textContent: name.en })]
    : [make("span", { lang: "ja", textContent: `${name.ja}（${name.reading}）` })];
  const label = make("span", { className: "latest-label" },
    make("span", { className: "latest-top" }, title, tag),
    make("span", { className: "latest-other" }, ...other),
    make("span", { className: "latest-meta", textContent: `${say("no_label", { n: record.no })} · ${termName(family)}` }),
  );
  const description = ja() ? LATEST_JAPANESE[id] : note;
  if (description) label.append(make("span", { className: "latest-note", lang: language.lang, textContent: description }));
  const row = make("button", { className: "tile latest-row", type: "button" }, picture, label);
  row.dataset.id = id;
  row.dataset.status = status;
  row.addEventListener("click", () => openCrest(id));
  return make("li", {}, row);
};

const releaseName = (version) => version === "Unreleased" ? say("latest_unreleased") : version;

const renderLatest = (found) => {
  const releases = LATEST_RELEASES.map(({ version, date, entries }) => ({ version, date, entries: entries.filter(({ id }) => found.has(id)) }));
  const selected = releases.find(({ version, entries }) => version === state.release && entries.length > 0)
    ?? releases.find(({ entries }) => entries.length > 0);
  const versions = $("latest-versions");
  choiceRow(versions, releases.map(({ version, entries }) => [version, releaseName(version), entries.length]), selected?.version, (version) => {
    state.release = version;
    refresh();
    $("latest-releases").querySelector("h2")?.focus();
  });
  versions.hidden = releases.length === 0;
  const list = $("latest-releases");
  if (selected === undefined) {
    list.replaceChildren();
    return;
  }
  const { version, date, entries } = selected;
  const heading = make("h2", { className: "latest-heading", tabIndex: -1, textContent: releaseName(version) });
  if (date !== null) {
    const displayDate = ja() ? new Intl.DateTimeFormat("ja-JP", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date)) : date;
    heading.append(" · ", make("time", { dateTime: date, textContent: displayDate }));
  }
  const group = make("section", { className: "latest-release" }, heading, make("ol", { className: "latest-list" }, ...entries.map(latestRow)));
  group.dataset.version = version;
  list.replaceChildren(group);
};

const renderBrowse = (view) => {
  const clans = view === "samurai" ? samurai.named(state.query) : [];
  const surnameCrests = view === "samurai" ? samurai.surnameCrests(state.query) : [];
  const allowed = view === "samurai" ? samurai.ids : view === "latest" ? LATEST_IDS : null;
  const namedIds = clans.length > 0 || surnameCrests.length > 0
    ? new Set([...surnameCrests, ...clans.flatMap(({ crests }) => crests)]) : null;
  const scope = namedIds ?? allowed;
  const queryFor = (skip, extra) => {
    const query = { ...queryOf(skip), ...extra };
    if (namedIds !== null) delete query.text;
    return query;
  };
  const found = findCrests(queryFor(null)).filter(({ id }) => scope === null || scope.has(id));
  const records = scope === null ? MANIFEST : MANIFEST.filter(({ id }) => scope.has(id));
  const countFacets = (skip, extra) => facets(records, queryFor(skip, extra));
  const ids = new Set(found.map(({ id }) => id));
  let anyShown = found.length > 0;
  if (view === "samurai") {
    const { text, ...chosenFacets } = queryOf(null);
    anyShown = samurai.render(ids, clans, Object.keys(chosenFacets).length === 0 && (text === undefined || clans.length > 0), surnameCrests);
  } else if (view === "latest") renderLatest(ids);
  else {
    const ranked = state.tab === "complexity";
    $("blurb").textContent = say(ranked ? "blurb_complexity" : "blurb_catalogue");
    $("catalogue-panel").setAttribute("aria-labelledby", `tab-${state.tab}`);
    paintGrid(ranked ? rankCrests({ by: state.by, order: state.order }, found) : found, ranked, !ranked && state.grouped);
    const { text, ...filters } = queryOf(null);
    const showBook = !ranked && text !== undefined && Object.keys(filters).every((key) => key === "origin") && state.origin !== "variant";
    anyShown = bookPanel.showUndrawn(showBook ? text : "") || anyShown;
  }
  renderFilters(view, countFacets, found, allowed?.size ?? MANIFEST.length, anyShown);
};

const refresh = () => {
  stopPreview();
  for (const tab of $("tabs").querySelectorAll("[data-tab]")) {
    const selected = tab.dataset.tab === state.tab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  const view = state.tab === "complexity" ? "catalogue" : state.tab;
  for (const panel of ["catalogue", "samurai", "latest", "book", "parts", "shortlist"]) $(`${panel}-panel`).hidden = panel !== view;
  remember();
  if (view === "parts") renderParts();
  else if (view === "book") bookPanel.show();
  else if (view === "shortlist") shortlist.render();
  else renderBrowse(view);
  familyHelp?.refresh?.();
  markReady($(`${view}-panel`));
};
// The pictures in the README wait for the eagerly loaded crests in the active view.
let renderVersion = 0;
const markReady = (panel) => {
  const version = ++renderVersion;
  const main = document.querySelector("main");
  main.dataset.ready = "false";
  const pictures = [...panel.querySelectorAll('kamon-crest[loading="eager"]')];
  Promise.all(pictures.map((element) => element.ready)).then(() => requestAnimationFrame(() => {
    if (version === renderVersion) main.dataset.ready = "true";
  }));
};
let colours = null;
const render = () => {
  sayAll();
  colours?.refresh();
  refresh();
  if (state.open !== null && $("detail").open) void fillDetail(state.open, { play: false, similar: state.similar });
};

// ---- The panel that draws one crest ----
let timer = null;
const detail = { id: null, construction: null, view: null, part: null, playing: false, speed: 1, loop: false, exits: true, guides: true };
// The switches beside Guides: the centre dots, the compass-width numbers, the fill, the compass arm, the widths key, the pen's ink, and every place built in full
// (the one that is off to begin with). The page starts with the key and the pen's ink on, though the element has them off unless asked. Kept for the session, where the browser lets it.
const SWITCHES = ["centres", "widths", "fill", "compass-arm", "widths-key", "ink-draw", "full-build"];
const switches = { centres: true, widths: true, fill: true, "compass-arm": true, "widths-key": true, "ink-draw": true, "full-build": false };
const isOn = (name) => (name === "full-build" ? switches[name] === true : switches[name] !== false);
try {
  Object.assign(switches, JSON.parse(sessionStorage.getItem("kamon-switches") ?? "{}"));
} catch {
  // A private window: the switches start on.
}
// The widths key (a ruler, the width the compass is set to marked on it) goes to the right of the drawing where the card has room (a desk or the whole window), and below it otherwise.
const keyPlace = () => (matchMedia("(min-width: 900px)").matches && ($("detail").hasAttribute("data-full") || view === "s") ? "on" : "below");
// The drawing's box is as big as it will be with the widths key from the first moment, not a plain square until the first step is drawn,
// so that nothing under or beside it jumps when the card opens. The element sets the same numbers itself once it draws.
const reserveBox = (element) => {
  const place = isOn("widths-key") ? keyPlace() : false;
  const found = /viewBox="0 0 (\d+) (\d+)"/.exec(stepSvg(detail.construction, -1, { widthsKey: place === "on" ? "right" : place }));
  const [w, h] = found === null ? [1, 1] : [Number(found[1]) / 200, Number(found[2]) / 200];
  element.dataset.reserve = "";
  element.style.setProperty("--kamon-w", String(w));
  element.style.setProperty("--kamon-h", String(h));
};
const setSwitches = () => {
  for (const name of SWITCHES) {
    $(name).setAttribute("aria-pressed", String(isOn(name)));
    // Each switch is an attribute of the crest: `off` for the first four, and for the last three, `on` (the key is `on` or `below`), and none when they are off.
    const value = !isOn(name) ? (["widths-key", "ink-draw", "full-build"].includes(name) ? null : "off") : name === "widths-key" ? keyPlace() : name === "ink-draw" || name === "full-build" ? "on" : null;
    if (crestElement().getAttribute(name) !== value) {
      if (value === null) crestElement().removeAttribute(name);
      else crestElement().setAttribute(name, value);
    }
  }
};
// The steps the card counts and captions are the crest's, with every place built in full when that is on.
const seen = () => (isOn("full-build") ? fullBuilt(detail.view ?? detail.construction) : (detail.view ?? detail.construction));
// The drawing's size on the card (small, medium or large), kept for the session like the switches; the whole window is not kept.
// It starts as large as the card's column allows at a desk, and small on a phone.
let view = matchMedia("(max-width: 700px)").matches ? "s" : "l";
try {
  view = pick(sessionStorage.getItem("kamon-view"), ["s", "m", "l"], view);
} catch {
  // A private window: the drawing starts at its first size.
}
const setView = () => {
  $("detail").dataset.view = view;
  for (const node of document.querySelectorAll("#view button")) node.setAttribute("aria-pressed", String(node.dataset.value === view));
  setSwitches();
};
const setFull = (on) => {
  $("detail").toggleAttribute("data-full", on);
  $("full").setAttribute("aria-pressed", String(on));
  setSwitches();
};
// The finished crest as the switches have it: line art when the fill is off, the crest's own outlines.
// The finished crest as an SVG string. A colour of the ink and a background (a square of the paper behind it) are written into the file only when given.
const crestElement = () => $("detail-crest");
// A crest still traced from the book has no construction to play: its card shows it finished, with a note.
const redrawn = () => manifest(detail.id)?.redrawing === true;
const pressed = () => [...document.querySelectorAll("#parts-row [data-key]")].find((chip) => chip.dataset.key === detail.part) ?? null;
// What a chip finds in the catalogue: the choices that show every crest with its part.
const filterOf = ({ kind, term: id }) => (kind === "part_frame" ? { frame: id.startsWith("ring-") ? "ring" : id } : kind === "part_motif" ? { kind: MOTIFS.find((one) => one.id === id).kind, motif: id } : kind === "part_count" ? { count: id } : kind === "part_arrangement" ? { arrangement: id } : { query: term(id).en });
const showWith = (filter) => {
  Object.assign(state, { query: "", frame: "all", kind: "all", motif: "all", count: "any", arrangement: "any", used: false, origin: "all", tab: "catalogue" }, filter);
  refresh();
};
// The chips, the words under them and the two actions, for the part shown alone (or none).
const paintPart = () => {
  const chip = pressed();
  const shapes = detail.construction.shapes;
  cardExport.update(true, chip === null && manifest(detail.id).frame.startsWith("ring-") && shapes.some((shape) => shape.part !== "frame"));
  cardExport.clear();
  foldParts();
  for (const one of document.querySelectorAll("#parts-row [data-key]")) one.setAttribute("aria-pressed", String(one === chip));
  $("part-actions").hidden = chip === null;
  if (chip === null) {
    $("part-about").textContent = say("part_hint");
    return;
  }
  const { part, kind, term: id } = chip.dataset;
  const partShapes = shapes.filter((shape) => shape.part === part);
  const turned = partShapes.some((shape) => shape.turn !== undefined);
  const picked = term(id);
  $("part-about").textContent =
    kind === "part_count"
      ? say(id === "1" ? "about_one" : turned ? "about_count" : "about_whole", { n: ja() ? countName(Number(id), "ja") : id, motif: termName(term(part)) })
      : `${termName(picked)} ${ja() ? `（${picked.reading}）` : `(${picked.reading})`}: ${ja() ? picked.about.ja : picked.about.en}${kind === "part_arrangement" ? ` ${say(turned ? "about_axes" : "about_no_axes")}` : ""}`;
  $("draw-part").disabled = partShapes.length === 0;
  const names = { frame: "frame", kind: "kind", motif: "motif", count: "count", arrangement: "arr", query: "q" };
  $("more-part").href = `?${new URLSearchParams(Object.entries(filterOf(chip.dataset)).map(([key, value]) => [names[key], value]))}`;
};
// Shows the pressed chip's part alone in the crest, or the whole crest when none is pressed.
const rest = async () => {
  const chip = pressed();
  const show = { part_count: "count", part_arrangement: "arrangement" }[chip?.dataset.kind];
  detail.view = chip === null ? null : isolated(detail.construction, chip.dataset.part, show);
  await (chip === null ? crestElement().clear() : crestElement().isolate(chip.dataset.part, show));
};
// A chip toggles: a second press, or Esc, shows the whole crest again.
const pickPart = async (key) => {
  detail.part = key === detail.part ? null : key;
  // A part that is shown alone keeps its chip and its words in sight: the panel opens (for this visit; it is not what the toggle remembers).
  if (detail.part !== null) parts.open = true;
  paintPart();
  await rest();
};

// The caption keeps the height of the crest's longest step, so the buttons under it never move as the steps go by.
let captionTexts = [];
const captionFor = { shown: null, lang: null };
const fitCaption = () => {
  const caption = $("caption");
  const width = caption.clientWidth;
  if (width === 0) return;
  const probe = caption.cloneNode(false);
  probe.removeAttribute("id");
  probe.removeAttribute("data-testid");
  probe.removeAttribute("aria-live");
  probe.style.cssText = `position:absolute;visibility:hidden;left:-9999px;top:0;width:${width}px;min-height:0`;
  caption.after(probe);
  let tallest = 0;
  for (const text of captionTexts) {
    probe.textContent = text;
    tallest = Math.max(tallest, probe.getBoundingClientRect().height);
  }
  probe.remove();
  caption.style.minHeight = `${Math.ceil(tallest)}px`;
};
// Measured again when the card's width changes (a turned phone, the window resized), not when only its height does.
let captionWidth = 0;
new ResizeObserver(() => {
  if ($("caption").clientWidth === captionWidth) return;
  captionWidth = $("caption").clientWidth;
  // On the next frame: setting the caption's height inside the observer would resize what it observes, a loop Safari warns of.
  requestAnimationFrame(fitCaption);
}).observe($("caption"));

const watch = () => {
  clearInterval(timer);
  const caption = $("caption");
  const shown = seen();
  const n = shown.steps.length;
  const fitted = () => {
    // Measured once for each crest, view and language, not at every step.
    if (captionFor.shown === shown && captionFor.lang === language.lang) return;
    Object.assign(captionFor, { shown, lang: language.lang });
    captionTexts = [say("drawing"), say("done"), say("redrawing_note"), ...shown.steps.map((step, i) => `${say("step_of", { n: i + 1, total: n })} · ${stepCaption(step, shown, language.lang)}`)];
    fitCaption();
  };
  $("scrub").max = String(n);
  const tick = () => {
    fitted();
    const at = crestElement().at;
    $("scrub").value = String(detail.playing || crestElement().paused ? at + 1 : n);
    caption.textContent = n === 0 ? "" : at < 0 || at >= n ? say("drawing") : `${say("step_of", { n: at + 1, total: n })} · ${stepCaption(shown.steps[at], shown, language.lang)}`;
    caption.dataset.step = String(at + 1);
  };
  tick();
  timer = setInterval(tick, 120);
};

const playDetail = async () => {
  const element = crestElement();
  if (detail.part !== null) await pickPart(detail.part);
  element.setAttribute("speed", String(detail.speed));
  if (detail.loop) element.setAttribute("loop", "");
  else element.removeAttribute("loop");
  // Looping, the finished crest leaves a different way each time round, unless the transitions are switched off.
  if (detail.loop && detail.exits) element.setAttribute("exit", "on");
  else element.removeAttribute("exit");
  if (detail.guides) element.removeAttribute("guides");
  else element.setAttribute("guides", "off");
  element.setAttribute("animate", "");
  if (redrawn() || reduced.matches) {
    clearInterval(timer);
    $("caption").textContent = say(redrawn() ? "redrawing_note" : "done");
    await element.play();
    return;
  }
  watch();
  await element.play();
};

const similarUrl = (id) => {
  const url = new URL(location.href);
  url.searchParams.delete("open");
  url.searchParams.delete("part");
  url.searchParams.set("similar", id);
  url.searchParams.set("lang", language.lang);
  return url.href;
};
const localClick = (event) => event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
let detailRequest = 0;
let similarRequest = 0;
// The crests most like this one, as a row of tiles under the variants; a tile steps to that crest, and Back steps back.
let similarBy = "all";
const paintSimilar = async (record, focus) => {
  const request = ++similarRequest;
  const list = $("similar-list");
  const status = $("similar-status");
  if (focus) $("similar-title").focus();
  for (const button of $("similar-modes").querySelectorAll("button")) button.setAttribute("aria-pressed", String(button.dataset.mode === similarBy));
  status.textContent = list.childElementCount === 0 ? say("similar_loading") : "";
  const live = () => request === similarRequest && state.open === record.id && $("detail").open;
  try {
    const { similarTo } = await import("./dist/similar.js");
    const neighbours = await similarTo(record.id, { by: similarBy, limit: 12 });
    if (!live()) return;
    status.textContent = "";
    list.replaceChildren(...neighbours.map(({ id, reason }) => {
      const next = manifest(id);
      const link = make("a", { className: "vtile", href: similarUrl(id), title: `${nameOf(next)} · ${termName(reason)}` },
        make("span", { className: "pic" }, crestPicture(next, 52)),
        make("span", { className: "name", textContent: nameOf(next) }),
        make("span", { className: "why", textContent: termName(reason) }));
      link.addEventListener("click", (event) => {
        if (!localClick(event)) return;
        event.preventDefault();
        const keyboard = event.detail === 0;
        if (keyboard) $("similar-title").focus();
        void fillDetail(id, { play: false, similar: true, push: true, focus: keyboard });
      });
      return make("li", {}, link);
    }));
    list.scrollLeft = 0;
    syncStrip("similar");
  } catch {
    if (!live()) return;
    list.replaceChildren();
    status.textContent = say("similar_error");
  }
};

const fillDetail = async (id, { play = true, similar = false, push = false, focus = false } = {}) => {
  const record = manifest(id);
  if (record === null) return;
  id = record.id;
  const request = ++detailRequest;
  similarRequest += 1;
  detail.id = id;
  detail.part = null;
  detail.view = null;
  state.open = id;
  state.similar = similar;
  cardExport.update(false);
  cardExport.clear();
  $("detail-shortlist").disabled = true;
  $("detail-shortlist-status").textContent = "";
  $("copied").textContent = "";
  remember(push);
  const [steps, text] = await Promise.all([crestSteps(id), crestConstruction(id)]);
  if (request !== detailRequest || !$("detail").open) return;
  detail.construction = steps;
  $("detail-shortlist").disabled = false;
  paintShortlist(record.id);
  setSwitches();
  $("detail-title").textContent = nameOf(record);
  $("detail-other").textContent = ja() ? `${record.name.en} · ${record.name.reading} · ${record.name.romaji}` : `${record.name.ja} · ${record.name.reading} · ${record.name.romaji}`;
  // Its catalogue number and its family, and the family's crests as a row of small tiles in the books' order, this one marked: a tap shows another without closing the card.
  const family = motifFamily(record.family);
  $("detail-family").textContent = `${say("no_label", { n: record.no })} · ${ja() ? `${family.ja}（${family.reading}）· ${family.en}` : `${family.en} · ${family.ja}（${family.reading}）`}`;
  $("detail-origin").hidden = record.origin !== "variant";
  $("detail-origin").textContent = `${say("origin_variant_mark")}: ${say("origin_variant_about")}`;
  const book = BOOK_LINKS[id] ?? [];
  $("detail-book").hidden = book.length === 0;
  $("detail-book").replaceChildren(...book.map(({ href, frame, page, row, col }) => {
    const [one, place] = record.origin === "variant" ? ["book_parts", "book_parts_place"] : ["book_card", "book_card_place"];
    const name = book.length === 1 ? say(one) : say(place, { frame, page: say(`book_page_${page}`), row, col });
    const query = new URL(href, location.href);
    query.searchParams.set("lang", language.lang);
    return make("a", { href: query.href, className: "fam-button", textContent: name });
  }));
  // Who contributed it, for a crest drawn by someone outside the maintainer (scripts/contributors.mjs), linked to their GitHub.
  const by = CONTRIBUTED[record.id];
  $("detail-by").hidden = by === undefined;
  if (by !== undefined) {
    const [before, after] = say("contributed_by").split("{name}");
    $("detail-by").replaceChildren(before ?? "", make("a", { href: `https://github.com/${encodeURIComponent(by.github)}`, textContent: by.name, rel: "noopener" }), after ?? "");
  }
  const kin = variantsOf(id);
  $("variants-block").hidden = kin.length < 2;
  $("variants-count").textContent = say("crests_with", { n: kin.length });
  $("variants-name").textContent = say("variants_hint");
  // The full name of the tile pointed at or focused, on its own line under the row, so that it covers nothing.
  const showName = (one) => () => ($("variants-name").textContent = one === null ? say("variants_hint") : nameOf(one));
  $("variants").replaceChildren(
    ...kin.map((one) => {
      const tile = make("button", { type: "button", className: "vtile" });
      tile.dataset.testid = `variant-${one.id}`;
      tile.dataset.id = one.id;
      tile.setAttribute("aria-pressed", String(one.id === id));
      if (one.id === id) tile.setAttribute("aria-current", "true");
      const picture = document.createElement("kamon-crest");
      for (const [name, value] of [["crest", one.id], ["size", "52"], ["loading", "eager"], ["label", nameOf(one)]]) picture.setAttribute(name, value);
      tile.append(make("span", { className: "pic" }, picture), make("span", { className: "name", textContent: nameOf(one) }));
      tile.addEventListener("click", () => void (one.id === detail.id ? null : fillDetail(one.id)));
      for (const type of ["pointerenter", "focus"]) tile.addEventListener(type, showName(one));
      for (const type of ["pointerleave", "blur"]) tile.addEventListener(type, showName(null));

      return tile;
    }),
  );
  const current = $("variants").querySelector('[aria-current="true"]');
  $("variants").scrollLeft = current === null ? 0 : current.offsetLeft - ($("variants").clientWidth - current.offsetWidth) / 2;
  syncStrip();
  // The facts as labelled values, each one whole on its line: the complexity and its grade, the counts, the symmetry.
  const facts = [[say("complexity"), `${record.stats.meter}${ja() ? "・" : " · "}${termName(GRADES[record.stats.grade - 1])}`], ...[...COUNTS, "symmetry"].map((key) => [say(`stat_${key}`), statValue(record.stats, key)])];
  $("stats").replaceChildren(record.redrawing === true ? make("p", { textContent: say("redrawing_counts") }) : make("dl", {}, ...facts.map(([label, value]) => make("div", { className: "fact" }, make("dt", { textContent: label }), make("dd", { textContent: value })))));
  $("detail").toggleAttribute("data-redrawing", record.redrawing === true);
  const element = crestElement();
  reserveBox(element);
  element.setAttribute("crest", id);
  element.setAttribute("label", nameOf(record));
  // Parts: the frame, then each motif with its count, arrangement and turn.
  const chips = [];
  // A chip names its sort (`kind`), the shapes it shows alone (`part`: the frame's, or a motif's) and what it is (`term`).
  const chip = (kindKey, id, part, text) => {
    const node = make("button", { type: "button", className: "fam-chip", textContent: `${say(kindKey)}: ${text ?? termName(term(id))}` });
    Object.assign(node.dataset, { part, kind: kindKey, term: id, key: `${kindKey}:${part}` });
    node.addEventListener("click", () => void pickPart(node.dataset.key));
    return node;
  };
  chips.push(chip("part_frame", record.frame, "frame"));
  for (const use of record.motifs) {
    chips.push(chip("part_motif", use.motif, use.motif));
    chips.push(chip("part_count", String(use.count), use.motif, `${ja() ? countName(use.count, "ja") : use.count} ×`));
    chips.push(chip("part_arrangement", use.arrangement, use.motif));
    if (use.turn !== undefined) chips.push(chip("part_turn", use.turn, use.motif));
  }
  $("parts-row").replaceChildren(...chips);
  $("construction-note").textContent = ja() ? text.ja : text.en;
  // A crest that carries a note (the manji) says it under its construction, in the language of the page.
  $("crest-note").hidden = record.note === undefined;
  $("crest-note").textContent = record.note === undefined ? "" : ja() ? record.note.ja : record.note.en;
  $("families").replaceChildren(...(record.families.length === 0 ? [make("li", { textContent: say("no_families") })] : record.families.map((family) => make("li", { textContent: ja() ? `${family.ja}${family.reading ? `（${family.reading}）` : ""}` : `${family.en} · ${family.ja}` }))));
  const users = $("used-by");
  users.replaceChildren(
    ...(record.usedBy.length === 0
      ? [make("li", { textContent: say("no_used_by") })]
      : record.usedBy.map((user) => {
          const item = make("li", {});
          item.dataset.testid = "user";
          item.append(make("strong", { textContent: ja() ? user.name.ja : user.name.en }), make("span", { className: "fam-badge", textContent: `${say(`kind_${user.kind}`)} · ${say(`rel_${user.relation === "logo-derived" ? "logo" : user.relation}`)}` }), make("p", { textContent: ja() ? user.note.ja : user.note.en }));
          const links = make("p", { className: "fam-fine" });
          for (const source of user.sources) links.append(make("a", { href: source.url, textContent: source.title, rel: "noopener" }), document.createTextNode(` (${say("read_on", { date: source.read })}) `));
          item.append(links);

          return item;
        })),
  );
  const embed = [`<kamon-crest crest="${id}" size="96" animate></kamon-crest>`, `import svg from "@johnmorrisdotca/kamon-crests/crests/${id}";`, `const svg = await crest("${id}");   // from "@johnmorrisdotca/kamon-crests/load"`, `const steps = await crestSteps("${id}");   // the construction`];
  $("embed").replaceChildren(...embed.map((line) => make("code", { textContent: line })));
  $("embed-copy").dataset.text = embed[0];
  paintPart();
  void paintSimilar(record, focus && similar);
  // A link can name the part to show alone (`part=count`: the first chip of that sort, or a chip's own key), once, for the crest it opens.
  const wanted = urlPart;
  urlPart = null;
  const named = wanted === null ? undefined : chips.find((node) => node.dataset.kind === `part_${wanted}` || node.dataset.key === wanted);
  if (named !== undefined) await pickPart(named.dataset.key);
  else if (play) await playDetail();
};

// The row of variants scrolls sideways; its two arrows move it a screen at a time, and show only when there is more to see.
const STRIPS = { variants: "variants", similar: "similar-list" };
// Called with no name (or as an event handler) for the variants.
const syncStrip = (which) => {
  const name = typeof which === "string" ? which : "variants";
  const strip = $(STRIPS[name]);
  const end = strip.scrollWidth - strip.clientWidth;
  if (name === "variants") $(`${name}-nav`).hidden = end <= 1;
  $(`${name}-back`).disabled = strip.scrollLeft <= 1;
  $(`${name}-on`).disabled = strip.scrollLeft >= end - 1;
};
const moveStrip = (way, name = "variants") => {
  const strip = $(STRIPS[name]);
  strip.scrollBy({ left: way * Math.max(strip.clientWidth * 0.8, 96), behavior: reduced.matches ? "auto" : "smooth" });
};

const openCrest = async (id, options) => {
  stopPreview();
  const dialog = $("detail");
  if (!dialog.open) dialog.showModal();
  await fillDetail(id, options);
};

const openFromTab = (event, id) => {
  if (!localClick(event)) return;
  event.preventDefault();
  void openCrest(id);
};
const bookPanel = mountBook({ language, say, asked, onOpen: openFromTab, onChange: remember });
const samurai = mountSamurai({
  say, ja, onOpen: openFromTab, preview: (tile, picture) => previewTile(tile, picture, "samurai"),
});

const showTab = (tab) => {
  if (tab !== state.tab) {
    state.tab = tab;
    refresh();
  }
  $(`tab-${tab}`).focus();
};
const shortlist = mountShortlist({ asked, say, lang: () => language.lang, show: showTab, onChange: remember, bookLinks: BOOK_LINKS });
// The crest window's two shortlist buttons: add or remove this crest, and go to the list, with how many it holds.
const paintShortlist = (id) => {
  $("detail-shortlist").textContent = say(shortlist.has(id) ? "shortlist_remove_this" : "shortlist_add");
  $("detail-view-shortlist").textContent = say("shortlist_view", { n: shortlist.size() });
  $("detail-view-shortlist").hidden = shortlist.size() === 0;
};
const cardExport = mountExportPanel({
  prefix: "", say,
  selection: () => {
    const picked = pressed()?.dataset;
    const part = detail.construction.shapes.some((shape) => shape.part === picked?.part) ? picked.part : undefined;
    const style = getComputedStyle(crestElement());
    const inverted = crestElement().getAttribute("invert") === "on";
    return {
      id: detail.id,
      options: {
        color: style.color,
        background: colours.paper || undefined,
        reversed: inverted,
        discRadius: inverted ? Number(crestElement().querySelector("circle[data-disc]")?.getAttribute("r") ?? 100) : undefined,
        discColor: inverted ? style.getPropertyValue("--kamon-paper").trim() : undefined,
        fill: isOn("fill"),
        part,
        firstUnit: picked?.kind === "part_count",
        language: language.lang,
      },
    };
  },
});

// Two folds under the speed row, both closed to begin with and kept as they were left on this device: Options (the colours, then the
// switches few people need) and Parts (the crest's parts, which show one alone). The Options fold was once called Advanced, and its
// old key is still read, so a person who had it open finds it open.
const OPTIONS_KEYS = ["kamon-options", "kamon-advanced"];
const PARTS_KEY = "kamon-parts";
// `open` is what the person asked for; a part shown alone opens the Parts panel whatever it says.
const parts = { open: wasOpen(PARTS_KEY) };
const foldParts = () => {
  const open = parts.open || detail.part !== null;
  $("card-parts-panel").hidden = !open;
  $("card-parts").setAttribute("aria-expanded", String(open));
};
// The ink and the paper of the drawing are the page's CSS (custom properties on the box that holds the crest), so that choosing never draws it again.
const paintColours = ({ ink, paper }) => {
  const box = crestElement().closest(".stage-pic");
  for (const [name, value] of [["--crest-ink", ink], ["--crest-paper", paper]]) {
    if (value === "") box.style.removeProperty(name);
    else box.style.setProperty(name, value);
  }
};

const init = () => {
  mountFold($("options"), $("options-panel"), ...OPTIONS_KEYS);
  foldParts();
  $("card-parts").addEventListener("click", async () => {
    const open = $("card-parts-panel").hidden;
    parts.open = open;
    keepOpen(PARTS_KEY, open);
    // Closing the panel puts the whole crest back, so that no part is left shown alone behind a closed panel.
    if (!open && detail.part !== null) await pickPart(detail.part);
    else foldParts();
  });
  colours = mountColours({ container: $("colours"), idPrefix: "", say, onChange: paintColours });
  $("detail-shortlist").addEventListener("click", () => {
    const id = manifest(detail.id).id;
    const changed = shortlist.toggle(id);
    paintShortlist(id);
    $("detail-shortlist-status").textContent = say(!changed ? "shortlist_limit" : shortlist.has(id) ? "shortlist_added" : "shortlist_removed");
  });
  $("detail-view-shortlist").addEventListener("click", () => {
    $("detail").close();
    state.open = null;
    showTab("shortlist");
  });
  sayAll();
  mountFold($("filters-toggle"), $("catalogue-filters"), FILTERS_KEY);
  reduced.addEventListener("change", stopPreview);
  document.addEventListener("visibilitychange", stopPreview);
  $("search").addEventListener("input", (event) => {
    if (event.isComposing) return;
    state.query = event.target.value.slice(0, 80);
    refresh();
  });
  $("kana").append(...KANA.map((kana) => make("option", { value: kana, textContent: kana, lang: "ja" })));
  $("kana").addEventListener("change", (event) => {
    state.kana = event.target.value;
    refresh();
  });
  $("clear").addEventListener("click", () => {
    Object.assign(state, FILTER_DEFAULTS, { query: "", by: "score", order: "asc" });
    refresh();
  });
  for (const tab of $("tabs").querySelectorAll("[data-tab]")) tab.addEventListener("click", () => showTab(tab.dataset.tab));
  $("tab-catalogue").parentElement.addEventListener("keydown", (event) => {
    const index = TABS.indexOf(event.target.dataset.tab);
    const next = { ArrowLeft: (index + TABS.length - 1) % TABS.length, ArrowRight: (index + 1) % TABS.length, Home: 0, End: TABS.length - 1 }[event.key];
    if (index < 0 || next === undefined) return;
    event.preventDefault();
    showTab(TABS[next]);
  });
  $("detail").addEventListener("close", () => {
    if ($("detail").open) return;
    clearInterval(timer);
    setFull(false);
    state.open = null;
    state.similar = false;
    remember();
  });
  for (const button of $("similar-modes").querySelectorAll("button")) {
    button.addEventListener("click", () => {
      similarBy = button.dataset.mode;
      const record = manifest(state.open ?? "");
      if (record !== null) void paintSimilar(record, false);
    });
  }
  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(location.search);
    const similar = manifest(params.get("similar") ?? "");
    const record = similar ?? manifest(params.get("open") ?? "");
    urlPart = similar === null ? params.get("part") : null;
    if (record === null) $("detail").close();
    else void openCrest(record.id, { play: false, similar: similar !== null, focus: true });
  });
  $("draw").addEventListener("click", () => void playDetail());
  $("variants").addEventListener("scroll", syncStrip, { passive: true });
  new ResizeObserver(syncStrip).observe($("variants"));
  $("variants-back").addEventListener("click", () => moveStrip(-1));
  $("variants-on").addEventListener("click", () => moveStrip(1));
  $("similar-list").addEventListener("scroll", () => syncStrip("similar"), { passive: true });
  new ResizeObserver(() => syncStrip("similar")).observe($("similar-list"));
  $("similar-back").addEventListener("click", () => moveStrip(-1, "similar"));
  $("similar-on").addEventListener("click", () => moveStrip(1, "similar"));
  $("draw-part").addEventListener("click", async () => {
    await crestElement().step(-1);
    await crestElement().play();
  });
  $("more-part").addEventListener("click", (event) => {
    event.preventDefault();
    const filter = filterOf(pressed().dataset);
    $("detail").close();
    showWith(filter);
  });
  // Esc leaves the whole window, then shows the whole crest again, before it closes the panel.
  $("detail").addEventListener("cancel", (event) => {
    if (!$("detail").hasAttribute("data-full") && detail.part === null) return;
    event.preventDefault();
    if ($("detail").hasAttribute("data-full")) setFull(false);
    else void pickPart(detail.part);
  });
  setView();
  for (const node of document.querySelectorAll("#view button")) {
    node.addEventListener("click", () => {
      view = node.dataset.value;
      try {
        sessionStorage.setItem("kamon-view", view);
      } catch {
        // Not kept, then.
      }
      setView();
    });
  }
  $("full").addEventListener("click", () => setFull(!$("detail").hasAttribute("data-full")));
  crestElement().addEventListener("kamon-end", () => {
    clearInterval(timer);
    $("caption").textContent = say(redrawn() ? "redrawing_note" : "done");
    $("caption").dataset.step = String(seen().steps.length);
    // A part drawn alone goes back to its still picture, with its guides.
    if (detail.part !== null) void rest();
  });
  for (const name of ["kamon-play", "kamon-step"]) crestElement().addEventListener(name, () => redrawn() || watch());
  // The player: play and pause, a step back and forward, and a scrubber with one stop for each step (the first is the empty page).
  const playing = (on) => {
    detail.playing = on;
    $("play-pause").textContent = on ? "Ⅱ" : "▶";
    $("play-pause").setAttribute("aria-label", say(on ? "player_pause" : "player_play"));
  };
  playing(false);
  for (const name of ["kamon-play", "kamon-pause", "kamon-step", "kamon-end"]) crestElement().addEventListener(name, () => playing(name === "kamon-play"));
  // Play plays the whole crest: a part picked by a tap or a chip is let go first (its own button draws the part alone).
  $("play-pause").addEventListener("click", async () => {
    if (detail.playing) return crestElement().pause();
    if (detail.part !== null) await pickPart(detail.part);
    void crestElement().play();
  });
  // While the drawing stands still, the crest's own parts answer the pointer: hovering one dims the rest, and a tap shows it
  // alone with its words, as its chip does (a second tap, or a tap off the crest's shapes, shows the whole crest again).
  // Pressing play clears both, so the drawing plays as it was.
  // A shape is known by its outline, the same in the animation and in a still step.
  const shapeByPath = (node) => {
    const d = node?.getAttribute("d");
    return d ? ((detail.view ?? detail.construction)?.shapes.find((shape) => shape.d === d) ?? null) : null;
  };
  // A tap need not land on ink: on a white vein of a leaf it still means the leaf. The shape whose fill is under the pointer, or
  // else the smallest one whose box holds it.
  const shapeOf = (event) => {
    const svg = crestElement().querySelector(":scope > svg");
    if (svg === null) return null;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM()?.inverse() ?? new DOMMatrix());
    const known = [...svg.querySelectorAll("path")].map((node) => [node, shapeByPath(node)]).filter(([, shape]) => shape !== null);
    const inked = known.find(([node]) => node.isPointInFill?.(point));
    if (inked !== undefined) return inked[1];
    const boxed = known
      .map(([node, shape]) => [node.getBBox(), shape])
      .filter(([box]) => point.x >= box.x && point.x <= box.x + box.width && point.y >= box.y && point.y <= box.y + box.height)
      .sort((a, b) => a[0].width * a[0].height - b[0].width * b[0].height);
    return boxed[0]?.[1] ?? null;
  };
  const keyOfShape = (shape) => (shape.part === "frame" ? "part_frame:frame" : `part_motif:${shape.part}`);
  const dim = (part) => {
    for (const node of crestElement().querySelectorAll("svg path")) {
      const shape = part === null ? null : shapeByPath(node);
      node.style.opacity = part === null || shape === null || shape.part === part ? "" : ".3";
    }
  };
  crestElement().addEventListener("pointermove", (event) => {
    if (detail.playing || event.pointerType === "touch") return;
    const shape = shapeOf(event);
    crestElement().style.cursor = shape === null ? "" : "pointer";
    dim(shape?.part ?? null);
  });
  crestElement().addEventListener("pointerleave", () => dim(null));
  crestElement().addEventListener("click", (event) => {
    // A click on the crest while it plays holds it where it is.
    if (detail.playing) return void crestElement().pause();
    const shape = shapeOf(event);
    dim(null);
    if (shape === null) {
      if (detail.part !== null) void pickPart(detail.part);
      return;
    }
    const key = keyOfShape(shape);
    if (document.querySelector(`#parts-row [data-key="${CSS.escape(key)}"]`) !== null) void pickPart(key);
  });
  crestElement().addEventListener("kamon-play", () => dim(null));
  // The keyboard drives the player while the card is open: Space plays or pauses, the arrows step back and forward, Home
  // draws from the start and End shows the finished crest. Keys meant for a focused button, field or the scrubber stay theirs.
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || !$("detail").open) return;
    const focused = event.target instanceof HTMLElement ? event.target : null;
    // A field or the scrubber keeps every key; a focused button or link keeps Space (it presses it) but not the arrows.
    if (focused?.closest("input, select, textarea, [contenteditable], #similar-section")) return;
    if (event.key === " " && focused?.closest("button, a")) return;
    const n = (detail.view ?? detail.construction)?.steps.length ?? 0;
    const at = crestElement().at;
    const act = {
      " ": () => $("play-pause").click(),
      ArrowLeft: () => void crestElement().step(Math.max(0, (at < 0 || at >= n ? n : at) - 1)),
      ArrowRight: () => void crestElement().step(Math.min(n - 1, at + 1)),
      Home: () => void playDetail(),
      End: () => void crestElement().step(n - 1),
    }[event.key];
    if (act === undefined) return;
    event.preventDefault();
    act();
  });
  $("step-back").addEventListener("click", () => void crestElement().step(crestElement().at - 1));
  $("step-forward").addEventListener("click", () => void crestElement().step(crestElement().at + 1));
  $("scrub").addEventListener("input", (event) => void crestElement().step(Number(event.target.value) - 1));
  // Invert: the crest in the page's colour cut out of a disc of its own colour, kept for the session like the other switches.
  const invertOn = () => {
    try {
      return sessionStorage.getItem("kamon-invert") === "on";
    } catch {
      return false;
    }
  };
  const setInvert = (on) => {
    $("invert").setAttribute("aria-pressed", String(on));
    if (on) crestElement().setAttribute("invert", "on");
    else crestElement().removeAttribute("invert");
    try {
      sessionStorage.setItem("kamon-invert", on ? "on" : "off");
    } catch {
      // A private window may refuse storage: the switch still works for this page.
    }
  };
  setInvert(invertOn());
  $("invert").addEventListener("click", () => setInvert($("invert").getAttribute("aria-pressed") !== "true"));
  $("exits").addEventListener("click", (event) => {
    detail.exits = !detail.exits;
    event.currentTarget.setAttribute("aria-pressed", String(detail.exits));
    if (detail.loop && detail.exits) crestElement().setAttribute("exit", "on");
    else crestElement().removeAttribute("exit");
  });
  // Loop, guides and speed take the drawing on from where it is: the element draws again from the same moment (or stays on the
  // step it is held on). Only the from-the-start button and Home draw it from the beginning.
  $("loop").addEventListener("click", (event) => {
    detail.loop = !detail.loop;
    event.currentTarget.setAttribute("aria-pressed", String(detail.loop));
    if (detail.loop && detail.exits) crestElement().setAttribute("exit", "on");
    else crestElement().removeAttribute("exit");
    if (detail.loop) crestElement().setAttribute("loop", "");
    else crestElement().removeAttribute("loop");
  });
  setSwitches();
  matchMedia("(min-width: 900px)").addEventListener("change", setSwitches);
  for (const name of SWITCHES) {
    $(name).addEventListener("click", () => {
      switches[name] = !isOn(name);
      try {
        sessionStorage.setItem("kamon-switches", JSON.stringify(switches));
      } catch {
        // Not kept, then.
      }
      setSwitches();
      // A drawing that is playing, or has played, takes the switch at once; a still one is drawn again. The key, the ink and the places change the drawing's size or pace, and the element draws them again itself, from where it was or from the start.
      const element = crestElement();
      if (["widths-key", "ink-draw", "full-build"].includes(name)) {
        if (name === "full-build") void playDetail();
        return;
      }
      if (element.paused || element.querySelector("svg style") === null) void element.step(element.paused ? element.at : Infinity);
    });
  }
  $("guides").addEventListener("click", (event) => {
    detail.guides = !detail.guides;
    event.currentTarget.setAttribute("aria-pressed", String(detail.guides));
    if (detail.guides) crestElement().removeAttribute("guides");
    else crestElement().setAttribute("guides", "off");
  });
  for (const node of document.querySelectorAll("#speed button")) {
    node.addEventListener("click", () => {
      detail.speed = Number(node.dataset.value);
      for (const other of document.querySelectorAll("#speed button")) other.setAttribute("aria-pressed", String(other === node));
      crestElement().setAttribute("speed", String(detail.speed));
    });
  }
  $("embed-copy").addEventListener("click", async (event) => {
    try {
      await copyText(event.currentTarget.dataset.text ?? "");
      $("copied").textContent = say("copied");
    } catch {
      $("copied").textContent = say("copy_failed");
    }
  });
  render();
  if (state.tab === "book" && state.open === null) bookPanel.focusCell();
  if (state.tab === "samurai" && location.hash.startsWith("#sam-")) {
    const card = $(location.hash.slice(1));
    card?.scrollIntoView({ block: "nearest" });
    card?.focus({ preventScroll: true });
  }
  if (state.open !== null && manifest(state.open) !== null) void openCrest(state.open, { play: !state.similar, similar: state.similar, focus: state.similar });
};
init();
