// Fixed examples written the way a reader might ask for the crest.
import { describe, expect, it } from "vitest";

import { MANIFEST, manifest } from "./manifest";
import { facets, findBookCells, findCrests, searchKamon } from "./search";
import bookIndex from "../docs/coverage/book-1892.json";
import bookStates from "../docs/coverage/book-1892-states.json";

const queries = [
  ["三つ葉葵", "mitsuba-aoi"],
  ["三つ葉葵紋", "mitsuba-aoi"],
  ["みつばあおい", "mitsuba-aoi"],
  ["ミツバアオイモン", "mitsuba-aoi"],
  ["三ッあふひ", "mitsuba-aoi"],
  ["丸に三つ葉葵", "maru-ni-mitsuba-aoi"],
  ["マルニミツバアオイ", "maru-ni-mitsuba-aoi"],
  ["丸に三ッともゑ", "maru-ni-hidari-mitsu-tomoe"],
  ["輪に三つ葉葵", "maru-ni-mitsuba-aoi"],
  ["丸に3つ葵", "maru-ni-mitsuba-aoi"],
  ["丸に三枚の葵", "maru-ni-mitsuba-aoi"],
  ["徳川", "mitsuba-aoi"],
  ["真田", "musubi-karigane"],
  ["武田菱", "takeda-bishi"],
  ["桔梗", "kikyo"],
  ["ききょう", "kikyo"],
  ["キキョー", "kikyo"],
  ["ｷｷｮｰ", "kikyo"],
  ["桔梗紋", "kikyo"],
  ["左萬字", "hidari-manji"],
  ["左万字", "hidari-manji"],
  ["立ち澤瀉紋", "omodaka"],
  ["澤瀉", "omodaka"],
  ["沢瀉", "omodaka"],
  ["上羽てふ", "agehacho"],
  ["揚羽蝶紋", "agehacho"],
  ["五三ノ桐紋", "gosan-no-kiri"],
  ["ごさんきり", "gosan-no-kiri"],
  ["丸に五三の桐", "maru-ni-gosan-no-kiri"],
  ["五七桐", "goshichi-no-kiri"],
  ["笹龍胆", "sasa-rindo"],
  ["二日月三つ星", "futsuka-zuki-mitsu-boshi"],
  ["九曜", "kuyo"],
  ["六文銭", "roku-mon-sen"],
  ["蛇ノ目紋", "janome"],
  ["ジャメ", "janome"],
  ["藤", "sagari-fuji"],
  ["フジ", "sagari-fuji"],
  ["藤ノ丸", "fuji-no-maru"],
  ["蜻蛉", "tonbo"],
  ["Tokugawa", "mitsuba-aoi"],
  ["TOKUGAWA CREST", "mitsuba-aoi"],
  ["Hollyhock", "mitsuba-aoi"],
  ["Three hollyhock leaves", "mitsuba-aoi"],
  ["three hollyhock leaves in a ring", "maru-ni-mitsuba-aoi"],
  ["3 hollyhock leaves in a ring", "maru-ni-mitsuba-aoi"],
  ["ringed three hollyhock leaves", "maru-ni-mitsuba-aoi"],
  ["3 hollyhock leaves inside a circle", "maru-ni-mitsuba-aoi"],
  ["Three hollyhock leaves in a circle", "maru-ni-mitsuba-aoi"],
  ["butterfly", "agehacho"],
  ["a butterfly", "agehacho"],
  ["Butterflies", "agehacho"],
  ["swallowtail butterfly", "agehacho"],
  ["paulownia", "gosan-no-kiri"],
  ["Paulownia, three-five-three", "gosan-no-kiri"],
  ["Hanging wisteria", "sagari-fuji"],
  ["wisteria", "sagari-fuji"],
  ["Wisteria wreath", "fuji-no-maru"],
  ["Takeda lozenges", "takeda-bishi"],
  ["six coins", "roku-mon-sen"],
  ["6 coins", "roku-mon-sen"],
  ["Imperial Seal of Japan", "juroku-yae-giku"],
  ["Three tomoe in a ring", "maru-ni-hidari-mitsu-tomoe"],
  ["Standing water plantain", "omodaka"],
  ["arrowhead", "omodaka"],
  ["second-day crescent and three stars", "futsuka-zuki-mitsu-boshi"],
  ["Crescent and star", "tsuki-hoshi"],
  ["bellflower", "kikyo"],
  ["balloon flower", "kikyo"],
  ["Nine luminaries", "kuyo"],
  ["dragonfly", "tonbo"],
  ["mitsuba-aoi", "mitsuba-aoi"],
  ["mitsuba aoi mon", "mitsuba-aoi"],
  ["mituba aoi", "mitsuba-aoi"],
  ["kikyō", "kikyo"],
  ["kikyou", "kikyo"],
  ["kikyoo", "kikyo"],
  ["kikyo", "kikyo"],
  ["KIKKŌ", "kikko"],
  ["kikkou", "kikko"],
  ["kikkoo", "kikko"],
  ["agehachō", "agehacho"],
  ["agewatyoo", "agehacho"],
  ["gosan-no-kiri", "gosan-no-kiri"],
  ["gosankiri", "gosan-no-kiri"],
  ["Marunigosan-kiri", "maru-ni-gosan-no-kiri"],
  ["marunigosannokiri", "maru-ni-gosan-no-kiri"],
  ["goshichi no kiri", "goshichi-no-kiri"],
  ["gositi kiri", "goshichi-no-kiri"],
  ["kiku-mon", "juroku-yae-giku"],
  ["Jūroku yae omote-giku", "juroku-yae-giku"],
  ["kuyou", "kuyo"],
  ["Takeda-bishi", "takeda-bishi"],
  ["futsukazuki mitsuboshi", "futsuka-zuki-mitsu-boshi"],
  ["maru ni hidari mitsudomoe", "maru-ni-hidari-mitsu-tomoe"],
  ["hidari mitudomoe", "hidari-mitsu-tomoe"],
  ["rokumonsen", "roku-mon-sen"],
  ["janome", "janome"],
  ["toni", null],
  ["the", null],
  ["three crescents", null],
  ["3 crescent moons", null],
  ["三つの三日月", null],
] as const;

