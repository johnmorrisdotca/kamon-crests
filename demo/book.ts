// The Book tab, with its own frame and filters. The demo owns the address and opens the shared crest card.
import { byId as $, make } from "./dom.js";
import { type DemoLanguage, type Say, WORDS } from "../scripts/demo-words.js";
import { PAGE_DATA } from "./page-data.js";
import { bookPath, crestPath, placeAt, root } from "./routes.js";
import type { BookCell } from "./site-data.js";
import { findBookCells } from "../src/search.js";

export const BOOK_PARAMS = ["family", "status", "q"];

type BookOptions = {
  language: { lang: DemoLanguage };
  say: Say;
  asked: URL | null;
  onOpen: (event: MouseEvent, id: string) => void;
  onChange: () => void;
};

export function mountBook({ language, say, asked, onOpen, onChange }: BookOptions) {
  const { cells, families, counts } = PAGE_DATA.book;
  const familyNames = new Map(families.map(({ ja, en }) => [ja, en ?? WORDS.en[`book_family_${ja}`]]));
  for (const cell of cells) cell.familyEn = familyNames.get(cell.family ?? "");
  const undrawn = cells.filter(({ status }) => status === "missing");
  const frames = Object.keys(counts.frames).map(Number);
  const pageKey = ({ frame, page }: { frame: number; page: string | undefined }) => `${frame}${page}`;
  const pages = new Set(Object.keys(counts.pages));
  const firstPage = [`${frames[0]}R`, `${frames[0]}L`].find((key) => pages.has(key));
  const statuses: readonly string[] = ["drawn", "missing", "held"];
  const incoming = asked?.searchParams ?? new URLSearchParams();
  const [, frameAsked, pageAsked] = /^(\d+)-([lr])$/.exec(asked === null ? "" : placeAt(asked).bookPage) ?? [];
  const askedFrame = Number(frameAsked);
  const askedFamily = incoming.get("family") ?? "";
  const askedStatus = incoming.get("status") ?? "";
  const state = {
    frame: frames.includes(askedFrame) ? askedFrame : frames[0],
    page: (pageAsked === "l" ? "L" : "R") as BookCell["page"],
    family: families.some(({ ja }) => ja === askedFamily) ? askedFamily : "",
    status: statuses.includes(askedStatus) ? askedStatus : "",
    query: (incoming.get("q") ?? "").slice(0, 80),
    anchor: asked?.hash.startsWith("#cell-") ? asked.hash : "",
  };

  const number = (value: number) => value.toLocaleString(language.lang);
  const ndl = (frame: number) => `https://dl.ndl.go.jp/pid/780550/1/${frame}`;
  const option = (value: string, text: string, lang = "") => make("option", { value, textContent: text, lang });
  const pageButtons = [...$("book-pages").querySelectorAll("button")];
  const frameButtons = new Map(frames.map((frame) => [
    frame, make("button", { type: "button", className: "fam-button", textContent: String(frame) }),
  ]));

  function setWords() {
    $<HTMLSelectElement>("book-family").replaceChildren(
      option("", say("book_all_families")),
      ...families.map(({ ja, en }) => {
        const english = en ?? WORDS.en[`book_family_${ja}`];
        return language.lang === "ja" || english === undefined ? option(ja, ja, "ja") : option(ja, english);
      }),
    );
    $<HTMLSelectElement>("book-status").replaceChildren(option("", say("cov_status_all")), ...statuses.map((status) => option(status, say(`book_status_${status}`))));
    $<HTMLSelectElement>("book-family").value = state.family;
    $<HTMLSelectElement>("book-status").value = state.status;
    for (const [frame, button] of frameButtons) button.setAttribute("aria-label", say("book_frame_n", { frame }));
  }

  function matchingCells() {
    return findBookCells(cells.filter((cell) =>
      (state.family === "" || cell.family === state.family) &&
      (state.status === "" || cell.status === state.status),
    ), state.query);
  }

  function selectPage(frame: number, preferredPage: BookCell["page"]) {
    state.frame = frame;
    state.page = pages.has(pageKey({ frame, page: preferredPage })) ? preferredPage : preferredPage === "R" ? "L" : "R";
  }

  function showFirstMatch(matches: BookCell[]) {
    if (matches.length > 0 && !matches.some((cell) => pageKey(cell) === pageKey(state))) {
      selectPage(matches[0].frame, matches[0].page);
    }
  }

  function writeUrl(query: URLSearchParams) {
    for (const [key, value] of [["family", state.family], ["status", state.status], ["q", state.query]]) {
      if (value !== "") query.set(key, value);
    }
  }

  function tile(cell: BookCell) {
    const { frame, page, row, col, label, ourId, name, reading, nameEn, status } = cell;
    const item = make("li", { className: "book-cell", id: `cell-${frame}-${page}-${row}-${col}` });
    Object.assign(item.dataset, { row, col, status });
    if (state.anchor === `#${item.id}`) {
      item.tabIndex = -1;
      item.setAttribute("aria-current", "location");
    }
    const picture = make("div", { className: "book-picture" });
    if (ourId === null) {
      picture.append(make("span", { className: "book-placeholder" }));
      picture.setAttribute("aria-hidden", "true");
    } else {
      const crest = document.createElement("kamon-crest");
      crest.setAttribute("crest", ourId);
      crest.setAttribute("loading", "eager");
      crest.setAttribute("size", "48");
      crest.setAttribute("aria-hidden", "true");
      const href = new URL(`${crestPath(ourId)}?lang=${language.lang}`, root());
      const title = language.lang === "ja" ? name ?? label : nameEn ?? name ?? label;
      const link = make("a", { className: "book-crest-link", href: href.href }, crest);
      link.addEventListener("click", (event) => onOpen(event, ourId));
      link.setAttribute("aria-label", say("book_open_crest", { name: title }));
      picture.append(link);
    }

    item.append(picture, make("strong", { className: "book-label", lang: "ja", textContent: label }));
    if (status !== "held") {
      item.append(make("span", { className: "book-name", lang: "ja", textContent: name ?? null }));
      item.append(make("span", { className: "book-reading", lang: "ja", textContent: reading ?? null }));
      if (language.lang === "en" && nameEn !== null) item.append(make("span", { className: "book-reading", textContent: nameEn ?? null }));
    }
    const place = say("book_place", { frame, page: say(`book_page_${page}`), row, col: say(`book_col_${col}`) });
    const source = make("a", { className: "book-cell-source", href: ndl(frame), target: "_blank", rel: "noopener", textContent: place });
    item.append(make("span", { className: "book-status", textContent: say(`book_status_${status}`) }), source);
    return item;
  }

  function render() {
    const matches = matchingCells();
    const view = matches.filter((cell) => pageKey(cell) === pageKey(state)).sort((a, b) => a.row - b.row || a.col - b.col);
    const foundFrames = new Set(matches.map((cell) => cell.frame));
    for (const [frame, button] of frameButtons) {
      button.setAttribute("aria-pressed", String(state.frame === frame));
      button.tabIndex = state.frame === frame ? 0 : -1;
      button.classList.toggle("book-frame-empty", !foundFrames.has(frame));
    }
    for (const button of pageButtons) {
      const { bookPage } = button.dataset;
      button.disabled = !pages.has(pageKey({ frame: state.frame, page: bookPage }));
      button.setAttribute("aria-pressed", String(bookPage === state.page));
    }
    const all = matches.length === cells.length;
    const summary = all ? counts.totals : matches.reduce((total, cell) => {
      total[cell.status] += 1;
      return total;
    }, { drawn: 0, missing: 0, held: 0 });
    $("book-totals").textContent = say("book_totals", {
      cells: number(matches.length), drawn: number(summary.drawn), missing: number(summary.missing),
      held: number(summary.held), shown: number(all ? counts.pages[pageKey(state)].cells : view.length),
    });
    $<HTMLAnchorElement>("book-source").href = ndl(state.frame);
    $("book-grid").replaceChildren(...view.map(tile));
    $("book-grid").hidden = view.length === 0;
    $("book-empty").hidden = view.length > 0;
    const strip = $("book-frames");
    const button = frameButtons.get(state.frame)!;
    if (button.offsetLeft < strip.scrollLeft) strip.scrollLeft = button.offsetLeft;
    else if (button.offsetLeft + button.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = button.offsetLeft + button.offsetWidth - strip.clientWidth + 4;
    }
  }

  function changeView() {
    state.anchor = "";
    onChange();
    render();
  }

  function changeFrame(frame: number) {
    const matching = matchingCells().filter((cell) => cell.frame === frame);
    const alternate = matching.some((cell) => cell.page === state.page) ? state.page : matching[0]?.page;
    selectPage(frame, alternate ?? state.page);
    changeView();
  }

  for (const [frame, button] of frameButtons) {
    button.addEventListener("click", () => changeFrame(frame));
    $("book-frames").append(button);
  }
  $("book-frames").addEventListener("keydown", (event) => {
    const current = frames.indexOf(state.frame);
    const next = {
      ArrowLeft: frames[Math.max(0, current - 1)],
      ArrowRight: frames[Math.min(frames.length - 1, current + 1)],
      Home: frames[0],
      End: frames.at(-1),
    }[event.key as "ArrowLeft" | "ArrowRight" | "Home" | "End"];
    if (next === undefined) return;
    event.preventDefault();
    changeFrame(next);
    frameButtons.get(next)!.focus();
  });
  for (const button of pageButtons) {
    button.addEventListener("click", () => {
      selectPage(state.frame, button.dataset.bookPage as BookCell["page"]);
      changeView();
    });
  }
  for (const [id, key, event] of [["book-search", "query", "input"], ["book-family", "family", "change"], ["book-status", "status", "change"]] as const) {
    $(id).addEventListener(event, (change) => {
      if ((change as InputEvent).isComposing) return;
      state[key] = $<HTMLInputElement | HTMLSelectElement>(id).value;
      const matches = matchingCells();
      if (key === "query" && state.query.trim() !== "" && matches.length > 0) selectPage(matches[0].frame, matches[0].page);
      else showFirstMatch(matches);
      changeView();
    });
  }

  $<HTMLInputElement>("book-search").value = state.query;
  selectPage(state.frame, state.page);
  if (!frames.includes(askedFrame)) showFirstMatch(matchingCells());
  return {
    writeUrl,
    showUndrawn(text: string) {
      const query = text.trim();
      const matches = /[\p{L}\p{N}]/u.test(query) ? findBookCells(undrawn, query) : [];
      $("search-book").hidden = matches.length === 0;
      const wanted = new URLSearchParams({ status: "missing", q: query, lang: language.lang });
      const names = matches.slice(0, 8).map((cell) => {
        const { frame, page, row, col, reading, name, label } = cell;
        const href = new URL(`${bookPath({ frame, page })}?${wanted}`, root());
        href.hash = `cell-${frame}-${page}-${row}-${col}`;
        return make("li", {}, make("a", { href: href.href, lang: "ja", textContent: name ?? label }), ...(reading ? [make("small", { lang: "ja", textContent: reading ?? null })] : []));
      });
      $("search-book-results").replaceChildren(...names);
      const more = $<HTMLAnchorElement>("search-book-more");
      more.hidden = matches.length <= names.length;
      more.href = new URL(`book/?${wanted}`, root()).href;
      more.textContent = say("search_book_more", { n: number(matches.length) });
      return matches.length > 0;
    },
    get path() { return pageKey(state) === firstPage ? "book/" : bookPath(state); },
    get hash() { return state.anchor; },
    show() {
      setWords();
      render();
    },
    focusCell() {
      const cell = state.anchor === "" ? null : document.getElementById(state.anchor.slice(1));
      if (cell !== null) {
        cell.scrollIntoView({ block: "nearest" });
        cell.focus({ preventScroll: true });
      }
    },
  };
}
