// The public-domain period crest books the organic crests are vectorised from, as the National Diet Library holds them.
import type { BookSource } from "./types.ts";

/** 伊呂波分新撰紋帳, edited by 井上勝五郎, published by 薫志堂, Tokyo, 1892 (明治25年). NDL marks it 保護期間満了 (public domain). */
export const SHINSEN_MONCHO: Omit<BookSource, "frame" | "place" | "read"> = {
  title: "伊呂波分新撰紋帳",
  titleEn: "Iroha-wake shinsen monchō (a new crest book in syllabary order), ed. Inoue Katsugorō, Kunshidō, 1892",
  year: 1892,
  url: "https://dl.ndl.go.jp/pid/780550",
};

/** 明治新撰伊呂波分紋帳大全, edited by 新井藤治郎, published by 風祥堂, Tokyo, February 1891 (明治24年2月). NDL marks it 保護期間満了 (public domain). For a crest the 1892 book has no cell for. */
export const MEIJI_MONCHO: Omit<BookSource, "frame" | "place" | "read"> = {
  title: "明治新撰伊呂波分紋帳大全",
  titleEn: "Meiji shinsen Iroha-wake monchō taizen (a complete new Meiji crest book in syllabary order), ed. Arai Tōjirō, Fūshōdō, 1891",
  year: 1891,
  url: "https://dl.ndl.go.jp/pid/780551",
};

/** The day the pages were read. */
export const READ = "2026-11-24";
