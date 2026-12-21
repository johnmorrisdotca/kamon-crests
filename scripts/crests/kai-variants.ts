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
  source: { ...cell(7, "right page, row 1, first column from the right: 中ワニ一ッいたや貝", "右頁、一段目、右から一列目「中ワニ一ッいたや貝」"), read: "2026-12-21" },
  measured:
    "The cell's ring is about 297 pixels across, and the fan about 226 across at its corner tips. Read from the cell in its own pixels, across from the fan's middle line and down the cell: the hollows of the fan's edge stand 0, 31, 62 and 85 across, the corner tips 113, and the foot 22. The eight arcs of the edge, the six curved lines between the ribs, the fan's flanks, and the ears' edges and grooves are each one arc through read points, within about 1.7 pixels of the print. The print's right half hangs up to 10 pixels lower than its left, so every number of the fan is the mean of the two halves and the drawing is mirrored exactly. The ears differ more, the left with two grooves that reach its edge and two that stop short, the right with three that stop short; ours is the left ear, mirrored. The white lines are 1.8 units, the book's own line. The package's medium ring is kept: the scallop is sized so that its corner tips, its farthest points, meet the white inside the ring, 0.64 units to a pixel.",
  construction: {
    en: "Inside a medium ring, one fan spreads upwards from a round cup at the hinge. Its upper edge is a row of eight shallow arcs, one to a rib, and seven white lines run from the hollows between them down to the hinge: the middle one straight, the others curving outwards. The fan's flanks sweep in from two pointed corners. A frilled ear hangs behind the fan at either side, with four white grooves, and a white line parts the fan from the cup.",
    ja: "中輪の中に、ちょうつがいの丸いおわんから上へ広がる扇を一つ収めます。上のふちは、すじ一本ごとに一つずつ、浅い弧を八つ並べます。弧と弧の間のくぼみから、ちょうつがいまで白い線を七本引きます。まん中の一本はまっすぐで、ほかは外へ反ります。扇の両わきは、とがった角から内へ反って下がります。左右には、ふちの波打つ耳が扇の後ろに下がり、それぞれ白い溝を四本入れます。扇とおわんの間も白い線で分けます。",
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
    "No new measurement: the scallop is the one the package drew from the 中ワニ一ッいたや貝 of the 1892 crest book (frame 7, right page, row 1, column 1 from the right), with its eight ribs under one wavy edge, its seven white lines, its two frilled ears with four grooves each and its round cup. Without the ring it is 1.309 times the size it has in the medium ring. The point 9.9 over the ringed crest's centre stands on the centre here, which puts the fan's two corner tips and the ears' two lower tips on the outer circle.",
  construction: {
    en: "The scallop of the medium-ring crest with no ring. One fan spreads upwards from a round cup at the hinge, under an edge of eight shallow arcs, with seven white lines running from the hollows down to the hinge. A frilled ear with four white grooves hangs behind the fan at either side. The scallop is enlarged and set lower until the fan's two corner tips and the ears' two lower tips stand on the outer circle.",
    ja: "「中輪に一つ板屋貝」の板屋貝を、輪なしで描きます。ちょうつがいの丸いおわんから上へ扇が広がり、上のふちには浅い弧が八つ並びます。弧の間のくぼみから、ちょうつがいまで白い線を七本引きます。左右には、白い溝を四本入れた、ふちの波打つ耳が扇の後ろに下がります。扇の両はしの角と、耳の下の先が外円にのるまで、大きくして下げます。",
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
