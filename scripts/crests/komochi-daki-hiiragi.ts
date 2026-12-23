import { SHINSEN_MONCHO } from "./books.ts";
import { komochiDakiHiiragiBuild } from "./traced/komochi-daki-hiiragi.ts";
import { defineCrest } from "./util.ts";

export const komochiDakiHiiragi = defineCrest({
  id: "komochi-daki-hiiragi",
  name: { en: "Embracing holly leaves with a small leaf", ja: "子持ち抱き柊" },
  reading: "こもちだきひいらぎ",
  romaji: "komochi daki hiiragi",
  frame: "none",
  motifs: [{ motif: "holly", count: 2, arrangement: "facing" }, { motif: "holly", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["子持だきひいらぎ"],
  construction: {
    en: "Two large holly leaves that embrace a small leaf standing upright. Each outer leaf hangs on one side of a long bowed stalk, which is black and parted from the leaf by a white line; the two stalks meet at the top and cross at the foot, the right-hand one on top, where it bends out flatter and widens to its cut end. The outer edge of each leaf is cut into points by five rounded bays, and six white veins, five of them forked, run into it from the stalk. The small leaf stands on the axis on a short straight stalk. It has five rounded bays down each side, a white midrib and five forked veins on each side, and its points stop a white line short of the stalks round it.",
    ja: "大きい柊の葉二枚が、まっすぐ立つ小さい葉を抱きます。外側の葉は、弓なりの長い軸の外側にだけ付き、軸は黒く、葉との間を白い線で分けます。二本の軸は上で合わさり、下で交わります。上を通る右の軸は、先がゆるく外へ曲がり、切り口に向けて太くなります。外側の葉は、縁が丸い切れこみ五つでとげに分かれ、軸から白い葉脈が六本出て、そのうち五本は二つに分かれます。小さい葉は、短くまっすぐな柄を持ち、中心線の上に立ちます。左右に丸い切れこみが五つずつあり、白い中肋と、二つに分かれた葉脈が左右に五本ずつ入ります。葉のとげは、まわりの軸の手前で白い線一本分をあけて止まります。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.68 pixels of the full-size scan to the unit, and smoothed. The outer leaf is the cell's left-hand one, moved in by up to 4 units so that the opening has the mean width of the print's two unequal halves, and mirrored; the printed right leaf has its bays and veins up to about 10 units higher or lower. The small leaf is the clearer right half of the printed one, mirrored and widened by about a seventh to the same mean width. In the print its points run into the stalks; here a white line parts them. The stalks are 3.9 wide, but for the foot of the front one, and meet at the top, where the print leaves a small gap. White lines are 2 wide. The two letters だき in the label are read as likely.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 44,
    place: { en: "right page, fourth row, first column from the right: 子持だきひいらぎ", ja: "右頁、四段目、右から一列目「子持だきひいらぎ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: komochiDakiHiiragiBuild,
});
