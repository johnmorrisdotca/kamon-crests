import { RING_GAP } from "../construct/builder.ts";
import { CX, CY, R, poly } from "../construct/geo.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { kokumochiUriBuild } from "./drawn/kokumochi-uri.ts";
import { cell } from "./kaku-meyui.ts";
import { mokkoBuild } from "./drawn/leafy.ts";
import { fourLobedMokko, hottaMokkoBuild, kenMokkoBuild, tachiMokkoBuild } from "./drawn/mokko.ts";
import { otaMokkoBuild } from "./drawn/ota-mokko.ts";
import { ryoNoMokkoBuild } from "./drawn/ryo-no-mokko.ts";
import { defineCrest, fam } from "./util.ts";

export const otaMokko = defineCrest({
  id: "ota-mokko",
  name: { en: "Ōta quince", ja: "太田木瓜" },
  reading: "おおたもっこう",
  romaji: "ōta mokkō",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 5, arrangement: "radial" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["太田うり", "太田瓜", "おおたうり"],
  construction: {
    en: "Five broad lobes surround a flower with five three-pointed petals. Between each outer lobe and petal is a separate band with curled ends. The print's lobes reach about 149–157 pixels from the heart, the bands about 100, and the petal tips about 83–91. Each petal has a narrow opening of about 30 pixels. The drawing uses equal 72° turns, a 154-pixel lobe reach scaled to 96 units, a band 8 print pixels wide, a 29-pixel slit, and a round heart of radius 13. The caption likely reads 太田うり. The first cursive character is less clear than 田うり.",
    ja: "外側の五つのふくらみが、先を三つに分けた五枚の花びらを囲みます。ふくらみと花びらの間には、両端が巻いた形の帯を一本ずつ置きます。紋帳では花芯から外のふくらみまで約149〜157ピクセル、帯まで約100ピクセル、花びらの先まで約83〜91ピクセルです。花びらの細いすき間は長さ約30ピクセルです。作図では五つを72度ずつ回して同じ形にし、外のふくらみの154ピクセルを96に縮めます。原寸で、帯の幅は8ピクセル、細いすき間の長さは29ピクセル、花芯の半径は13ピクセルにしました。見出しは「太田うり」と読めますが、最初のくずし字は「田うり」ほどはっきりしません。",
  },
  note: {
    en: "Five unequal repeats are set at equal 72-degree turns. The band ends are plain balls.",
    ja: "五か所の違いは、72度ずつの同じ形にそろえました。帯の先は丸い玉にしました。",
  },
  measured: "Read from the cell, in print pixels: the lobes reach 149 to 157 from the heart, the bands about 100, the petal tips 83 to 91, each band about 8 wide and each slit about 30 long. Chosen: the lobe reach at the mean 154 (scaled to 96 units), the petal tip at 83, the low end of its range, the band width 8, the slit 29, a round heart of radius 13, the band ends as balls on a thin arc, and the petal and slit arcs set by their end points and a small bow of a few pixels. The caption reads 太田うり, with the first cursive character less sure; the name 太田木瓜 is the modern spelling of that caption, which the aliases 太田うり, 太田瓜 and おおたうり keep.",
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "right page, third row, third column from the right: 太田うり (likely)", ja: "右頁、三段目、右から三列目「太田うり」（と思われる）" }, read: "2026-12-08", measured: true },
  build: otaMokkoBuild,
});

