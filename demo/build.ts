// The Build page's script: a reader composes a crest from the package's own drawings, a frame, a motif, how many of it, how they are
// set out and which way it turns, and it draws itself the way every crest here does. The composing is ./compose.ts; this is the page:
// the choices in a row of tabs with their chips under, the crest above, its name in the crest grammar, the catalogue's crest with the
// same parts, and the SVG to keep. Nothing is sent anywhere: it all happens in the browser. The page's words are set as text, never as HTML.
import { crestPath } from "./routes.js";
import { byId as $, make } from "./dom.js";
import "../src/element-define.js";
import { paint } from "../src/index.js";
import { crestSteps } from "../src/load.js";
import { type CrestRecord, MANIFEST } from "../src/manifest.js";
import { type MotifTerm, type Term, ARRANGEMENTS, FRAMES, MOTIFS, TURNS, countName } from "../src/parts.js";
import { type Construction, fullBuilt, staticSvg, stepsOf } from "../src/animate.js";
import { orderFills } from "../src/white-order.js";
import { type Colours, mountColours } from "./colours.js";
import { builderUrl } from "./builder-element.js";
import { ComposedHost } from "./composed.js";
import { wirePlayer } from "./player.js";
import { type DemoLanguage, type Say, WORDS } from "../scripts/demo-words.js";
import { ANGLES, ARRANGEMENT_COUNTS, COUNTS, FORMS, FRAME_IDS, bareUnit, canBuild, clusterOf, compose, drawingAngle, isChiral, nameOf, sameDrawing, sameParts, unitsOf } from "./compose.js";

const language = familyLanguage({ id: "kamon-crests", words: WORDS, onChange: () => render() });
const say = (key: Parameters<Say>[0], values?: Parameters<Say>[1], lang: DemoLanguage = language.lang) => {
  const wordKey = String(key);
  const word = WORDS[lang][wordKey] ?? WORDS.en[wordKey] ?? "";
  if (!(wordKey in WORDS.en)) console.error(`The demo has no word for "${key}"`);
  return values === undefined ? word : word.replace(/\{(\w+)\}/g, (_whole, name) => String(values[name] ?? ""));
};
const ja = () => language.lang === "ja";
const termName = (one: Term) => (ja() ? one.ja : one.en);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");


// The motifs that have a drawing to compose from, and the crest that stands for each.
const UNITS = unitsOf(MANIFEST);
const KINDS = ["plant", "animal", "object", "shape", "sky"];
const MOTIF_LIST = MOTIFS.filter((one) => UNITS.has(one.id));
const ARRANGEMENT_LIST = Object.keys(ARRANGEMENT_COUNTS);
const labelOf = (id: string, terms: readonly Term[]) => {
  if (id === "triangle") return say("bld_triangle");
  const term = terms.find((one) => one.id === id);
  return term ? termName(term) : say(`bld_${id}`);
};
const aboutOf = (id: string, terms: readonly Term[]) => terms.find((one) => one.id === id)?.about[language.lang] ?? "";
const TABS = ["frame", "motif", "count", "arrangement", "turn", "form"] as const;
const TOOLS = { fullBuilt, orderFills, stepsOf };

const asked = new URLSearchParams(location.search);
const embedded = asked.get("embed") === "1";
document.body.classList.toggle("bld-embedded", embedded);
const pick = <T,>(value: T | null, allowed: readonly T[], fallback: T) => (value !== null && allowed.includes(value) ? value : fallback);
const state = {
  tab: pick(asked.get("tab"), TABS, "frame"),
  frame: pick(asked.get("frame"), FRAME_IDS, "ring-medium"),
  motif: pick(asked.get("motif"), [...UNITS.keys()], "plum"),
  count: pick(Number(asked.get("count")), COUNTS, 3),
  arrangement: pick(asked.get("arr"), Object.keys(ARRANGEMENT_COUNTS), "ring"),
  mirror: asked.get("turn") === "mirror",
  angle: pick(Number(asked.get("angle")), ANGLES, 0),
  form: pick(asked.get("form"), FORMS, "solid"),
  drawing: asked.get("drawing") ?? "",
  kind: "plant",
};
const unitOf = () => UNITS.get(state.motif)!;