describe("catalogue relevance", () => {
  it.each(queries)("ranks %s with %s first", (text, expected) => {
    const found = findCrests({ text });
    if (expected === null) expect(found).toEqual([]);
    else expect(found[0]?.id).toBe(expected);
  });

  it("keeps a broad family term focused on relevant motifs", () => {
    for (const motif of ["butterfly", "paulownia"]) {
      const results = findCrests({ text: motif });
      expect(results.length).toBeGreaterThan(1);
      expect(results.every(({ name, motifs }) => name.en.toLowerCase().includes(motif) || motifs.some((use) => use.motif === motif))).toBe(true);
    }
  });

  it("combines first kana, relevance and explicit filters while retaining the written names", () => {
    const found = findCrests({ text: "hollyhock", initialKana: "マ", ring: true });
    expect(found[0]?.id).toBe("maru-ni-mitsuba-aoi");
    expect(found.every(({ name }) => name.reading.startsWith("ま"))).toBe(true);
    expect(findCrests({ text: "左萬字" })[0]?.name.ja).toBe("左万字");
    expect(findCrests({ text: "hollyhock", sort: "steps" }).map(({ stats }) => stats.steps)).toEqual(
      findCrests({ text: "hollyhock" }).map(({ stats }) => stats.steps).sort((a, b) => a - b),
    );
  });

  it("counts only the matching motif rows in facets and in descriptions", () => {
    const compound = manifest("futsuka-zuki-mitsu-boshi")!;
    expect(findCrests({ motif: "crescent", count: 3 })).toEqual([]);
    expect(findCrests({ text: "three stars" })).toContain(compound);
    expect(findCrests({ text: "three stars", motif: "crescent" })).toEqual([]);
    for (const query of [{ count: 3 }, { text: "three stars" }]) {
      const counts = facets([compound], query);
      expect(counts.motifs).toEqual({ star: 1 });
      expect(counts.counts).toEqual({ 3: 1 });
    }
    const query = { motif: "tomoe", count: 3, turn: "left" } as const;
    expect(facets(MANIFEST, query).turns).toEqual({ left: findCrests(query).length });
  });
});

