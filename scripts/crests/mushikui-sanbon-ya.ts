import { SHINSEN_MONCHO } from "./books.ts";
import { mushikuiSanbonYaBuild } from "./traced/mushikui-sanbon-ya.ts";
import { defineCrest } from "./util.ts";

export const mushikuiSanbonYa = defineCrest({
  id: "mushikui-sanbon-ya",
  name: { en: "Three worm-eaten arrows", ja: "虫喰い三本矢" },
  reading: "むしくいさんぼんや",
  romaji: "mushikui sanbon ya",
  frame: "none",
  motifs: [{ motif: "arrow", count: 3, arrangement: "crossed" }],
  families: [],
  aliases: ["虫くひ三本矢"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 29,
    place: { en: "left page, fourth row, first column from the right: 虫くひ三本矢", ja: "左頁、四段目、右から一列目「虫くひ三本矢」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "One upright arrow stands in front of two that cross behind it. The feathers are barred by pairs of lines and pierced all over with small holes. The print is uneven from side to side, and where the crossing feathers overlap it puts the lower one in front on the left and the upper one on the right; here the right half is mirrored, so the upper one is in front on both sides, and one of the two bar lines of the lower feather falls together with its edge. The printed holes are scattered, about two hundred and ten; here a hundred and fifty-two stand in even rows.",
  construction: {
    en: "Rule the upright arrow with slanting bars across its feather. Rule one slanting arrow behind it on each side, above and below, and cut every part back by a white line where another lies in front. Pierce the feathers with rows of small round holes, and make the two halves even.",
    ja: "まっすぐな矢を引き、羽根に斜めの線を二本ずつ入れます。その後ろに、斜めに上下へ伸びる矢を左右に一本ずつ置き、手前の矢に沿って白い線の幅だけ切ります。羽根に小さな丸い穴を並べてあけ、左右を同じ形にします。",
  },
  build: mushikuiSanbonYaBuild,
});
