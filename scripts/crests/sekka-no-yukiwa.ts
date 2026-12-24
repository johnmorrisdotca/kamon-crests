import { SHINSEN_MONCHO } from "./books.ts";
import { sekkaNoYukiwaBuild } from "./drawn/sekka-no-yukiwa.ts";
import { defineCrest } from "./util.ts";

export const sekkaNoYukiwa = defineCrest({
  id: "sekka-no-yukiwa",
  name: { en: "Snowflake snow ring", ja: "雪家の雪輪" },
  reading: "せっかのゆきわ",
  romaji: "sekka no yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["雪家のゆきわ", "雪華の雪輪"],
  note: {
    en: "The book writes 雪家 and gives no reading. As the drawing is a snow crystal, we took it as a sound spelling of 雪華 (sekka, snow crystal).",
    ja: "紋帳には「雪家」とあり、読み方は書かれていません。図が雪の結晶の形なので、「雪華」（せっか、雪の結晶）の当て字と考えました。",
  },
  source: {
    ...SHINSEN_MONCHO,
    frame: 41,
    place: { en: "left page, third row, first column from the right: 雪家のゆきわ", ja: "左頁、三段目、右から一列目「雪家のゆきわ」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.61 units to a pixel of the full-size scan. The six arms differ in the print: the pairs of leaves leave the stem at 56 to 64, 42 to 49 and 26 to 34 units from the middle and are 24 to 34, 20 to 26 and 17 to 22 long. They are drawn as one arm at exact sixths of a turn, with the leaves at 60 degrees to the stem. Five of the printed ends are dented on their outer side and the lowest is a plain oval; all six are dented here. The small disc in the middle, uneven in the print, is a true circle.",
  construction: {
    en: "Six stems spread from a small disc, a sixth of a turn apart, like the arms of a snow crystal. Each carries three pairs of narrow leaves, larger toward the outside, and ends in a rounded head with a dent.",
    ja: "小さな丸から六本の茎が、雪の結晶のように六分の一回転ずつ開きます。どの茎にも細い葉が三組付き、外側ほど大きくなります。先は、くぼみのある丸い形です。",
  },
  build: sekkaNoYukiwaBuild,
});
