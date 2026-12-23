import { SHINSEN_MONCHO } from "./books.ts";
import { matsubaZuruBuild } from "./traced/matsuba-zuru.ts";
import { defineCrest } from "./util.ts";

export const matsubaZuru = defineCrest({
  id: "matsuba-zuru",
  name: { en: "Pine-needle crane", ja: "松葉鶴" },
  reading: "まつばづる",
  romaji: "matsuba zuru",
  frame: "none",
  motifs: [{ motif: "pine", count: 4, arrangement: "crossed" }, { motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["松葉つる"],
  construction: {
    en: "Four pairs of pine needles are put together as a flying crane. Each pair has a hooked sheath with two points and a rounded back, parted by a white line from two tapering needles that fork out of it. One pair stands in the middle with its needles pointing down; two more spread to the left and to the right as wings, and the fourth lies below them. Where needles cross, the one beneath stops a white line short. Two thin stalks with small side twigs trail up to the right from the middle pair as the crane's legs.",
    ja: "二本一組の松葉を四組使って、飛ぶ鶴の形にします。どの組も、背が丸く、先が二つにとがった鉤形のはかまから、先の細い葉が二本に分かれて出て、はかまと葉の間は白い線で分けます。一組は真ん中で葉を下に向け、二組は翼のように左右へ広がり、もう一組はその下に横になります。葉が重なる所では、下になる葉を白い線一本分手前で止めます。真ん中の組から右上へ、小さな枝の付いた細い軸が二本、鶴の足のように伸びます。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.56 pixels of the full-size scan to the unit, in smooth curves. The four pairs differ in shape, as in the print. The left pair's lower needle stops a white line short of the sheath below it, where the print runs the two lines together. The short stroke under the middle pair is read as the tip of the right-hand pair's upper needle showing beyond it. The legs and their twigs are single printed strokes, drawn 3 wide; uneven blots on them are left out. White lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "left page, second row, first column from the right: 松葉つる", ja: "左頁、二段目、右から一列目「松葉つる」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: matsubaZuruBuild,
});
