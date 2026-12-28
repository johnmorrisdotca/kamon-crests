import { MEIJI_MONCHO } from "./books.ts";
import { wachigaiKuzushiBuild } from "./drawn/wachigai-kuzushi.ts";
import { defineCrest } from "./util.ts";

export const wachigaiKuzushi = defineCrest({
  id: "wachigai-kuzushi",
  name: { en: "Stylized linked rings", ja: "輪違い崩し" },
  reading: "わちがいくずし",
  romaji: "wachigai kuzushi",
  frame: "none",
  motifs: [{ motif: "linked-rings", count: 1, arrangement: "quartered" }],
  families: [],
  aliases: ["わちがひくづし"],
  source: { ...MEIJI_MONCHO, frame: 16, place: { en: "right page, second row, fourth column from the right: わちがひくづし", ja: "右頁、二段目、右から四列目「わちがひくづし」" }, read: "2026-12-26", measured: true },
  measured: "The outer circle is about 310 pixels across and the inner circle about 166. At radius 96 the inner circle has radius 51. The central four lenses meet on the axes. The eight points outside them are about 23 degrees either side of the axes. The print has one line between each pair of panels. The outside field is read as solid, divided by white gaps of 2. The four-pointed opening is left white. All four quarters are made equal.",
  construction: {
    en: "Four curved lenses surround a white four-pointed star. Eight smaller curved panels spread out to the edge of the circle, two beside each lens.",
    ja: "四つのレンズ形で、先が四つある白い星を囲みます。それぞれの外側から小さな弧の形を二つずつ、合わせて八つ、円の縁まで広げます。",
  },
  build: wachigaiKuzushiBuild,
});