// A count and an arrangement that cannot be built together are moved to ones that can: a count of one is a single, and an arrangement
// that has no such count takes the nearest it has.
const settle = (changed?: string) => {
  const counts = ARRANGEMENT_COUNTS[state.arrangement];
  if (changed === "arrangement" && !counts.includes(state.count)) state.count = counts.reduce((best, n) => (Math.abs(n - state.count) < Math.abs(best - state.count) ? n : best), counts[0]);
  if (!canBuild(state.arrangement, state.count)) state.arrangement = state.count === 1 ? "single" : ["ring", "radial", "rows", "facing"].find((id) => canBuild(id, state.count))!;
  if (!isChiral(unitOf())) state.mirror = false;
};
settle();
state.kind = MOTIFS.find((one) => one.id === state.motif)!.kind;

const remember = () => {
  const query = new URLSearchParams();
  const put = (key: string, value: string | number, plain: string | number) => value !== plain && query.set(key, String(value));
  if (embedded) {
    query.set("embed", "1");
    put("lang", language.lang, "");
  }
  put("tab", state.tab, "frame");
  put("frame", state.frame, "ring-medium");
  put("motif", state.motif, "plum");
  put("count", state.count, 3);
  put("arr", state.arrangement, "ring");
  put("turn", state.mirror ? "mirror" : "plain", "plain");
  put("angle", state.angle, 0);
  put("form", state.form, "solid");
  put("drawing", state.drawing, "");
  const text = query.toString();
  history.replaceState(null, "", `${location.pathname}${text === "" ? "" : `?${text}`}`);
};

const sayAll = () => {
  const own = (name: string) => [...document.querySelectorAll<HTMLElement>(`[${name}]`)].filter((node) => node.closest("header, footer") === null);
  for (const node of own("data-say")) node.textContent = say(node.dataset.say);
  for (const node of own("data-say-label")) node.setAttribute("aria-label", say(node.dataset.sayLabel));
};

const chip = (label: string | null, pressed: boolean, onClick: () => void, { dataset = {}, ...extra }: { dataset?: Record<string, string>; disabled?: boolean } = {}) => {
  const node = make("button", { type: "button", className: "fam-chip", textContent: label, ...extra });
  Object.assign(node.dataset, dataset);
  node.setAttribute("aria-pressed", String(pressed));
  node.addEventListener("click", onClick);
  return node;
};

const countLabel = (n: number) => (ja() ? countName(n, "ja") : String(n));
const turnTerms = (): [boolean, string, Term | null][] => {
  const unit = unitOf();
  const own = unit.motifs.find((one) => one.motif === state.motif)?.turn;
  // A tomoe is named for the way it turns; any other motif that is not the same mirrored is "as drawn" or "mirrored".
  return own === undefined ? [[false, say("bld_turn_plain"), null], [true, say("bld_turn_mirror"), null]] : [[false, termName(TURNS.find((one) => one.id === own)!), TURNS.find((one) => one.id === own)!], [true, termName(TURNS.find((one) => one.id !== own)!), TURNS.find((one) => one.id !== own)!]];
};

const values = () => ({
  frame: labelOf(state.frame, FRAMES),
  motif: termName(MOTIFS.find((one) => one.id === state.motif)!),
  count: countLabel(state.count),
  arrangement: labelOf(state.arrangement, ARRANGEMENTS),
  form: say(`bld_${state.form}`),
  turn: state.angle ? `${state.angle}°` : isChiral(unitOf()) ? turnTerms().find(([mirror]) => mirror === state.mirror)![1] : "—",
});

