// Search keys leave the names in the catalogue and book untouched.
import { OLD_KANJI, STOP_WORDS } from "./data/search.data.js";

const oldKanji: Readonly<Record<string, string>> = OLD_KANJI;
const japanese = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]/u;
const stopWords = new Set(STOP_WORDS);

const kanaRows = [
  ["あいうえお", ""], ["かきくけこ", "k"], ["がぎぐげご", "g"], ["さしすせそ", "s"], ["ざじずぜぞ", "z"],
  ["たちつてと", "t"], ["だぢづでど", "d"], ["なにぬねの", "n"], ["はひふへほ", "h"], ["ばびぶべぼ", "b"],
  ["ぱぴぷぺぽ", "p"], ["まみむめも", "m"], ["や ゆ よ", "y"], ["らりるれろ", "r"], ["わ   を", "w"],
  ["ゃぃゅぇょ", "y"], ["ぁぃぅぇぉ", ""],
];
const kanaVowels = new Map<string, string>();
const kanaRomaji = new Map<string, string>();
for (const [row, consonant] of kanaRows) {
  [...row].forEach((kana, i) => {
    if (kana === " ") return;
    kanaVowels.set(kana, "あいうえお"[i]);
    kanaRomaji.set(kana, consonant + "aiueo"[i]);
  });
}
for (const [kana, latin] of Object.entries({ し: "shi", ち: "chi", つ: "tsu", ふ: "fu", じ: "ji", ぢ: "ji", づ: "zu", ん: "n", ゔ: "vu", を: "o" })) {
  kanaRomaji.set(kana, latin);
}
kanaVowels.set("ゔ", "う");

export const hiragana = (text: string): string => text.normalize("NFKC")
  .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60));

export const textWords = (text: string): string[] =>
  text.normalize("NFKC").toLowerCase().replace(/['’‘]/g, "").match(/[\p{L}\p{N}\p{M}ー]+/gu) ?? [];

const exactKey = (text: string): string => textWords(text).join("");
const japaneseKey = (text: string): string => {
  const kana = hiragana(text).replace(/\p{Script=Han}/gu, (one) => oldKanji[one] ?? one);
  return kana.replace(/(.)ー+/gu, (whole, before: string) => {
    const vowel = kanaVowels.get(before);
    return vowel === undefined ? whole : before + (vowel === "お" ? "う" : vowel);
  }).replace(/(.)お/gu, (whole, before: string) => kanaVowels.get(before) === "お" ? before + "う" : whole);
};

const latinKey = (text: string): string => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const readingKey = (text: string): string => latinKey(text)
  .replace(/(ou|oo|oh)(?=.)|(ou|oo)$/g, "o")
  .replace(/aa/g, "a").replace(/ii/g, "i").replace(/uu/g, "u").replace(/ee/g, "e")
  .replace(/(?:tch|cch)([aiuo])/g, (_, vowel: string) => "tt" + (vowel === "i" ? "" : "y") + vowel)
  .replace(/sh([auo])/g, "sy$1").replace(/ch([auo])/g, "ty$1").replace(/j([auo])/g, "zy$1")
  .replace(/shi/g, "si").replace(/chi/g, "ti").replace(/tsu/g, "tu").replace(/fu/g, "hu").replace(/ji/g, "zi");

const looseReading = (text: string): string => readingKey(text).replace(/ha/g, "wa");

export const romanizeKana = (text: string): string => {
  const kana = japaneseKey(text);
  let result = "";
  for (let i = 0; i < kana.length; i += 1) {
    const one = kana[i];
    const latin = kanaRomaji.get(one) ?? one;
    const next = kana[i + 1];
    if (one === "っ") {
      const after = kanaRomaji.get(next) ?? "";
      result += after.startsWith("ch") ? "t" : after.slice(0, 1);
    } else if (latin.endsWith("i") && /[ゃゅょ]/u.test(next ?? "")) {
      const onset = latin.slice(0, -1);
      result += onset + (["sh", "ch", "j"].includes(onset) ? "" : "y") + kanaRomaji.get(next)?.at(-1);
      i += 1;
    } else {
      result += latin;
    }
  }
  return result;
};

export const fold = (text: string): string => japaneseKey(latinKey(exactKey(text)));

const withoutSuffix = (text: string): string => text.replace(/(?:家紋|紋|かもん|もん)$/u, "");
const withoutParticle = (text: string): string => text.replace(/の/gu, "");
const romajiCore = (tokens: string[]): string => tokens.join("").replace(/(?:kamon|mon)$/u, "");
const singular = (word: string): string => word.replace(/([a-z]{2})ies$/u, "$1y")
  .replace(/(ch|sh|x|ss|zz)es$/u, "$1").replace(/([a-z]{2}[^s])s$/u, "$1");

export const searchText = (value: string) => {
  const words = textWords(value);
  const exact = words.join("");
  const folded = fold(value);
  const core = withoutSuffix(folded) || folded;
  const romanWords = words.filter((word) => word !== "no");
  const keywords = words.filter((word) => !stopWords.has(word));
  return {
    exact, core, bare: withoutParticle(core),
    tokens: (keywords.length > 0 ? keywords : words).map((word) => {
      const key = fold(word);
      return singular(withoutSuffix(key) || key);
    }),
    romaji: looseReading(romajiCore(words)),
    bareRomaji: looseReading(romajiCore(romanWords)),
    reading: readingKey(romajiCore(words)),
  };
};

export const searchField = (value: string, roman = false) => ({ ...searchText(value), roman });

export const textMatch = (field: ReturnType<typeof searchField>, ask: ReturnType<typeof searchText>): number => {
  if (ask.exact === "") return 0;
  if (field.exact === ask.exact) return 3;
  if (field.core === ask.core || (ask.bare !== "" && field.bare === ask.bare) ||
    (field.roman && ((ask.romaji !== "" && field.romaji === ask.romaji) ||
      (ask.bareRomaji !== "" && field.bareRomaji === ask.bareRomaji)))) return 2;
  if (japanese.test(ask.core)) return Number(ask.tokens.every((word) => {
    const bare = withoutParticle(word);
    return field.core.includes(word) || (bare !== "" && field.bare.includes(bare));
  }));
  if (stopWords.has(ask.exact)) return 0;
  if (field.tokens.length === ask.tokens.length && field.tokens.every((token, i) => token === ask.tokens[i])) return 2;
  if (field.roman && ask.reading.length >= 3 && field.reading.startsWith(ask.reading)) return 1;
  return Number(ask.tokens.every((word) => field.tokens.some((token) => token === word || (word.length >= 3 && token.startsWith(word)))));
};
