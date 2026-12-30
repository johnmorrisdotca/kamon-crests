// The demo page's own script: a catalogue of every crest found by its parts, a glossary of the parts, and a panel that draws
// a crest step by step. Everything is drawn from the package's own built files, as a page that installed it would: the
// tiles and the panel are <kamon-crest> elements, the facts are /manifest's, the search is /search's, the parts are /parts'.
// The page's words are set as text, never as HTML.
import { byId as $, make } from "./dom.js";
import "../src/element-define.js";
import "@johnmorrisdotca/kazoku-ui/detail-view/define";
import type { DetailChangeDetail, DetailCloseDetail, DetailStepDetail, DetailViewElement } from "@johnmorrisdotca/kazoku-ui/detail-view/element";
import type { KamonCrestElement } from "../src/element.js";
import type { SimilarityMode } from "../src/similar.js";
import { crestConstruction, crestSteps } from "../src/load.js";
import { type CrestName, type CrestRecord, type CrestStats, type MotifFamily, CHAPTERS, MANIFEST, MOTIF_FAMILIES, manifest, motifFamily, variantsOf } from "../src/manifest.js";
import { type MotifTerm, type Term, ARRANGEMENTS, FRAMES, MOTIFS, TURNS, countName, term } from "../src/parts.js";
import { type Construction, type Shape, durationOf, fullBuilt, isolated, stepCaption, stepSvg, withoutGuides } from "../src/animate.js";
import { type CrestCount, type CrestQuery, GRADES, facets, findCrests, rankCrests } from "../src/search.js";
import { BOOK_PARAMS, mountBook } from "./book.js";
import { type Colours, mountColours } from "./colours.js";
import { mountEmbed } from "./embed-section.js";
import { mountExportPanel } from "./export-panel.js";
import { keepOpen, mountFold, wasOpen } from "./fold.js";
import { japanese as LATEST_JAPANESE, releases as LATEST_RELEASES } from "./latest-data.js";
import { PAGE_DATA } from "./page-data.js";
import { mountSamurai } from "./samurai.js";
import { bookPath, crestPath, familyPath, placeAt, root, typePath } from "./routes.js";
import { mountShortlist } from "./shortlist.js";
import { type DemoLanguage, type Say, WORDS } from "../scripts/demo-words.js";

// Who contributed each crest drawn outside the maintainer, written into the page by scripts/site.mjs.
const CONTRIBUTED: Record<string, { name: string; github: string } | undefined> = JSON.parse(document.getElementById("contributors-data")?.textContent ?? "{}");
const { bookLinks: BOOK_LINKS, secondBook: SECOND_BOOK } = PAGE_DATA;
const language = familyLanguage({ id: "kamon-crests", words: WORDS, onChange: () => render() });
const say: Say = (key, values) => {
  // A key is never shown: a word the language lacks is said in English, and one English lacks too is an error the demo's tests fail on.
  const wordKey = String(key);
  const word = WORDS[language.lang][wordKey] ?? WORDS.en[wordKey] ?? "";
  if (!(wordKey in WORDS.en)) console.error(`The demo has no word for "${key}"`);
  return values === undefined ? word : word.replace(/\{(\w+)\}/g, (_whole, name) => String(values[name] ?? ""));
};
const ja = () => language.lang === "ja";
const nameOf = (record: CrestRecord) => (ja() ? record.name.ja : record.name.en);
const termName = (one: { ja: string; en: string }) => (ja() ? one.ja : one.en);
const COUNTS: CrestCount[] = ["circles", "lines", "arcs", "steps", "widths", "fills"];
// A crest's counts in words: 円 12・直線 6・手順 23・コンパス幅 3種.
const statValue = (stats: CrestStats, key: keyof CrestStats) => {
  if (key !== "symmetry") return `${stats[key]}${key === "widths" && ja() ? "種" : ""}`;
  const bits = [stats.symmetry.turns === 0 ? say("sym_any") : stats.symmetry.turns > 1 ? say("sym_turns", { n: stats.symmetry.turns }) : "", stats.symmetry.mirror ? say("sym_mirror") : ""].filter(Boolean);
  return bits.length === 0 ? say("sym_none") : bits.join(ja() ? "・" : ", ");
};
const statsText = (stats: CrestStats, keys: (keyof CrestStats)[] = [...COUNTS, "symmetry"]) => keys.map((key) => `${say(`stat_${key}`)} ${statValue(stats, key)}`).join(ja() ? "・" : " · ");
// A crest's complexity in words: Complexity 59 · Moderate.
const complexityText = (stats: CrestStats) => `${say("complexity")} ${stats.meter}${ja() ? "・" : " · "}${termName(GRADES[stats.grade - 1])}`;
const KINDS: MotifTerm["kind"][] = ["plant", "animal", "object", "shape", "sky"];
const FRAME_CHOICES = ["all", "none", "ring", "hexagon", "mokko"];
const VIEWS = ["catalogue", "latest", "complexity", "parts", "shortlist"];
const familyTab = (view: string) => VIEWS.includes(view) ? "browse" : view;
const BROWSE_TABS = ["catalogue", "samurai", "latest", "complexity"];
const FILTERS_KEY = "kamon-catalogue-filters";
const FILTER_DEFAULTS: { frame: string; kind: MotifTerm["kind"] | "all"; motif: string; count: string; arrangement: string; used: boolean; origin: CrestRecord["origin"] | "all"; grouped: boolean; kana: string; motifFamily: string; turn: "" | "left" | "right" } = { frame: "all", kind: "all", motif: "all", count: "any", arrangement: "any", used: false, origin: "all", grouped: false, kana: "", motifFamily: "", turn: "" };
const ORIGIN_CHOICES: (typeof FILTER_DEFAULTS.origin)[] = ["all", "book", "variant"];
const TYPES: string[] = CHAPTERS.map(({ id }) => id);
// How many crests a list shows before it asks.
const PAGE = 120;
const FILTER_PARAMS = ["by", "order", "q", "frame", "kind", "motif", "count", "arr", "used", "origin", "grouped", "kana", "motifFamily", "turn"];
const KANA = [...new Set(MANIFEST.map(({ name }) => name.reading[0]).filter((kana) => /^[ぁ-ゖ]$/u.test(kana)))].sort((a, b) => a.localeCompare(b, "ja"));
const MOTIF_COUNTS = [...new Set(MANIFEST.flatMap((record) => record.motifs.map((use) => use.count)))].sort((a, b) => a - b);
const LATEST_IDS = new Set(LATEST_RELEASES.flatMap(({ entries }) => entries.map(({ id }) => id)));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

// The address of what lies under an open crest is kept in the history entry; with no crest open it is the page's own.
const beneath = () => new URL(history.state?.under ?? location.href, location.href);
const asked = new URLSearchParams(location.search);
const pick = <T extends string, F>(value: string | null, allowed: readonly T[], fallback: F): T | F => (value !== null && allowed.includes(value as T) ? value as T : fallback);
const here = placeAt(location.href);
const linked = manifest(here.crest ?? "");
// A crest opened by its own address has its family beneath it.
const placeBeneath = () => {
  const place = placeAt(beneath());
  const family = motifFamily(manifest(place.crest ?? "")?.family ?? "");
  return family === null ? place : { ...place, type: family.chapter, fam: family.id };
};
const start = placeBeneath();
let browseView = VIEWS.includes(start.tab) ? start.tab : "catalogue";
const browse = BROWSE_TABS.includes(start.tab) ? beneath().searchParams : new URLSearchParams();
// What is asked for of the catalogue: the search and the filters.
const choicesOf = (from: URLSearchParams) => ({
  query: (from.get("q") ?? "").slice(0, 80),
  frame: pick(from.get("frame"), [...FRAME_CHOICES, ...FRAMES.map(({ id }) => id)], FILTER_DEFAULTS.frame),
  kind: pick(from.get("kind"), ["all", ...KINDS] as const, FILTER_DEFAULTS.kind),
  motif: from.get("motif") ?? FILTER_DEFAULTS.motif,
  count: from.get("count")?.match(/^(?:\d+(?:\.\.\d*)?|\.\.\d+)$/)?.[0] ?? FILTER_DEFAULTS.count,
  arrangement: from.get("arr") ?? FILTER_DEFAULTS.arrangement,
  used: from.get("used") === "1",
  origin: pick(from.get("origin"), ORIGIN_CHOICES, FILTER_DEFAULTS.origin),
  grouped: from.get("grouped") === "1",
  kana: pick(from.get("kana"), KANA, FILTER_DEFAULTS.kana),
  motifFamily: motifFamily(from.get("motifFamily") ?? "")?.id ?? FILTER_DEFAULTS.motifFamily,
  turn: pick(from.get("turn"), TURNS.map(({ id }) => id as "left" | "right"), FILTER_DEFAULTS.turn),
});
const state = {
  tab: start.tab,
  type: start.type,
  fam: start.fam,
  by: pick(browse.get("by"), ["score", ...COUNTS], "score" as const),
  order: pick(browse.get("order"), ["asc", "desc"] as const, "asc" as const),
  ...choicesOf(browse),
  group: pick(start.group, ["frame", ...KINDS, "arrangement", "turn"], "plant"),
  release: pick(start.release, LATEST_RELEASES.map(({ version }) => version), null),
  open: linked?.id ?? null,
  similar: linked !== null && asked.get("similar") === "1",
};
let urlPart = state.similar ? null : asked.get("part");
// The path of the page the choices make; an open crest has its own, over it.
const placePath = () => {
  if (state.tab === "catalogue") return state.fam !== "" ? familyPath(state.fam) : state.type !== "" ? typePath(state.type) : "";
  if (state.tab === "book") return bookPanel.path;
  if (state.tab === "parts" && state.group !== "plant") return `parts/${state.group}/`;
  if (state.tab === "latest" && state.release !== null && state.release !== LATEST_RELEASES[0]?.version) return `latest/${state.release}/`;
  return `${state.tab}/`;
};
// The page's title names the crest, the family, the type or the view it shows; the front page says what the site is.
const paintTitle = () => {
  const open = manifest(state.open ?? "");
  const name = open !== null ? nameOf(open)
    : state.tab !== "catalogue" ? (VIEWS.includes(state.tab) ? say(`tab_${state.tab}`) : $(`tab-${state.tab}`).querySelector(".fam-long")?.textContent ?? $(`tab-${state.tab}`).textContent)
      : state.fam !== "" ? termName(motifFamily(state.fam)!) : state.type !== "" ? say(`cov_ch_${state.type}`) : "";
  document.title = name === "" ? `Kamon Crests 家紋${ja() ? "：" : " — "}${say("home_title")}` : `${name} · Kamon Crests 家紋`;
};
const remember = (push = false, depth = (history.state?.kcDepth ?? 0) + 1) => {
  const url = new URL(placePath(), root());
  // What belongs to the visit and not to a page stays: the language, the shortlist.
  const kept = new URLSearchParams(location.search);
  for (const key of [...BOOK_PARAMS, ...FILTER_PARAMS, "part", "similar"]) kept.delete(key);
  shortlist.writeUrl(kept);
  const query = new URLSearchParams(kept);
  const put = (key: string, value: string | boolean, plain: string | boolean) => {
    if (value !== plain && value !== "" && value !== false) query.set(key, value === true ? "1" : String(value));
  };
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
  if (state.tab === "book") {
    bookPanel.writeUrl(query);
    url.hash = bookPanel.hash;
  } else if (state.tab === "samurai" && beneath().hash.startsWith("#sam-")) url.hash = beneath().hash;
  url.search = String(query);
  const entry: { kcDepth?: number; under?: string } = { ...history.state, ...(push ? { kcDepth: depth } : {}) };
  delete entry.under;
  let address = url;
  if (state.open !== null) {
    entry.under = url.pathname + url.search + url.hash;
    address = new URL(crestPath(state.open), root());
    if (state.similar) {
      kept.set("similar", "1");
      kept.set("lang", language.lang);
    } else if (urlPart !== null) kept.set("part", urlPart);
    address.search = String(kept);
  }
  if (push) history.pushState(entry, "", address);
  else history.replaceState(entry, "", address);
  paintTitle();
};