export const mokko = defineCrest({
  id: "mokko",
  name: { en: "Quince blossom", ja: "木瓜" },
  reading: "もっこう",
  romaji: "mokkō",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 4, arrangement: "radial" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [
    fam("Ueno", "上野", "うえの"),
    fam("Ogawa", "小川", "おがわ"),
    fam("Kaneko", "金子", "かねこ"),
    fam("Kudo", "工藤", "くどう"),
    fam("Goto", "後藤", "ごとう"),
    fam("Shibata", "柴田", "しばた"),
    fam("Takagi", "高木", "たかぎ"),
    fam("Takada", "高田", "たかだ"),
    fam("Takeuchi", "竹内", "たけうち"),
    fam("Tanaka", "田中", "たなか"),
    fam("Nakayama", "中山", "なかやま"),
    fam("Nishimura", "西村", "にしむら"),
    fam("Hayashi", "林", "はやし"),
    fam("Hirano", "平野", "ひらの"),
    fam("Mori", "森", "もり"),
    fam("Yamada", "山田", "やまだ"),
    fam("Wada", "和田", "わだ"),
    fam("Tsuji", "辻", "つじ"),
    fam("Hori", "堀", "ほり"),
    fam("Otani", "大谷", "おおたに"),
    fam("Okazaki", "岡崎", "おかざき"),
    fam("Sudo", "須藤", "すどう"),
    fam("Sekiguchi", "関口", "せきぐち"),
    fam("Yagi", "八木", "やぎ"),
    fam("Kawashima", "川島", "かわしま"),
  ],
  familySources: [
    { en: "Shibata (Seiwa Genji branch) · Takagi (Seiwa Genji, Yorichika line) · Takeuchi (Seiwa Genji branch) · Tanaka (Seiwa Genji, Yoshiie line, Nitta junior branch) — Numata, Japanese Heraldry, frame 684",
      ja: "柴田（清和源氏支流）、高木（清和源氏頼親流）、竹内（清和源氏支流）、田中（清和源氏義家流新田庶流） — 沼田頼輔『日本紋章学』684コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/684" },
    { en: "Ogawa (Fujiwara, Hidesato line) · Kaneko (Taira, Yoshifumi line) · Goto (Fujiwara, Toshihito line) · Takada (Taira, Takamune line) · Nakayama (Fujiwara branch) · Nishimura (Genji, line not recorded) · Hayashi (Fujiwara branch) · Hirano (Taira, Koremasa line, Hōjō branch) · Mori (Fujiwara branch) · Wada (Taira branch) — Numata, Japanese Heraldry, frame 685",
      ja: "小川（藤原氏秀郷流）、金子（平氏良文流）、後藤（藤原氏利仁流）、高田（平氏高棟流）、中山（藤原氏支流）、西村（源氏、系統不明）、林（藤原氏支流）、平野（平氏維将流北条支流）、森（藤原氏支流）、和田（平氏支流） — 沼田頼輔『日本紋章学』685コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/685" },
    { en: "Ueno (Ban clan) · Yamada (Sugawara clan) — Numata, Japanese Heraldry, frame 686",
      ja: "上野（伴氏）、山田（菅原氏） — 沼田頼輔『日本紋章学』686コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/686" },
    { en: "Kudo (Nanbu retainers, including Kudō Suketaka’s family) — Kinsei Komonjokan, historical record no. 57212, the hut and quince listing",
      ja: "工藤（南部藩の工藤家。工藤祐高の家など） — 近世こもんじょ館、記録57212号「庵内木瓜」", url: "https://komonjokan.net/cgi-bin/komon/kirokukan/kirokukan_view.cgi?code_no=57212&mode=details" },
    { en: "Tsuji (Koma clan) — Japanese Heraldry (1926), frame 686",
      ja: "辻（狛氏） — 『日本紋章学』（1926年）686コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/686" },
    { en: "Hori · Sekiguchi (Seiwa Genji, Ashikaga branch) — Japanese Heraldry (1926), frame 684",
      ja: "堀、関口（清和源氏足利支流） — 『日本紋章学』（1926年）684コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/684" },
    { en: "Otani · Yagi (Kusakabe clan) — Japanese Heraldry (1926), frame 686",
      ja: "大谷、八木（日下部氏） — 『日本紋章学』（1926年）686コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/686" },
    { en: "Okazaki (Genji, branch unrecorded) · Sudo (Fujiwara, Nasu branch) · Kawashima — Japanese Heraldry (1926), frame 685",
      ja: "岡崎（源氏・支流不明）、須藤（藤原氏那須支流）、川島 — 『日本紋章学』（1926年）685コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/685" },
  ],
  aliases: ["quince", "yoko mokko", "yokomokko", "横木瓜"],
  note: {
    en: "Redrawn from 木瓜 in frame 44 of the 1892 crest book, with the side tips at 100. Measured from the middle of each printed line, the band lies about 40 to 47 above and below the heart and 54 to 62 at its sides. The printed upper band reaches about 6 farther from the heart than the lower band, and the heart is about 2 units left of and 2 below the outer lobes' centre. The drawing centres the heart and makes each opposite pair equal. The centres and radii of the band's arcs were chosen to fit the printed band: the top and bottom bands are struck about centres 4 past the heart on the opposite side, with a middle radius of 47.5, and the side bands about centres 26 outward, with a middle radius of 32. Each band was inked 5 wide, leaving a 2.5-wide gap to the lobe. The printed ends turn inward near the diagonals. Here round curls meet the band with tangent arcs and leave a small notch. The flower reaches 38 above and below and 48 at the sides. Each side stamen ends in a round tip at 26, as in the print. The petal's base circle reaches 29 so the tiny extra hole beyond that tip is filled.",
    ja: "1892年の紋帳の44コマにある「木瓜」を、左右の先を100として描き直しました。図の線の太さのまん中で測ると、帯は中心の丸から上下に約40から47、左右に約54から62のところにあります。図では上の帯が下の帯より約6遠くまで出ていて、中心の丸も、外側の裂片全体の中心から左と下に約2ずつずれています。作図では中心の丸を真ん中に置き、向かい合うもの同士を同じ形にしました。帯の弧の中心と半径は、図の帯に合うように選んだもので、図から直接測ったものではありません。上下の帯は、上の帯なら下へ、下の帯なら上へ、中心から4ずらした点を中心に、帯の太さのまん中の半径を47.5にします。左右の帯は、外へ26ずらした点を中心に、帯の太さのまん中の半径を32にします。帯の黒い部分は幅5で、裂片との間に幅2.5の白いすき間を残します。図の帯の端は、斜めの位置で内側に巻いています。作図では、丸い巻きを帯に接する弧でなめらかにつなぎ、小さな切れ込みを残します。花の先は上下に38、左右に48まで伸びます。図と同じように、左右のしべは26のところで丸く終わります。花びらの根元を作る円の半径を29にして、しべの先にあった余分な小さな穴をふさぎました。",
  },
  construction: {
    en: "Four lobes surround a flower with four petals. Each lobe has a broad crown and two round shoulders. Shallow arcs across the top and bottom and tighter arcs about centres farther out at the sides give the inner band its flattened oval shape. A thin white gap separates each band from its lobe. The band's ends curl inwards on the diagonals. Ruled white gaps part the petals, and a short white stamen with a round tip points out from the heart into each petal.",
    ja: "四枚の花びらを持つ花を、四つの裂片で囲みます。各裂片は、外側の幅広い弧と二つの丸い肩で作ります。内側の帯は、上下では曲がりのゆるい弧、左右では外寄りの点を中心にした曲がりのきつい弧で描くので、全体が横に長い形になります。帯と裂片の間には、細い白いすき間を残します。帯の端は斜めの位置で内側に巻きます。花びらは定規で引いた白いすき間で分け、中心の丸からそれぞれの花びらへ、先の丸い短い白いしべを伸ばします。",
  },
  measured: "Frame 44: the height is about four fifths of the width. With the side tips at 100, the flower reaches 38 above and below and 48 at the sides. The tops of the two bands are measured at about 40 to 47 above and below the heart and 54 to 62 at the sides, middle to middle on the printed lines. The arcs used for the two bands have middle radii of 47.5 and 32, and their centres are 4 past the heart and 26 outward respectively; these centres and radii were chosen to fit the cell's band, not read off it. The 5-wide bands leave a 2.5-wide white gap to each lobe. The curl centres sit at about 50 and 38 degrees from the level in each lobe's own frame, set from the printed ends and rounded so their arcs meet smoothly. Each side stamen is 4 wide and reaches 26, and the join circle of radius 29 fills the pinhole beyond its tip. Opposite bands and the two ends of each band are made exactly equal.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, second row, first column from the right: 木瓜", ja: "左頁、二段目、右から一列目「木瓜」" }, read: "2026-12-08", measured: true },
  build(c) {
    fourLobedMokko(c, R);
  },
});

