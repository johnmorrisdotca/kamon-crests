// Named variants of crests already drawn: a motif set inside a ring, or in other numbers, drawn by the motif's own construction.
import { RING_GAP } from "../construct/builder.ts";
import { kajiBuild } from "./drawn/kaji.ts";
import { asanohaBuild } from "./drawn/plain.ts";
import { kumaiZasaBuild } from "./drawn/sasa.ts";
import { bookUprightTakanohaBuild } from "./drawn/takanoha.ts";
import { myogaBuild } from "./drawn/myoga.ts";
import { tsutaBuild } from "./drawn/tsuta.ts";
import { yatsuWariMyogaBuild } from "./drawn/yatsu-wari-myoga.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { futatsuBuild } from "./tomoe.ts";
import { defineCrest, fam } from "./util.ts";

const READ_AT = "2026-11-25";

export const maruNiKumaiZasa = defineCrest({
  id: "maru-ni-kumai-zasa",
  name: { en: "Nine bamboo-grass leaves in a circle", ja: "丸に九枚笹" },
  reading: "まるにくまいざさ",
  romaji: "maru ni kumai-zasa",
  frame: "ring-medium",
  motifs: [{ motif: "bamboo-grass", count: 9, arrangement: "radial" }],
  families: [fam("Maruyama", "丸山", "まるやま")],
  familySources: [
    { en: "Maruyama (Narusawa, Yamanashi) — Narusawa village history, p. 479",
      ja: "丸山（山梨県鳴沢村） — 鳴沢村誌 479ページ", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=19" },
  ],
  aliases: ["bamboo leaves in a ring"],
  construction: {
    en: "The nine bamboo-grass leaves inside a ring about a tenth of the diameter thick, their tips a narrow white line from it.",
    ja: "直径の約10分の1の太さの輪の内側に、九枚笹を収め、葉の先を輪から細い白線一本分だけ離します。",
  },
  measured: "The nine leaves are 九枚笹 (kumai-zasa)'s, unchanged but for their size. The ring is the package's medium ring (rule 6: 0.087 of the diameter, the white inside it 0.018, the leaves reaching 0.79 of the radius), the same for every ringed crest and not read from this cell. The cell was read again on 2026-12-22 to see how it differs. It prints three circles: the ring's outer edge 151.8 px from the centre, the ring's inner edge at 125.0 px (a ring about 0.088 of its diameter thick), and a third circle just inside that, at 117.0 px, 0.77 of the ring's outer radius, which the leaf ends meet. The white of about 5 on our page, where ours is 3.5, is measured from the second circle to the third, that is from the ring's inner edge to the circle the leaf ends lie on. The third circle is not drawn here: the package's ring is one ring with one white inside it and the leaves to that white. Those differences are kept, as rule 6 says. No number comes from any other drawing: the leaves' size in the ring is the package's standard one.",
  note: {
    en: "The cell prints three circles. The outer two are the ring, and the leaf ends meet the third, just inside it. The package draws its own standard ring and the standard white inside it (rule 6) instead, with the leaves to that white, and leaves the third circle out.",
    ja: "紋帳の図には、円が三本あります。外の二本が輪で、葉の先は、そのすぐ内側の三本目にとどいています。このパッケージでは、図のとおりではなく、決まりの輪と輪の内側の白（ルール6）を使い、葉の先をその白まで広げています。三本目の円は描いていません。",
  },
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, fourth row, fourth column counted from the right (the leftmost): 丸に九枚笹", ja: "左頁、四段目、右から四列目（いちばん左）「丸に九枚笹」" }, read: "2026-12-22", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    kumaiZasaBuild(c, "bamboo-grass", inner - RING_GAP);
  },
});

