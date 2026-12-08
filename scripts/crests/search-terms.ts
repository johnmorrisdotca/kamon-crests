// Search vocabulary. The old character forms are from the Agency for Cultural Affairs' table:
// https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/sisaku/enkaku/pdf/12_big_05.pdf#page=19
export const OLD_KANJI = { 萬: "万", 澤: "沢", 變: "変", 會: "会", 國: "国", 雙: "双", 櫻: "桜", 龍: "竜", 龜: "亀", 劍: "剣" };

export const COUNT_WORDS = [
  ["one", "一つ", "ひとつ"], ["two", "二つ", "ふたつ"], ["three", "三つ", "みっつ", "みつ"],
  ["four", "四つ", "よっつ", "よつ"], ["five", "五つ", "いつつ"], ["six", "六つ", "むっつ", "むつ"],
  ["seven", "七つ", "ななつ"], ["eight", "八つ", "やっつ", "やつ"], ["nine", "九つ", "ここのつ"],
  ["ten", "十", "とお"], ["eleven", "十一"], ["twelve", "十二"], ["thirteen", "十三"], ["fourteen", "十四"],
  ["fifteen", "十五"], ["sixteen", "十六"],
];

export const RING_WORDS = {
  en: ["in a ring", "in a circle", "inside a ring", "inside a circle", "ringed", "ring"],
  ja: ["丸に", "まるに", "輪の中に", "丸の中に", "輪に"],
  romaji: ["maru ni", "maruni"],
};

export const FAMILY_SEARCH_TERMS = {
  ryu: { en: ["ryu", "ryū", "ryuu", "ryo", "ryō", "ryou", "tatsu", "dragon"], ja: ["竜", "龍", "りゅう", "りょう", "たつ"] },
};

export const MOTIF_SEARCH_TERMS = {
  hollyhock: { en: ["hollyhock leaf", "hollyhock leaves"], ja: "葵の葉" },
  "sword-leaf": { en: ["arrowhead"], ja: "沢瀉" },
};

// The named cluster in the 1892 book's plum (frame 24), arabesque flower (18) and lozenge (43) entries.
export const NAMED_ARRANGEMENTS = [
  { id: "mitsumori", en: "Three clustered", ja: "三つ盛り", reading: "みつもり", romaji: "mitsumori" },
];

// From the bilingual construction notes (for example, 五三桐 and 藤の丸).
// Reading: https://www.env.go.jp/nature/intro/2outline/manual/10hp_shokubutsu.pdf#page=93
export const DESCRIBED_PARTS = [
  { id: "floret", en: "Floret", ja: "小花", reading: "しょうか", romaji: "shōka" },
];

// Common English words that carry no search on their own.
export const STOP_WORDS = ["a", "an", "the", "of", "in", "and", "with", "crest"];