// The tabs, and under them the chips of the one that is open.
const renderControls = () => {
  const shown = values();
  for (const name of TABS) {
    const tab = $(`bld-tab-${name}`);
    tab.setAttribute("aria-selected", String(state.tab === name));
    $(`bld-val-${name}`).textContent = shown[name];
  }
  const host = $("bld-chips");
  host.setAttribute("aria-labelledby", `bld-tab-${state.tab}`);
  host.className = state.tab === "motif" ? "bld-chips bld-motif" : "choices bld-chips";
  const about = $("bld-about");
  about.textContent = "";
  if (state.tab === "frame") {
    host.replaceChildren(...FRAME_IDS.map((id) => chip(labelOf(id, FRAMES), state.frame === id, () => change({ frame: id }), { dataset: { value: id } })));
    about.textContent = aboutOf(state.frame, FRAMES) || say("bld_lozenge_about");
  } else if (state.tab === "motif") {
    const kinds = make("div", { className: "choices", role: "group" }, ...KINDS.filter((kind) => MOTIF_LIST.some((one) => one.kind === kind)).map((kind) => chip(say(`kind_${kind}`), state.kind === kind, () => change({ kind }), { dataset: { value: kind } })));
    kinds.setAttribute("aria-label", say("kind"));
    const grid = make("div", { className: "bld-grid" }, ...MOTIF_LIST.filter((one) => one.kind === state.kind).map((one) => motifChip(one)));
    host.replaceChildren(kinds, grid);
    about.textContent = say("bld_from", { name: ja() ? unitOf().name.ja : unitOf().name.en });
  } else if (state.tab === "count") {
    host.replaceChildren(...COUNTS.map((n) => chip(countLabel(n), state.count === n, () => change({ count: n }), { dataset: { value: String(n) } })));
  } else if (state.tab === "arrangement") {
    host.replaceChildren(...ARRANGEMENT_LIST.map((id) => chip(labelOf(id, ARRANGEMENTS), state.arrangement === id, () => change({ arrangement: id }), { dataset: { value: id } })));
    about.textContent = aboutOf(state.arrangement, ARRANGEMENTS);
  } else if (state.tab === "form") {
    host.replaceChildren(...FORMS.map((form) => chip(say(`bld_${form}`), state.form === form, () => change({ form }), { dataset: { value: form } })));
    about.textContent = say(`bld_about_${state.form}`);
  } else {
    const chiral = isChiral(unitOf());
    host.replaceChildren(...turnTerms().map(([mirror, label]) => chip(label, state.mirror === mirror, () => change({ mirror }), { disabled: !chiral && mirror, dataset: { value: mirror ? "mirror" : "plain" } })));
    const turns = make("div", { className: "choices", role: "group" }, ...ANGLES.map((angle) => chip(`${angle}°`, state.angle === angle, () => change({ angle }), { dataset: { value: String(angle) } })));
    turns.setAttribute("aria-label", say("bld_angle"));
    host.append(turns);
    about.textContent = chiral ? "" : say("bld_turn_same");
  }
  $("bld-how").textContent = say(`bld_how_${state.arrangement}`, { n: countLabel(state.count) });
};

// A part taken from a larger crest needs its own thumbnail so two parts of the same crest look different.
const motifChip = (one: MotifTerm) => {
  const record = UNITS.get(one.id)!;
  const picture = make("kamon-crest");
  for (const [name, value] of [["crest", record.id], ["size", "44"], ["loading", "eager"], ["label", termName(one)]]) picture.setAttribute(name, value);
  const preview = make("span", { className: "pic" }, picture);
  if (record.frame !== "none" || record.motifs.length > 1) {
    void constructionOf(record.id).then((unit) => {
      if (unit && preview.isConnected) preview.innerHTML = staticSvg(bareUnit(record, unit, TOOLS, one.id));
    });
  }
  const node = make("button", { type: "button", className: "fam-chip bld-motif-chip" }, preview, make("span", { className: "name", textContent: termName(one) }));
  node.dataset.value = one.id;
  node.setAttribute("aria-pressed", String(state.motif === one.id));
  node.addEventListener("click", () => change({ motif: one.id }));
  return node;
};

// The constructions of the units, each loaded once.
const loaded = new Map<string, ReturnType<typeof crestSteps>>();
const constructionOf = (id: string) => {
  if (!loaded.has(id)) loaded.set(id, crestSteps(id));
  return loaded.get(id)!;
};

