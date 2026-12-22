import { SHINSEN_MONCHO } from "./books.ts";
import { dakiAwaBuild } from "./traced/daki-awa.ts";
import { defineCrest } from "./util.ts";

export const dakiAwa = defineCrest({
  id: "daki-awa",
  name: { en: "Embracing millet", ja: "抱き粟" },
  reading: "だきあわ",
  romaji: "daki awa",
  frame: "none",
  motifs: [{ motif: "millet", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だきあわ"],
  construction: {
    en: "Two millet plants bow toward each other and close into a circle: the tips of the outer blades meet at the top, and all the blades and stalks run together into one base at the foot. The outer edge is a long blade on each side, with a white line down it; inside it an ear of round grains hangs from its stalk near the top, then comes a second long blade with a white line, and in the middle an upright ear on a stalk that bows out from the foot, with a small blade beside it. Two short leaves cross under the middle ears, the one from the right on top. All but the crossing is mirrored.",
    ja: "二本の粟が向かい合って曲がり、円を作ります。外の葉の先は上で合い、葉と茎は下で一つの根もとにまとまります。いちばん外は左右とも、白い線の入った長い葉です。その内側では、上の方で丸い粒の穂が茎の先に垂れます。次に、白い線の入った長い葉がもう一枚あり、中央では、下から弓なりに出た茎の先に穂が立ち、わきに小さな葉が付きます。中央の穂の下では短い葉二枚が交わり、右から出た葉が上を通ります。交わるところのほかは鏡写しです。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.61 pixels of the full-size scan to the unit, and smoothed. The left half is drawn and the right is its mirror; the print's right half stands a little higher. The outer edge is brought on to the circle of 96. The stalks, the small blade and the two crossing leaves are smooth curves through points read from the print. The grains are equal circles of 2.3 set in even rows inside the outline of each printed ear, 33 in the outer one and 32 in the inner, about as many as the uneven printed ones. The printed veins of the two crossing leaves are left out, being too short to stay clear.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 35,
    place: { en: "right page, first row, third column from the right: だきあわ", ja: "右頁、一段目、右から三列目「だきあわ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: dakiAwaBuild,
});
