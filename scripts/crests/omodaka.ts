import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { dakiOmodakaBuild } from "./drawn/daki-omodaka.ts";
import { dakiawaseOmodakaBuild, nagatoOmodakaBuild } from "./drawn/omodaka.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

export const dakiawaseOmodaka = defineCrest({
  id: "dakiawase-omodaka",
  name: { en: "Pair of embracing arrowheads", ja: "抱き合わせ沢瀉" },
  reading: "だきあわせおもだか",
  romaji: "dakiawase omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["抱合せおもだか"],
  construction: { en: "Two curved arrowhead leaves cup one flowering spray. Their stalks cross below.", ja: "曲がった二枚の沢瀉で花の枝を抱き、下で茎を交差させます。" },
  measured: "The arch and two side notches follow the mirror axis of the upright flowering spray.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, second row, fourth column from the right: 抱合せおもだか", ja: "右頁、二段目、右から四列目「抱合せおもだか」" }, read: "2026-11-26", measured: true },
  build(c) {
    dakiawaseOmodakaBuild(c);
  },
});

export const nagatoOmodaka = defineCrest({
  id: "nagato-omodaka",
  name: { en: "Nagato arrowhead", ja: "長門沢瀉" },
  reading: "ながとおもだか",
  romaji: "nagato omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["長門澤瀉"],
  construction: { en: "A straight central spray rises between two open folded lobes.", ja: "中央にまっすぐな花の茎を、開いて折り返した二枚の沢瀉の間に立てます。" },
  measured: "The long leaf openings mirror each other and close near the foot of the central stalk.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, third row, second column from the right: 長門澤瀉", ja: "右頁、三段目、右から二列目「長門澤瀉」" }, read: "2026-11-26", measured: true },
  build(c) {
    nagatoOmodakaBuild(c);
  },
});