// The crest on the page is drawn only when the crest itself changes: a frame, a motif, a count, an arrangement or a turn. Looking
// through the tabs, the kinds of motif or the other language never touches it. It is played by the same hands the crest card has.
const ANIMATE_KEY = "kamon-build-animate";
const animateKept = () => {
  try {
    return localStorage.getItem(ANIMATE_KEY) !== "off";
  } catch {
    return true;
  }
};
let animateOn = animateKept();
const host = new ComposedHost($("bld-pic"));
let colours: ReturnType<typeof mountColours> | null = null;
// The ink and the paper are the page's CSS on the box that holds the crest: choosing one never draws the crest again.
const paintColours = ({ ink, paper }: Colours) => {
  for (const [name, value] of [["--crest-ink", ink], ["--crest-paper", paper]]) {
    if (value === "") $("bld-pic").style.removeProperty(name);
    else $("bld-pic").style.setProperty(name, value);
  }
};
let built: Construction | null = null;
let shownKey: string | null = null;
const designKey = () => [state.frame, state.motif, state.count, state.arrangement, state.mirror, drawingAngle(unitOf(), state.arrangement, state.angle), state.form].join("|");
const keyOf = () => `${designKey()}|${state.drawing}`;
// Reduced motion shows the finished crest, as it always did.
const moves = () => animateOn && !reduced.matches;
const markFinished = () => $("bld-finished").setAttribute("aria-pressed", String(host.at === host.steps - 1 && !host.playing));
for (const name of ["kamon-play", "kamon-pause", "kamon-step", "kamon-end"]) host.addEventListener(name, markFinished);

const housesText = (record: CrestRecord) => (record.families.length === 0 ? say("bld_no_houses") : say("bld_houses", { houses: record.families.map((one) => (ja() ? one.ja : one.en)).join(ja() ? "、" : ", ") }));

// The name, in both languages, and the crests of the catalogue that have the same parts.
const spec = () => ({
  cluster: state.arrangement === "triangle" ? clusterOf(MANIFEST, state.motif) : undefined,
  unit: unitOf(), motif: state.motif, frame: state.frame, arrangement: state.arrangement,
  count: state.count, mirror: state.mirror, angle: drawingAngle(unitOf(), state.arrangement, state.angle), form: state.form,
});
const renderName = (found: CrestRecord[], same: boolean[]) => {
  const chosen = found.find((record) => record.id === state.drawing);
  const name = (lang: DemoLanguage) => chosen?.name[lang] ?? nameOf(spec(), { motifs: MOTIFS, turns: TURNS }, say, countName, lang);
  const names = { en: name("en"), ja: name("ja") };
  $("bld-name").textContent = ja() ? names.ja : names.en;
  $("bld-name-other").textContent = ja() ? names.en : names.ja;
  $("bld-name-other").lang = ja() ? "en" : "ja";
  const gathered = state.arrangement === "head-in" || state.arrangement === "tail-in";
  const lines = found.map((record, i) => {
    const exact = same[i];
    const link = make("a", { className: "fam-button", href: `../${crestPath(record.id)}`, textContent: say("bld_match_open") });
    link.dataset.testid = `bld-match-${record.id}`;
    if (embedded) link.target = "_blank";
    const actions = make("div", { className: "fam-actions" }, link);
    if (!exact || state.drawing === record.id) {
      const use = make("button", { type: "button", className: "fam-button", textContent: say(exact ? "bld_use_own" : "bld_use_drawing") });
      use.dataset.testid = `bld-use-${record.id}`;
      use.addEventListener("click", () => change({ drawing: exact ? "" : record.id }));
      actions.append(use);
    }
    return make("div", { className: "bld-match-one" }, make("p", { textContent: say(exact ? "bld_match_exact" : gathered ? "bld_match_gathered" : "bld_match_parts", { name: ja() ? record.name.ja : record.name.en }) }), make("p", { className: "fam-fine", textContent: housesText(record) }), actions);
  });
  $("bld-match").dataset.found = found.map((record) => record.id).join(",");
  $("bld-match").dataset.same = same.join(",");
  $("bld-match").replaceChildren(...(lines.length === 0 ? [make("p", { className: "fam-fine", textContent: say("bld_new") })] : lines));
  return names;
};