export const maruNiTsuta = defineCrest({
  id: "maru-ni-tsuta",
  name: { en: "Ivy in a circle", ja: "丸に蔦" },
  reading: "まるにつた",
  romaji: "maru ni tsuta",
  frame: "ring-medium",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [fam("Morita", "森田", "もりた")],
  familySources: [
    { en: "Morita (the surname's recorded crests) — Takazawa, Surname-to-Crest Dictionary, Morita, via the source index",
      ja: "森田（名字別の記録にある家紋） — 高澤等『苗字から引く家紋の事典』森田の項（出典索引経由）", url: "https://folklore2017.com/kamon/kamon2/0337.htm" },
  ],
  aliases: ["ivy in a ring"],
  construction: {
    en: "The ivy leaf inside a ring about a tenth of the diameter thick, a narrow white line between them.",
    ja: "直径の約10分の1の太さの輪の内側に、蔦の葉を収め、輪とのあいだに細い白線を残します。",
  },
  measured: "The leaf is 蔦 (tsuta)'s, unchanged but for its size: it was measured from the plain ivy cell of the same frame (frame 22, right page, fourth row, fourth column from the right: つた), not from this ringed cell. Beside this cell's leaf it has fewer veins, its small ring at the middle stands higher and its lower lobe is shorter; the leaf's shape was not changed here. The ring is the package's medium ring (rule 6: 0.087 of the diameter, the white inside it 0.018, the leaf reaching 0.79 of the radius), the same for every ringed crest and not read from this cell. The cell, read on 2026-12-22, draws a thinner ring with the leaf almost touching it: between the middles of its two printed lines (152.1 and 135.8 px from the centre) the ring is about 0.053 of its diameter thick, and about 0.06 when taken from the outer ink edge (154.2 px) to the middle of the inner line, and the leaf's side lobes reach 0.84 to 0.85 of the ring's outer radius (129.5 to 132 px), the lower lobe 0.83 and the upper lobes 0.79. Rule 6 keeps the package's ring and white where a cell does this, so the leaf's farthest point meets the ring's white, 75.7 from the centre (it stopped at 71.2 before, a number that was not the rule's and not the cell's). No number comes from any other drawing.",
  note: {
    en: "The leaf is the package's 蔦, measured from the plain ivy cell of the same frame (frame 22, right page, fourth row, fourth column from the right: つた), not from this ringed cell. Beside the ringed cell's leaf it has fewer veins, its small ring at the middle stands higher and its lower lobe is shorter. The ring and the white inside it are the package's standard ones (rule 6), not the cell's thinner ring, which the leaf almost touches.",
    ja: "葉は、このパッケージの「蔦」です。同じ22コマの、輪のない図（右頁、四段目、右から四列目「つた」）から測ったもので、この輪のある図から測ったものではありません。輪のある図の葉とくらべると、葉脈が少なく、真ん中の小さい輪がより高いところにあり、下の裂片が短くなっています。輪と輪の内側の白は、このパッケージの決まりのもの（ルール6）です。図の輪はもっと細く、葉がほとんど輪にふれています。",
  },
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, fourth row, first column counted from the right: 丸に蔦", ja: "左頁、四段目、右から一列目「丸に蔦」" }, read: "2026-12-22", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    tsutaBuild(c, "ivy", inner - RING_GAP);
  },
});

export const maruNiDakiMyoga = defineCrest({
  id: "maru-ni-daki-myoga",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's だきめうが (frame 42, right page, fourth row, third column) is the embracing ginger buds alone, their leaves closing a round, with no ring. Its plant comes from that cell, set in the package's medium ring with the package's white inside it (rule 6): the standard ring and the standard size in it, the same as the package's other crests in a medium ring, and not read from a picture of this crest.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の「だきめうが」（42コマ、右頁、四段目、右から三列目）は、葉が丸く閉じた抱き茗荷だけで、輪はありません。茗荷はその図から取り、このパッケージの中輪（ルール6）に、輪の内側の白を残して入れています。輪も、輪の中での大きさも、このパッケージの中輪のほかの紋と同じ決まりのもので、この紋の今の絵から測ったものではありません。",
  },
  name: { en: "Embracing myoga in a circle", ja: "丸に抱き茗荷" },
  reading: "まるにだきみょうが",
  romaji: "maru ni daki myōga",
  frame: "ring-medium",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["embracing ginger in a ring"],
  construction: {
    en: "The two buds inside a ring about a tenth of the diameter thick, their backs a narrow white line from it.",
    ja: "直径の約10分の1の太さの輪の内側に、二つのつぼみを収め、背中を輪から細い白線一本分だけ離します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, fourth row, third column counted from the right: だきめうが (the plant, with no ring in the cell; set here in the package's ring)", ja: "右頁、四段目、右から三列目「だきめうが」（茗荷の部分。この図に輪はなく、このパッケージの輪に入れています）" }, read: READ_AT, measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    myogaBuild(c, "ginger", inner - RING_GAP);
  },
});

