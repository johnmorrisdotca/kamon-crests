import { SHINSEN_MONCHO } from "./books.ts";
import { mizuOmodakaBuild } from "./drawn/mizu-omodaka.ts";
import { defineCrest } from "./util.ts";

export const mizuOmodaka = defineCrest({
  id: "mizu-omodaka",
  name: { en: "Water plantain in a stream", ja: "水沢瀉" },
  reading: "みずおもだか",
  romaji: "mizu omodaka",
  frame: "none",
  motifs: [
    { motif: "sword-leaf", count: 1, arrangement: "single" },
    { motif: "stream", count: 1, arrangement: "single" },
  ],
  families: [],
  aliases: [],
  construction: {
    en: "A standing water plantain rises from a winding stream. The stream is solid ink in three strands parted by white lines. It comes in from the upper right, bends round at the left and again at the right, and leaves at the lower left, its strands ending one short of another. White ripples lie in the two bends. The plant has one leaf of three lobes, two sprigs of five flowers and three stems. It stands in front of the upper run of the stream, with a white line round its stems.",
    ja: "まっすぐ立つ沢瀉が、曲がりくねった流れの中から伸びます。流れは墨で塗り、白い線で三つの筋に分けます。流れは右上から入り、左で曲がり、右でもう一度曲がって、左下へ抜けます。筋の端は少しずつ長さを変えます。二つの曲がり目には白い波筋を入れます。沢瀉は、三つの裂片のある葉が一枚、五つの花の付いた枝が二本、茎が三本です。茎は流れの上の段の手前に立ち、まわりを細く白く抜きます。",
  },
  measured: "Read on the middle of the printed lines, 1.675 pixels of the full-size scan to the unit. The leaf's small round stands 3.5 right of the centre and 37 above it, as printed; its upper tip is 58.5 above the round and its lower tips 49.5 to each side and 37.5 below. The leaf, sprigs and stems are built as on the package's standing water plantain, each side the mean of the cell's two. The left sprig is printed more upright than the right one, so single flowers stand up to about 12 units from the print. A flower is three equal circles in place of the print's packed, lobed outlines. The runs of the stream are ruled level at 7.5 to 21.5, 28 to 38.5 and 46.5 to 62 below the centre, and its bends are half circles. The longest strand ends 93 right of the centre, 1 short of the print, so that it stays inside the layout circle. White lines are 1.6 wide in the stream and 1.8 in the leaf. In the print the innermost ripple of the left bend breaks off; here it runs on to the next line.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, first row, fourth column from the right: 水沢瀉", ja: "右頁、一段目、右から四列目「水沢瀉」" },
    read: "2026-12-22",
    measured: true,
  },
  build: mizuOmodakaBuild,
});