export const maruNiMokko = defineCrest({
  id: "maru-ni-mokko",
  name: { en: "Quince blossom in a circle", ja: "丸に木瓜" },
  reading: "まるにもっこう",
  romaji: "maru ni mokkō",
  frame: "ring-medium",
  motifs: mokko.motifs,
  families: [],
  aliases: ["ringed quince", "ringed mokko"],
  construction: {
    en: "The four-lobed quince set inside a circular band. Its upper and lower lobes are slightly fuller than in the plain crest. The circle and the four lobes share a centre.",
    ja: "四つの裂片を持つ木瓜を円い輪の中に収めます。上下の裂片は、輪のない木瓜よりわずかに高く伸びます。輪と木瓜の中心をそろえます。",
  },
  measured: "Frame 44: the ringed flower is about 0.88 as high as it is wide. Its side lobes reach about 0.84 of the printed outer radius. The construction uses the package's medium ring and leaves the 3.5-unit white gap at the side tips. The upright pair is fuller, at 0.94 of the motif's width, to fill the heavier ring while keeping the horizontal axis longer. Since 木瓜 was redrawn (2026-12-08), the upper and lower bands here are struck about centres 3 out from the heart toward their own lobes, middle radius 47.5, chosen to fit the cell; the side bands are the plain crest's.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, third row, first column from the right: 丸に木瓜", ja: "左頁、三段目、右から一列目「丸に木瓜」" }, read: "2026-11-25", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    fourLobedMokko(c, inner - RING_GAP, undefined, "ringed");
  },
});