const button = (label: string | null, pressed: boolean, onClick: () => void, extra: Partial<HTMLButtonElement> = {}) => {
  const node = make("button", { type: "button", className: "fam-chip", textContent: label, ...extra });
  node.setAttribute("aria-pressed", String(pressed));
  node.addEventListener("click", onClick);
  return node;
};

// A link to a page of the site that is shown without loading it again; a new tab or window still gets the page itself.
const localClick = (event: MouseEvent) => event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
const pageLink = (path: string, className: string, onClick: () => void, ...children: (Node | string)[]) => {
  const node = make("a", { href: new URL(path, root()).href, className }, ...children);
  node.addEventListener("click", (event) => {
    if (!localClick(event)) return;
    event.preventDefault();
    onClick();
  });
  return node;
};

const motifCount = () => {
  const [from, to] = state.count.split("..");
  if (to === undefined) return Number(from);
  return { ...(from === "" ? {} : { min: Number(from) }), ...(to === "" ? {} : { max: Number(to) }) };
};

// The query a set of choices makes, leaving out one facet so that its own chips can show how many each would find.
const queryOf = (skip: string | null): CrestQuery => ({
  ...(state.query.trim() === "" ? {} : { text: state.query }),
  ...(skip !== "frame" && state.frame !== "all" ? (state.frame === "ring" ? { ring: true } : { frame: state.frame }) : {}),
  ...(skip !== "kind" && state.kind !== "all" ? { motifKind: state.kind } : {}),
  ...(skip !== "motif" && state.motif !== "all" ? { motif: state.motif } : {}),
  ...(skip !== "count" && state.count !== "any" ? { count: motifCount() } : {}),
  ...(skip !== "arrangement" && state.arrangement !== "any" ? { arrangement: state.arrangement } : {}),
  ...(skip !== "used" && state.used ? { usedBy: true } : {}),
  ...(skip !== "origin" && state.origin !== "all" ? { origin: state.origin } : {}),
  ...(skip !== "kana" && state.kana !== "" ? { initialKana: state.kana } : {}),
  ...(state.motifFamily === "" ? {} : { motifFamily: state.motifFamily }),
  ...(state.turn === "" ? {} : { turn: state.turn }),
});

const frameName = (id: string) => FRAME_CHOICES.includes(id) ? say(`frame_${id}`) : termName(term(id)!);

// The family's header and footer are left alone: `familyLanguage` has filled them, from the family's own words and the page's.
const sayAll = () => {
  const own = (name: string) => [...document.querySelectorAll<HTMLElement>(`[${name}]`)].filter((node) => node.closest("header, footer") === null);
  for (const node of own("data-say")) node.textContent = say(node.dataset.say);
  for (const node of own("data-say-label")) node.setAttribute("aria-label", say(node.dataset.sayLabel));
  for (const node of own("data-say-placeholder")) node.setAttribute("placeholder", say(node.dataset.sayPlaceholder));
};

type Choice<T extends string = string> = [value: T, label: string | null, count?: number];
const choiceRow = <T extends string>(host: HTMLElement, choices: Choice<T>[], current: string | undefined, onPick: (value: T) => void) => {
  const filter = host.closest(".filter-row") !== null;
  host.replaceChildren(
    ...choices.map(([value, label, number], index) => {
      const node = button(label, current === value, () => {
        onPick(value);
        if (filter) (host.children[index] as HTMLButtonElement)?.focus({ preventScroll: true });
      }, { disabled: number === 0 });
      if (filter) {
        node.className = "fam-button";
        node.dataset.value = value;
        if (host.id === "kana" && value) node.lang = "ja";
      }
      if (number !== undefined) node.append(make("span", { className: filter ? "n choice-count" : "n", textContent: String(number) }));
      return node;
    }),
  );
};

const paintActiveFilters = () => {
  const ranked = state.tab === "complexity";
  const [from, to] = state.count.split("..");
  const countLabel = to === undefined ? (ja() ? countName(Number(from), "ja") ?? from : from)
    : `${say("count")} ${from && to ? `${from}–${to}` : from ? `≥ ${from}` : `≤ ${to}`}`;
  const active: [keyof typeof state, boolean, string | undefined, string | boolean][] = [
    ["query", state.query.trim() !== "", state.query.trim(), ""],
    ["frame", state.frame !== FILTER_DEFAULTS.frame, frameName(state.frame), FILTER_DEFAULTS.frame],
    ["kind", state.kind !== FILTER_DEFAULTS.kind, say(`kind_${state.kind}`), FILTER_DEFAULTS.kind],
    ["motif", state.motif !== FILTER_DEFAULTS.motif, MOTIFS.find((one) => one.id === state.motif)?.[language.lang] ?? say("motif"), FILTER_DEFAULTS.motif],
    ["count", state.count !== FILTER_DEFAULTS.count, countLabel, FILTER_DEFAULTS.count],
    ["arrangement", state.arrangement !== FILTER_DEFAULTS.arrangement, ARRANGEMENTS.find((one) => one.id === state.arrangement)?.[language.lang] ?? say("arrangement"), FILTER_DEFAULTS.arrangement],
    ["used", state.used, say("used_yes"), FILTER_DEFAULTS.used],
    ["origin", state.origin !== FILTER_DEFAULTS.origin, say(`origin_${state.origin}`), FILTER_DEFAULTS.origin],
    ["kana", state.kana !== "", state.kana, FILTER_DEFAULTS.kana],
    ["motifFamily", state.motifFamily !== "", motifFamily(state.motifFamily)?.[language.lang], FILTER_DEFAULTS.motifFamily],
    ["turn", state.turn !== "", term(state.turn)?.[language.lang], FILTER_DEFAULTS.turn],
    ["grouped", state.tab === "catalogue" && state.grouped, say("group_motif"), FILTER_DEFAULTS.grouped],
    ["by", ranked && state.by !== "score", say(`stat_${state.by}`), "score"],
    ["order", ranked && state.order !== "asc", say(`order_${state.order}`), "asc"],
  ];
  const list = $("active-filters");
  list.replaceChildren(...active.filter(([, chosen]) => chosen).map(([key, , label, fallback], index) => {
    const remove = make("button", { type: "button", className: "fam-button" },
      label!, make("span", { className: "filter-remove", textContent: "×" }));
    remove.setAttribute("aria-label", say("remove_filter", { filter: label }));
    remove.lastElementChild!.setAttribute("aria-hidden", "true");
    remove.addEventListener("click", () => {
      Object.assign(state, { [key]: fallback });
      refresh();
      ((list.children[index]?.firstElementChild ?? list.lastElementChild?.firstElementChild ?? $("filters")) as HTMLElement).focus();
    });
    return make("li", {}, remove);
  }));
  const n = list.childElementCount;
  list.hidden = n === 0;
  $("filters").textContent = n ? `${say("filters")} (${n})` : say("filters");
};

