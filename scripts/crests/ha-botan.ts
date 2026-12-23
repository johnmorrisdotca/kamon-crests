import { SHINSEN_MONCHO } from "./books.ts";
import { haBotanBuild } from "./traced/ha-botan.ts";
import { defineCrest } from "./util.ts";

export const haBotan = defineCrest({
  id: "ha-botan",
  name: { en: "Peony leaves in a round", ja: "葉牡丹" },
  reading: "はぼたん",
  romaji: "ha botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["葉ぼたん"],
  construction: {
    en: "Three cut stems stand at equal thirds, each with its cut end toward the open middle. Two arms leave each stem and curl to rounded ends, and a three-pointed leaf with three white veins grows on either side. Going round clockwise, each stem lies over the one before it: one of its two arms passes over that stem's arm, and the other passes under the next stem's. Where two arms cross, their ends curl round and almost meet.",
    ja: "切った茎を三方に等しく並べ、切り口を開いた中心へ向けます。それぞれの茎から二本の枝が左右に出て、丸い先を内側へ巻きます。茎の両わきには、先が三つに分かれた葉を一枚ずつ付け、白い葉脈を三本入れます。時計回りに見て、それぞれの茎は一つ前の茎の上に重なります。二本の枝のうち一本が前の茎の枝の上を通り、もう一本は次の茎の枝の下を通ります。重なるところでは、二本の枝の先が巻いて向かい合い、もう少しで触れます。",
  },
  note: {
    en: "The print's three stems and six leaves differ a little. Here one stem, the same on both sides, is turned three times.",
    ja: "紋帳では三つの茎と六枚の葉の形が少しずつちがいます。ここでは左右対称の茎を一つ作り、三回まわしています。",
  },
  measured: "The middle of the crest is the mean of the three stem ends, 0.66 units to a pixel of the full-size scan. The arms are one band 8.5 units wide, the mean of the printed pairs of lines, with round ends; the print's ends are cut a little squarer and hook inward. At each crossing the two ends stand 2 units apart; in the print they touch at two crossings and stand about 2 units apart at the third. The lower arm and lower leaf of the left stem are the model. The turned stems stand up to about 7 units from the printed ones, and the hooks up to about 10. The white lines are 1.8 to 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "left page, first row, third column from the right: 葉ぼたん", ja: "左頁、一段目、右から三列目「葉ぼたん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: haBotanBuild,
});
