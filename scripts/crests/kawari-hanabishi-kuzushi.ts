import { kawariHanabishiKuzushiBuild } from "./drawn/kawari-hanabishi-kuzushi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const kawariHanabishiKuzushi = defineCrest({
  id: "kawari-hanabishi-kuzushi",
  name: { en: "Variant freely drawn flower lozenge", ja: "変わり花菱崩し" },
  reading: "かわりはなびしくずし",
  romaji: "kawari hanabishi kuzushi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花ひし崩"],
  source: { ...cell(8, "left page, third row, third column from the right: 花ひし崩", "左頁、三段目、右から三列目「花ひし崩」"), read: "2026-12-23" },
  measured: "Read with the width of the print, 299 pixels, at 192 units; its height is then 144. The four printed quarters differ by up to 4 units and each mark is their mean, so the drawing is alike on both axes. The four pointed openings run from the round middle to the rim. The print's outline runs on past their ends; here a white line 2 wide carries each opening through the rim and parts the petals. The four long stamens are white and open into the white line round the middle, which is a true circle of 11 units.",
  construction: {
    en: "Draw one quarter of the outline from three arcs: a pointed tip, a rounded shoulder and the next pointed tip. Between the upper and the side petal leave a slim opening, pointed at both ends, that starts beside the round middle. Leave a long rounded stamen white in each petal, then repeat the quarter on both axes. The book calls this crest 花菱崩し as well; 変わり (variant) is our addition, to tell it from the other crest of that name.",
    ja: "輪郭の四分の一を、とがった先、丸い肩、次のとがった先と、弧をつないで描きます。上の花びらと横の花びらの間には、丸い花心のわきから縁まで、両端のとがった細長い空きを残します。花びらごとに先の丸い長いしべを白く抜き、上下左右に写します。紋帳の名前はこの紋も「花菱崩し」です。「変わり」は、同じ名前のもう一つの紋と区別するために、こちらで付け足した言葉です。",
  },
  build: kawariHanabishiKuzushiBuild,
});