const renderFilters = (view: string, countFacets: (skip: keyof typeof FILTER_DEFAULTS, extra?: CrestQuery) => ReturnType<typeof facets>, kanaMatches: CrestRecord[], found: CrestRecord[], total: number, anyShown: boolean) => {
  const ranked = state.tab === "complexity";
  const controls = $("filter-bar");
  const slot = $(`${view}-browse`);
  if (controls.parentElement !== slot) slot.append(controls);
  $<HTMLInputElement>("search").value = state.query;
  $<HTMLInputElement>("search-lang").value = language.lang;
  $("sort-row").closest<HTMLElement>(".filter-row")!.hidden = !ranked;
  choiceRow($("sort-row"), (["score", ...COUNTS] as CrestCount[]).map((key) => [key, say(`stat_${key}`), undefined]), state.by, (value) => {
    state.by = value;
    refresh();
  });
  choiceRow($("order-row"), (["asc", "desc"] as const).map((value) => [value, say(`order_${value}`), undefined]), state.order, (value) => {
    state.order = value;
    refresh();
  });
  const any = ({ frames }: ReturnType<typeof facets>) => Object.values(frames).reduce((sum, n) => sum + n, 0);
  const frame = countFacets("frame");
  const ringTotal = Object.entries(frame.frames).filter(([id]) => id.startsWith("ring-")).reduce((sum, [, n]) => sum + n, 0);
  const frameCount = (id: string) => id === "all" ? any(frame) : id === "ring" ? ringTotal : frame.frames[id] ?? 0;
  choiceRow($("frame-row"), [...new Set([...FRAME_CHOICES, state.frame])].map((id) => [id, frameName(id), frameCount(id)]), state.frame, (value) => {
    state.frame = value;
    refresh();
  });
  const kind = countFacets("kind");
  choiceRow<typeof state.kind>($("kind-row"), [["all", say("kind_all"), any(kind)], ...KINDS.map((id): Choice<MotifTerm["kind"]> => [id, say(`kind_${id}`), kind.kinds[id] ?? 0])], state.kind, (value) => {
    state.kind = value;
    refresh();
  });
  $("motif-row").closest<HTMLElement>(".filter-row")!.hidden = state.kind === "all";
  const motif = countFacets("motif");
  const motifs = MOTIFS.filter((one) => one.kind === state.kind);
  choiceRow($("motif-row"), [["all", say("frame_all"), any(motif)], ...motifs.map((one): Choice => [one.id, termName(one), motif.motifs[one.id] ?? 0])], state.motif, (value) => {
    state.motif = value;
    refresh();
  });
  const count = countFacets("count");
  const [from, to] = state.count.includes("..") ? state.count.split("..") : ["", ""];
  $<HTMLInputElement>("count-from").value = from;
  $<HTMLInputElement>("count-to").value = to;
  choiceRow($("count-row"), [["any", say("count_any"), any(count)], ...MOTIF_COUNTS.map((n): Choice => [String(n), ja() ? countName(n, "ja") ?? String(n) : String(n), count.counts[String(n)] ?? 0])], state.count, (value) => {
    state.count = value;
    refresh();
  });
  const arrangement = countFacets("arrangement");
  choiceRow($("arrangement-row"), [["any", say("count_any"), any(arrangement)], ...ARRANGEMENTS.map((one): Choice => [one.id, termName(one), arrangement.arrangements[one.id] ?? 0])], state.arrangement, (value) => {
    state.arrangement = value;
    refresh();
  });
  choiceRow($("used-row"), [["any", say("used_any"), any(countFacets("used"))], ["yes", say("used_yes"), any(countFacets("used", { usedBy: true }))]], state.used ? "yes" : "any", (value) => {
    state.used = value === "yes";
    refresh();
  });
  const origin = countFacets("origin");
  choiceRow($("origin-row"), ORIGIN_CHOICES.map((id) => [id, say(`origin_${id}`), id === "all" ? any(origin) : origin.origins[id] ?? 0]), state.origin, (value) => {
    state.origin = value;
    refresh();
  });
  const initials = new Map<string, number>();
  for (const { name } of kanaMatches) initials.set(name.reading[0], (initials.get(name.reading[0]) ?? 0) + 1);
  choiceRow($("kana"), [["", say("count_any"), kanaMatches.length], ...KANA.map((kana): Choice => [kana, kana, initials.get(kana) ?? 0])], state.kana, (value) => {
    state.kana = value;
    refresh();
  });
  $("count").textContent = say("shown", { n: found.length, total });
  $("empty").hidden = anyShown;
  $("empty").textContent = say(view === "latest" && total === 0 ? "latest_empty" : "none_found");
  $("grouped-row").closest<HTMLElement>(".filter-row")!.hidden = state.tab !== "catalogue";
  choiceRow($("grouped-row"), [["motif", say("group_motif"), undefined]], state.grouped ? "motif" : "", () => {
    state.grouped = !state.grouped;
    refresh();
  });
  paintActiveFilters();
};

const crestPicture = (record: CrestRecord, size: number, label?: string) => {
  const picture = document.createElement("kamon-crest");
  picture.setAttribute("crest", record.id);
  picture.setAttribute("size", String(size));
  if (label !== undefined) picture.setAttribute("label", label);
  return picture;
};

const mouseHover = matchMedia("(any-hover: hover)");
let preview: { pictures: Set<KamonCrestElement> } | null = null;
let previewTimer: number | undefined;
const stopPreview = () => {
  clearTimeout(previewTimer);
  for (const picture of preview?.pictures ?? []) picture.removeAttribute("animate");
  preview = null;
};

// A tile draws its crest, or a card all of its crests together, while the mouse is on it or the keyboard has it.
// `within` is the most seconds a drawing may take, so that a card's crests end close together.
const previewTile = (tile: HTMLElement, pictures: KamonCrestElement[], tab: string, within = Infinity) => {
  for (const picture of pictures) {
    picture.setAttribute("replay", "off");
    picture.setAttribute("guides", "off");
    picture.setAttribute("speed", "2");
  }
  const canPreview = () => state.tab === tab && !document.hidden && !reduced.matches;
  let mine: typeof preview = null;
  const finish = (picture: KamonCrestElement) => {
    picture.removeAttribute("animate");
    if (preview === null || preview !== mine) return;
    preview.pictures.delete(picture);
    if (preview.pictures.size === 0) stopPreview();
  };
  const begin = (delay: number) => {
    if ((preview !== null && preview === mine) || !canPreview()) return;
    stopPreview();
    const active = { pictures: new Set(pictures) };
    mine = active;
    preview = active;
    const wanted = (picture: KamonCrestElement) => preview === active && picture.isConnected && canPreview();
    const prepared = pictures.map((picture) => Promise.all([picture.ready, crestSteps(picture.crest!)]).catch(() => [false, null] as const));
    previewTimer = window.setTimeout(() => {
      pictures.forEach(async (picture, index) => {
        const [drawn, construction] = await prepared[index];
        if (!wanted(picture)) return;
        if (!drawn || !construction?.steps.length) return finish(picture);
        try {
          picture.setAttribute("speed", String(Math.max(2, durationOf(withoutGuides(construction)) / within)));
          // A hidden layout still has a duration. Keep the still until the first outline can be shown, then play from there.
          picture.setAttribute("animate", "");
          // With the guides off, the first step is the first outline.
          await picture.step(0);
          if (wanted(picture)) await picture.play();
        } catch {
          if (wanted(picture)) finish(picture);
        }
      });
    }, delay);
  };
  const end = () => {
    if (preview !== null && preview === mine) stopPreview();
  };
  tile.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && mouseHover.matches) begin(300);
  });
  tile.addEventListener("pointerleave", end);
  tile.addEventListener("focus", () => {
    if (tile.matches(":focus-visible")) begin(0);
  });
  tile.addEventListener("blur", end);
  for (const picture of pictures) picture.addEventListener("kamon-end", () => finish(picture));
};

// One crest's tile: its drawing and name, its catalogue number in the corner, and, where the frame variants are grouped under it, how many.
const crestTile = (record: CrestRecord, ranked: boolean, inFrames = 0) => {
  const redrawing = ranked && record.redrawing === true;
  const tile = pageLink(crestPath(record.id), redrawing ? "tile redrawing" : "tile", () => void openCrest(record.id));
  tile.dataset.testid = `tile-${record.id}`;
  tile.dataset.id = record.id;
  const picture = crestPicture(record, 88, nameOf(record));
  picture.setAttribute("loading", "eager");
  tile.append(make("span", { className: "pic" }, picture), make("span", { className: "label" }, make("span", { className: "name", textContent: nameOf(record) }), make("small", { textContent: ja() ? `${record.name.reading} · ${record.name.romaji}` : `${record.name.ja} · ${record.name.romaji}` })));
  tile.append(make("span", { className: "no", textContent: say("no_label", { n: record.no }) }));
  if (inFrames > 0) tile.append(make("span", { className: "in-frames", textContent: say("frames_badge", { n: inFrames }) }));
  if (record.origin === "variant") tile.querySelector(".label")!.append(make("small", { className: "variant-mark", title: say("origin_variant_about"), textContent: say("origin_variant_mark") }));
  if (ranked && !redrawing) {
    const bar = make("span", { className: "meter" }, make("i"));
    bar.querySelector("i")!.style.width = `${record.stats.meter}%`;
    tile.querySelector(".label")!.append(bar, make("small", { className: "grade", textContent: complexityText(record.stats) }));
  }
  if (ranked && !redrawing) tile.querySelector(".label")!.append(make("small", { className: "counts", textContent: statsText(record.stats, [...new Set<CrestCount>(["score", state.by, "circles", "lines", "arcs", "steps"])]) }));
  if (redrawing) tile.querySelector(".label")!.append(make("small", { className: "note", textContent: say("being_redrawn") }));
  if (!ranked && record.redrawing !== true) previewTile(tile, [picture], "catalogue");

  return make("li", {}, tile);
};