let token = 0;
let names = { en: "", ja: "" };
const refresh = async () => {
  token += 1;
  const mine = token;
  renderControls();
  const plain = (record: CrestRecord) => Number(record.variantKind === "base" || record.variantKind === "frame");
  const found = sameParts(MANIFEST, spec()).sort((a, b) => plain(b) - plain(a));
  const chosen = found.find((record) => record.id === state.drawing);
  if (!chosen) state.drawing = "";
  remember();
  const key = keyOf();
  const changed = key !== shownKey;
  const clusterId = spec().cluster?.id;
  const [unit, cluster, drawings] = await Promise.all([
    constructionOf(unitOf().id),
    clusterId ? constructionOf(clusterId) : undefined,
    Promise.all(found.map((one) => constructionOf(one.id))),
  ]);
  if (mine !== token) return;
  const save = $<HTMLButtonElement>("bld-download");
  if (changed) {
    const drawing = chosen ? drawings[found.indexOf(chosen)] : null;
    try {
      built = drawing ?? compose({ ...spec(), unit: bareUnit(unitOf(), unit!, TOOLS, state.motif), cluster: cluster ?? undefined }, TOOLS);
    } catch {
      // A cut can fail where several arcs meet. Keep the last drawing and let the reader change the cut.
      save.disabled = true;
      const match = $("bld-match");
      match.dataset.found = "";
      match.dataset.same = "";
      match.textContent = say("bld_cut_error");
      document.querySelector("main")!.dataset.ready = "true";
      return;
    }
    shownKey = key;
    host.set(built, { animate: moves() });
  }
  save.disabled = false;
  names = renderName(found, drawings.map((drawing) => sameDrawing(built!.shapes, drawing!.shapes)));
  document.querySelector("main")!.dataset.ready = "true";
};
let sayPlayer: () => void = () => undefined;
const render = () => {
  document.title = `Kamon Crests 家紋${language.lang === "ja" ? "：" : " — "}${say("bld_title")}`;
  sayAll();
  sayPlayer();
  colours?.refresh();
  void refresh();
};

const change = (choice: Partial<typeof state>) => {
  const { kind, ...rest } = choice;
  if (kind !== undefined) state.kind = kind;
  const before = designKey();
  Object.assign(state, rest);
  settle(Object.keys(rest)[0]);
  if (designKey() !== before) state.drawing = "";
  if (rest.motif !== undefined) state.kind = MOTIFS.find((one) => one.id === state.motif)!.kind;
  void refresh();
};

const download = (name: string, blob: Blob) => {
  const link = make("a", { href: URL.createObjectURL(blob), download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

const init = () => {
  document.querySelector("main")!.dataset.ready = "false";
  for (const name of TABS) $(`bld-tab-${name}`).addEventListener("click", () => {
    state.tab = name;
    renderControls();
    remember();
  });
  $("bld-embed-code").textContent = `<script type="module" src="${builderUrl}"></script>
<kamon-builder></kamon-builder>`;
  colours = mountColours({ container: $("bld-colours"), idPrefix: "bld-", say, onChange: paintColours });
  const again = wirePlayer({ host, ids: { restart: "bld-restart", back: "bld-back", toggle: "bld-toggle", forward: "bld-forward", scrub: "bld-scrub", speed: "bld-speed", caption: "bld-caption" }, say, lang: () => language.lang });
  sayPlayer = again;
  $("bld-draw").addEventListener("click", () => void (reduced.matches ? host.finish() : host.restart()));
  $("bld-finished").addEventListener("click", () => void host.finish());
  $("bld-animate").setAttribute("aria-pressed", String(animateOn));
  $("bld-animate").addEventListener("click", () => {
    animateOn = !animateOn;
    $("bld-animate").setAttribute("aria-pressed", String(animateOn));
    try {
      localStorage.setItem(ANIMATE_KEY, animateOn ? "on" : "off");
    } catch {
      // Not remembered, then; it still holds for this page.
    }
  });
  $("bld-download").addEventListener("click", () => {
    if (built === null || shownKey !== keyOf()) return;
    // A file for drawing programs: the colour on screen written in, not currentColor, and a printed size of 100 mm.
    const color = getComputedStyle($("bld-pic")).color || "#000000";
    const svg = paint(staticSvg(built), { title: `${names.en} / ${names.ja}`, color, ...(colours!.paper === "" ? {} : { background: colours!.paper }) }).replace("<svg ", '<svg width="100mm" height="100mm" ');
    download(`kamon-${[state.frame, state.motif, state.arrangement, state.count, state.mirror ? "mirrored" : "", state.angle, state.form === "solid" ? "" : state.form, state.drawing].filter(Boolean).join("-")}.svg`, new Blob([svg], { type: "image/svg+xml" }));
  });
  render();
};
init();
