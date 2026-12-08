import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { coverageFrom } from "../scripts/coverage-data.mjs";
import { RECORDS } from "./data/records.data.ts";
import { MOTIFS } from "./parts.ts";

// Remove a family or a tier-1 crest when it is drawn. Neither list may grow.
const EMPTY_BOOK_FAMILIES = [
  "ひらがな", "兜", "大根", "富士", "棕櫚", "槍", "浮線綾", "海老", "烏帽子", "燕",
  "竹", "芭蕉", "茄子", "軍配", "鳩", "鳳凰", "鵯", "鷹", "龍",
];
const MISSING_TIER_ONE = [
  "一つ引両", "一つ柊", "一つ河骨", "丁子", "三つ剣", "三つ足烏", "三本杉", "三階松", "上文字", "上杉笹",
  "丸に一の字", "丸に一文字", "丸に卍", "丸に吉の字", "丸に大の字", "亀", "亀甲", "五本骨扇に月丸", "傘", "兎",
  "割り大根", "十六菊", "卍", "吉の字", "唐団扇", "唐花菱", "団扇", "大文字", "大根", "富士",
  "対い蝶", "対い鶴", "山", "山文字", "島津十文字", "左卍", "平角", "張り弓", "手杵", "折敷に三文字",
  "抱き杏葉", "抱き稲", "新田一つ引両", "日足", "星", "月", "朝顔", "杏葉", "杜若", "松皮菱",
  "板屋貝", "梅", "檜扇", "水仙", "沢瀉", "法螺貝", "波", "海老", "熨斗", "牡丹",
  "獅子", "琴柱", "瓢箪", "百足", "稲の丸", "稲妻", "竜の丸", "竹", "竹に雀", "笠",
  "笹", "筋違", "筍", "粟", "糸巻", "繋ぎ馬", "芦", "花角", "菖蒲", "蕪",
  "虎杖", "蛤", "蝙蝠", "蟹", "足利二つ引両", "軍配団扇", "違い剣", "違い杵", "鈴", "鉞",
  "鍬形", "鍵", "隅立て四つ目", "雀", "雪", "雲", "霞", "額", "鳩", "鳳凰", "鹿角",
];

describe("coverage ratchets", () => {
  const coverage = coverageFrom(RECORDS, MOTIFS);
  const markdown = readFileSync(new URL("../docs/coverage.md", import.meta.url), "utf8");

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