export const ioriMokko = defineCrest({
  id: "iori-mokko",
  name: { en: "Quince blossom in a hut", ja: "庵木瓜" },
  reading: "いおりもっこう",
  romaji: "iori mokkō",
  frame: "iori",
  motifs: mokko.motifs,
  families: [
    fam("Ito", "伊藤", "いとう"), fam("Uchida", "内田", "うちだ"), fam("Kudo", "工藤", "くどう"),
    fam("Ito", "伊東", "いとう"),
  ],
  familySources: [
    { en: "Ito (Fujiwara, Tamenori line) · Uchida (Fujiwara branch) — Numata, Japanese Heraldry, frame 685",
      ja: "伊藤（藤原氏為憲流）、内田（藤原氏支流） — 沼田頼輔『日本紋章学』685コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/685" },
    { en: "Kudo (Izu Kudō, Fujiwara Tamenori line) — Kudō clan reference, Fujiwara branch and crest",
      ja: "工藤（伊豆の工藤氏。藤原南家為憲流） — 「工藤氏」の項、藤原南家為憲流と庵木瓜", url: "https://zh.wikipedia.org/wiki/%E5%B7%A5%E8%97%A4%E6%B0%8F" },
    { en: "Ito (Fujiwara) — Japanese Heraldry (1926), frame 685",
      ja: "伊東（藤原氏） — 『日本紋章学』（1926年）685コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/685" },
  ],
  aliases: ["iori ni mokko", "庵に木瓜", "いほりに木瓜"],
  construction: {
    en: "Two ruled slopes meet over a level eave. Two rectangular posts descend from the eave, and the four-lobed quince sits low between them.",
    ja: "定規で引いた二本の斜線を水平な軒の上で合わせます。軒の下に長方形の柱を二本置き、その間の低い位置に四つの裂片を持つ木瓜を収めます。",
  },
  measured: "Frame 44: the roof is a little over three times as wide as it is high. Each post is about one seventh of the roof width and about one and a third times its height. The quince hangs almost from the eave and nearly reaches the feet of the posts. The lobe that points up reaches a little farther than the one that points down. A narrow white gap is kept against the eave and the posts. Since 木瓜 was redrawn (2026-12-08), the lower band is struck about a centre 5 past the heart, middle radius 47.5, chosen to fit the cell's shorter lower lobe; the other bands are the plain crest's.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, third row, third column from the right: いほりに木瓜", ja: "左頁、三段目、右から三列目「いほりに木瓜」" }, read: "2026-11-25", measured: true },
  build(c) {
    const eave = 12;
    const feet = -61;
    c.fill("frame", poly([[CX - 86, CY - eave], [CX, CY - 69], [CX + 86, CY - eave]]));
    for (const side of [-1, 1]) {
      const outer = CX + side * 73;
      const inner = CX + side * 49;
      c.fill("frame", poly([[outer, CY - eave], [inner, CY - eave], [inner, CY - feet], [outer, CY - feet]]));
    }
    fourLobedMokko(c, 46, [0, -30], "hut");
  },
});

