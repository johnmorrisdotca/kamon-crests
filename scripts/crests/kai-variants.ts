import { chuwaNiHitotsuItayagaiBuild, chuwaNiShiriawaseHamaguriBuild, itayagaiBuild } from "./drawn/kai.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiHitotsuItayagai = defineCrest({
  id: "chuwa-ni-hitotsu-itayagai",
  name: { en: "One scallop in a medium ring", ja: "中輪に一つ板屋貝" },
  reading: "ちゅうわにひとついたやがい",
  romaji: "chūwa ni hitotsu itayagai",
  frame: "ring-medium",
  motifs: [{ motif: "shell", count: 1, arrangement: "single" }],
  families: [],
  source: cell(7, "right page, row 1, first column from the right: 中ワニ一ッいたや貝", "右頁、一段目、右から一列目「中ワニ一ッいたや貝」"),
  measured:
    "The cell has a ring about 295 pixels across, with an upright fan about 226 across at the shoulders. The fan has eight plain radial ribs about 15 degrees apart, two broad hanging ears and one rounded hinge below. The drawing uses the package's medium ring, eight ribs on a 15-degree pitch and three rounded grooves on each ear.",
  construction: {
    en: "Eight plain ribs spread upwards from a rounded hinge inside a medium ring. Each rib widens towards a rounded end. A grooved ear hangs below the ribs at either side, with three narrow arc-shaped cuts in each ear.",
    ja: "中輪の中に、丸いちょうつがいから上へ広がる八本のすじを収めます。すじは丸い先に向かって広がります。左右には耳が下がり、それぞれ三本の細い弧の溝を入れます。",
  },
  build: chuwaNiHitotsuItayagaiBuild,
});

export const itayagai = defineCrest({
  id: "itayagai",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the single scallop only in a ring, 中ワニ一ッいたや貝 (frame 7, right page, first row, first column from the right), the package's chuwa-ni-hitotsu-itayagai. This is that crest's scallop without the ring, enlarged to fill the outer circle.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にある一つの板屋貝は、輪に入った「中ワニ一ッいたや貝」（7コマ、右頁、一段目、右から一列目。このパッケージの「中輪に一つ板屋貝」）だけです。この紋は、その紋の板屋貝を輪なしで描き、外円いっぱいに大きくしたものです。",
  },
  name: { en: "Scallop shell", ja: "板屋貝" },
  reading: "いたやがい",
  romaji: "itayagai",
  frame: "none",
  motifs: [{ motif: "shell", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["いたや貝", "scallop", "itaya gai"],
  source: cell(7, "right page, row 1, first column from the right: 中ワニ一ッいたや貝, without its ring", "右頁、一段目、右から一列目「中ワニ一ッいたや貝」の輪を除いたもの"),
  measured:
    "No new measurement: the scallop is the one the package drew from the 中ワニ一ッいたや貝 of the 1892 crest book (frame 7, right page, row 1, column 1 from the right), with its eight plain ribs on a 15-degree pitch, its two hanging ears with three grooves each and its rounded hinge. Without the ring it is 1.349 times the size it has in the medium ring. The point 8.5 over the ringed crest's centre stands on the centre here, which lets the round ends of the two corner ribs touch the outer circle while the ears' lower tips come to 95 of its 96.",
  construction: {
    en: "The scallop of the medium-ring crest with no ring. Eight plain ribs spread upwards from a rounded hinge, each widening towards a rounded end. A grooved ear hangs below the ribs at either side, with three narrow arc-shaped cuts in each ear. The scallop is enlarged until the round ends of its two corner ribs touch the outer circle, and it stands so that the ears' lower tips come almost as far out.",
    ja: "「中輪に一つ板屋貝」の板屋貝を、輪なしで描きます。丸いちょうつがいから上へ、八本のすじが広がります。すじは丸い先に向かって広がります。左右には耳が下がり、それぞれ三本の細い弧の溝を入れます。両はしのすじの丸い先が外円に接するまで大きくし、耳の下の先も外円の近くまで届くように置きます。",
  },
  build: itayagaiBuild,
});

export const chuwaNiShiriawaseHamaguri = defineCrest({
  id: "chuwa-ni-shiriawase-hamaguri",
  name: { en: "Back-to-back clams in a medium ring", ja: "中輪に尻合わせ蛤" },
  reading: "ちゅうわにしりあわせはまぐり",
  romaji: "chūwa ni shiriawase hamaguri",
  frame: "ring-medium",
  motifs: [{ motif: "shell", count: 3, arrangement: "triangle" }],
  families: [],
  source: cell(7, "left page, row 1, fourth column from the right: 中ワニ尻合蛤", "左頁、一段目、右から四列目「中ワニ尻合蛤」"),
  measured:
    "The cell shows three clams, with an outward arc in each group and three blunt backs pointing into the middle. The top clam is about 183 pixels wide and 99 high. Four curved growth marks show on either side of its middle, above a broad opening. The drawing regularises the three places and uses the package's medium ring.",
  construction: {
    en: "Three clams face outwards from a triangular opening inside a medium ring. The wide upper part of each shell is cut by four paired growth marks. A compound arc separates the two valves and a small arc marks the hinge.",
    ja: "中輪の中に蛤を三つ収め、三角の白を囲んで外を向けます。それぞれの殻の広い上側に、左右四本ずつ成長線を弧で入れます。弧をつないで二枚の殻を分け、小さな弧でちょうつがいを表します。",
  },
  build: chuwaNiShiriawaseHamaguriBuild,
});
