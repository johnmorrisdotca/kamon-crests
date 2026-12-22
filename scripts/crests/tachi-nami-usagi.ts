import { SHINSEN_MONCHO } from "./books.ts";
import { tachiNamiUsagiBuild } from "./traced/tachi-nami-usagi.ts";
import { defineCrest } from "./util.ts";

export const tachiNamiUsagi = defineCrest({
  id: "tachi-nami-usagi",
  name: { en: "Rabbit on rising waves", ja: "立ち波兎" },
  reading: "たちなみうさぎ",
  romaji: "tachinami usagi",
  frame: "none",
  motifs: [{ motif: "rabbit", count: 1, arrangement: "single" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["立ち浪うさぎ"],
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, first row, first column from the right: 立ち浪うさぎ", ja: "左頁、一段目、右から一列目「立ち浪うさぎ」" }, read: "2026-12-22", vectorised: true },
  measured: "The pointed back and spread ears fill the middle of the cell. The ear tips span about half the width and the head sits below the centre. The waves rise higher on the left and right and pass in front of the rabbit below. The surviving printed wave lines were made into near-even paper cuts and the overlaps were separated with a hairline.",
  construction: {
    en: "Draw the ring of breaking waves with the two lower waves in front. Behind them set the rabbit with a pointed back, ears spread to the sides, and its muzzle and whiskers facing forward.",
    ja: "砕ける波を円く描き、下の二つの波を手前に置きます。その奥に背のとがった兎を置き、耳を左右へ広げ、口元とひげを正面に向けます。",
  },
  build: tachiNamiUsagiBuild,
});