export const karaMokko = defineCrest({
  id: "kara-mokko",
  name: { en: "Chinese quince blossom", ja: "唐木瓜" },
  reading: "からもっこう",
  romaji: "kara mokkō",
  frame: "none",
  motifs: mokko.motifs,
  families: [],
  aliases: ["scalloped quince", "karamokko"],
  note: {
    en: "Redrawn on 2026-12-08 from its own cell in the 1892 crest book (frame 44). Made exact rather than copied from the print (rule 16): the print's heart sits about 2 units left of and 3 below the scallops' centre, and its right band is about 4 units narrower than its left; here the heart is centred, opposite bands are equal and each band's two ends mirror each other. Simplified: on each diagonal the print draws a small knot, the upper band hooking down beside a small closed box, and the side bands show a third, short inner line that hooks there; here each band ends in a round curl with a notch, and there is no third line. The white line that parts two lobes is 2.5 wide, the same as the one between band and lobe. The band was read at 38 to 45 above and below the heart and 52 to 59 at the sides, middle to middle on the printed lines with the side tips at 100; its ink is 5 wide, 38.5 to 43.5 and 52.5 to 57.5, so a white line 2.5 wide stands on each printed line. The side bands' centre, 28 out, is read from the cell. Where each band ends (54 degrees from the level line on the upright bands and 26 degrees on the side bands, each about its own band's centre) was set so that the two curls on each diagonal face each other across a white gap, and checked on the overlay with the cell. The curl's bulb, the arcs that blend it into the band and its notch are the package's quince curl, shared with the plain 木瓜, not measured from this cell.",
    ja: "2026年12月8日に、1892年の紋帳にあるこの紋の図（44コマ）から描き直しました。図のばらつきは写さず、きっちりそろえています（ルール16）。図では、中心の丸がふくらみの中心より左に約2、下に約3ずれていて、右の帯は左の帯より約4細くなっています。ここでは中心の丸を真ん中に置き、向かい合う帯を同じ形にし、どの帯も両端を左右対称にしています。簡単にしたところもあります。図では、斜めの位置ごとに小さな結び目があり、上の帯の端が下へ曲がって、その横に小さな四角があります。左右の帯には、そこで曲がる内側の短い三本目の線もあります。ここでは、どの帯の端も切れ込みのある丸い巻きにし、三本目の線は描いていません。裂片どうしを分ける白いすき間は幅2.5で、帯と裂片の間の白いすき間と同じ幅です。左右のふくらみの先を100として、図の線の太さの真ん中どうしで測ると、帯は中心の丸の上下で38から45、左右で52から59です。帯の黒は幅5で、38.5から43.5と52.5から57.5です。こうすると、図の線のところに幅2.5の白いすき間ができます。左右の帯の弧の中心が、中心から外へ28のところにあることも、図から読んでいます。帯の終わる位置（上下の帯は水平の線から54度、左右の帯は26度。どちらもその帯の弧の中心から測ります）は、斜めの位置で二つの巻きが白いすき間をはさんで向かい合うように決め、図と重ねて確かめました。巻きの丸い先、それを帯につなぐ弧、切れ込みは、ふつうの木瓜と共通のこのパッケージの巻きで、この図から測ったものではありません。",
  },
  construction: {
    en: "Each of the quince blossom's four lobes ends in a large round scallop with a smaller one on either side. Three circles make the scallops. Where two neighbouring lobes' scallops cross, a white gap parts them: it runs in toward the centre between two ruled lines 2.5 apart and stops at the lobes' inner edge, short of the bands. Inside the lobes four narrow bands run round the flower: an arc about the centre across the top and bottom, and a tighter arc about a centre farther out at each side, so the bands together are wider than they are tall. Each band curls at both ends, and on each diagonal two curls face each other across a white gap.",
    ja: "木瓜の四つの裂片は、それぞれ大きな丸いふくらみ一つと、その両側の小さなふくらみ二つで終わります。ふくらみは三つの円で作ります。となり合う裂片のふくらみが交わるところでは、白いすき間が裂片どうしを分けます。このすき間は、2.5だけ離した二本の直線ではさまれ、中心の方へのびて、裂片の内側のふちで止まります。帯までは届きません。裂片の内側に、花を囲むように細い帯を四本置きます。上下の帯は中心のまわりの弧、左右の帯は中心から外へ離れた点を中心にした、曲がりのきつい弧で描くので、帯全体は横に長い形になります。どの帯も両端が巻いていて、斜めの位置では、二つの巻きが白いすき間をはさんで向かい合います。",
  },
  measured: "Frame 44, read middle to middle on the printed lines, the side tips at 100: the band runs from 38 to 45 above and below the heart and from 52 to 59 at the sides, an arc about the centre above and below and an arc about a centre 28 out at each side. The single line between band and lobe is a white line 2.5 wide, so the band's ink runs from 38.5 to 43.5 above and below and from 52.5 to 57.5 at the sides. The upper and lower tips reach about four fifths as far as the side tips. The white line that parts two lobes, 2.5 wide, runs from where their scallops cross toward the centre, as the print's line does, and stops at the lobes' inner edge, a white line short of the band. The petals are a little smaller than the plain quince's, as printed: the upper tips at 36 and their shoulders at about 30, the side tips at 48 and their shoulders at about 35. Opposite bands are made equal and each band's two ends mirror each other, where the print's curls differ a little. Where the bands meet on each diagonal the print draws a small knot, the upper band hooking down beside a small closed box, and the side bands show a third, inner line that hooks there; ours ends each band in the package's curled end, a round bulb with a notch, and draws no third line.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, second row, second column from the right: 唐木瓜", ja: "左頁、二段目、右から二列目「唐木瓜」" }, read: "2026-12-08", measured: true },
  build(c) {
    fourLobedMokko(c, R, undefined, "kara");
  },
});

/** How far 唐木瓜's scallops reach from the centre, in the page's units, as the plain crest draws them with its reach at 96. */
const KARA_MOKKO_REACH = 96;

export const maruNiKaraMokko = defineCrest({
  id: "maru-ni-kara-mokko",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 44, where the book prints its quinces, has the scalloped quince alone (唐木瓜, left page, second row, second column from the right) and rings the plain quince (丸に木瓜, left page, third row, first column from the right), a jewelled quince (丸ニ玉木瓜, left page, fourth row, second column from the right) and a quince peeping from a thread ring (糸ワニのぞきもくかう, left page, fourth row, first column from the right), but never the scalloped one. The blossom is the package's 唐木瓜 kara-mokko, measured from that 唐木瓜 cell, drawn smaller, set in the package's medium ring with the package's white inside it (rule 6). Its side scallops, which reach the layout circle itself, 96 from the centre, are scaled to 0.79 of the radius, so they meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の木瓜が並ぶ44コマには、唐木瓜だけの図（「唐木瓜」、左頁、二段目、右から二列目）はありますが、輪に入っているのは、ふつうの木瓜（「丸に木瓜」、左頁、三段目、右から一列目）、玉木瓜（「丸ニ玉木瓜」、左頁、四段目、右から二列目）、糸輪からのぞく木瓜（「糸ワニのぞきもくかう」、左頁、四段目、右から一列目）で、唐木瓜を輪に入れた図はありません。花は、紋帳の「唐木瓜」のコマから測った、このパッケージの「唐木瓜」です。小さくして、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。図の円の半径を96とすると、左右のふくらみは中心から96、つまり図の円まで届きます。このふくらみを、半径の0.79倍まで縮め、輪の内側の白に接するようにしています。",
  },
  name: { en: "Chinese quince blossom in a circle", ja: "丸に唐木瓜" },
  reading: "まるにからもっこう",
  romaji: "maru ni kara mokkō",
  frame: "ring-medium",
  motifs: mokko.motifs,
  families: [],
  aliases: ["ringed scalloped quince"],
  construction: {
    en: "The quince blossom with scalloped lobes, scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.",
    ja: "先が三つのふくらみになった四つの裂片をもつ木瓜を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。",
  },
  source: karaMokko.source,
  build(c) {
    const inner = c.ring("ring-medium");
    fourLobedMokko(c, (R * (inner - RING_GAP)) / KARA_MOKKO_REACH, undefined, "kara");
  },
});