// With the frame variants grouped, a crest that is only another crest in a frame is counted on the tile of the crest without the frame, if that is in the list.
// Nothing else is ever left out: a crest that differs in its count, its arrangement or its motifs always has its own tile.
const groupFrames = (found: CrestRecord[]) => {
  const present = new Set(found.map((record) => record.id));
  const inFrames = new Map<string, number>();
  const shown = found.filter((record) => {
    if (record.variantKind !== "frame" || !present.has(record.base!)) return true;
    inFrames.set(record.base!, (inFrames.get(record.base!) ?? 0) + 1);

    return false;
  });

  return { shown, inFrames };
};

// A chapter's name in both languages, the page's own first.
const chapterName = (id: string) => (ja() ? `${WORDS.ja[`cov_ch_${id}`]} · ${WORDS.en[`cov_ch_${id}`]}` : `${WORDS.en[`cov_ch_${id}`]} · ${WORDS.ja[`cov_ch_${id}`]}`);
// A family's header, as the books open one: its name in both languages, its reading, and how many crests it has (of how many, when a choice has narrowed it).
const familyHeader = (family: MotifFamily, n: number, total: number) =>
  make(
    "header",
    { className: "family-head" },
    make("h4", { className: "family-name" }, make("span", { textContent: ja() ? `${family.ja}（${family.reading}）` : family.en }), make("small", { className: "family-other", textContent: ja() ? family.en : `${family.ja}（${family.reading}）` })),
    make("span", { className: "family-count", textContent: n === total ? say(n === 1 ? "crest_one" : "crests_with", { n }) : say("shown", { n, total }) }),
  );

// How many crests each family has.
const FAMILY_SIZE = new Map(MOTIF_FAMILIES.map(({ id }) => [id, MANIFEST.filter((record) => record.family === id).length]));
const crestsCount = (n: number) => say(n === 1 ? "crest_one" : "crests_with", { n });

// Goes to a place in the catalogue: every type, one type's families, or one family's crests. Back returns.
const goTo = (type: string, fam = "") => {
  Object.assign(state, { type, fam });
  remember(true, 0);
  refresh(false);
  const bar = $("place");
  if (bar.getBoundingClientRect().top < 0) $("browse-views").scrollIntoView();
  ((bar.hidden ? null : bar.querySelector<HTMLElement>("[data-focus]")) ?? $("grid").querySelector<HTMLElement>("a"))?.focus({ preventScroll: true });
};

// A type's card: some of its crests, one from each of its largest families, with its name and what it holds.
const typeCard = (type: string, wide: boolean) => {
  const families = MOTIF_FAMILIES.filter(({ chapter }) => chapter === type);
  const size = families.reduce((sum, { id }) => sum + FAMILY_SIZE.get(id)!, 0);
  const plain = [...families].sort((a, b) => FAMILY_SIZE.get(b.id)! - FAMILY_SIZE.get(a.id)!).map(({ base }) => base);
  const more = MANIFEST.filter((record) => record.variantKind !== "frame" && !plain.includes(record.id) && motifFamily(record.family)!.chapter === type).map(({ id }) => id);
  const pictures = make("span", { className: "type-pics" }, ...[...plain, ...more].slice(0, wide ? 12 : 6).map((id) => {
    // No size of its own: the card's grid sets it.
    const picture = make("kamon-crest");
    picture.setAttribute("crest", id);
    picture.setAttribute("loading", "eager");
    return make("span", { className: "pic" }, picture);
  }));
  pictures.setAttribute("aria-hidden", "true");
  const other = ja() ? WORDS.en[`cov_ch_${type}`] : WORDS.ja[`cov_ch_${type}`];
  const card = pageLink(typePath(type), "type-card", () => goTo(type),
    pictures,
    make("span", { className: "type-name" }, make("strong", { textContent: say(`cov_ch_${type}`) }), make("small", { lang: ja() ? "en" : "ja", textContent: other })),
    make("span", { className: "type-holds", textContent: say("type_holds", { families: families.length, crests: size }) }));
  card.dataset.testid = `type-${type}`;
  previewTile(card, [...pictures.querySelectorAll("kamon-crest")], "catalogue", 4);
  return make("li", wide ? { className: "wide" } : {}, card);
};

// A family's card, on its type's page: its plain crest, its name in both languages and how many crests it has.
const familyCard = (family: MotifFamily) => {
  const picture = make("kamon-crest");
  picture.setAttribute("crest", family.base);
  picture.setAttribute("loading", "eager");
  const pic = make("span", { className: "pic" }, picture);
  pic.setAttribute("aria-hidden", "true");
  const card = pageLink(familyPath(family.id), "family-card", () => goTo(family.chapter, family.id),
    pic,
    make("span", { className: "family-text" },
      make("strong", { textContent: termName(family) }),
      make("small", { lang: ja() ? "en" : "ja" }, ...(ja() ? [family.en] : [family.ja, make("span", { className: "family-reading", textContent: `（${family.reading}）` })])),
      make("small", { className: "family-size", textContent: crestsCount(FAMILY_SIZE.get(family.id)!) })));
  card.dataset.testid = `family-card-${family.id}`;
  previewTile(card, [picture], "catalogue");
  return make("li", {}, card);
};

// Where the reader is: the types in a row (with how many crests of each are in the list, when a choice has narrowed it), and in a family, the way back and the families beside it.
const paintPlace = (list: boolean, inType: (type: string) => number) => {
  const bar = $("place");
  bar.hidden = state.tab !== "catalogue" || (!list && state.type === "");
  if (bar.hidden) {
    bar.replaceChildren();
    return;
  }
  const types = make("div", { className: "choices" });
  types.dataset.testid = "type-row";
  types.setAttribute("role", "group");
  types.setAttribute("aria-label", say("types"));
  types.append(button(say("types_all"), state.type === "", () => goTo("")));
  for (const type of TYPES) {
    const n = inType(type);
    const chip = button(say(`cov_ch_${type}`), state.type === type, () => goTo(type), { disabled: n === 0 && state.type !== type });
    chip.append(make("span", { className: "n", textContent: String(n) }));
    if (state.type === type && state.fam === "") chip.dataset.focus = "";
    types.append(chip);
  }
  const rows: HTMLElement[] = [types];
  if (state.fam !== "") {
    const beside = MOTIF_FAMILIES.filter(({ chapter }) => chapter === state.type);
    const at = beside.findIndex(({ id }) => id === state.fam);
    const family = beside[at];
    const step = (to: number, key: string, mark: string) => {
      const next = beside[(to + beside.length) % beside.length];
      const node = pageLink(familyPath(next.id), "fam-button", () => goTo(state.type, next.id), mark);
      node.title = termName(next);
      node.setAttribute("aria-label", say(key, { family: termName(next) }));
      node.dataset.testid = key;
      return node;
    };
    const back = pageLink(typePath(state.type), "fam-button", () => goTo(state.type), `‹ ${say(`cov_ch_${state.type}`)}`);
    back.dataset.testid = "family-back";
    const title = make("h3", { className: "place-name", tabIndex: -1 }, make("span", { textContent: termName(family) }), make("small", { lang: ja() ? "en" : "ja", textContent: ja() ? family.en : `${family.ja}（${family.reading}）` }), make("small", { className: "family-count", textContent: crestsCount(FAMILY_SIZE.get(family.id)!) }));
    title.dataset.focus = "";
    title.dataset.testid = "place-name";
    rows.push(make("div", { className: "place-family" }, back, title, make("span", { className: "place-steps" }, step(at - 1, "family_before", "←"), step(at + 1, "family_after", "→"))));
  }
  bar.replaceChildren(...rows);
  // On a phone the row of types moves sideways: the chosen one is brought into view.
  const chosen = types.querySelector<HTMLElement>("[aria-pressed='true']")!;
  types.scrollLeft = chosen.offsetLeft - types.offsetLeft - (types.clientWidth - chosen.offsetWidth) / 2;
};

// How much of a long list is shown: it starts again whenever the list is another one.
const listed = { key: "", limit: PAGE };

// The grid. With nothing asked for: the types, then a type's families, then a family's crests. Once a word or a filter is chosen it is a list of the
// crests found, in the books' order, family by family; ranked by a count, or found by a word (which puts a family's crests first), one list in that order.
const paintGrid = (found: CrestRecord[], ranked: boolean, grouped: boolean, list: boolean) => {
  const grid = $("grid");
  grid.dataset.ids = found.map((record) => record.id).join(",");
  const more = $("grid-more");
  more.hidden = true;
  if (!list && state.fam === "") {
    grid.replaceChildren(state.type === ""
      ? make("ul", { className: "type-grid" }, ...TYPES.map((type, index) => typeCard(type, index === 0)))
      : make("ul", { className: "family-grid" }, ...MOTIF_FAMILIES.filter(({ chapter }) => chapter === state.type).map(familyCard)));
    return;
  }
  const key = [state.tab, state.by, state.order, grouped, grid.dataset.ids].join("|");
  if (listed.key !== key) Object.assign(listed, { key, limit: PAGE });
  const tiles = (records: CrestRecord[], room: number) => {
    const { shown, inFrames } = grouped ? groupFrames(records) : { shown: records, inFrames: new Map<string, number>() };
    return { all: shown.length, items: shown.slice(0, room).map((record) => crestTile(record, ranked, inFrames.get(record.id) ?? 0)) };
  };
  let left = 0;
  if (ranked || state.query.trim() !== "" || !list) {
    const { all, items } = tiles(found, listed.limit);
    left = all - items.length;
    grid.replaceChildren(make("ul", { className: "grid" }, ...items));
  } else {
    const families: { id: string; records: CrestRecord[] }[] = [];
    for (const record of found) {
      if (families.at(-1)?.id !== record.family) families.push({ id: record.family, records: [] });
      families.at(-1)!.records.push(record);
    }
    const nodes = [];
    let chapter = null;
    let host: HTMLDivElement | null = null;
    let room = listed.limit;
    for (const one of families) {
      const family = motifFamily(one.id)!;
      const { all, items } = tiles(one.records, room);
      left += all - items.length;
      room -= items.length;
      if (items.length === 0) continue;
      if (family.chapter !== chapter) {
        chapter = family.chapter;
        host = make("div", { className: "family-list" });
        nodes.push(make("h3", { className: "chapter-head", textContent: chapterName(chapter) }), host);
      }
      const section = make("section", { className: "family" }, familyHeader(family, one.records.length, FAMILY_SIZE.get(one.id)!), make("ul", { className: "grid" }, ...items));
      section.dataset.testid = `family-${one.id}`;
      host!.append(section);
    }
    grid.replaceChildren(...nodes);
  }
  more.hidden = left === 0;
  more.textContent = say("show_more", { n: Math.min(PAGE, left), left });
};

