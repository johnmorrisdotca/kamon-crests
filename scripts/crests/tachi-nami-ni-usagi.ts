import { SHINSEN_MONCHO } from "./books.ts";
import { tachiNamiNiUsagiBuild } from "./traced/tachi-nami-ni-usagi.ts";
import { defineCrest } from "./util.ts";

export const tachiNamiNiUsagi = defineCrest({
  id: "tachi-nami-ni-usagi",
  name: { en: "Rabbit in rising waves", ja: "立ち波に兎" },
  reading: "たちなみにうさぎ",
  romaji: "tachinami ni usagi",
  frame: "none",
  motifs: [{ motif: "rabbit", count: 1, arrangement: "single" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["立なみニうさぎ"],
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, first row, first column from the right: 立なみニうさぎ", ja: "左頁、一段目、右から一列目「立なみニうさぎ」" }, read: "2026-12-22", vectorised: true },
  measured: "Traced from the cell at 1.67 scan pixels to a unit, about 186 units each way. The ears spread about 101 units across the middle, with the rounded back between them and the face below. The face is made symmetric about its own axis, and the whiskers are mirrored from the clearer right side of the print. The waves are uneven, as printed: they rise on both sides, open at the top and close under the rabbit. The printed lines are kept as paper cuts and their wiggles are smoothed.",
  construction: {
    en: "Draw a ring of breaking waves, high at the sides and closed at the foot. Set the rabbit in the opening, facing forward with its rounded back behind it. Spread the ears to the sides and leave the eyes, muzzle and whiskers white.",
    ja: "砕ける波を円く描き、左右を高くして下で閉じます。その開きに、正面を向いた兎を置きます。丸い背を後ろに見せ、耳を左右へ広げ、目と口元とひげを白く残します。",
  },
  build: tachiNamiNiUsagiBuild,
});