export const hottaMokko = defineCrest({
  id: "hotta-mokko",
  name: { en: "Hotta quince blossom", ja: "堀田木瓜" },
  reading: "ほったもっこう",
  romaji: "Hotta mokkō",
  frame: "none",
  motifs: [{ motif: "black-disc", count: 1, arrangement: "single" }, ...mokko.motifs],
  families: [fam("Hotta", "堀田", "ほった")],
  aliases: ["hotta", "hotta quince"],
  construction: {
    en: "An upright quince with four white cutouts in a black disc. The end lobes reach almost to the outer circle. Between the four curled bands is a tall flower with a round centre.",
    ja: "黒い円の中に四つの白い抜きを入れ、木瓜を縦長に描きます。上下の裂片は外円の近くまで伸びます。四つの巻いた帯の間には、円い中心を持つ縦長の花を置きます。",
  },
  measured: "Frame 44: the side cutouts extend a little over four fifths of the outside radius, and the upright pair nearly reach the rim. The side cutouts are tall with rounded ends. The inner flower has longer vertical petals and a circular heart. The upper and lower margins are regularised where the print meets the cell border.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, first row, first column from the right: 堀田木瓜", ja: "左頁、一段目、右から一列目「堀田木瓜」" }, read: "2026-11-25", measured: true },
  build(c) {
    hottaMokkoBuild(c, R);
  },
});

export const uri = defineCrest({
  id: "ka",
  name: { en: "Melon-frame flower", ja: "窠" },
  reading: "か",
  romaji: "ka",
  frame: "mokko",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["くわ"],
  construction: {
    en: "Five broad lobes about the outside circle. Each lobe has two rounded shoulders and a curled band inside it. Five three-tipped petals, each with a short white stamen, meet around the small round heart.",
    ja: "外円に沿って五つの幅広い裂片を置きます。各裂片には二つの丸い肩があり、その内側に両端を巻いた帯を置きます。短い白いしべと三つの丸い先端を持つ花びらが五枚あり、小さな円い中心を囲みます。",
  },
  measured: "Frame 28: five rounded lobes are contained by the outside circle. The curled bands reach about three quarters of the outside radius and the flower reaches three fifths. The heart is about one tenth of the outside radius. The paper between the five petals and round the heart has been evened out.",
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "right page, fourth row, second column from the right: くわ (窠)", ja: "右頁、四段目、右から二列目「くわ」（窠）" }, read: "2026-11-25", measured: true },
  build(c) {
    mokkoBuild(c, "frame", "plum", R, "uri");
  },
});

