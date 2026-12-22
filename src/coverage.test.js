import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { coverageFrom, match, matchesJson } from "../scripts/coverage-data.mjs";
import { MANIFEST } from "./manifest.ts";
import { MOTIFS } from "./parts.ts";

// List a crest ID here only when it is meant to cover multiple book names.
const ALLOWED_SHARED_IDS = [];

// Remove a family or a tier-1 crest when it is drawn. Neither list may grow.
const EMPTY_BOOK_FAMILIES = [];
const MISSING_TIER_ONE = [
  "一つ引両", "丁子", "三つ剣", "三つ足烏", "上文字", "丸に一文字", "丸に吉の字", "丸に大の字", "亀", "五本骨扇に月丸", "傘", "兎",
  "十六菊", "吉の字", "唐団扇", "唐花菱", "大文字", "大根", "対い蝶", "対い鶴", "山", "島津十文字", "張り弓", "手杵",
  "折敷に三文字", "抱き杏葉", "抱き稲", "新田一つ引両", "日足", "星", "月", "朝顔", "杏葉", "杜若", "梅", "檜扇",
  "水仙", "沢瀉", "法螺貝", "波", "海老", "熨斗", "牡丹", "獅子", "琴柱", "百足", "稲妻", "竹",
  "竹に雀", "笹", "筋違", "筍", "粟", "繋ぎ馬", "芦", "花角", "菖蒲", "蕪", "虎杖", "蛤",
  "蝙蝠", "蟹", "足利二つ引両", "違い剣", "違い杵", "鈴", "隅立て四つ目", "雀", "雪", "霞", "鳩", "鹿角",
];

describe("coverage ratchets", () => {
  const coverage = coverageFrom(MANIFEST, MOTIFS);
  const markdown = readFileSync(new URL("../docs/coverage.md", import.meta.url), "utf8");

  it("maps book names in order to published crests and agrees with the Coverage page", () => {
    const read = (name) => JSON.parse(readFileSync(new URL(`../docs/coverage/${name}.json`, import.meta.url), "utf8"));
    const rows = read("matches");
    expect(rows.map(({ ja, reading }) => ({ ja, reading }))).toEqual(read("kamon").map(({ ja, reading }) => ({ ja, reading })));

    const published = new Set(MANIFEST.map(({ id }) => id));
    const drawn = rows.filter((row) => row.match !== null);
    const byId = Map.groupBy(drawn, (row) => row.match.id);
    expect([...byId.keys()].filter((id) => !published.has(id))).toEqual([]);
    expect([...byId].filter(([, names]) => names.length > 1).map(([id]) => id).sort()).toEqual(ALLOWED_SHARED_IDS);
    expect(drawn.length).toBe(coverage.bookTotal.have);
    expect(rows.length).toBe(coverage.bookTotal.total);
  });

  it("keeps the list of 1892 book families with no drawing from growing", () => {
    expect(coverage.emptyBookFamilies).toEqual(EMPTY_BOOK_FAMILIES);
    expect(markdown).toContain(`- Families of the 1892 book with nothing drawn: ${EMPTY_BOOK_FAMILIES.length} · `);
  });

  it("keeps the list of missing tier-1 crests from growing", () => {
    const missing = coverage.entries.filter(({ have, tier }) => have === null && tier === 1).map(({ ja }) => ja).sort();
    expect(missing).toEqual(MISSING_TIER_ONE);
    expect(markdown).toContain(`- Missing tier 1: ${MISSING_TIER_ONE.length} · `);
  });
});

describe("coverage match reasons", () => {
  const record = {
    ...MANIFEST[0],
    name: { ...MANIFEST[0].name, ja: "左三つ巴", reading: "ひだりのみつどもえ" },
    aliases: ["渦の紋"],
  };

  it.each([
    ["name", "exact", "左三巴", "ほかのよみ"],
    ["name", "loose", "三つ巴", "ほかのよみ"],
    ["alias", "exact", "渦の紋", "ほかのよみ"],
    ["alias", "loose", "渦紋", "ほかのよみ"],
    ["reading", "exact", "ほかの名", "ひだりのみつどもえ"],
    ["reading", "loose", "ほかの名", "ひだりみつどもえ"],
  ])("records a %s %s match", (by, quality, ja, reading) => {
    const entries = match([{ ja, reading }], [record], MOTIFS);
    expect(JSON.parse(matchesJson(entries))).toEqual([
      { ja, reading, match: { id: record.id, by, quality } },
    ]);
  });
});