export const maruNiYatsuWariMyoga = defineCrest({
  id: "maru-ni-yatsu-wari-myoga",
  name: { en: "Eight-part split myoga in a circle", ja: "丸に八つ割り茗荷" },
  reading: "まるにやつわりみょうが",
  romaji: "maru ni yatsu-wari myōga",
  frame: "ring-medium",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["eight-part ginger in a ring"],
  // The printed label on the source cell named below.
  searchAliases: [{ ja: "丸に八ッわりめうが", en: "Eight-part split myoga in a circle" }],
  construction: {
    en: "Two myoga shoots face each other and fill the round inside a medium ring. At the foot each rolls into a curl, and the two curls touch at the middle line. A pointed lens stands above them. Three tiers of scales rise from there, two scales on each side of a tier, with a small upright point in the middle of each. The right half is drawn and mirrored.",
    ja: "二つの茗荷を向かい合わせ、中輪の内側いっぱいに丸く収めます。根元はそれぞれ渦のように巻き、中央の線で触れ合います。その上に、両端のとがった細長い形を立てます。そこから上へ、うろこのような皮が三段重なり、一段ごとに左右に二枚ずつ、真ん中に小さな芽先が立ちます。右半分を描き、左はそれを裏返した形です。",
  },
  measured: "Read at the middle of the printed lines, at the frame's full size, about (2689, 1322); 1 unit is 1.28 pixels, and the shoots fill a circle of 100. The two curls have a radius of 16 and touch 76 below the centre. The lens runs from -73 to 5 on the middle line; the three arches above the foot cross it at 5, 44 and 75. The cell leans a little to the left: the right half was read and mirrored. Every white line is 2 units wide, the small points' sides 1.6. The ring and the white inside it are the package's own.",
  source: { ...MEIJI_MONCHO, frame: 41, place: { en: "right page, second row, fourth column from the right: 丸に八ッわりめうが", ja: "右頁、二段目、右から四列目「丸に八ッわりめうが」" }, read: "2026-12-29", measured: true },
  build(c) {
    yatsuWariMyogaBuild(c, c.ring("ring-medium") - RING_GAP);
  },
});

export const maruNiAsaNoHa = defineCrest({
  id: "maru-ni-asa-no-ha",
  name: { en: "Hemp leaf in a circle", ja: "丸に麻の葉" },
  reading: "まるにあさのは",
  romaji: "maru ni asa no ha",
  frame: "ring-medium",
  motifs: [{ motif: "hemp-leaf", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["asanoha in a ring"],
  construction: {
    en: "The six-pointed hemp-leaf star inside a ring about a tenth of the diameter thick, its points a narrow white line from it.",
    ja: "直径の約10分の1の太さの輪の内側に、六つの先を持つ麻の葉を収め、先を輪から細い白線一本分だけ離します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, third row, first column counted from the right: 丸に麻の葉", ja: "右頁、三段目、右から一列目「丸に麻の葉」" }, read: READ_AT, measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    asanohaBuild(c, "hemp-leaf", inner - RING_GAP);
  },
});

export const maruNiHidariFutatsuTomoe = defineCrest({
  id: "maru-ni-hidari-futatsu-tomoe",
  measured: "Measured from 丸に二ッともゑ in frame 11 of the 1892 crest book (right page, fourth row, first column from the right), at the frame's full size. The cell draws the same two commas as 左り二ッともゑ above it, in a ring: heads that touch at the centre, tails that end at the upper left and the lower right, and two short horns. Its commas were compared with that cell by eye and not measured again; its freehand horns differ a little, the left one more peaked. So the commas are those of 左り二ッともゑ (right page, third row, first column from the right), every number as in that crest's note, scaled to the room inside the ring, where the white hair line is 1.26 on the page. The book's ring is two thin lines close together. Ours is the package's medium ring, 16.8 of 96, with the package's white of 3.5 inside it. No measure of the ring comes from the book.",
  name: { en: "Left two-comma tomoe in a circle", ja: "丸に左二つ巴" },
  reading: "まるにひだりふたつどもえ",
  romaji: "maru ni hidari futatsudomoe",
  frame: "ring-medium",
  motifs: [{ motif: "tomoe", count: 2, arrangement: "radial", turn: "left" }],
  families: [],
  aliases: ["futatsudomoe in a ring"],
  construction: {
    en: "The left two-comma tomoe laid out in the room inside a ring about a tenth of the diameter thick, a narrow white line between them.",
    ja: "直径の約10分の1の太さの輪の内側に、細い白線を残して左二つ巴を割り付けます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, fourth row, first column from the right: 丸に二ッともゑ", ja: "右頁、四段目、右から一列目「丸に二ッともゑ」" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    futatsuBuild(c, false, inner - RING_GAP);
  },
});

export const maruNiMigiFutatsuTomoe = defineCrest({
  id: "maru-ni-migi-futatsu-tomoe",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 11 has the left two-comma tomoe in a ring (丸に二ッともゑ, right page, fourth row, first column) but not the right one. This is that cell reflected left to right, drawn as the package's 丸に左二つ巴 maru-ni-hidari-futatsu-tomoe is: the commas of 左り二ッともゑ (right page, third row, first column), every number as there, in the package's medium ring with the package's white inside it (rule 6). The book's ringed cell draws a thin double ring with the commas close against it; ours keeps rule 6's ring and white, as 丸に左二つ巴 does.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。11コマには、輪に入った左二つ巴（「丸に二ッともゑ」、右頁、四段目、右から一列目）はありますが、右二つ巴を輪に入れたものはありません。この紋は、その図を左右反転したもので、このパッケージの「丸に左二つ巴」と同じように描いています。巴は「左り二ッともゑ」（右頁、三段目、右から一列目）のもので、寸法はすべてその図のとおりです。このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。紋帳の輪に入った図は、細い二重の輪に巴をぴったり寄せていますが、この紋は「丸に左二つ巴」と同じく、ルール6の輪と白を守っています。",
  },
  name: { en: "Right two-comma tomoe in a circle", ja: "丸に右二つ巴" },
  reading: "まるにみぎふたつどもえ",
  romaji: "maru ni migi futatsudomoe",
  frame: "ring-medium",
  motifs: [{ motif: "tomoe", count: 2, arrangement: "radial", turn: "right" }],
  families: [],
  aliases: ["right futatsudomoe in a ring"],
  construction: {
    en: "The right two-comma tomoe laid out in the room inside a ring about a tenth of the diameter thick, a narrow white line between them.",
    ja: "直径の約10分の1の太さの輪の内側に、細い白線を残して右二つ巴を割り付けます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, fourth row, first column from the right: 丸に二ッともゑ, reflected left to right", ja: "右頁、四段目、右から一列目「丸に二ッともゑ」を左右反転" }, read: "2026-12-07", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    futatsuBuild(c, true, inner - RING_GAP);
  },
});