const statuses = bookStates.cells as Record<string, { status: string }>;
const missing = bookIndex.filter(({ frame, page, row, col }) => statuses[`${frame}-${page}-${row}-${col}`].status === "missing");

describe("undrawn book cells", () => {
  it.each(["三つ割り陰合わせ丁子", "三ッワリ陰合丁子", "ミツワリカゲアワセチョウジ", "mitsuwari kage awase chōji", "mituwari kage awase tyouji"])("ranks frame 12 R3C4 first for %s", (text) => {
    expect(findBookCells(missing, text)[0]).toMatchObject({ frame: 12, page: "R", row: 3, col: 4 });
  });

  it("keeps the input order for empty text and ranks a cell's own name over a family match", () => {
    const cells = [{ label: "Label", familyEn: "Ginkgo" }, { label: "銀杏鶴", nameEn: "Ginkgo" }];
    expect(findBookCells(cells, "")).toEqual(cells);
    expect(findBookCells(cells, "ginkgo")).toEqual([...cells].reverse());
    expect(findBookCells(cells, "zzzz")).toEqual([]);
  });
});

const groupedQueries = [
  ["葵", "motifs", "aoi"],
  ["アオイ", "motifs", "aoi"],
  ["aoi", "motifs", "aoi"],
  ["paulownia", "motifs", "kiri"],
  ["butterfly", "motifs", "cho"],
  ["澤瀉", "motifs", "omodaka"],
  ["丸に三つ葉葵", "crests", "maru-ni-mitsuba-aoi"],
  ["three hollyhock leaves in a ring", "crests", "maru-ni-mitsuba-aoi"],
  ["キキョー紋", "crests", "kikyo"],
  ["maru ni mitsu ya", "crests", "maru-ni-mitsu-ya"],
  ["葵の葉", "parts", "hollyhock"],
  ["Florets", "parts", "floret"],
  ["小花", "parts", "floret"],
  ["shouka", "parts", "floret"],
  ["紐", "parts", "cord-band"],
  ["徳川", "samurai", "tokugawa"],
  ["トクガワ", "samurai", "tokugawa"],
  ["Tokugawa", "samurai", "tokugawa"],
  ["Oda Nobunaga", "samurai", "oda-nobunaga"],
  ["Uesugi Kenshin", "samurai", "uesugi-kenshin"],
  ["北条氏康", "samurai", "hojo-ujiyasu"],
  ["houjou ujiyasu", "samurai", "hojo-ujiyasu"],
  ["いえやす", "samurai", "tokugawa-ieyasu"],
  ["丸に", "frames", "ring-frame"],
  ["maru ni", "frames", "ring-frame"],
  ["crossed", "frames", "crossed"],
  ["三つ盛り", "frames", "mitsumori"],
  ["ミツモリ", "frames", "mitsumori"],
  ["three clustered", "frames", "mitsumori"],
  ["三つ割り陰合わせ丁子", "book", "12-R-3-4"],
  ["三ッワリ陰合丁子", "book", "12-R-3-4"],
  ["mitsuwari kage awase chōji", "book", "12-R-3-4"],
  ["12r3c4", "book", "12-R-3-4"],
  ["frame 12", "book", "12-R"],
  ["frame 12 right", "book", "12-R"],
  ["12コマ目", "book", "12-R"],
  ["12R", "book", "12-R"],
  ["Variants", "variants", "maru-ni-mitsuba-aoi"],
  ["紋帳にない紋", "variants", "maru-ni-mitsuba-aoi"],
  ["はじめに", "docs", "getting-started"],
  ["Parts and search", "docs", "parts-and-search"],
  ["Compass and ruler", "docs", "how-crests-are-constructed"],
  ["家紋の読み込み", "docs", "loading-crests"],
  ["うまくいかないとき", "docs", "troubleshooting"],
] as const;

