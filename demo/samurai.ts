// The Samurai tab uses its own cards and the same crest dialog as the catalogue.
import { byId as $, make } from "./dom.js";
import type { KamonCrestElement } from "../src/element.js";
import type { Say } from "../scripts/demo-words.js";
import { MANIFEST, manifest } from "../src/manifest.js";

type Names = { en: string; ja: string };
type Wanted = Names & { link: string };
type Samurai = Names & { id: string; reading: string; years: string; house: Names; line: Names; source: string; crests: string[]; wanted: Wanted[] };
type SamuraiOptions = {
  say: Say;
  ja: () => boolean;
  onOpen: (event: MouseEvent, id: string) => void;
  preview: (link: HTMLAnchorElement, picture: KamonCrestElement) => void;
};

export function mountSamurai({ say, ja, onOpen, preview }: SamuraiOptions) {
  const people: Samurai[] = JSON.parse($("samurai-data").textContent!);

  const crestTile = (id: string) => {
    const record = manifest(id)!;
    const name = ja() ? record.name.ja : record.name.en;
    const picture = document.createElement("kamon-crest");
    picture.setAttribute("crest", id);
    picture.setAttribute("size", "88");
    picture.setAttribute("loading", "eager");
    const label = make("span", { className: "label" }, make("span", { className: "name", textContent: name }));
    const address = new URLSearchParams({ tab: "samurai", open: id, lang: ja() ? "ja" : "en" });
    const link = make("a", { className: "tile sam-crest", href: `?${address}`, title: say("sam_open") },
      make("span", { className: "pic" }, picture), label);
    link.dataset.testid = `sam-crest-${id}`;
    link.addEventListener("click", (event) => onOpen(event, id));
    if (record.redrawing !== true) preview(link, picture);
    return link;
  };

  const wantedTile = (want: Wanted) => {
    const picture = make("span", { className: "pic" }, make("span", { className: "ghost" }));
    const label = make("span", { className: "label" },
      make("span", { className: "name", textContent: ja() ? want.ja : `${want.en} · ${want.ja}` }),
      make("small", { className: "sam-take", textContent: say("sam_take") }));
    const link = make("a", { className: "tile sam-crest sam-wanted", href: want.link, title: say("sam_take") }, picture, label);
    link.dataset.testid = "sam-wanted";
    return link;
  };

  const card = (one: Samurai, crests: string[], wanted: Wanted[]) => {
    const name = make("h3", {},
      make("span", { textContent: ja() ? one.ja : one.en }),
      make("small", { textContent: ja() ? `${one.reading} · ${one.en}` : `${one.ja} · ${one.reading}` }));
    const facts = make("p", { className: "sam-facts", textContent: `${one.years} · ${say("sam_house", { house: ja() ? one.house.ja : one.house.en })}` });
    const line = make("p", { className: "sam-line", textContent: ja() ? one.line.ja : one.line.en });
    const tiles = make("div", { className: "sam-crests" }, ...crests.map(crestTile), ...wanted.map(wantedTile));
    const source = make("a", { className: "sam-source", href: one.source, textContent: say("sam_source"), rel: "noopener" });
    const node = make("li", { className: "sam-card", id: `sam-${one.id}`, tabIndex: -1 }, name, facts, tiles, line, source);
    node.dataset.testid = `sam-${one.id}`;
    return node;
  };

  const foldName = (text: string) => text.normalize("NFKC")
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return {
    ids: new Set(people.flatMap(({ crests }) => crests)),
    surnameCrests(text: string) {
      const name = foldName(text.trim());
      return name === "" ? [] : MANIFEST.filter(({ families }) => families.some(({ en, ja, reading }) =>
        [en, en.split(" (", 1)[0], ja, reading ?? ""].some((spelling) => foldName(spelling) === name))).map(({ id }) => id);
    },
    named(text: string) {
      const words = foldName(text.trim()).split(/[\s-]+/).filter(Boolean);
      if (words.length === 0) return [];
      return people.filter(({ id, ja, en, reading, house }) => {
        const names = foldName(`${id} ${ja} ${en} ${reading} ${house.ja} ${house.en}`);
        return words.every((word) => names.includes(word));
      });
    },
    render(found: ReadonlySet<string>, named: Samurai[], showWanted: boolean, surnameCrests: string[]) {
      const surnameTiles = surnameCrests.filter((id) => found.has(id) && !named.some((one) => one.crests.includes(id))).map(crestTile);
      $("samurai-surname").hidden = surnameTiles.length === 0;
      $("samurai-surname-crests").replaceChildren(...surnameTiles);
      const selected = named.length > 0 ? named : surnameCrests.length > 0 ? [] : people;
      const cards = selected.flatMap((one) => {
        const crests = one.crests.filter((id) => found.has(id));
        const wanted = showWanted ? one.wanted : [];
        return crests.length > 0 || wanted.length > 0 ? [card(one, crests, wanted)] : [];
      });
      $("samurai-list").replaceChildren(...cards);
      return cards.length > 0 || surnameTiles.length > 0;
    },
  };
}
