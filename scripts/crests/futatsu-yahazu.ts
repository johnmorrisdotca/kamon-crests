import { MEIJI_MONCHO } from "./books.ts";
import { futatsuYahazuBuild } from "./drawn/futatsu-yahazu.ts";
import { defineCrest } from "./util.ts";

export const futatsuYahazu = defineCrest({
  id: "futatsu-yahazu",
  name: { en: "Two arrow nocks", ja: "二つ矢筈" },
  reading: "ふたつやはず",
  romaji: "futatsu yahazu",
  frame: "none",
  motifs: [{ motif: "arrow-nock", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["二ツ矢はづ"],
  source: { ...MEIJI_MONCHO, frame: 33, place: { en: "left page, first row, fifth column from the right: 二ツ矢はづ", ja: "左頁、一段目、右から五列目「二ツ矢はづ」" }, read: "2026-12-26", measured: true },
  measured: "Frame 33, about 2.05 print pixels to the unit. Each of the two nocks is 70 to 73 wide at the prongs and 46 to 49 at the lower corners. Their height is 126. Both take the mean width, 71 at the top and 47 below. The notches are 20 deep. The inner prongs almost meet, with a narrow white gap in place of the printed contact.",
  construction: {
    en: "Two upright arrow nocks stand side by side. Their inner prongs almost meet at the top. The sides draw closer together above the point of each nock.",
    ja: "矢筈を二つ立てて横に並べます。内側の二つの先が上でほとんど合わさります。どちらも下のとがった先に向けて幅が狭くなります。",
  },
  build: futatsuYahazuBuild,
});