describe("grouped search relevance", () => {
  it.each(groupedQueries)("ranks %s with %s / %s first", async (text, kind, id) => {
    const [first] = await searchKamon(text);
    expect(first?.kind).toBe(kind);
    expect(first?.items[0]?.id).toBe(id);
  });

  it.each(["", "!? ", "the", "tonitoni", "three crescents", "三つの三日月"])("omits empty groups for %s", async (text) => {
    expect(await searchKamon(text)).toEqual([]);
  });

  it("ranks the best group first and retains full counts alongside shorter previews", async () => {
    const groups = await searchKamon("葵", 1);
    expect(groups.map(({ kind }) => kind)).toEqual(["motifs", "parts", "crests", "variants", "book"]);
    expect(groups.every(({ count, items }) => count > 0 && items.length === 1)).toBe(true);
    const crestCount = findCrests({ text: "葵" }).length;
    expect(groups.find(({ kind }) => kind === "crests")).toMatchObject({ count: crestCount, items: [{ id: "mitsuba-aoi" }] });
    expect(await searchKamon("葵", 0)).toEqual(groups.map((group) => ({ ...group, items: [] })));
  });

  it("provides a family, part, frame and variant for a crest description", async () => {
    const groups = await searchKamon("three hollyhock leaves in a ring");
    const targetOf = (kind: (typeof groups)[number]["kind"]) => groups.find((group) => group.kind === kind)?.items[0]?.target;
    expect(targetOf("crests")).toEqual({ kind: "crest", crestId: "maru-ni-mitsuba-aoi" });
    expect(targetOf("variants")).toEqual(targetOf("crests"));
    expect(targetOf("motifs")).toEqual({ kind: "catalogue", filter: { motifFamily: "aoi" } });
    expect(targetOf("parts")).toEqual({ kind: "catalogue", filter: { motif: "hollyhock" } });
    expect(targetOf("frames")).toEqual({ kind: "catalogue", filter: { ring: true } });
  });

  it("links the book, Samurai, specific frames and guides to their source items", async () => {
    const firstTarget = async (text: string) => (await searchKamon(text))[0]?.items[0]?.target;
    expect(await firstTarget("Frame 12")).toEqual({ kind: "book-page", frame: 12, page: "R" });
    for (const place of ["21-R-4-3", "21 R 4 c3", "21 R r4 c3"]) {
      expect(await firstTarget(place), place).toMatchObject({ kind: "book-cell", frame: 21, page: "R", row: 4, col: 3 });
    }
    expect(await firstTarget("mitsuwari kage awase chōji")).toEqual({ kind: "book-cell", frame: 12, page: "R", row: 3, col: 4, status: "missing", crestId: null });
    expect(await firstTarget("Uesugi Kenshin")).toEqual({ kind: "person", personId: "uesugi-kenshin", crestIds: [] });
    expect(await firstTarget("徳川")).toEqual({ kind: "clan", house: "徳川", personIds: ["tokugawa-ieyasu"] });
    expect(await firstTarget("Loading crests")).toEqual({ kind: "guide", guideId: "loading-crests" });
    expect(await firstTarget("Florets")).toMatchObject({ kind: "construction-part", partId: "floret", crestIds: expect.arrayContaining(["sagari-fuji"]) });
    const frames = (await searchKamon("Thread ring")).find(({ kind }) => kind === "frames");
    expect(frames?.items[0]?.target).toEqual({ kind: "catalogue", filter: { frame: "ring-thread" } });
  });
});