// The glossary: a kind of part, then each part of it as a card that finds the crests with it.
const renderParts = () => {
  type PartGroup = typeof state.group;
  const groups: [PartGroup, readonly Term[]][] = [["frame", FRAMES], ...KINDS.map((kind): [PartGroup, readonly Term[]] => [kind, MOTIFS.filter((one) => one.kind === kind)]), ["arrangement", ARRANGEMENTS], ["turn", TURNS]];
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

const latestRow = ({ id, status, note }: (typeof LATEST_RELEASES)[number]["entries"][number]) => {
  const record = manifest(id)!;
  const family = motifFamily(record.family)!;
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
  const row = pageLink(crestPath(id), "tile latest-row", () => void openCrest(id), picture, label);
  row.dataset.id = id;
  row.dataset.status = status;
  return make("li", {}, row);
};

const releaseName = (version: string) => version === "Unreleased" ? say("latest_unreleased") : version;

const renderLatest = (found: ReadonlySet<string>) => {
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

const renderBrowse = (view: string) => {
  const clans = view === "samurai" ? samurai.named(state.query) : [];
  const surnameCrests = view === "samurai" ? samurai.surnameCrests(state.query) : [];
  const allowed = view === "samurai" ? samurai.ids : view === "latest" ? LATEST_IDS : null;
  const namedIds = clans.length > 0 || surnameCrests.length > 0
    ? new Set([...surnameCrests, ...clans.flatMap(({ crests }) => crests)]) : null;
  const scope = namedIds ?? allowed;
  const queryFor = (skip: string | null, extra?: CrestQuery) => {
    const query = { ...queryOf(skip), ...extra };
    if (namedIds !== null) delete query.text;
    return query;
  };
  const inScope = ({ id }: CrestRecord) => scope === null || scope.has(id);
  const everywhere = findCrests(queryFor(null)).filter(inScope);
  const here = (record: CrestRecord) => state.tab !== "catalogue" || (state.fam !== "" ? record.family === state.fam : state.type === "" || motifFamily(record.family)!.chapter === state.type);
  const found = everywhere.filter(here);
  const kanaMatches = state.kana === "" ? found : findCrests(queryFor("kana")).filter(inScope).filter(here);
  const records = MANIFEST.filter(inScope).filter(here);
  const current = facets(found, queryFor(null));
  const countFacets = (skip: keyof typeof FILTER_DEFAULTS, extra?: CrestQuery) =>
    state[skip] === FILTER_DEFAULTS[skip] && extra === undefined ? current : facets(records, queryFor(skip, extra));
  const ids = new Set(found.map(({ id }) => id));
  let anyShown = found.length > 0;
  if (view === "samurai") {
    const { text, ...chosenFacets } = queryOf(null);
    anyShown = samurai.render(ids, clans, Object.keys(chosenFacets).length === 0 && (text === undefined || clans.length > 0), surnameCrests);
  } else if (view === "latest") renderLatest(ids);
  else {
    const ranked = state.tab === "complexity";
    $("blurb").textContent = say(ranked ? "blurb_complexity" : "blurb_catalogue");
    $("catalogue-panel").setAttribute("aria-labelledby", `view-${state.tab}`);
    const { text, ...filters } = queryOf(null);
    const list = ranked || text !== undefined || Object.keys(filters).length > 0 || state.grouped;
    paintPlace(list, (type) => everywhere.filter((record) => motifFamily(record.family)!.chapter === type).length);
    paintGrid(ranked ? rankCrests({ by: state.by, order: state.order }, found) : found, ranked, !ranked && state.grouped, list);
    const showBook = !ranked && text !== undefined && Object.keys(filters).every((key) => key === "origin") && state.origin !== "variant";
    anyShown = bookPanel.showUndrawn(showBook ? text : "") || anyShown;
  }
  renderFilters(view, countFacets, kanaMatches, found, allowed?.size ?? MANIFEST.length, anyShown);
};

const refresh = (writeAddress = true) => {
  stopPreview();
  if (VIEWS.includes(state.tab)) browseView = state.tab;
  for (const chip of $("browse-views").querySelectorAll<HTMLButtonElement>("[data-view]")) {
    const selected = chip.dataset.view === browseView;
    chip.setAttribute("aria-pressed", String(selected));
    chip.tabIndex = selected ? 0 : -1;
  }
  const view = state.tab === "complexity" ? "catalogue" : state.tab;
  if (VIEWS.includes(view)) {
    for (const panel of ["catalogue", "latest", "parts", "shortlist"]) $(`${panel}-panel`).hidden = panel !== view;
  }
  if (writeAddress) remember();
  else paintTitle();
  const page = familyTab(state.tab);
  if (view === "parts") renderParts();
  else if (view === "book") bookPanel.show();
  else if (view === "shortlist") shortlist.render();
  else if (page === "browse" || page === "samurai") renderBrowse(view);
  // The family tabs follow the address. Render linked cells and clans before asking them to follow it.
  if ($(`tab-${page}`).getAttribute("aria-selected") !== "true") window.dispatchEvent(new Event("hashchange"));
  familyHelp?.refresh?.();
  markReady($(page === "more" || page === "use" ? page : `${view}-panel`));
};
// The pictures in the README wait for the eagerly loaded crests in the active view.
let renderVersion = 0;
const markReady = (panel: HTMLElement) => {
  const version = ++renderVersion;
  const main = document.querySelector("main")!;
  main.dataset.ready = "false";
  const pictures = [...panel.querySelectorAll<KamonCrestElement>('kamon-crest[loading="eager"]')];
  Promise.all(pictures.map((element) => element.ready)).then(() => requestAnimationFrame(() => {
    if (version === renderVersion) main.dataset.ready = "true";
  }));
};
let colours: ReturnType<typeof mountColours> | null = null;
const render = () => {
  sayAll();
  colours?.refresh();
  refresh();
  if (state.open !== null && $<DetailViewElement>("detail").open) void fillDetail(state.open, { play: false, similar: state.similar });
};

// ---- The panel that draws one crest ----
let timer: number | undefined;
const detail = { id: null as string | null, construction: null as Construction | null, view: null as Construction | null, part: null as string | null, playing: false, speed: 1, loop: false, exits: true, guides: true };
// The switches beside Guides: the centre dots, the compass-width numbers, the fill, the compass arm, the widths key, the pen's ink, and every place built in full
// (the one that is off to begin with). The page starts with the key and the pen's ink on, though the element has them off unless asked. Kept for the session, where the browser lets it.
const SWITCHES = ["centres", "widths", "fill", "compass-arm", "widths-key", "ink-draw", "full-build"] as const;
const switches = { centres: true, widths: true, fill: true, "compass-arm": true, "widths-key": true, "ink-draw": true, "full-build": false };
const isOn = (name: (typeof SWITCHES)[number]) => (name === "full-build" ? switches[name] === true : switches[name] !== false);
try {
  Object.assign(switches, JSON.parse(sessionStorage.getItem("kamon-switches") ?? "{}"));
} catch {
  // A private window: the switches start on.
}
// The widths key (a ruler, the width the compass is set to marked on it) goes below the drawing.
const keyPlace = () => "below" as const;
// The drawing's box is as big as it will be with the widths key from the first moment, not a plain square until the first step is drawn,
// so that nothing under or beside it jumps when the card opens. The element sets the same numbers itself once it draws.
const reserveBox = (element: KamonCrestElement) => {
  const place = isOn("widths-key") ? keyPlace() : false;
  const found = /viewBox="0 0 (\d+) (\d+)"/.exec(stepSvg(detail.construction!, -1, { widthsKey: place }));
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
const seen = () => {
  const built = isOn("full-build") ? fullBuilt(detail.view ?? detail.construction!) : (detail.view ?? detail.construction!);
  return detail.guides ? built : withoutGuides(built);
};
// The finished crest as the switches have it: line art when the fill is off, the crest's own outlines.
// The finished crest as an SVG string. A colour of the ink and a background (a square of the paper behind it) are written into the file only when given.
const crestElement = () => $<KamonCrestElement>("detail-crest");
// A crest still traced from the book has no construction to play: its card shows it finished, with a note.
const redrawn = () => manifest(detail.id!)?.redrawing === true;
const pressed = () => [...document.querySelectorAll<HTMLButtonElement>("#parts-row [data-key]")].find((chip) => chip.dataset.key === detail.part) ?? null;
// What a chip finds in the catalogue: the choices that show every crest with its part.
const filterOf = ({ kind, term: id }: DOMStringMap): Partial<typeof state> => (kind === "part_frame" ? { frame: id!.startsWith("ring-") ? "ring" : id } : kind === "part_motif" ? { kind: MOTIFS.find((one) => one.id === id)!.kind, motif: id } : kind === "part_count" ? { count: id } : kind === "part_arrangement" ? { arrangement: id } : { query: term(id!)!.en });
const showWith = (filter: Partial<typeof state>) => {
  Object.assign(state, { query: "", frame: "all", kind: "all", motif: "all", count: "any", arrangement: "any", used: false, origin: "all", type: "", fam: "", tab: "catalogue" }, filter);
  refresh();
};
// The chips, the words under them and the two actions, for the part shown alone (or none).
const paintPart = () => {
  const chip = pressed();
  const shapes = detail.construction!.shapes;
  cardExport.update(true, chip === null && manifest(detail.id!)!.frame.startsWith("ring-") && shapes.some((shape) => shape.part !== "frame"));
  cardExport.clear();
  foldParts();
  for (const one of document.querySelectorAll<HTMLButtonElement>("#parts-row [data-key]")) one.setAttribute("aria-pressed", String(one === chip));
  $("part-actions").hidden = chip === null;
  if (chip === null) {
    $("part-about").textContent = say("part_hint");
    return;
  }
  const { part, kind, term: id } = chip.dataset;
  const partShapes = shapes.filter((shape) => shape.part === part);
  const turned = partShapes.some((shape) => shape.turn !== undefined);
  const picked = term(id!)!;
  $("part-about").textContent =
    kind === "part_count"
      ? say(id === "1" ? "about_one" : turned ? "about_count" : "about_whole", { n: ja() ? countName(Number(id), "ja") : id, motif: termName(term(part!)!) })
      : `${termName(picked)} ${ja() ? `（${picked.reading}）` : `(${picked.reading})`}: ${ja() ? picked.about.ja : picked.about.en}${kind === "part_arrangement" ? ` ${say(turned ? "about_axes" : "about_no_axes")}` : ""}`;
  $<HTMLButtonElement>("draw-part").disabled = partShapes.length === 0;
  const names: Record<string, string> = { frame: "frame", kind: "kind", motif: "motif", count: "count", arrangement: "arr", query: "q" };
  $<HTMLAnchorElement>("more-part").href = `./?${new URLSearchParams(Object.entries(filterOf(chip.dataset)).map(([key, value]) => [names[key], String(value)]))}`;
};
// Shows the pressed chip's part alone in the crest, or the whole crest when none is pressed.
const rest = async () => {
  const chip = pressed();
  const showFor: Record<string, "count" | "arrangement" | undefined> = { part_count: "count", part_arrangement: "arrangement" };
  const show = showFor[chip?.dataset.kind ?? ""];
  detail.view = chip === null ? null : isolated(detail.construction!, chip.dataset.part!, show);
  await (chip === null ? crestElement().clear() : crestElement().isolate(chip.dataset.part!, show));
};
// A chip toggles: a second press, or Esc, shows the whole crest again.
const pickPart = async (key: string) => {
  detail.part = key === detail.part ? null : key;
  // A part that is shown alone keeps its chip and its words in sight: the panel opens (for this visit; it is not what the toggle remembers).
  if (detail.part !== null) parts.open = true;
  paintPart();
  await rest();
};

// The caption keeps the height of the crest's longest step, so the buttons under it never move as the steps go by.
let captionTexts: string[] = [];
const captionFor: { shown: Construction["steps"][number] | null; count: number; lang: DemoLanguage | null } = { shown: null, count: 0, lang: null };
const fitCaption = () => {
  const caption = $("caption");
  const width = caption.clientWidth;
  if (width === 0) return;
  const probe = caption.cloneNode(false) as HTMLElement;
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
    if (captionFor.shown === shown.steps[0] && captionFor.count === n && captionFor.lang === language.lang) return;
    Object.assign(captionFor, { shown: shown.steps[0], count: n, lang: language.lang });
    captionTexts = [say("drawing"), say("done"), say("redrawing_note"), ...shown.steps.map((step, i) => `${say("step_of", { n: i + 1, total: n })} · ${stepCaption(step, shown, language.lang)}`)];
    fitCaption();
  };
  $<HTMLInputElement>("scrub").max = String(n);
  const tick = () => {
    fitted();
    const at = crestElement().at;
    $<HTMLInputElement>("scrub").value = String(detail.playing || crestElement().paused ? at + 1 : n);
    caption.textContent = n === 0 ? "" : at < 0 || at >= n ? say("drawing") : `${say("step_of", { n: at + 1, total: n })} · ${stepCaption(shown.steps[at], shown, language.lang)}`;
    caption.dataset.step = String(at + 1);
  };
  tick();
  timer = window.setInterval(tick, 120);
};

// A crest opens finished and clean, as it would be inked; Play draws that same crest from its first step.
const showFinished = async () => {
  const element = crestElement();
  const n = seen().steps.length;
  if (detail.part !== null) await pickPart(detail.part);
  await element.step(Infinity);
  clearInterval(timer);
  $<HTMLInputElement>("scrub").max = String(n);
  $<HTMLInputElement>("scrub").value = String(n);
  $("caption").textContent = say(redrawn() ? "redrawing_note" : "done");
  $("caption").dataset.step = String(n);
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

const similarUrl = (id: string) => new URL(`${crestPath(id)}?similar=1&lang=${language.lang}`, root()).href;
let detailRequest = 0;
let similarRequest = 0;
// The crests most like this one, as a row of tiles under the variants; a tile steps to that crest, and Back steps back.
let similarBy: SimilarityMode = "all";
const paintSimilar = async (record: CrestRecord, focus: boolean) => {
  const request = ++similarRequest;
  const list = $("similar-list");
  const status = $("similar-status");
  if (focus) {
    $<DetailViewElement>("detail").tab = "similar";
    $("similar-title").focus();
  }
  for (const button of $("similar-modes").querySelectorAll("button")) button.setAttribute("aria-pressed", String(button.dataset.mode === similarBy));
  status.textContent = list.childElementCount === 0 ? say("similar_loading") : "";
  const live = () => request === similarRequest && state.open === record.id && $<DetailViewElement>("detail").open;
  try {
    const { similarTo } = await import("../src/similar.js");
    const neighbours = await similarTo(record.id, { by: similarBy, limit: 12 });
    if (!live()) return;
    status.textContent = "";
    list.replaceChildren(...neighbours.map(({ id, reason }) => {
      const next = manifest(id)!;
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
  } catch {
    if (!live()) return;
    list.replaceChildren();
    status.textContent = say("similar_error");
  }
};

// The crest before and after this one: in the list the reader came from (the grid as it is filtered), else in its own family's row of variants.
const neighbours = (id: string) => {
  const listed = ($("grid").dataset.ids ?? "").split(",").filter(Boolean);
  const order = listed.includes(id) ? listed : variantsOf(id).map((one) => one.id);
  const at = order.indexOf(id);

  return [order[at - 1] ?? null, order[at + 1] ?? null];
};
type DetailOptions = { play?: boolean; similar?: boolean; push?: boolean; focus?: boolean };
const fillDetail = async (id: string, { play = false, similar = false, push = false, focus = false }: DetailOptions = {}) => {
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
  $<HTMLButtonElement>("detail-shortlist").disabled = true;
  $("detail-shortlist-status").textContent = "";
  remember(push);
  const [steps, text] = await Promise.all([crestSteps(id), crestConstruction(id)]);
  if (request !== detailRequest || !$<DetailViewElement>("detail").open) return;
  detail.construction = steps;
  $<HTMLButtonElement>("detail-shortlist").disabled = false;
  paintShortlist(record.id);
  setSwitches();
  // The Japanese name with its reading over it (the reading over the whole name, as the data holds no parts), and its romaji on a line of its own. Under the Japanese title the English name is the line above the romaji.
  const ruby = (name: CrestName) => make("ruby", {}, name.ja, make("rt", { textContent: name.reading }));
  $("detail-title").replaceChildren(...(ja() ? [ruby(record.name)] : [record.name.en]));
  $("detail-title").lang = ja() ? "ja" : "en";
  $("detail-other").replaceChildren(...(ja() ? [make("span", { lang: "en", textContent: record.name.en })] : [make("span", { lang: "ja" }, ruby(record.name))]), make("br"), make("span", { className: "detail-romaji", textContent: `${record.name.romaji} · ${say("no_label", { n: record.no })}` }));
  $("detail-badge").hidden = record.origin !== "variant";
  $("detail-badge").textContent = say("origin_variant_mark");
  // Its catalogue number and its family, and the family's crests as a row of small tiles in the books' order, this one marked: a tap shows another without closing the card.
  const family = motifFamily(record.family)!;
  $("detail-family").textContent = ja() ? `${family.ja}（${family.reading}）· ${family.en}` : `${family.en} · ${family.ja}（${family.reading}）`;
  $("detail-origin").hidden = record.origin !== "variant";
  $("detail-origin").textContent = `${say("origin_variant_mark")}: ${say("origin_variant_about")}`;
  const book = BOOK_LINKS[id] ?? [];
  const second = SECOND_BOOK[id];
  $("detail-book").hidden = book.length === 0 && second === undefined;
  $("detail-book").replaceChildren(...book.map(({ hash, frame, page, row, col }) => {
    const [one, place] = record.origin === "variant" ? ["book_parts", "book_parts_place"] : ["book_card", "book_card_place"];
    const name = book.length === 1 ? say(one) : say(place, { frame, page: say(`book_page_${page}`), row, col });
    const cell = new URL(`${bookPath({ frame, page })}?lang=${language.lang}#${hash}`, root());
    return make("a", { href: cell.href, className: "fam-button", textContent: name });
  }));
  if (second !== undefined) $("detail-book").append(make("a", { href: `https://dl.ndl.go.jp/pid/780551/1/${second}`, className: "fam-button", textContent: say("book_second_card", { frame: second }) }));
  // Who contributed it, for a crest drawn by someone outside the maintainer (scripts/contributors.mjs), linked to their GitHub.
  const by = CONTRIBUTED[record.id];
  $("detail-by").hidden = by === undefined;
  if (by !== undefined) {
    const [before, after] = say("contributed_by").split("{name}");
    $("detail-by").replaceChildren(before ?? "", make("a", { href: `https://github.com/${encodeURIComponent(by.github)}`, textContent: by.name, rel: "noopener" }), after ?? "");
  }
  const [before, after] = neighbours(id);
  $<DetailViewElement>("detail").toggleAttribute("has-prev", before !== null);
  $<DetailViewElement>("detail").toggleAttribute("has-next", after !== null);
  const kin = variantsOf(id);
  $("variants-block").toggleAttribute("data-off", kin.length < 2);
  $("variants-block").dataset.label = `${WORDS.en.variants} · ${kin.length}`;
  $("variants-block").dataset.labelJa = `${WORDS.ja.variants} · ${kin.length}`;
  $("variants-count").textContent = say("crests_with", { n: kin.length });
  $("variants-name").textContent = say("variants_hint");
  // The full name of the tile pointed at or focused, on its own line under the row, so that it covers nothing.
  const showName = (one: CrestRecord | null) => () => ($("variants-name").textContent = one === null ? say("variants_hint") : nameOf(one));
  $("variants").replaceChildren(
    ...kin.map((one) => {
      const tile = pageLink(crestPath(one.id), "vtile", () => void (one.id === detail.id ? null : fillDetail(one.id, { push: true })));
      tile.dataset.testid = `variant-${one.id}`;
      tile.dataset.id = one.id;
      if (one.id === id) tile.setAttribute("aria-current", "true");
      const picture = document.createElement("kamon-crest");
      for (const [name, value] of [["crest", one.id], ["size", "52"], ["loading", "eager"], ["label", nameOf(one)]]) picture.setAttribute(name, value);
      tile.append(make("span", { className: "pic" }, picture), make("span", { className: "name", textContent: nameOf(one) }));
      for (const type of ["pointerenter", "focus"]) tile.addEventListener(type, showName(one));
      for (const type of ["pointerleave", "blur"]) tile.addEventListener(type, showName(null));

      return tile;
    }),
  );
  // The facts as labelled values, each one whole on its line: the complexity and its grade, the counts, the symmetry.
  const facts = [[say("complexity"), `${record.stats.meter}${ja() ? "・" : " · "}${termName(GRADES[record.stats.grade - 1])}`], ...([...COUNTS, "symmetry"] as const).map((key) => [say(`stat_${key}`), statValue(record.stats, key)])];
  $("detail-facts").textContent = record.redrawing === true ? say("redrawing_counts") : [termName(GRADES[record.stats.grade - 1]), `${say("stat_steps")} ${record.stats.steps}`, `${say("stat_symmetry")} ${statValue(record.stats, "symmetry")}`].join(ja() ? "・" : " · ");
  $("stats").replaceChildren(record.redrawing === true ? make("p", { textContent: say("redrawing_counts") }) : make("dl", {}, ...facts.map(([label, value]) => make("div", { className: "fact" }, make("dt", { textContent: label }), make("dd", { textContent: value })))));
  $<DetailViewElement>("detail").toggleAttribute("data-redrawing", record.redrawing === true);
  const element = crestElement();
  reserveBox(element);
  element.setAttribute("crest", id);
  element.setAttribute("label", nameOf(record));
  // Parts: the frame, then each motif with its count, arrangement and turn.
  const chips = [];
  // A chip names its sort (`kind`), the shapes it shows alone (`part`: the frame's, or a motif's) and what it is (`term`).
  const chip = (kindKey: string, id: string, part: string, text?: string) => {
    const node = make("button", { type: "button", className: "fam-chip", textContent: `${say(kindKey)}: ${text ?? termName(term(id)!)}` });
    Object.assign(node.dataset, { part, kind: kindKey, term: id, key: `${kindKey}:${part}` });
    node.addEventListener("click", () => void pickPart(node.dataset.key!));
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
  $("construction-note").textContent = ja() ? text!.ja : text!.en;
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
  embed.show(id);
  paintPart();
  void paintSimilar(record, focus && similar);
  // A link can name the part to show alone (`part=count`: the first chip of that sort, or a chip's own key), once, for the crest it opens.
  const wanted = urlPart;
  urlPart = null;
  const named = wanted === null ? undefined : chips.find((node) => node.dataset.kind === `part_${wanted}` || node.dataset.key === wanted);
  if (named !== undefined) await pickPart(named.dataset.key!);
  else if (play) await playDetail();
  else await showFinished();
};

// Opening a crest from a list starts on About; a crest reached from another one (a variant, a similar crest, ← →) keeps the tab the reader is on.
// A crest opened from a list adds a history entry, so that Back, and Close, return to the list; a direct link has none to go back to.
let fromList = false;
const openCrest = async (id: string, options?: DetailOptions) => {
  stopPreview();
  const dialog = $<DetailViewElement>("detail");
  if (!dialog.open) {
    fromList = options === undefined;
    dialog.tab = options?.similar === true ? "similar" : urlPart !== null ? "draw" : "about";
    dialog.open = true;
  }
  await fillDetail(id, options ?? { push: true });
};

const openFromTab = (event: MouseEvent, id: string) => {
  if (!localClick(event)) return;
  event.preventDefault();
  void openCrest(id);
};
const bookPanel = mountBook({ language, say, asked: start.tab === "book" ? beneath() : null, onOpen: openFromTab, onChange: remember });
const samurai = mountSamurai({
  say, ja, onOpen: openFromTab, preview: (tile, picture) => previewTile(tile, [picture], "samurai"),
});

const showTab = (tab: string) => {
  if (tab !== state.tab) {
    state.tab = tab;
    refresh();
  }
  $(`view-${tab}`).focus();
};
const shortlist = mountShortlist({ asked, say, lang: () => language.lang, show: showTab, onChange: remember, bookLinks: BOOK_LINKS });
// The crest window's two shortlist buttons: add or remove this crest, and go to the list, with how many it holds.
const paintShortlist = (id: string) => {
  $<HTMLButtonElement>("detail-shortlist").textContent = say(shortlist.has(id) ? "shortlist_remove_this" : "shortlist_add");
  $("detail-view-shortlist").textContent = say("shortlist_view", { n: shortlist.size() });
  $("detail-view-shortlist").hidden = shortlist.size() === 0;
};
const cardExport = mountExportPanel({
  prefix: "", say,
  selection: () => {
    const picked = pressed()?.dataset;
    const part = detail.construction!.shapes.some((shape) => shape.part === picked?.part) ? picked?.part : undefined;
    const style = getComputedStyle(crestElement());
    const inverted = crestElement().getAttribute("invert") === "on";
    return {
      id: detail.id!,
      options: {
        color: style.color,
        background: colours!.paper || undefined,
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

const embed = mountEmbed({ say, lang: () => language.lang, name: (id) => nameOf(manifest(id)!) });

// Two folds under the speed row, both closed to begin with and kept as they were left on this device: Options (the colours, then the
// switches few people need) and Parts (the crest's parts, which show one alone). The Options fold was once called Advanced, and its
// old key is still read, so a person who had it open finds it open.
const OPTIONS_KEYS = ["kamon-options", "kamon-advanced"] as const;
const PARTS_KEY = "kamon-parts";
// `open` is what the person asked for; a part shown alone opens the Parts panel whatever it says.
const parts = { open: wasOpen(PARTS_KEY) };
const foldParts = () => {
  const open = parts.open || detail.part !== null;
  $("card-parts-panel").hidden = !open;
  $("card-parts").setAttribute("aria-expanded", String(open));
};
// The ink and the paper of the drawing are the page's CSS (custom properties on the box that holds the crest), so that choosing never draws it again.
const paintColours = ({ ink, paper }: Colours) => {
  const box = crestElement().closest<HTMLElement>(".stage-pic")!;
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
  $<HTMLButtonElement>("detail-shortlist").addEventListener("click", () => {
    const id = manifest(detail.id!)!.id;
    const changed = shortlist.toggle(id);
    paintShortlist(id);
    $("detail-shortlist-status").textContent = say(!changed ? "shortlist_limit" : shortlist.has(id) ? "shortlist_added" : "shortlist_removed");
  });
  $("detail-view-shortlist").addEventListener("click", () => {
    $<DetailViewElement>("detail").open = false;
    state.open = null;
    showTab("shortlist");
  });
  sayAll();
  mountFold($("filters"), $("filter-panel"), FILTERS_KEY);
  reduced.addEventListener("change", stopPreview);
  document.addEventListener("visibilitychange", stopPreview);
  $<HTMLInputElement>("search").addEventListener("input", (event) => {
    if ((event as InputEvent).isComposing) return;
    state.query = (event.target as HTMLInputElement).value.slice(0, 80);
    refresh();
  });
  const bounds = [$<HTMLInputElement>("count-from"), $<HTMLInputElement>("count-to")];
  for (const input of bounds) input.addEventListener("input", () => {
    const values = bounds.map(({ valueAsNumber: n }) => Number.isSafeInteger(n) && n > 0 ? String(n) : "");
    state.count = values.some(Boolean) ? values.join("..") : FILTER_DEFAULTS.count;
    refresh();
  });
  $<HTMLButtonElement>("clear").addEventListener("click", () => {
    Object.assign(state, FILTER_DEFAULTS, { query: "", by: "score", order: "asc" });
    refresh();
    $("search").focus();
  });
  $("grid-more").addEventListener("click", () => {
    const next = $("grid").querySelectorAll(".tile").length;
    listed.limit += PAGE;
    refresh(false);
    $("grid").querySelectorAll<HTMLElement>(".tile")[next]?.focus({ preventScroll: true });
  });
  document.addEventListener("family-tab", (event) => {
    const { tab } = (event as CustomEvent<{ tab: string }>).detail;
    if (tab === familyTab(state.tab)) return;
    state.tab = tab === "browse" ? browseView : tab;
    refresh();
  });
  const followAddress = () => {
    const place = placeBeneath();
    // Back to an earlier place in the catalogue: its search and filters come back with it.
    const choices = { ...(place.tab === "catalogue" ? { ...choicesOf(beneath().searchParams), type: place.type, fam: place.fam } : {}), tab: place.tab };
    if (Object.entries(choices).every(([key, value]) => state[key as keyof typeof state] === value)) return;
    Object.assign(state, choices);
    refresh(false);
  };
  // Read the history entry before the shared tabs announce a change.
  window.addEventListener("popstate", followAddress, true);
  window.addEventListener("hashchange", followAddress, true);
  const views = $("browse-views");
  for (const chip of views.querySelectorAll<HTMLButtonElement>("[data-view]")) chip.addEventListener("click", () => showTab(chip.dataset.view!));
  views.addEventListener("keydown", (event) => {
    const index = VIEWS.indexOf((event.target as HTMLElement).dataset.view!);
    const actions = { ArrowLeft: (index + VIEWS.length - 1) % VIEWS.length, ArrowRight: (index + 1) % VIEWS.length, Home: 0, End: VIEWS.length - 1 };
    const next = actions[event.key as keyof typeof actions];
    if (index < 0 || next === undefined) return;
    event.preventDefault();
    showTab(VIEWS[next]);
  });
  // The window closes by itself unless it was opened from a list: then Close goes back through the history this visit added (and Back does the same), so the list is where it was.
  const added = () => history.state?.kcDepth ?? 0;
  $<DetailViewElement>("detail").addEventListener("kazoku-detailclose", (event) => {
    if ((event as CustomEvent<DetailCloseDetail>).detail.reason === "key" && detail.part !== null) {
      event.preventDefault();
      void pickPart(detail.part);
    } else if (fromList && added() > 0) {
      event.preventDefault();
      history.go(-added());
    }
  });
  $<DetailViewElement>("detail").addEventListener("kazoku-detailchange", (event) => {
    if ((event as CustomEvent<DetailChangeDetail>).detail.open) return;
    clearInterval(timer);
    fromList = false;
    state.open = null;
    state.similar = false;
    remember();
  });
  for (const button of $("similar-modes").querySelectorAll("button")) {
    button.addEventListener("click", () => {
      similarBy = button.dataset.mode as SimilarityMode;
      const record = manifest(state.open ?? "");
      if (record !== null) void paintSimilar(record, false);
    });
  }
  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(location.search);
    const record = manifest(placeAt(location.href).crest ?? "");
    const similar = params.get("similar") === "1";
    urlPart = similar ? null : params.get("part");
    if (record === null) $<DetailViewElement>("detail").open = false;
    else void openCrest(record.id, { play: false, similar, focus: true });
  });
  $<DetailViewElement>("detail").addEventListener("kazoku-detailstep", (event) => {
    const next = neighbours(detail.id!)[(event as CustomEvent<DetailStepDetail>).detail.step < 0 ? 0 : 1];
    if (next !== null) void fillDetail(next, { push: true });
  });
  $("draw").addEventListener("click", () => void playDetail());
  $<HTMLButtonElement>("draw-part").addEventListener("click", async () => {
    await crestElement().step(-1);
    await crestElement().play();
  });
  $<HTMLAnchorElement>("more-part").addEventListener("click", (event) => {
    event.preventDefault();
    const filter = filterOf(pressed()!.dataset);
    $<DetailViewElement>("detail").open = false;
    showWith(filter);
  });
  crestElement().addEventListener("kamon-end", () => {
    clearInterval(timer);
    $("caption").textContent = say(redrawn() ? "redrawing_note" : "done");
    $("caption").dataset.step = String(seen().steps.length);
    // A part drawn alone goes back to its still picture, with its guides.
    if (detail.part !== null) void rest();
  });
  for (const name of ["kamon-play", "kamon-step"]) crestElement().addEventListener(name, () => redrawn() || watch());
  // The player: play and pause, a step back and forward, and a scrubber with one stop for each step (the first is the empty page).
  const playing = (on: boolean) => {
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
  const shapeByPath = (node: SVGPathElement) => {
    const d = node?.getAttribute("d");
    return d ? ((detail.view ?? detail.construction)?.shapes.find((shape) => shape.d === d) ?? null) : null;
  };
  // A tap need not land on ink: on a white vein of a leaf it still means the leaf. The shape whose fill is under the pointer, or
  // else the smallest one whose box holds it.
  const shapeOf = (event: MouseEvent) => {
    const svg = crestElement().querySelector<SVGSVGElement>(":scope > svg");
    if (svg === null) return null;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM()?.inverse() ?? new DOMMatrix());
    const known = [...svg.querySelectorAll("path")].map((node) => [node, shapeByPath(node)] as const).filter(([, shape]) => shape !== null);
    const inked = known.find(([node]) => node.isPointInFill?.(point));
    if (inked !== undefined) return inked[1];
    const boxed = known
      .map(([node, shape]) => [node.getBBox(), shape] as const)
      .filter(([box]) => point.x >= box.x && point.x <= box.x + box.width && point.y >= box.y && point.y <= box.y + box.height)
      .sort((a, b) => a[0].width * a[0].height - b[0].width * b[0].height);
    return boxed[0]?.[1] ?? null;
  };
  const keyOfShape = (shape: Shape) => (shape.part === "frame" ? "part_frame:frame" : `part_motif:${shape.part}`);
  const dim = (part: string | null) => {
    for (const node of crestElement().querySelectorAll<SVGPathElement>("svg path")) {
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
  // The keyboard drives the player while the card is open: Space plays or pauses, Home
  // draws from the start and End shows the finished crest. Keys meant for a focused button, field or the scrubber stay theirs.
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || !$<DetailViewElement>("detail").open) return;
    const focused = event.target instanceof HTMLElement ? event.target : null;
    // A field or the scrubber keeps every key; a focused button or link keeps Space (it presses it) but not the arrows.
    if (focused?.closest("input, select, textarea, [contenteditable], #similar-section")) return;
    if (event.key === " " && focused?.closest("button, a")) return;
    const n = (detail.view ?? detail.construction)?.steps.length ?? 0;
    const actions = {
      " ": () => $("play-pause").click(),
      Home: () => void playDetail(),
      End: () => void crestElement().step(n - 1),
    };
    const act = actions[event.key as keyof typeof actions];
    if (act === undefined) return;
    event.preventDefault();
    act();
  });
  $("step-back").addEventListener("click", () => void crestElement().step(crestElement().at - 1));
  $("step-forward").addEventListener("click", () => void crestElement().step(crestElement().at + 1));
  $<HTMLInputElement>("scrub").addEventListener("input", (event) => void crestElement().step(Number((event.target as HTMLInputElement).value) - 1));
  // Invert: the crest in the page's colour cut out of a disc of its own colour, kept for the session like the other switches.
  const invertOn = () => {
    try {
      return sessionStorage.getItem("kamon-invert") === "on";
    } catch {
      return false;
    }
  };
  const setInvert = (on: boolean) => {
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
    (event.currentTarget as HTMLButtonElement).setAttribute("aria-pressed", String(detail.exits));
    if (detail.loop && detail.exits) crestElement().setAttribute("exit", "on");
    else crestElement().removeAttribute("exit");
  });
  // Loop, guides and speed take the drawing on from where it is: the element draws again from the same moment (or stays on the
  // step it is held on). Only the from-the-start button and Home draw it from the beginning.
  $("loop").addEventListener("click", (event) => {
    detail.loop = !detail.loop;
    (event.currentTarget as HTMLButtonElement).setAttribute("aria-pressed", String(detail.loop));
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
    (event.currentTarget as HTMLButtonElement).setAttribute("aria-pressed", String(detail.guides));
    if (detail.guides) crestElement().removeAttribute("guides");
    else crestElement().setAttribute("guides", "off");
    // The steps the card counts change with the guides. Held, the element says so itself; playing or ended, it does not.
    if (detail.playing) watch();
    else if (!crestElement().paused) {
      const n = seen().steps.length;
      $<HTMLInputElement>("scrub").max = String(n);
      $<HTMLInputElement>("scrub").value = String(n);
      $("caption").dataset.step = String(n);
    }
  });
  for (const node of document.querySelectorAll<HTMLButtonElement>("#speed button")) {
    node.addEventListener("click", () => {
      detail.speed = Number(node.dataset.value);
      for (const other of document.querySelectorAll<HTMLButtonElement>("#speed button")) other.setAttribute("aria-pressed", String(other === node));
      crestElement().setAttribute("speed", String(detail.speed));
    });
  }
  render();
  if (state.tab === "book" && state.open === null) bookPanel.focusCell();
  if (state.tab === "samurai" && beneath().hash.startsWith("#sam-")) {
    const card = document.getElementById(beneath().hash.slice(1));
    card?.scrollIntoView({ block: "nearest" });
    card?.focus({ preventScroll: true });
  }
  if (state.open !== null && manifest(state.open) !== null) void openCrest(state.open, { similar: state.similar, focus: state.similar });
};
init();