export const dakiOmodaka = defineCrest({
  id: "daki-omodaka",
  name: { en: "Embracing arrowheads", ja: "抱き沢瀉" },
  reading: "だきおもだか",
  romaji: "daki omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 2, arrangement: "facing" }],
  families: [
    fam("Ando", "安藤", "あんどう"),
    fam("Kinoshita", "木下", "きのした"),
    fam("Sakai", "酒井", "さかい"),
    fam("Shimizu", "清水", "しみず"),
    fam("Harada", "原田", "はらだ"),
    fam("Murata", "村田", "むらた"),
    fam("Nagai", "永井", "ながい"),
  ],
  familySources: [
    { en: "Ando (Seiwa Genji branch) · Sakai (Seiwa Genji, Yoshiie line, branch related to the Matsudaira) · Shimizu (Seiwa Genji branch) · Murata (Uda Genji, Sasaki branch) — Numata, Japanese Heraldry, frame 322",
      ja: "安藤（清和源氏支流）、酒井（清和源氏義家流松平別流）、清水（清和源氏支流）、村田（宇多源氏佐々木支流） — 沼田頼輔『日本紋章学』322コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/322" },
    { en: "Kinoshita (Toyotomi clan) · Harada (Ōkura clan) — Numata, Japanese Heraldry, frame 323",
      ja: "木下（豊臣氏）、原田（大蔵氏） — 沼田頼輔『日本紋章学』323コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/323" },
    { en: "Nagai (Ōe clan) — Japanese Heraldry (1926), frame 323",
      ja: "永井（大江氏） — 『日本紋章学』（1926年）323コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/323" },
  ],
  aliases: ["だき沢瀉", "抱き澤瀉"],
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, fourth row, second column from the right: だき沢瀉 (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「だき沢瀉」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  measured:
    "The 1892 crest book's だき沢瀉 (frame 14, right page, row 4, second column from the right), printed in outline; here the leaves, stem and blossoms are solid ink and the ribs printed on each leaf are white lines 2 wide. Scale: 1.57 pixels of the full-size scan to the unit, with the stem upright through the centre; in the print the stem stands about 2.5 units left of the middle of the round. The two leaves' outer edges lie on one round, 92 to 97 from the centre in the print and 94 here; the print's round has a small dent at mid-height on each side, left out here. Circles were fitted to the middle of the printed lines of the left leaf and rounded to whole numbers: the inner edge of the long upper lobe has radius 102 about (46, 3), which meets the round on the stem's line at the top, so the two leaves' tips touch there as they do in the print; in the print that edge wanders up to 5 units from the circle about halfway down; the upper edge of the barb that turns inward has radius 86 about (-93, -68), and the two meet in a corner at about (-56, 10). That barb's point is 58 from the centre, about (-8, -58); its lower edge is ruled to the notch at (-48, -45), and the other barb's inner edge is ruled from the notch through (-41, -85) to the round. In the print those two edges bend a unit or two. The right leaf is the mirror of the left; in the print it differs by 2 to 4 units. Each leaf has three ribs meeting in a small circle at about (-68, -5): the long one follows a circle of radius 93 about (25, 7) to the leaf's tip, and one is ruled to each barb's point; in the print the one to the lower barb is slightly bowed. In the print that is a small outlined circle about 4 in radius; here it is a plain white round of radius 3. The stem is about 5 wide in the print and here, and a stalk 4 wide runs from each notch to the stem at (0, -80); the print has a few more short strokes about the foot of the stem, left out here. The blossoms are drawn by hand in the print and each is a little different: a bud of three lobes on top of the stem, about 21 across; two pairs of small blossoms of four lobes, about 14 across, about (-15, 60), (21, 61), (-19, 40) and (23, 40) on short branches; and one pair of large blossoms of five or six lobes, about 30 wide and 26 tall, about (-17, 5) and (19, 5), each with a short curved stroke inside it and a small shape below it. Here circles stand in for those hand-drawn outlines: their count, place and overall size are the print's, and the lobes' own shapes are not. The bud is three circles of radius 6 about (-5, 77), (5, 77) and (0, 83), 22 across, on a stem that ends at 72. A small blossom is a middle circle of radius 4 with four more of radius 4 in a ring 4 out from it, the first at 45 degrees, 16 across, at (18, 60) and (21, 40) and their mirrors, each on a branch 2 wide ruled from the stem at 50 and at 28. A large blossom is a middle circle of radius 7 with five more of radius 7 in a ring 8 out from it, the first straight up, 30 across, at (18, 5) and its mirror, lying against the stem. The ring distances and first angles are chosen to give the print's lobe counts and sizes. The strokes inside the large blossoms and the small shapes below them are left out. No other drawing was looked at for this crest.",
  construction: {
    en: "Two arrowhead leaves close a round about an upright flowering stem. Each leaf's outer edge lies on the round. Its long upper lobe narrows to a tip at the top, where the two leaves' tips touch; below, one barb turns in toward the stem and the other runs on down the round, with a notch between them. Three white ribs run from a small white round near the outer edge: a long curved one to the tip, and one ruled to each barb's point. A stalk is ruled from each notch down to the foot of the stem. On the stem are a bud of three circles at the top, two pairs of small blossoms of four circles on short branches, and one pair of large blossoms of five circles. The left leaf is struck and the right leaf is its mirror.",
    ja: "二枚の沢瀉の葉で、まっすぐ立つ花の茎を丸く囲みます。それぞれの葉の外側の縁は、一つの円の上にあります。葉の長い上の裂片は、上へ行くほど細くなり、いちばん上で二枚の葉先が合います。下では、二つの裂片のうち一方の先が茎の方へ曲がり、もう一方は円に沿って下へ伸びます。二つの間は切れ込みにします。外側の縁の近くに小さな白い丸を置き、そこから白い葉脈を三本引きます。長い一本は弧を描いて葉先まで、残りの二本は定規でそれぞれの裂片の先まで引きます。切れ込みから茎の根元へ、定規で葉の柄を引きます。茎には、先に三つの円でできたつぼみを一つ、短い枝の先に四つの円でできた小さな花を二対、五つの円でできた大きな花を一対付けます。左の葉を作図し、右の葉はその鏡写しにします。",
  },
  build: dakiOmodakaBuild,
});

export const maruNiDakiOmodaka = defineCrest({
  id: "maru-ni-daki-omodaka",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 14, where the book prints its arrowheads, has a thick arrowhead in a ring and one in a thread ring (丸にふと沢瀉 and 糸におもだか) but not two embracing. The motif is the package's 抱き沢瀉 daki-omodaka, measured from its cell, frame 14, right page, fourth row, second column from the right (だき沢瀉), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6), as the crest is scaled, so it reaches about 0.77 of the radius rather than 0.79.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の沢瀉が並ぶ14コマには、輪に入った太い沢瀉と糸輪に入った沢瀉（「丸にふと沢瀉」「糸におもだか」）はありますが、輪に入った抱き沢瀉はありません。図柄は、紋帳の14コマ、右頁、四段目、右から二列目の「だき沢瀉」から測った、このパッケージの「抱き沢瀉」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。紋全体の割合で縮めているので、図柄は半径の0.79倍ではなく、約0.77倍まで届きます。",
  },
  name: { en: "Embracing arrowheads in a circle", ja: "丸に抱き沢瀉" },
  reading: "まるにだきおもだか",
  romaji: "maru ni daki omodaka",
  frame: "ring-medium",
  motifs: dakiOmodaka.motifs,
  families: [],
  aliases: ["embracing arrowheads ring", "丸に抱沢瀉"],
  construction: { en: "The embracing arrowheads scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "抱き沢瀉を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: dakiOmodaka.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    dakiOmodakaBuild(c);
  },
});
