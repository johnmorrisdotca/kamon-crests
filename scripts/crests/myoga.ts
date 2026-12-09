import { hanadakiMyogaBuild } from "./drawn/myoga.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { inagakiMyogaBuild } from "./traced/inagaki-myoga.ts";
import { defineCrest } from "./util.ts";

export const hanadakiMyoga = defineCrest({
  id: "hanadaki-myoga",
  name: { en: "Two flowering ginger shoots", ja: "花抱き茗荷" },
  reading: "はなだきみょうが",
  romaji: "hanadaki myōga",
  frame: "none",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["花抱めうが"],
  construction: { en: "Two arched ginger shoots frame an opening and carry round flowers low on either side.", ja: "弧を描く二本の茗荷で中央のあきを囲み、両側の低い位置に丸い花をつけます。" },
  measured: "Both flowers follow the same layout, reflected along with their stalks and broad bracts.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, third row, third column from the right: 花抱めうが", ja: "右頁、三段目、右から三列目「花抱めうが」" }, read: "2026-11-26", measured: true },
  build(c) {
    hanadakiMyogaBuild(c);
  },
});

export const inagakiMyoga = defineCrest({
  id: "inagaki-myoga",
  name: { en: "Inagaki myoga", ja: "稲垣茗荷" },
  reading: "いながきみょうが",
  romaji: "inagaki myōga",
  frame: "ring-thin",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [{"en": "Inagaki", "ja": "稲垣", "reading": "いながき"}],
  aliases: ["いながきめうが"],
  construction: {
    en: "Two flowering myoga shoots face each other within a thin circle. Each has a curved foot and a crown of three flowers on forked stems.",
    ja: "細輪の中で花の付いた二本の茗荷が向かい合います。それぞれ足が曲がり、枝分かれする茎に三輪の花が付きます。",
  },
  note: {
    en: "Mirror the shoots and retain the narrow ring read from the print. Keep the leaf divisions and leave the space between the feet open.",
    ja: "左右の茗荷をそろえ、紋帳で測った細い輪を残します。葉を白で分け、二つの足の間をあけます。",
  },
  measured: "The ring in frame 42 L r1c1 is about 320 pixels across with a 15-pixel band. Use a 9-unit band and reflect the left shoot at 0.93 of the full drawing so the motif clears the ring. The forked stalk carries three flowers on each side, as in the cell.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, first row, first column from the right: いながきめうが", ja: "左頁、一段目、右から一列目「いながきめうが」" }, read: "2026-12-09", vectorised: true },
  build: inagakiMyogaBuild,
});