export const kokumochiUri = defineCrest({
  id: "kokumochi-uri",
  name: { en: "Melon on a black disc", ja: "石持ち瓜" },
  reading: "こくもちうり",
  romaji: "kokumochi uri",
  frame: "none",
  motifs: [{ motif: "black-disc", count: 1, arrangement: "single" }, { motif: "quince-lobes", count: 5, arrangement: "radial" }, { motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["石持瓜"],
  source: cell(28, "right page, row 3, second column from the right: 石持瓜", "右頁、三段目、右から二列目「石持瓜」"),
  measured: "A solid disc carries five broad rounded openings near its edge. Each opening has a long curved crown. Five pairs of narrow curls surround the central flower, whose five pointed petals each have a short stamen.",
  construction: {
    en: "Strike the black disc and cut five pale lobes from it. Leave a circular field inside the openings. Set narrow curls around the five-petal flower, with a white stamen cut into each petal.",
    ja: "黒い円から五つの白い裂片を抜きます。抜いた部分の内側に丸い白地を残し、五枚の花びらのまわりに細い巻きを置きます。花びらには白いしべを入れます。",
  },
  build: kokumochiUriBuild,
});

export const maruNiTamaMokko = defineCrest({
  id: "maru-ni-tama-mokko",
  name: { en: "Jewel quince blossom in a circle", ja: "丸に玉木瓜" },
  reading: "まるにたまもっこう",
  romaji: "maru ni tama mokkō",
  frame: "ring-medium",
  motifs: [{ motif: "quince-lobes", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニ玉木瓜"],
  construction: {
    en: "Four round petals meet at the centre of a ring. Each petal has three nested white arcs and narrows between two ruled seams. The side petals are longer than the upper and lower pair.",
    ja: "輪の中心で四枚の丸い花びらを合わせます。各花びらには三重の白い弧があり、定規で引いた二本のすき間の間で細くなります。左右の花びらは上下より長く伸びます。",
  },
  measured: "Frame 44: the side petals reach about four fifths of the ring radius and the upright pair reaches about 0.86 of the side pair. The three nested arcs on each petal rise roughly 0.23, 0.36 and 0.56 of the side reach. Their white width is regularised to three units at full motif size.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, fourth row, second column from the right: 丸ニ玉木瓜", ja: "左頁、四段目、右から二列目「丸ニ玉木瓜」" }, read: "2026-11-25", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    tachiMokkoBuild(c, inner - RING_GAP);
  },
});

export const kenMokko = defineCrest({
  id: "ken-mokko",
  name: { en: "Sword quince blossom", ja: "剣木瓜" },
  reading: "けんもっこう",
  romaji: "ken mokkō",
  frame: "none",
  motifs: [mokko.motifs[0], { motif: "sword", count: 4, arrangement: "radial" }],
  families: [fam("Sano", "佐野", "さの")],
  familySources: [
    { en: "Sano (Fujiwara, Hidesato line) — Numata, Japanese Heraldry, frame 685",
      ja: "佐野（藤原氏秀郷流） — 沼田頼輔『日本紋章学』685コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/685" },
  ],
  aliases: ["four sword quince"],
  construction: {
    en: "Four blades fall between the four lobes of the quince. A blade is narrow at the heart and widens into two curved shoulders before the point. The bands and petals stop a white gap short of its edges.",
    ja: "木瓜の四つの裂片の間に四本の剣を置きます。剣は花の中心で細くなり、二つの曲がった肩へ広がって尖ります。帯と花びらは、剣の縁から白いすき間を残して止めます。",
  },
  measured: "Frame 44: the four blades point diagonally between the lobes. The shoulders are about one third of the motif radius across and the tip reaches about 0.88 of the radius. The blade edges and the gaps beside them are cut on circles struck from the same centres.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, third row, second column from the right: 剣木瓜", ja: "左頁、三段目、右から二列目「剣木瓜」" }, read: "2026-11-25", measured: true },
  build(c) {
    kenMokkoBuild(c, R);
  },
});

export const maruNiKenMokko = defineCrest({
  id: "maru-ni-ken-mokko",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 44, where the book prints its quinces, has the quince in a ring (丸に木瓜, left page, third row, first column) and the sword quince (釼木瓜) beside it, but not the sword quince in a ring. The motif is the package's 剣木瓜 ken-mokko, measured from its cell, frame 44, left page, third row, second column from the right (釼木瓜), drawn smaller, set in the package's medium ring with the package's white inside it (rule 6). The outer edges of its four lobes, the farthest part from the centre, meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の木瓜が並ぶ44コマには、輪に入った木瓜（「丸に木瓜」、左頁、三段目、右から一列目）と、その隣に剣木瓜（「釼木瓜」）はありますが、輪に入った剣木瓜はありません。図柄は、紋帳の44コマ、左頁、三段目、右から二列目の「釼木瓜」から測った、このパッケージの「剣木瓜」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。四つの裂片の外の縁（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Sword quince blossom in a circle", ja: "丸に剣木瓜" },
  reading: "まるにけんもっこう",
  romaji: "maru ni ken mokkō",
  frame: "ring-medium",
  motifs: kenMokko.motifs,
  families: [],
  aliases: ["sword quince ring", "丸に釼木瓜"],
  construction: { en: "The sword quince blossom scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "剣木瓜を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: kenMokko.source,
  build(c) {
    const inner = c.ring("ring-medium");
    kenMokkoBuild(c, inner - RING_GAP);
  },
});

export const mitsuUri = defineCrest({
  id: "mitsu-uri",
  name: { en: "Three melons", ja: "三つ瓜" },
  reading: "みつうり",
  romaji: "mitsu uri",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["three-lobed melon", "mitsuuri"],
  construction: {
    en: "Three broad lobes on the compass circle, with one at the top. A curled band and a small three-tipped petal sit inside each lobe. The petals share a round heart.",
    ja: "外円に沿って三つの幅広い裂片を並べ、うち一つを上に置きます。各裂片の内側には巻いた帯と三つの丸い先端を持つ小さな花びらを置き、花びらは円い中心を共有します。",
  },
  measured: "Frame 28: the upper lobe and its partners reach the outer circle. The curled bands lie around 0.52 of its radius and the tips of the three inner petals reach about 0.43. The three axes stand 120 degrees apart. The shoulders of the top lobe are set farther apart, as in the print. Two tangent arcs widen each end of the inner band into a hooked bulb.",
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "right page, second row, fourth column from the right: 三ッ瓜", ja: "右頁、二段目、右から四列目「三ッ瓜」" }, read: "2026-11-25", measured: true },
  build(c) {
    mokkoBuild(c, "quince-lobes", "quince-lobes", R, "three", true);
  },
});