export const maruNiHitotsuTakanoha = defineCrest({
  id: "maru-ni-hitotsu-takanoha",
  name: { en: "One hawk feather in a circle", ja: "丸に一つ鷹の羽" },
  reading: "まるにひとつたかのは",
  romaji: "maru ni hitotsu takanoha",
  frame: "ring-medium",
  motifs: [{ motif: "hawk-feather", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["single hawk feather in a ring"],
  measured: "Measured from 丸に一本鷹 in frame 21 of the 1892 crest book (right page, second row, second column from the right), at the frame's full size. The book prints the crest in outline; each of its lines is drawn here as a white line in black feathers, 1.26 wide on the page: the package's hair weight, 1.6, at the size the feather has inside the ring. The unit is a hundredth of the radius of the book's ring, 1.5 pixels of the frame. The feather stands upright, 172 long and 83 wide: half its width is drawn 41.5, with straight sides. Its tip is an arc of radius 46 and its quill end an arc of radius 42.5, each a little flatter than a half circle, so the sides meet them at a small corner as in the book. The quill end's arc is struck twice more inside the feather, 4 and 8 nearer the tip, as two white lines of down that stop a tenth short of the sides. The shaft is two lines 9 apart from end to end; it does not run out past the quill end. A bar of three chevrons crosses the feather above its middle and a bar of four below it, their points on the shaft 8.5 apart: 28, 36.5 and 45 above the middle, and 21.5, 30, 38.5 and 47 below it. Their arms rise 0.6 towards the tip for each unit out. The ring is the package's, much heavier than the thin ring the book draws. In the book the feather nearly touches its ring; here it stands the package's usual white line inside the heavier ring, so it is smaller in the ring than the book's.",
  construction: {
    en: "One hawk feather standing upright, tip up, inside a ring about a tenth of the diameter thick. The feather is two ruled sides and two arcs a little flatter than half circles. Its shaft is two white lines from end to end. A bar of three white chevrons crosses it above the middle and a bar of four below, their points on the shaft and their arms rising towards the tip. The quill end's arc is struck twice more inside the feather, as two white arcs of down.",
    ja: "直径の約10分の1の太さの輪の内側に、鷹の羽を一枚、先を上にして立てます。羽は、定規で引いた二本の辺と、半円より少し平たい二つの弧でできます。羽軸は、端から端まで通る二本の白線で表します。斑は二か所で、真ん中より上に三本、下に四本の白い山形を、頂点を羽軸の上に置き、腕を羽先のほうへ上げて入れます。根元の弧を羽の内側にあと二回描き、その二本の弧を綿毛として白く抜きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, second row, second column counted from the right: 丸に一本鷹", ja: "右頁、二段目、右から二列目「丸に一本鷹」" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    bookUprightTakanohaBuild(c, inner - RING_GAP, 1);
  },
});

export const maruNiNarabiTakanoha = defineCrest({
  id: "maru-ni-narabi-takanoha",
  name: { en: "Two hawk feathers side by side in a circle", ja: "丸に並び鷹の羽" },
  reading: "まるにならびたかのは",
  romaji: "maru ni narabi takanoha",
  frame: "ring-medium",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "rows" }],
  families: [
    fam("Kikuchi", "菊池", "きくち"),
  ],
  familySources: [
    { en: "Kikuchi — Japanese Wikipedia, Kikuchi clan: crest 並び鷹の羽, and in Mutsu 丸に並び鷹の羽 and 丸に違い鷹の羽",
      ja: "菊池 — 日本語版ウィキペディア「菊池氏」。家紋は並び鷹の羽。陸奥では丸に並び鷹の羽・丸に違い鷹の羽", url: "https://ja.wikipedia.org/wiki/%E8%8F%8A%E6%B1%A0%E6%B0%8F" },
  ],
  aliases: ["two upright hawk feathers in a ring"],
  measured: "Measured from 丸に二本鷹 in frame 21 of the 1892 crest book (right page, second row, first column from the right), at the frame's full size. The book prints the crest in outline; each of its lines is drawn here as a white line in black feathers, 1.26 wide on the page: the package's hair weight, 1.6, at the size the feathers have inside the ring. The unit is a hundredth of the radius of the book's ring, 1.5 pixels of the frame. The book's two feathers are 65 and 54 wide and lean a little; they are drawn alike and upright, 60 wide, the mean, their shafts 32 either side of the middle, which leaves 4 between them. Each is 133 long from tip to quill end. The tip is a flat arc of radius 41 and the quill end a flatter one of radius 78, with one white line of down 4 inside it that stops a tenth short of the sides. The shaft is two lines 7 apart, and runs 10 past the quill end as a bar. Two bars of three chevrons cross the feather, their points on the shaft 8.5 apart above the feather's middle (2, 10.5 and 19) and 8 apart below it (29.5, 37.5 and 45.5), their arms rising 0.65 towards the tip for each unit out. The ring is the package's, much heavier than the thin ring the book draws, so the pair is smaller in it than the book's: its farthest points, the outer corners of the quill ends, stand the package's usual white line inside the ring.",
  construction: {
    en: "Two hawk feathers standing upright side by side, tips up, a narrow white apart, inside a ring about a tenth of the diameter thick. Each feather is two ruled sides, a flat arc at the tip and a flatter one at the quill end. Its shaft is two white lines, and comes out past the quill end as a short bar. Two bars of three white chevrons cross it, their points on the shaft and their arms rising towards the tip. One white arc of down follows the quill end inside it.",
    ja: "直径の約10分の1の太さの輪の内側に、鷹の羽を二枚、先を上にして、細い白をあけて並べて立てます。羽は、定規で引いた二本の辺と、羽先の平たい弧、根元のさらに平たい弧でできます。羽軸は二本の白線で表し、根元の外へ短い棒となって出ます。斑は二か所で、それぞれ三本の白い山形を、頂点を羽軸の上に置き、腕を羽先のほうへ上げて入れます。根元の内側に、根元の弧に沿った白い弧を一本、綿毛として抜きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, second row, first column counted from the right: 丸に二本鷹", ja: "右頁、二段目、右から一列目「丸に二本鷹」" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    bookUprightTakanohaBuild(c, inner - RING_GAP, 2);
  },
});


export const maruNiKajiNoHa = defineCrest({
  id: "maru-ni-kaji-no-ha",
  name: { en: "Paper-mulberry leaf in a circle", ja: "丸に梶の葉" },
  reading: "まるにかじのは",
  romaji: "maru ni kaji no ha",
  frame: "ring-medium",
  motifs: [{ motif: "paper-mulberry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["kaji in a ring", "mulberry leaf in a ring"],
  construction: {
    en: "The paper-mulberry leaf inside a ring about a tenth of the diameter thick, a narrow white line between them.",
    ja: "直径の約10分の1の太さの輪の内側に、梶の葉を収め、輪とのあいだに細い白線を残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, third row, second column counted from the right: 丸に梶の葉", ja: "左頁、三段目、右から二列目「丸に梶の葉」" }, read: READ_AT, measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    kajiBuild(c, "paper-mulberry", inner - RING_GAP);
  },
});