export const ryuNoTsume = defineCrest({
  id: "ryu-no-tsume",
  name: { en: "Dragon's claws", ja: "龍の爪" },
  reading: "りゅうのつめ",
  romaji: "ryū no tsume",
  frame: "none",
  motifs: [{ motif: "dragon", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["りやうの爪", "竜の爪"],
  construction: {
    en: "Strike the two circles of the band about the centre. The heart is three round lobes, one in each gap between two claws, each struck about its own centre a little out from the middle. Each cap is three round lobes, the middle one farthest out, laid over the band. Each claw is a circle set a little left of the axis, with an arc from each side of it to the centre, so that all three curl the one way; a white vein follows the arc of its middle. It is laid over its cap and the heart. Build the cap and the claw at the top and one lobe of the heart beside them, then each again at each third turn.",
    ja: "中心のまわりに、輪の円を二つ描きます。中心の形は丸を三つ合わせた形で、爪と爪の間に一つずつあり、それぞれ中心から少し外にずらした点を中心にして描きます。ふくらみは丸を三つ合わせた形で、真ん中の丸がいちばん外に出ます。これを輪の上に重ねます。爪は、軸より少し左に置いた円の両わきから中心へ弧を引いた形で、三つとも同じ向きに曲がります。真ん中には、弧の白い筋を一本入れます。これをふくらみと中心の形の上に重ねます。上にふくらみと爪を作り、そのとなりに中心の丸を一つ作り、それぞれ三分の一回転ずつ回して、あと二か所にも作ります。",
  },
  measured: "Read from the cell, in print pixels about the band's centre, at 0.64 of the package's units to a pixel. The band's outer line is about 137 to 143 out and its inner line 106 to 112 (140 and 110 adopted, 90 and 70 units). The heart is three round lobes, one between each pair of tongues, each an arc about its own centre: the upper left one has a radius of about 31 about a point 11 from the hub, the right one 28 about a point 12 out, and the lower one 23 about a point 17 out, each centre lying out along the middle of its gap, and each lobe reaching about 40 from the hub. Adopted: three equal lobes of radius 28 about points 12.5 out (18 units about points 8 out, reaching 26). Each cap has three round bumps about 46 across, the middle one farthest out: the top cap reaches 158 with shoulders at 143, the lower caps about 145 with side bumps at 135 to 139. Adopted: a middle lobe of radius 25 about a point 125 out (16 units, 80 out, so the caps reach the layout circle at 96) and side lobes of radius 23.5 about points 31 either side of the axis and 112.5 out (15 units, 20 and 72). The upright tongue is 107 long and 55 wide, round at its outer end and straight-sided to a point at the hub; its half-width, read at eleven places along it, follows a circle of radius 27 with a tangent from each flank to the hub, within about 3 pixels. The lower tongues end 98 and 102 from the centre and are about 58 wide. Both books curl the tongues the one way, the 1891 one more strongly; in this cell the middle of each round end stands 5 to 8 degrees anticlockwise of the third it starts on. The adopted tongue is a circle of 18 units about a point 49.5 out, 6 degrees left of the axis, with arcs from its sides to the centre; its middle arc leaves the centre 6 degrees to the right. Made equal (rule 16): the print's tongues point about 358, 112 and 235 degrees clockwise from the top, its two lower tongues are fatter (one with a straight lower edge) and its caps differ by up to 13 pixels in reach; the cap and the tongue are built once on the upright axis and one lobe of the heart half way to the next axis, each turned by exact thirds, and the band, the heart and the three axes share one centre (the print's hub stands about 4 pixels up and left of the band's centre). The upright tongue's vein is a pair of lines about 8 pixels apart and each lower tongue has a single line off its middle; one white vein 3 units wide is drawn along the middle arc of each. A dash and a dot inside the lower left tongue are not drawn. The white round each cap and tongue is 2 units, the width of the printed line, and the tongues stop 3 units short of the centre so that their points do not run together.",
  note: { en: "The print's three claws, caps and heart lobes differ in size and lean. The drawing repeats the upright claw, one cap and one lobe of the heart at exact thirds.", ja: "紋帳の三つの爪とふくらみと中心の丸は、大きさも向きも少しずつ違います。まっすぐ立つ爪と、ふくらみ一つと、中心の丸一つを、三分の一回転ずつ回して描きました。" },
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, third row, first column from the right: りやうの爪", ja: "右頁、三段目、右から一列目「りやうの爪」" }, read: "2026-12-21", measured: true },
  build: ryoNoMokkoBuild,
});
