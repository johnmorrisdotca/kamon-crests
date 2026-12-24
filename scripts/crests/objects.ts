// Crests of made things: feathers, fans, wheels, a ship, the moon, and the patterns that became crests.
import { RING_GAP } from "../construct/builder.ts";
import { READ, SHINSEN_MONCHO } from "./books.ts";
import { CX, Path, R, ngonPoints, poly } from "../construct/geo.ts";
import { asanohaBuild, fanBuild, katabamiBuild, mikazukiBuild, wheelBuild as genjiWheel, yotsumeBuild } from "./drawn/plain.ts";
import { funeBuild } from "./drawn/fune.ts";
import { shippoBuild } from "./drawn/shippo.ts";
import { gohonOgiBuild, uchiwaBuild } from "./drawn/fans.ts";
import { mokkoBuild } from "./drawn/leafy.ts";
import { chigaiTakanohaBuild } from "./drawn/takanoha.ts";
import { toriiBuild } from "./drawn/torii.ts";
import { gionMamoriBuild } from "./drawn/gion.ts";
import { takaraBuild } from "./drawn/takara.ts";
import { kakuTakaraMusubiBuild } from "./drawn/kaku-takara-musubi.ts";
import { maruNiTakaraMusubiBuild } from "./drawn/maru-ni-takara-musubi.ts";
import { eirakuBuild } from "./drawn/eiraku.ts";
import { defineCrest, fam } from "./util.ts";

const rect = (x0: number, y0: number, x1: number, y1: number): Path => poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);

export const chigaiTakanoha = defineCrest({
  id: "chigai-takanoha",
  measured: "Measured from 違鷹 in frame 21 of the 1892 crest book (right page, fourth row, first column from the right), at the frame's full size. The book prints the crest in outline; each of its lines is drawn here as a white line of the package's hair weight, 1.6 on the page and so 1.75 in the units below, in black feathers, because an outline shows no width for it. The numbers are read from the feather in front, the only one in full view. The unit is a hundredth of half its length, from its tip to the outermost line of its quill end: 1.62 pixels of the frame. The two shafts lie 44 to 45 degrees from level: drawn 45. In the book the crossing stands 5 nearer the tip than the middle on the feather in front and 5 nearer the quill on the one behind: drawn at the middle of both, the tip at 100 and the quill end at -100. The feather is 93 to 95 wide, its sides straight and its ends round: half its width is drawn 46.5, and each end is a half circle of that radius. The quill end is three lines, 8 apart where they cross the shaft: the end's circle is struck at -53.5, -45.5 and -37.5, the outermost the feather's edge and the other two white arcs that stop 10 degrees short of the sides. The shaft is two lines about 5 apart: drawn 2.6 each side of the middle, from 1 inside the quill end to the tip (ruled to 101 and cut off by the feather's edge). It runs 5 past the quill end, to 105, drawn there as a bar 5.2 wide that starts 3 inside the edge. Each bar is three lines 5.7 apart along the shaft; the middle lines meet the shaft 75 and 141 from the tip, at 25 and -41. Their arms stand upright and level on the page, half a right angle to the shaft, and run to the feather's edge (ruled 70 out and cut off by it). The feather behind is cut away one hair line clear of the one in front. On the book's feather behind, the bars stand nearer the tip (about 60 and 105 from it); ours carries the front feather's bars on both. In this crest the shaft ends, 105, are drawn at the layout circle, 96.",
  name: { en: "Crossed hawk feathers", ja: "違い鷹の羽" },
  reading: "ちがいたかのは",
  romaji: "chigai takanoha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "crossed" }],
  families: [
    fam("Asano", "浅野", "あさの"),
    fam("Ota", "太田", "おおた"),
    fam("Ono", "小野", "おの"),
    fam("Kobayashi", "小林", "こばやし"),
    fam("Goto", "後藤", "ごとう"),
    fam("Nishimura", "西村", "にしむら"),
    fam("Noguchi", "野口", "のぐち"),
    fam("Yamaguchi", "山口", "やまぐち"),
    fam("Yamamoto", "山本", "やまもと"),
    fam("Nagai", "永井", "ながい"),
    fam("Hayakawa", "早川", "はやかわ"),
    fam("Oka", "岡", "おか"),
    fam("Tomita", "富田", "とみた"),
    fam("Yagi", "八木", "やぎ"),
  ],
  familySources: [
    { en: "Asano — Japanese Wikipedia, Asano clan, records crossed hawk feathers",
      ja: "浅野 — 日本語版ウィキペディア「浅野氏」に違い鷹の羽の記載があります。", url: "https://ja.wikipedia.org/wiki/%E6%B5%85%E9%87%8E%E6%B0%8F" },
    { en: "Ota (Fujiwara, Hidesato line) · Ono (Taira, Yoshifumi line, Chichibu branch) · Kobayashi (Fujiwara branch) · Goto (Fujiwara, Toshihito line) · Noguchi (Fujiwara, Yoshikado line) — Numata, Japanese Heraldry, frame 453",
      ja: "太田（藤原氏秀郷流）、小野（平氏良文流秩父支流）、小林（藤原氏支流）、後藤（藤原氏利仁流）、野口（藤原氏良門流） — 沼田頼輔『日本紋章学』453コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/453" },
    { en: "Nishimura (Fujiwara branch) · Yamaguchi (Tatara clan) · Yamamoto (Fujiwara branch) — Numata, Japanese Heraldry, frame 454",
      ja: "西村（藤原氏支流）、山口（多多良氏）、山本（藤原氏支流） — 沼田頼輔『日本紋章学』454コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/454" },
    { en: "Nagai (Taira) · Hayakawa (Genji, branch unrecorded) · Tomita — Japanese Heraldry (1926), frame 453",
      ja: "永井（平氏）、早川（源氏・支流不明）、富田 — 『日本紋章学』（1926年）453コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/453" },
    { en: "Oka (Ono clan) · Yagi (Kusakabe clan) — Japanese Heraldry (1926), frame 454",
      ja: "岡（小野氏）、八木（日下部氏） — 『日本紋章学』（1926年）454コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/454" },
  ],
  aliases: ["hawk feathers", "takanoha", "asano", "crossed feathers"],
  construction: {
    en: "Two feathers of one size crossed at right angles at their middles, each half a right angle from upright, the one whose tip is at the upper right in front. A feather is two ruled sides and two half circles of its own width. Its shaft is two white lines along its whole length, and comes out past the quill end as a short bar. Two bars cross the feather, each three white chevrons with their points on the shaft, their arms upright and level on the page. The quill end's circle is struck twice more inside the feather, as two white arcs of down.",
    ja: "同じ大きさの鷹の羽を二枚、真ん中で直角に交差させ、それぞれ垂直から45度傾け、先が右上を向く羽を手前にします。羽は、定規で引いた二本の辺と、羽と同じ幅の半円二つでできます。羽軸は羽の全長に沿った二本の白線で表し、根元の外へ短い棒となって出ます。羽を横切る斑は二か所で、それぞれ羽軸の上に頂点を置いた三本の白い山形です。山形の腕は、紙面の縦と横に合わせます。根元の円を羽の内側にあと二回描き、その二本の弧を綿毛として白く抜きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, fourth row, first column from the right: 違鷹", ja: "右頁、四段目、右から一列目「違鷹」" }, read: "2026-12-06", measured: true },
  build(c) {
    chigaiTakanohaBuild(c, R);
  },
});

export const maruNiChigaiTakanoha = defineCrest({
  id: "maru-ni-chigai-takanoha",
  measured: "Measured from 丸にちがひ鷹 in frame 21 of the 1892 crest book (right page, first row, first column from the right), at the frame's full size. The cell draws the same pair as 違鷹 on the same page, in a ring: its front feather is 195 long and 90 wide in grid units of 1.27 pixels, 0.46 as wide as long where the plain cell's is 0.47, with the same two bars of three lines, three lines at the quill end and the shaft running past it. So the feathers are those of 違鷹 (right page, fourth row, first column from the right), every number as in that crest's note, but drawn with the shaft ends at 75.7, the ring's inner edge less the white, so that its white lines are 1.26 on the page. The book's ring is about a tenth of its outer radius thick and the shaft ends nearly touch it. Ours is the package's medium ring, 16.8 of 96, with the package's white of 3.5 inside it, so the feathers are smaller in the ring than the book's. No measure of the ring comes from the book.",
  name: { en: "Crossed hawk feathers in a circle", ja: "丸に違い鷹の羽" },
  reading: "まるにちがいたかのは",
  romaji: "maru ni chigai takanoha",
  frame: "ring-medium",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "crossed" }],
  families: [
    fam("Asano", "浅野", "あさの"),
    fam("Kikuchi", "菊池", "きくち"),
  ],
  familySources: [
    { en: "Asano — Harimaya shows crossed hawk feathers in a ring for the Asano clan",
      ja: "浅野 — 播磨屋「浅野氏」に丸に違い鷹の羽が載っています。", url: "http://www2.harimaya.com/sengoku/html/asano_k.html" },
    { en: "Asano — Japanese Wikipedia, Hawk-feather crests, records the ringed form for the Ako house",
      ja: "浅野 — 日本語版ウィキペディア「鷹の羽」に赤穂浅野家の紋として丸に違い鷹の羽が載っています。", url: "https://ja.wikipedia.org/wiki/%E9%B7%B9%E3%81%AE%E7%BE%BD" },
    { en: "Kikuchi — Japanese Wikipedia, Kikuchi clan: crest 並び鷹の羽, and in Mutsu 丸に並び鷹の羽 and 丸に違い鷹の羽",
      ja: "菊池 — 日本語版ウィキペディア「菊池氏」。家紋は並び鷹の羽。陸奥では丸に並び鷹の羽・丸に違い鷹の羽", url: "https://ja.wikipedia.org/wiki/%E8%8F%8A%E6%B1%A0%E6%B0%8F" },
  ],
  aliases: ["asano ring"],
  construction: { en: "The crossed feathers inside a ring about a tenth of the diameter thick, the ends of their shafts a narrow white line from it and their tips a little further in.", ja: "直径の約10分の1の太さの輪の中に違い鷹の羽を収め、羽軸の端を輪から細い白線一本分だけ離します。羽の先はそれより少し内側です。" },
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, first row, first column from the right: 丸にちがひ鷹", ja: "右頁、一段目、右から一列目「丸にちがひ鷹」" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    chigaiTakanohaBuild(c, inner - RING_GAP);
  },
});

export const ogi = defineCrest({
  id: "ogi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: no cell is captioned 扇 alone, and 35 L r2 c2 ひらき末扇 is another fan. The nearest five-ribbed fan is the fan of 五本骨日の丸扇 (frame 35, right page, third row, fourth column), the cell the package's 五本骨扇 gohonbone-ogi is measured from. Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。「扇」とだけ書かれた図はなく、35コマ、左頁、二段目、右から二列目の「ひらき末扇」は別の扇です。いちばん近い五本骨の扇は「五本骨日の丸扇」（35コマ、右頁、三段目、右から四列目）の扇で、このパッケージの「五本骨扇」はこの図から測っています。この紋の寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Open fan", ja: "扇" },
  reading: "おうぎ",
  romaji: "ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [fam("Maruyama", "丸山", "まるやま")],
  familySources: [
    { en: "Maruyama (Saga Genji) — Numata, Japanese Heraldry, frame 565",
      ja: "丸山（嵯峨源氏） — 沼田頼輔『日本紋章学』565コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/565" },
  ],
  aliases: ["fan", "folding fan", "ougi", "satake"],
  construction: {
    en: "An open folding fan. The paper is the band between two arcs about the pivot, 56 degrees each side of upright, with thin white fold lines; a guard runs up each edge and five ribs fan out between them from the pivot.",
    ja: "開いた扇です。地紙は、要を中心とする二つの弧にはさまれた帯で、垂直から左右に56度ずつ開き、細い白い折り目を入れます。両端に親骨を一本ずつ、その間に要から五本の骨を広げます。",
  },
  build(c) {
    fanBuild(c, "fan", null, R);
  },
});

export const hinomaruOgi = defineCrest({
  id: "hinomaru-ogi",
  name: { en: "Sun-disc fan", ja: "日の丸扇" },
  reading: "ひのまるおうぎ",
  romaji: "hinomaru ōgi",
  frame: "none",
  motifs: [
    { motif: "fan", count: 1, arrangement: "single" },
    { motif: "sun-disc", count: 1, arrangement: "single" },
  ],
  families: [fam("Satake", "佐竹", "さたけ")],
  aliases: ["hinomaru fan", "satake", "fan with sun", "五本骨扇に月丸", "佐竹扇"],
  construction: {
    en: "The open five-bone fan with a sun disc in its paper. The disc is a circle on the fan's axis, with a white line all round it; the white touches the paper's inner edge at the foot, and the top stands just under the paper's outer edge.",
    ja: "五本骨の開いた扇の地紙に、日の丸を入れます。日の丸は扇の中心線の上にある円で、まわりを白い線で囲みます。その白い線は下の端で地紙の内側の縁に接し、上の端は地紙の外側の縁のすぐ下にあります。",
  },
  measured: "The fan is the five-bone fan (gohonbone-ogi), which was measured from this same cell without its disc. The disc, measured at the frame's full size in the same grid units of 1.6 pixels (half the fan's width 99): its printed circle fitted by least squares (rms 0.7 units) has a radius of 29.5 to the middle of the line, and its centre stands on the fan's axis (0.3 units off) 85 above the pivot, so its top is 4.5 below the paper's outer edge (119) and its foot lies on the paper's inner printed line (55.5, the line running 54 to 57): in the book the two circles share that line at the foot. So the disc is placed by that touch, as the construction says: its white ring meets the paper's inner edge (54), which puts the centre at 54 + 29.5 + 0.825 = 84.3 above the pivot, 0.7 under the fitted 85 and within the fit's rms; the top of the ring is then 4.4 under the outer edge. Placed at the fitted 85, a sliver of black paper 0.7 wide would be left between the ring and the edge. The book prints every crest in outline, a black disc as much as a white one (its 石持 crests are outline circles too), so the cell does not say which the sun is; it is drawn black, as the paper is and as the drawing before had it, with the package's hair of white (1.65 in these units) where its printed line is, the white falling either side of the line's middle. The drawing published before stood the disc on the paper's upper edge, half outside it, on a different fan; nothing of it is kept. No number is taken from a Wikimedia Commons picture.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, third row, fourth column from the right: 五本骨日の丸扇", ja: "右頁、三段目、右から四列目「五本骨日の丸扇」" }, read: "2026-12-06", measured: true },
  build(c) {
    gohonOgiBuild(c, "fan", R, "sun-disc");
  },
});

export const maruNiHinomaruOgi = defineCrest({
  id: "maru-ni-hinomaru-ogi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 35, where the book prints its fans, has 五本骨日の丸扇 (right page, third row, fourth column) with no ring, and no sun-disc fan in a ring. The motif is the package's 日の丸扇 hinomaru-ogi, measured from that cell, set in the package's medium ring (rule 6) the way 丸に五本骨扇 sets the plain fan: the smallest circle round the fan stands a narrow white line inside the ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の扇が並ぶ35コマには「五本骨日の丸扇」（右頁、三段目、右から四列目）がありますが、輪はなく、輪に入った日の丸扇もありません。図柄は、その図から測った、このパッケージの「日の丸扇」です。「丸に五本骨扇」と同じように、このパッケージの中輪（ルール6）に入れ、扇がちょうど収まる最小の円を、輪から細い白線一本分だけ離しています。",
  },
  name: { en: "Sun-disc fan in a circle", ja: "丸に日の丸扇" },
  reading: "まるにひのまるおうぎ",
  romaji: "maru ni hinomaru ōgi",
  frame: "ring-medium",
  motifs: hinomaruOgi.motifs,
  families: [],
  aliases: ["hinomaru fan in a ring", "fan with sun in a circle"],
  construction: { en: "The sun-disc fan set in a ring about a tenth of the diameter thick, the smallest circle round the fan a narrow white line from the ring.", ja: "直径の約10分の1の太さの輪の中に、日の丸扇を置きます。扇がちょうど収まる最小の円を、輪から細い白線一本分だけ離します。" },
  source: hinomaruOgi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    gohonOgiBuild(c, "fan", inner - RING_GAP, "sun-disc");
  },
});

export const gohonboneOgi = defineCrest({
  id: "gohonbone-ogi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has no plain five-ribbed fan. Every part of it is the fan of 五本骨日の丸扇 (frame 35, right page, third row, fourth column), measured from that cell and drawn without its sun disc.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。五本骨の扇だけの図はありません。どの部分も「五本骨日の丸扇」（35コマ、右頁、三段目、右から四列目）の扇で、その図から測り、日の丸をのぞいて描いています。",
  },
  measured: "The 1892 crest book has no cell for the plain five-bone fan. It is measured from the fan of the book's 五本骨日の丸扇 (frame 35, right page, third row, fourth column from the right), the same fan with a sun disc on its paper, and drawn without the disc. Measured at the frame's full size, in grid units of 1.6 pixels, half the fan's width 99. In those units the pivot stands 43 below the middle of the cell's fan. The paper is the band between circles of 119 and 54 about it (its top stands 120 from the pivot, its corners 116.5 and 121; its lower edge 53 to 57). The left edge of the paper lies 57 degrees from upright and the guard 55.5: drawn 56 each, with the bones 28 degrees apart, where the book has them 27 to 33. A bone is two lines 4 to 5 apart, drawn 5 wide, the middle one wider in the book; the guard is 7 wide and reaches the paper's outer edge, 119, with a tail 34 beyond the pivot. The other four bones pass under the guard and come out 30 to 34 beyond the pivot, drawn 32, as butts with a round end of 4.5 that are narrow where they start. The book shows no rivet. The white beside the guard and between the bones' tops and the paper is the package's hair weight, 1.6 on the page and so 1.65 in these units (the fan's enclosing circle, 98.7, is drawn at 96), because the book prints the crest in outline and shows no width for it; the bones' tops therefore stand at 52.35.",
  name: { en: "Five-rib fan", ja: "五本骨扇" },
  reading: "ごほんぼねおうぎ",
  romaji: "gohonbone ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [
    fam("Ono", "大野", "おおの"),
    fam("Nagai", "永井", "ながい"),
    fam("Uehara", "上原", "うえはら"),
  ],
  familySources: [
    { en: "Ono (Taira) — Numata, Japanese Heraldry, frame 565",
      ja: "大野（平氏） — 沼田頼輔『日本紋章学』565コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/565" },
    { en: "Nagai (Fujiwara) · Uehara — Japanese Heraldry (1926), frame 565",
      ja: "永井（藤原氏）、上原 — 『日本紋章学』（1926年）565コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/565" },
  ],
  aliases: ["five-bone fan", "fan", "ogi", "gohonbone"],
  construction: {
    en: "An open folding fan of five bones. The paper is the band between two circles about the pivot, from the outer edge of the left bone to the white beside the guard on the right; the bones stand at 28 degrees from one another, the guard a plain bar on top with a white either side of it. The other four pass under the guard, showing below the paper, and come out beyond the pivot as round-ended butts that are narrow where they start.",
    ja: "五本の骨のある、開いた扇です。地紙は、要を中心とする二つの円にはさまれた帯で、左は左端の骨の外側の縁から、右は親骨のわきの白までです。骨は28度おきに並べ、親骨は右に置いた平らな棒で、両側に細い白を残します。ほかの四本は親骨の下を通り、地紙より下にも見えて、要を越えたところで先の丸い骨尻になり、付け根は細くなります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, third row, fourth column from the right: 五本骨日の丸扇 (the fan, without its sun disc)", ja: "右頁、三段目、右から四列目「五本骨日の丸扇」（日の丸を除いた扇）" }, read: "2026-12-06", measured: true },
  build(c) {
    gohonOgiBuild(c, "fan", R);
  },
});

export const maruNiGohonboneOgi = defineCrest({
  id: "maru-ni-gohonbone-ogi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has no five-ribbed fan in a ring. Its fan is the package's 五本骨扇 gohonbone-ogi, measured from the fan of 五本骨日の丸扇 (frame 35, right page, third row, fourth column) without its sun disc, set in the package's medium ring (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。輪に入った五本骨の扇の図はありません。扇はこのパッケージの「五本骨扇」で、「五本骨日の丸扇」（35コマ、右頁、三段目、右から四列目）の扇を、日の丸をのぞいて測ったもので、このパッケージの中輪（ルール6）に入れています。",
  },
  measured: "The 1892 crest book has no cell for the five-bone fan in a ring. This is the plain five-bone fan, measured from the fan of the book's 五本骨日の丸扇 (frame 35, right page, third row, fourth column from the right) without its sun disc, set in the package's medium ring with the package's white inside it. No measure of the ring or of the fan's place in it comes from the book.",
  name: { en: "Five-rib fan in a circle", ja: "丸に五本骨扇" },
  reading: "まるにごほんぼねおうぎ",
  romaji: "maru ni gohonbone ōgi",
  frame: "ring-medium",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["five-bone fan in a ring", "fan in a circle", "ringed fan"],
  construction: {
    en: "The five-rib fan set in a ring about a tenth of the diameter thick, the smallest circle round the fan a narrow white line from the ring, so that its two paper corners stand that far from it.",
    ja: "直径の約10分の1の太さの輪の中に、五本骨扇を置きます。扇がちょうど収まる最小の円を、輪から細い白線一本分だけ離して置くので、地紙の両端の角もその分だけ輪から離れます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, third row, fourth column from the right: 五本骨日の丸扇 (the fan, without its sun disc; the ring is the package's)", ja: "右頁、三段目、右から四列目「五本骨日の丸扇」（日の丸を除いた扇。輪はこのパッケージのもの）" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    gohonOgiBuild(c, "fan", inner - RING_GAP);
  },
});

export const uchiwa = defineCrest({
  id: "uchiwa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the ribbed round fan only in a ring, 丸にうちは (frame 26, right page, fourth row, second column from the right), the package's maru-ni-uchiwa; its plain うちは (third row, second column) is another design, a fan with a leafy vine on its paper and no ribs. This is the ringed cell's fan without the ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の骨のある団扇は、輪に入った「丸にうちは」（26コマ、右頁、四段目、右から二列目。このパッケージの「丸に団扇」）だけです。同じ頁の「うちは」（三段目、右から二列目）は、紙に葉のついたつるを描いた別の図柄で、骨はありません。この紋は、輪に入った図の団扇を輪なしで描いたものです。",
  },
  measured: "The ringed round fan of the 1892 crest book (frame 26, 丸にうちは), in units of the radius of its paper: the pivot of the ribs 0.92 below the paper's centre; a handle 0.21 wide between the middles of its two lines (0.24 to their outsides), reaching 0.69 below the pivot; 20 ribs about 6.4 degrees apart, 18 reaching the top of the paper and one more each side below the binding arc, each line 0.03 wide; and the binding arc 0.84 about the pivot. Ours has a paper of 70, the pivot 64 below its centre, a handle 14 wide reaching 48 below the pivot, 20 ribs 6.4 degrees apart, and the arc 58 about the pivot: 0.91, 0.20, 0.69 and 0.83; each rib is a narrow wedge from the pivot, 0.02 wide at the arc and 0.04 at the top of the paper, where the book's lines are even. The book draws in outline; its lines are the white lines here, and the ring is left out.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, fourth row, second column counted from the right: 丸にうちは (measured, with its ring left out, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「丸にうちは」（輪を除いて寸法を測り、コンパスと定規で描いたもの）" }, read: READ },
  name: { en: "Round fan", ja: "団扇" },
  reading: "うちわ",
  romaji: "uchiwa",
  frame: "none",
  motifs: [{ motif: "round-fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["uchiwa", "round fan", "paddle fan", "fan"],
  construction: {
    en: "A round fan: a circle of paper, cut below by two ruled lines that run into the top of a plain handle. Twenty thin white ribs fan out from the pivot at the paper's foot to a narrow black rim, and a white arc about the pivot binds them. A rib is the thin wedge between two lines ruled through the pivot; the ribs at the top are built first, and the rest where they stand, clockwise.",
    ja: "丸い紙の下を二本の直線で切り、まっすぐな柄の上につないだ団扇です。紙の下の要から、細い白い骨を二十本、扇のように広げ、外側には細い黒いふちを残します。要を中心とする白い弧を一本引いて、骨を束ねます。骨は、要を通る二本の直線にはさまれた細い三角形で、上の骨を先に作図し、残りはその場で時計回りに作図します。",
  },
  build(c) {
    uchiwaBuild(c, "round-fan");
  },
});

export const maruNiUchiwa = defineCrest({
  id: "maru-ni-uchiwa",
  measured: "The ringed round fan of the 1892 crest book (frame 26, 丸にうちは), measured as the round fan with no ring is. The book draws in outline; its lines are the white lines here. The ring and the white inside it are the package's measured ones; the fan reaches the same 0.79 of the radius as every ringed crest.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "right page, fourth row, second column counted from the right: 丸にうちは (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「丸にうちは」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ },
  name: { en: "Round fan in a circle", ja: "丸に団扇" },
  reading: "まるにうちわ",
  romaji: "maru ni uchiwa",
  frame: "ring-medium",
  motifs: [{ motif: "round-fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["round fan in a ring", "uchiwa in a circle"],
  construction: {
    en: "The round fan set in a ring about a tenth of the diameter thick, the top of its paper and the foot of its handle a narrow white line from the ring.",
    ja: "直径の約10分の1の太さの輪の中に、団扇を収めます。紙の上の端と柄の下の端は、輪から細い白線一本分だけ離します。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    uchiwaBuild(c, "round-fan", inner - RING_GAP);
  },
});

export const genjiGuruma = defineCrest({
  id: "genji-guruma",
  name: { en: "Genji cart wheel", ja: "源氏車" },
  reading: "げんじぐるま",
  romaji: "genji-guruma",
  frame: "none",
  motifs: [{ motif: "wheel", count: 1, arrangement: "single" }],
  families: [fam("Sato", "佐藤", "さとう")],
  familySources: [
    { en: "Sato (One Satō household in Tome, Miyagi) — Sanuma Rotary Club bulletin, no. 34, member’s account",
      ja: "佐藤（宮城県登米市の佐藤家） — 佐沼ロータリークラブ週報 第34号・会員の家の記録", url: "https://sanuma-rc.jp/wp-content/uploads/2021-2022_2819_34.pdf" },
  ],
  aliases: ["cart wheel", "ox-cart wheel", "goshoguruma", "wheel"],
  construction: {
    en: "A cart wheel: a rim in eight parts, a ring of eight felloes inside it, eight spokes that widen outwards from the hub to the felloes, and a hub. The rim's joins lie on the lines of the spokes, and one spoke meets each felloe in its middle.",
    ja: "牛車の車輪です。八つに分かれた外輪、その内側の八つの輪木、轂から輪木へ向かって外へ広がる八本の輻、そして轂でできます。外輪の継ぎ目は輻の延長線上にあり、輪木のそれぞれの真ん中に、輻が一本つながります。",
  },
  measured: "The 源氏車 of the 1892 crest book (frame 27, right page, fourth row, second column from the right), its circles fitted by least squares on points read off the middles of the cell's printed lines: the outside 156.7 px, the line between the rim and the felloes 128.3, the line inside the felloes 97.4 and the hub 25.0, so in a reach of 100 the rim runs from 100 to 82, the felloes from 82 to 62 and the hub is 16 (each the middle of its printed line, which is a hair of white between the pieces). Angles are counted anticlockwise from the right. The rim has eight joins drawn as single lines, so a hair of white, at 16.6, 64.0, 112.3, 161.7, 204.8, 246.2, 294.3 and 337.5 degrees, about 22 degrees off the axes. The felloes have eight joins drawn as two lines, a wedge of white 3.6 to 6.5 degrees wide (5.1 on average; the one at 354 degrees is printed closed), at 38.9, 87.4, 135.7, 183.8, 228.0, 270.8, 317.3 and 353.6 degrees, on the axes. Sixteen lines run straight out from the hub to the felloes, 18 to 29 degrees apart (22.5 on average), about 11 degrees off the axes: like the six-part wheel 六ッワリ源氏車 on the same page, they are read as the two sides of eight spokes widening outwards, each a sixteenth of the turn, with white between. The book is line art and does not show which eight of the sixteen sectors are inked; the spokes are inked under the rim joins, so that the felloe joins fall between them, the arrangement of the six-part wheel's cell, where the pair of lines under each rim join brackets one sector and the felloe join lies between two such pairs. Inking the other eight would put a felloe join at the tip of every spoke. Construction rule 16: the print is cut by hand, its circles a little out of round with centres up to 2 px (1.3 units) apart, and its joins and lines uneven; read as the intent, the circles are made concentric, the joins exactly 45 degrees apart (the rim joins moved by up to 5.9 degrees, the felloe joins by up to 6.4), the spokes' sides exactly 22.5 degrees apart (moved by up to about 7) and every felloe join the same 5 degrees wide. No number is taken from a Wikimedia Commons picture.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, fourth row, second column from the right: 源氏車", ja: "右頁、四段目、右から二列目「源氏車」" }, read: "2026-12-06", measured: true },
  build(c) {
    genjiWheel(c, "wheel", R);
  },
});

export const maruNiGenjiGuruma = defineCrest({
  id: "maru-ni-genji-guruma",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 27, where the book prints its cart wheels, has the whole wheel and the wheel cut into three and into six parts (三ッワリ源氏車, 六ッワリ源氏車), but no wheel in a ring. The motif is the package's 源氏車 genji-guruma, measured from its cell, frame 27, right page, fourth row, second column from the right (源氏車), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). The wheel's rim, the farthest part from the centre, meets the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の源氏車が並ぶ27コマには、車輪そのものと、三つや六つに割った車輪（「三ッワリ源氏車」「六ッワリ源氏車」）はありますが、輪に入った車輪はありません。図柄は、紋帳の27コマ、右頁、四段目、右から二列目の「源氏車」から測った、このパッケージの「源氏車」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。車輪の外輪（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Genji cart wheel in a circle", ja: "丸に源氏車" },
  reading: "まるにげんじぐるま",
  romaji: "maru ni genji-guruma",
  frame: "ring-medium",
  motifs: genjiGuruma.motifs,
  families: [],
  aliases: ["cart wheel ring", "ox-cart wheel in a circle"],
  construction: { en: "The cart wheel scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "源氏車を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: genjiGuruma.source,
  build(c) {
    const inner = c.ring("ring-medium");
    genjiWheel(c, "wheel", inner - RING_GAP);
  },
});

export const mikazuki = defineCrest({
  id: "mikazuki",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 23's right page has only crescents with stars or mist (月ほし, 二日月三ッ星, かすみ月), and no crescent alone. Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。23コマ右頁にあるのは、星やかすみと組んだ月（「月ほし」「二日月三ッ星」「かすみ月」）だけで、三日月だけの図はありません。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Crescent moon", ja: "三日月" },
  reading: "みかづき",
  romaji: "mikazuki",
  frame: "none",
  motifs: [{ motif: "crescent", count: 1, arrangement: "single" }],
  families: [fam("Yamanaka Shikanosuke", "山中鹿介", "やまなかしかのすけ")],
  aliases: ["crescent", "moon", "new moon"],
  construction: {
    en: "A thin crescent: the disc of the layout circle with a slightly smaller circle cut from it, struck a little up and to the left of the centre, so that the horns nearly close.",
    ja: "細い三日月です。割付の円から、中心より少し左上に置いたやや小さい円を切り取り、両端がほとんど閉じる形にします。",
  },
  build(c) {
    mikazukiBuild(c, "crescent", R);
  },
});

export const shippo = defineCrest({
  id: "shippo",
  name: { en: "Seven treasures", ja: "七宝" },
  reading: "しっぽう",
  romaji: "shippō",
  frame: "none",
  motifs: [{ motif: "seven-treasures", count: 4, arrangement: "crossed" }],
  families: [],
  aliases: ["cloisonne", "interlocking circles", "shippou"],
  construction: {
    en: "Four curved lenses surround a white four-pointed star. Each lens lies between an arc about the crest's centre and an arc struck from one diagonal. A small disc stands at the top, bottom and each side, with a thin white gap where it meets the lenses.",
    ja: "四つのレンズ形が、先が四つある白い星を囲みます。それぞれのレンズ形は、紋の中心を中心とする弧と、斜め方向の一点を中心とする弧の間にできます。上下左右に小さな丸を置き、レンズ形との間に細い白いすき間を残します。",
  },
  note: {
    en: "Measured from the middle of the printed lines with the mean reach of the four discs set to the layout radius, 96. The outer arcs round to radius 88. The four discs had radii of about 11 to 13 and centres 82 to 86 from the middle. They are now all radius 12, centred 84 out on the axes, with the top disc moved left by about 4 units to sit on its axis. The hand-cut inner arcs have radii of about 79 to 135. They now share radius 98, struck from centres 96 along both axes, so the distances from the centre to the star's edge along the diagonals, about 35 to 42 in the print, are all about 38. Radius 98 is the one that gives the star's waist its mean, about 38, with the centres 96 along both axes; it is not the mean of the printed radii. The single printed line between a disc and a lens is shown as the package's 1.6-unit hairline of white on the lens side, a deliberate gap in place of each piece owning its printed line up to the middle. The top disc and the lens to its right turn together by exact quarters.",
    ja: "四つの丸の先までの距離の平均を頁の半径96とし、印刷された線の太さの真ん中で測りました。外側の弧の半径は丸めて88です。図の四つの丸の半径は約11から13で、紋の中心からそれぞれの丸の中心までの距離は82から86でした。ここでは半径を12にそろえ、中心から84離れた縦横の軸の上に置きます。上の丸は約4だけ左に寄せて縦の軸に合わせます。手で彫った内側の弧の半径は約79から135でした。ここでは半径を98にそろえ、縦横それぞれ96離れたところから描きます。これで、紋の中心から斜め45度の方向に星の縁まで測ると、図では約35から42でしたが、ここではどの方向も約38です。半径98は、中心を縦横それぞれ96離れたところに置いたとき、星のくびれが平均の約38になる半径です。図の半径の平均ではありません。丸とレンズ形を分ける図の一本の線は、レンズ形の側にこのパッケージの幅1.6の細い白いすき間を残して表します。印刷された線を、各部分がそれぞれ真ん中まで受け持つのではなく、あえて白いすき間にしています。上の丸とその右のレンズ形を一組にして、正確に四分の一回転ずつ置きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "left page, second row, third column from the right: 七宝", ja: "左頁、二段目、右から三列目「七宝」" }, read: "2026-12-08", measured: true },
  build: shippoBuild,
});

export const maruNiShippo = defineCrest({
  id: "maru-ni-shippo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is 七宝 from frame 14, left page, second row, third column from the right. The same drawing is scaled so that the discs reach 75.7 from the centre, at the white inside the package's standard medium ring (rule 6). The ring is two circles about the centre, with radius 96 outside and 79.2 inside, leaving 3.5 of white between the motif and the ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は、14コマの左頁、二段目、右から三列目の「七宝」です。同じ図柄を縮め、丸の先が中心から75.7のところ、つまりこのパッケージの中輪の内側の白まで届くようにして、中輪に収めます（ルール6）。輪は、中心を同じにする外側の半径96と内側の半径79.2の二つの円で作り、図柄と輪の間に幅3.5の白いすき間を残します。",
  },
  name: { en: "Seven treasures in a circle", ja: "丸に七宝" },
  reading: "まるにしっぽう",
  romaji: "maru ni shippō",
  frame: "ring-medium",
  motifs: shippo.motifs,
  families: [],
  aliases: ["ringed shippo"],
  construction: {
    en: "Four lenses and their four discs are scaled together to sit inside a medium ring, with a narrow white gap between the tips of the discs and the ring.",
    ja: "四つのレンズ形と四つの丸を同じ割合で縮めて中輪に入れ、丸の先と輪の間に細い白いすき間を残します。",
  },
  note: {
    en: "The same unit and numbers as 七宝, scaled by 0.7885.",
    ja: "七宝と同じ図形と数値を使い、0.7885倍に縮めています。",
  },
  source: shippo.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    shippoBuild(c);
  },
});

export const asaNoHa = defineCrest({
  id: "asa-no-ha",
  name: { en: "Hemp leaf", ja: "麻の葉" },
  reading: "あさのは",
  romaji: "asa no ha",
  frame: "none",
  motifs: [{ motif: "hemp-leaf", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["hemp", "six pointed star", "asanoha"],
  construction: {
    en: "A six-pointed star, with a thin white line from the centre to each point and to each notch, so that it is twelve kites.",
    ja: "六つの先を持つ星形に、中心から各先と各切れ込みへ細い白線を引き、十二の凧形に分けます。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the mean of its six points (149.7 px = 96 units): a notch is 54.2 from the middle (ours 55.4), and a notch to a point 0.565 (0.577); the print's six points vary from 91.7 to 99.5 by hand. Within the working line of 3 units or 10%.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, second row, first column counted from the right: あさの葉 (the same crest; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "右頁、二段目、右から一列目「あさの葉」（同じ紋。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    asanohaBuild(c, "hemp-leaf", R);
  },
});

export const hosoAsaNoHa = defineCrest({
  id: "hoso-asa-no-ha",
  name: { en: "Slender hemp leaf", ja: "細麻の葉" },
  reading: "ほそあさのは",
  romaji: "hoso asa no ha",
  frame: "none",
  motifs: [{ motif: "hemp-leaf", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["細あさの葉"],
  construction: {
    en: "The hemp leaf with slender points. Step the compass round the outer circle for the six points, and strike a second circle two fifths as wide for the six notches, each half way between two points. Join each point to the notches either side of it, and leave a thin white line from the centre to each point and to each notch, so that the star is twelve narrow kites.",
    ja: "先の細い麻の葉です。コンパスで外の円周を六つに区切って六つの先を決め、幅が5分の2の円をもう一つ描いて、先と先の真ん中に六つの切れ込みを置きます。先とその両どなりの切れ込みを直線で結び、中心から各先と各切れ込みへ細い白線を残して、星形を十二の細い凧形に分けます。",
  },
  measured: "Measured from the book's cell in its pixels about the point where its lines meet. The six points reach 140 to 174 pixels, 156 on average, and stand within about five degrees of exact sixths of a turn; the six notches stand 56 to 67 pixels out, 63 on average, 0.40 of the reach of the points (the package's plain hemp leaf, from the cell two above, has 0.58). A line runs from the middle to every point and every notch. The print is by hand, wider than it is tall; ours is regular, the notches at 0.40 of the reach, and the lines are white lines of the plain hemp leaf's width.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, third row, second column from the right: 細あさの葉 (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から二列目「細あさの葉」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-21", measured: true },
  build(c) {
    asanohaBuild(c, "hemp-leaf", R, 40);
  },
});

export const yotsumeYui = defineCrest({
  id: "yotsume-yui",
  name: { en: "Four eyes", ja: "四つ目結" },
  reading: "よつめゆい",
  romaji: "yotsume yui",
  frame: "none",
  motifs: [{ motif: "four-eyes", count: 4, arrangement: "quartered" }],
  families: [
    fam("Sasaki", "佐々木", "ささき"), fam("Kyogoku", "京極", "きょうごく"),
    fam("Yoshikawa", "吉川", "よしかわ"),
    fam("Yokota", "横田", "よこた"),
    fam("Oishi", "大石", "おおいし"),
    fam("Konishi", "小西", "こにし"),
    fam("Miyake", "三宅", "みやけ"),
    fam("Imamura", "今村", "いまむら"),
    fam("Kawashima", "川島", "かわしま"),
  ],
  familySources: [
    { en: "Sasaki (Ōmi Sasaki, Rokkaku branch) — the blog 佐々木哲学校, History of the Four-Eye Crest, with the Sasaki genealogies",
      ja: "佐々木（近江の佐々木氏の六角家） — 佐々木哲のブログ「四つ目結紋の歴史」（佐々木系図など）", url: "https://satetsu.seesaa.net/article/200504article_2.html" },
    { en: "Yoshikawa (Genji, branch unrecorded) — Japanese Heraldry (1926), frame 693",
      ja: "吉川（源氏・支流不明） — 『日本紋章学』（1926年）693コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/693" },
    { en: "Yokota (Uda Genji, Sasaki junior branch) · Oishi (Uda Genji, Sasaki junior branch) · Konishi · Miyake · Imamura (Uda Genji) · Kawashima (Uda Genji) — Japanese Heraldry (1926), frame 692",
      ja: "横田（宇多源氏佐々木庶流）、大石（宇多源氏佐々木庶流）、小西、三宅、今村（宇多源氏）、川島（宇多源氏） — 『日本紋章学』（1926年）692コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/692" },
  ],
  aliases: ["four squares", "sasaki", "yotsume", "隅立て四つ目"],
  construction: {
    en: "Four squares stood on their corners in a square, a narrow white cross between them, and a small square eye in the middle of each.",
    ja: "角で立てた正方形を四つ、細い白い十字で分けて正方形に並べ、それぞれの中央に小さな四角い目をあけます。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by its outer corners (145 px = 92.5 units): a square's half diagonal is 43.2 (ours 44.6), the squares' middles stand 51.0 from the cross (ours 48.0), the white between two squares is 9.2 across (ours 4.75) and an eye's half diagonal is 9.2 (ours 7.7). The white between the squares is nearly double and the eye is 20% over its size: over the working line, a redraw candidate.",
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, third row, third column counted from the right: □ん四ッ目 (the first character of the label is not read for certain; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "左頁、三段目、右から三列目「□ん四ッ目」（最初の一文字は読み切れていません。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    yotsumeBuild(c, "four-eyes", R);
  },
});

export const maruNiSumitateYotsume = defineCrest({
  id: "maru-ni-sumitate-yotsume",
  measured: "Measured from the book's cell, in its pixels: the outer edge of the ring 158.4 from the middle, and the ring 14.6 across from there to the middle of its inner line (0.092 of the outer radius, thinner than the package's 0.175). The four eyes stand on their corners, 123 wide and 121 high at the outer corners (half 62), their middles 69 from the middle of the cross and their near corners 7.6 from it, so that the white between two of them is 10.8 across from the middle of one printed line to the middle of the other; the far corners stand 131 out, 10.7 short of the ring's inner line. A small square eye stands in the middle of each, about 21 across inside its line, turned a little differently in each. The print sets the four eyes about 6 pixels off the ring's middle and a few degrees off square; the drawing centres them and makes the eyes alike, turned like their lozenge.",
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, fourth row, third column counted from the right: 丸ニ四ッ目 (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から三列目「丸ニ四ッ目」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Four eyes on their corners in a circle", ja: "丸に隅立て四つ目" },
  reading: "まるにすみたてよつめ",
  romaji: "maru ni sumitate yotsume",
  frame: "ring-medium",
  motifs: [{ motif: "four-eyes", count: 4, arrangement: "quartered" }],
  families: [fam("Wada", "和田", "わだ")],
  aliases: ["four eyes in ring", "ringed four squares", "丸に四つ目", "丸に隅立て四つ目結"],
  construction: {
    en: "The four eyes, stood on their corners, inside a ring about a twentieth of the diameter thick, their near corners a little way from the middle so that a narrow white cross runs between them, and their far corners well short of the ring.",
    ja: "直径の約20分の1の太さの輪の中に、角で立てた四つ目を収めます。四つの近い角は中心から少し離し、間に細い白い十字を残します。外側の角は輪に届かせません。",
  },
  build(c) {
    c.ring("ring-medium", R, 8.8);
    yotsumeBuild(c, "four-eyes", 80, { out: 52, half: 46.5, eye: 8 });
  },
});

/** A hexagon with a point up or a flat up: `r` is its circumradius. */
const hexagon = (r: number, a0 = 0): Path => poly(ngonPoints(6, r, a0));

export const kikko = defineCrest({
  id: "kikko",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the cell the book labels 亀甲 (frame 41, right page, second row, second column from the right) has a flower inside the hexagon, the package's kikko-ni-hanabishi, and the book has no plain hexagon. This is a plain geometric construction of that cell's hexagon without the flower.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳で「亀甲」と名のついた図（41コマ、右頁、二段目、右から二列目。このパッケージの「亀甲に花菱」）は六角形の中に花があり、六角形だけの図はありません。この紋は、その図の六角形から花を除き、幾何学の作図だけで描いたものです。",
  },
  name: { en: "Tortoise shell", ja: "亀甲" },
  reading: "きっこう",
  romaji: "kikkō",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["hexagon", "turtle shell", "kikkou"],
  construction: {
    en: "A regular hexagon with one corner up: a thick line, and a thin line inside it.",
    ja: "角を上にした正六角形です。太い線の内側に、細い線をもう一本入れます。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. It is the cell kikko-ni-hanabishi is drawn from, a hexagon with a flower inside, so it is not a clean comparison for the plain hexagon. In its pixels, registered by the outer edge of its outer hexagon's corners (156.4 px = 92 units): the outer hexagon is one line, 83.8 from the middle to a side (the apothem; ours, to the outer edge of the thick band, 79.7), +4.1. The three nested lines inside belong to the flower crest and are not compared. Only the outer hexagon is comparable, and it is just over the working line of 3 units: a marginal redraw candidate.",
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, second row, second column counted from the right: 亀甲 (the hexagon only; the printed cell is the hexagon with a flower inside it, the cell kikko-ni-hanabishi is drawn from; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "右頁、二段目、右から二列目「亀甲」（六角形だけ。この図は六角形の中に花もあり、亀甲に花菱もこの図をもとに描いています。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    c.stepRound(92);
    c.fill("tortoise-shell", hexagon(92, 0).join(hexagon(78, 0)), "evenodd");
    c.fill("tortoise-shell", hexagon(72, 0).join(hexagon(68, 0)), "evenodd");
  },
});

export const kikkoNiKatabami = defineCrest({
  id: "kikko-ni-katabami",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 41's right page, second row, third column, a hexagon with hollow sides and three leaves inside, is another crest. Its parts are in the book: the tortoise-shell hexagon (frame 41, right page, second row, second column: 亀甲) and the wood sorrel (frame 15, left page, fourth row, third column: 片ばミ). Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。41コマ、右頁、二段目、右から三列目の図（辺がへこんだ六角形の中に葉が三枚）は別の紋です。部品は紋帳にあります。亀甲（41コマ、右頁、二段目、右から二列目「亀甲」）と片喰（15コマ、左頁、四段目、右から三列目「片ばミ」）です。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Wood sorrel in a hexagon", ja: "亀甲に片喰" },
  reading: "きっこうにかたばみ",
  romaji: "kikkō ni katabami",
  frame: "hexagon",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["hexagon sorrel"],
  construction: {
    en: "A tortoise-shell hexagon, a thick line with a thin line inside it, one corner up, and inside it the wood sorrel.",
    ja: "角を上にした亀甲（太い線と、その内側の細い線）の中に、片喰を収めます。",
  },
  build(c) {
    c.stepRound(92);
    c.fill("frame", hexagon(92, 0).join(hexagon(80, 0)), "evenodd");
    c.fill("frame", hexagon(74, 0).join(hexagon(70, 0)), "evenodd");
    katabamiBuild(c, "wood-sorrel", 52);
  },
});

export const odaMokko = defineCrest({
  id: "oda-mokko",
  measured: "The five-lobed quince of the 1892 crest book (frame 28, right page: the cell in the second row, third column from the right, and the plain 窠 in the fourth row, second column from the right), read along lines from the centre as parts of the outer radius. In both, the lobes' outer edges lie on one circle about the centre, and two lobes meet in a notch that reaches in to between 0.78 and 0.88; the band's two lines are at 0.68 to 0.69 and at 0.74; a petal's tip is at 0.57 to 0.62; and the flower has five petals of three round ends each, a stamen on each petal and a small ring at the centre, its outer edge at 0.075 to 0.09, with the stamens ending between 0.24 and 0.31. The book draws outlines only, so the widths of the white lines are set here: 0.04 between two lobes and between a lobe and the band, 0.02 between two petals, and 0.06 round the centre disc, where the book prints the small ring alone and no second line. The Wikimedia Commons picture Oda emblem was read the same way, for comparison only: lobes from 0.72 to 1.00, the band from 0.64 to 0.68, petal tips at 0.60, the centre disc 0.09 in a white ring to 0.15, stamens to 0.31. The drawing has the lobes from 0.76 to the outer circle with shoulders of 0.22 and notches to 0.91, the band from 0.68 to 0.72, with both edges opening by tangent arcs into rounded curls, petal tips at 0.61, the centre disc 0.08 in a white ring to 0.14, and stamens to 0.30.",
  note: {
    en: "The book's two cells print one small ring at the centre of the flower and no second line round it. The white ring round the centre disc in this drawing (from 0.08 to 0.14 of the outer radius) is a width chosen for the drawing, not a measurement from the book, and is still to be settled against the cells.",
    ja: "紋帳の二つの図では、花の真ん中に小さい丸が一つあるだけで、そのまわりにもう一本の線はありません。この絵の、中心の円のまわりの白い輪（外円の半径の0.08から0.14まで）は、この絵のために決めた幅で、紋帳から測ったものではありません。図とくらべて、これから決め直します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "right page, second row, third column from the right: the five-lobed quince with a five-petalled flower, its label not read for certain (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から三列目の五つ木瓜に唐花（名前の文字はまだ読み切れていません。寸法を測り、コンパスと定規で描いたもの）" }, read: READ, measured: true },
  name: { en: "Oda quince", ja: "織田木瓜" },
  reading: "おだもっこう",
  romaji: "Oda mokkō",
  frame: "mokko",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [fam("Oda", "織田", "おだ")],
  aliases: ["oda", "mokko", "quince", "cucumber flower", "melon"],
  construction: {
    en: "Five lobes round a band round a flower. A lobe's outer edge is the outer circle itself, between two round shoulders; each side is cut straight, down to a circle about the centre, so that two lobes meet in a point with a white line between them. Inside each lobe lies its piece of a thin band, with both edges opening into a curled bulb at each end. In the middle is a Chinese flower (karahana) of five petals: a petal has three round ends and a white stamen up its middle, a white line parts it from the next, and a white ring parts them all from the disc at the centre. The lobe on top and the petal on top are built in full, and the other four of each are built the same way where they stand, clockwise.",
    ja: "外側に五つの裂片、その内側に細い帯、真ん中に花を置きます。裂片の外の縁は外円そのもので、両方の肩を小さい円で丸くします。両脇はまっすぐに切り、中心のまわりの円まで下ろします。となりの裂片とは尖った形で出会い、間に白い線を残します。裂片の内側には、その裂片の分の細い帯を置き、帯の両端は、両縁が接する弧でふくらみ、内側に巻いて丸く終わります。真ん中は花びらが五枚の唐花です。花びらの先は三つの丸でできていて、花びらの真ん中に白いしべを一本入れます。となりの花びらとの間は白い線で分け、中心の円のまわりには白い輪を残します。上の裂片と上の花びらを先に作図し、それぞれ残りの四つは、同じ作り方でその場で時計回りに作図します。",
  },
  build(c) {
    mokkoBuild(c, "frame", "plum", R);
  },
});

export const hokakeBune = defineCrest({
  id: "hokake-bune",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: its two boats, frame 32, left page, third and fourth rows, third column (ふね and おち□舟), have no square sail, no seams and no ring. Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の二つの舟（32コマ、左頁、三段目と四段目、右から三列目「ふね」「おち□舟」）には、四角い帆も、帆の縫い目も、輪もありません。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Ship under sail", ja: "帆掛け船" },
  reading: "ほかけぶね",
  romaji: "hokake-bune",
  frame: "ring-medium",
  motifs: [{ motif: "ship", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ship", "sailing ship", "takarabune", "boat"],
  construction: {
    en: "A crescent hull, a mast on its middle, and a square sail a little taller than it is wide, cut across by three seams.",
    ja: "三日月形の船体に、中央のマストと、幅より少し丈の高い帆を立て、帆に三本の継ぎ目を白く抜きます。",
  },
  build(c) {
    c.ring("ring-medium");
    c.guideLine([CX, 24], [CX, 176]);
    c.fill("ship", new Path().M([30, 132]).C([52, 168], [148, 168], [170, 132]).L([158, 132]).C([142, 152], [58, 152], [42, 132]).Z());
    c.fill("ship", rect(CX - 3, 30, CX + 3, 136));
    const sail = poly([[CX - 24, 40], [CX + 24, 40], [CX + 52, 122], [CX - 52, 122]]);
    const seams = [62, 84, 104].map((y) => poly([[CX - 18 - (y - 40) * 0.3, y - 2.5], [CX + 18 + (y - 40) * 0.3, y - 2.5], [CX + 18 + (y - 40) * 0.3, y + 2.5], [CX - 18 - (y - 40) * 0.3, y + 2.5]]));
    c.fill("ship", seams.reduce((acc, q) => acc.join(q), sail), "evenodd");
  },
});

export const torii = defineCrest({
  id: "torii",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: no torii gate is in the book's index or on the pages looked through. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の目次にも、調べた頁にも、鳥居はありません。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The Wikimedia Commons picture Japanese crest Torii, read in units of the circle through the tips of the lintel and the feet of the posts, taken as 100. The lintel's top is level from -49 to 49 at 62 and rises in a hollow arc to a tip at 74, 67; its end is a round belly of 24 about 50, 67, cut level at 46. The bar is 40 to 45 and 62 either side; the posts start at 39, the outer edge from 53 to 68 at the foot and the inner from 40 to 50, the foot at -73; the strut is 7 either side from 27 to 39; the crossbar is 14 to 26, 40 from the middle to the post, and its ends reach 51 to 65, each in a notch of the post with a white line round it. The picture is of the Myojin kind, with its lintel curved up at the ends. No book of the period draws it: none of its frames names a torii.",
  name: { en: "Torii gate", ja: "鳥居" },
  reading: "とりい",
  romaji: "torii",
  frame: "none",
  motifs: [{ motif: "torii", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["shrine gate", "myojin torii"],
  construction: {
    en: "A lintel hollowed along its top and curved up at its ends, over a plain bar; two posts that lean out and widen towards the foot; a strut up the middle; and a crossbar whose ends stand out past the posts, each in a notch with a white line round it. The right post and the right end of the crossbar are built in full, the left ones where they stand.",
    ja: "神社の門です。いちばん上に、上側がくぼみ、両端が反り上がった太い横木（笠木）を置き、その下に、まっすぐで細い横木（島木）を重ねます。柱は二本で、下へいくほど外へ広がり、太くなります。二本の柱の真ん中に、島木と貫をつなぐ短い支え（額束）を一本立てます。その下に、柱を通る横木（貫）を渡し、両端は柱の外へ出して、それぞれ柱の切れ込みに収め、まわりに白い線を残します。右の柱と右の貫の端を先に作図し、左はその場で作図します。",
  },
  build(c) {
    toriiBuild(c, "torii", R);
  },
});

export const gionMamori = defineCrest({
  id: "gion-mamori",
  measured: "Measured from the book's cell at the frame's full size, in grid units of 1.6 pixels, the crest's outer edge 100 units from the centre. The cell is drawn by hand and in outline, so every part is a loose reading and the drawing is made exactly symmetric where the cell is not. In those units the ring's outer edge stands 62 to 66 from the centre and its inner edge 41 to 45: 64 and 42. A scroll is 26 to 27 wide: 27. The scroll that rises to the right lies on top at half a right angle, 6 below the centre; the other lies 5 to 7 degrees flatter, through the centre. The drawing lays both through the centre at half a right angle, as mirror images. The sheet runs about 40 either way from the crossing, and beyond it, after a white line to 42, the roll takes the scroll's whole width to 62. At the upper end the roll's face is the part of a circle of 15.5 beyond the line across at 64, reaching 72 (so its centre stands 56.3 along the scroll), with a small ring in it, drawn as a white eye of 2 that stands 68 along; at the lower end the scroll is rounded by the same circle, its centre 54.5 along, and a small ring of 3.5 stands on it 73.5 from the centre. The tie is four or five curved threads across the upper scroll, about 16 long; the drawing rules four white lines that leave three bands. The band on the left lies between 77 and the outer edge; its head is a circle of 13 about the point 66 left and 44 up, standing in from the band's inner edge. Its upper end is a sharp point on the outer edge, 144 degrees round from the level line on the right, a white line round from the top band's tail, and its upper edge is ruled from there to the head's top, 57 up, as the cell draws it. The band over the top lies between 75 and the outer edge; its tail begins in a point on the outer edge about 80 left and 61 up, and its lower edge runs to the point of a notch, 31 left and 79 up; from there the band's slanted end runs back down, through 43 left and 62 up, to its inner edge, so the notch is a sharp V, as the cell draws it; its hook is a circle of about 19, drawn 20, about the point 58.5 right and 56 up. The cloud lies between 70 and the outer edge, bounded above and below by the line from the centre through the hook circle's centre, and hollowed 2.5 clear of the hook's circle and the same below, so that it ends in points about 36 degrees above and below the level line; its outer edge is scalloped and stands out beyond the crest's outer edge, read round the cell at every 4 degrees: it reaches 105 to 108.5 at five bumps and comes back to 100 to 103 between them, the bumps about 20 degrees apart and the same above and below the level line within a few degrees. The drawing gives it round bumps 20 degrees apart, as read, their tops 10, 30 and 50 degrees above and below the level line at 106, meeting 101.5 from the centre between them, so that a recess lies on the level line between the two middle bumps; the cloud's ends cut the outermost ones. In the cell two open spiral curls sit either side of that recess, about 91 to the right, joined to it by a short line. The drawing makes each a white arc of radius 5 about a point 91.5 right and 5 above or below the level line, from the level line round the side away from the edge to 10 degrees past the curl's own level line, so that it stays open toward the edge, and a white stem on the level line from 91.5 out to the recess. The print's spirals turn further in, and their pair and the recess sit about 3 above the level line; the drawing sets them the same above and below. The leaf's wing has its upper edge on a circle of 80 about the point 80 right and 13 up, a curved vein 8 beyond it, between the upright lines 20 and 56 to the right, and two straight veins that leave a point 28 below the centre, 14 and 37 degrees from the upright line, each from 15 to 60 from that point; its lower edge is the outer circle with two dents, 25 and 39 degrees from the upright line. The book's lower edge waves a little between the dents and its veins are finer and more; the drawing keeps the plain circle, the two dents and three veins a wing. The blade is 5 wide, and a wing begins 4.5 from the upright line. The book's wings differ: the right wing is measured and the left is its mirror image, without the small curl the book draws in the left wing's edge. Every white line inside a part is the package's hair weight, 1.6 on the page and so 1.77 in these units, because the book prints the crest in outline and shows no width for them; the white round a part that lies beside or over another is 2.5 in these units, a width chosen wider than the hair so that the parts read apart, not read from the cell. The whole is scaled so that the cloud's bumps, the farthest points, meet the layout circle. No Wikimedia Commons picture or present-day drawing is used; an earlier drawing of this crest followed a present-day picture's proportions, and nothing of it is left.",
  note: {
    en: "Measured from its own cell in the 1892 crest book (frame 31). The cell is drawn by hand and in outline, so the drawing is made exactly symmetric where the cell is not: both scrolls cross at the centre at half a right angle, and the cloud is the same above and below the level line. The cloud's bumps stand 20 degrees apart, as read, with a recess on the level line between two open curls. Simplified: the tie's curved threads are four straight white lines, the leaf's wavy lower edge is a plain circle with two dents, its finer veins are three a wing, and the small curl in the left wing's edge is left out. The white of 2.5 round parts that lie beside or over one another is chosen, not read: the book's lines have no width.",
    ja: "1892年の紋帳にあるこの紋の図（31コマ）から測りました。図は手描きの線画なので、図で左右や上下がずれているところは、きっちりそろえて描いています。二本の巻物は、それぞれ水平から45度かたむけて中心で交わり、雲は水平の線の上と下で同じ形です。雲の丸い山は、図で測ったとおり20度ずつ離し、水平の線のところを山のあいだのくぼみにして、その両側に開いた渦を一つずつ入れています。簡単にしたところ：結びひもの曲がった糸は四本のまっすぐな白い線に、葉の下の波打つ縁は二つの欠けのある円に、細い葉脈は左右三本ずつにしました。葉の左の広がりの縁の小さな渦は入れていません。重なる部分のまわりの白（2.5）は、測った値ではなく、決めた値です。図の線からは、白の幅が読み取れないためです。",
  },
  name: { en: "Gion amulet", ja: "祇園守" },
  reading: "ぎおんまもり",
  romaji: "gion-mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [fam("Tachibana", "立花", "たちばな")],
  aliases: ["gion mamori", "Gion-mamori", "Yanagawa", "Tachibana of Yanagawa", "crossed scrolls", "祇園守紋"],
  construction: {
    en: "Two scrolls crossed at right angles on a ring, with a band with a round head, a hooked band, a cloud and a ginkgo leaf round them. A scroll lies along a line through the centre at half a right angle and is 27 wide: a roll on its upper side and a shorter sheet on its lower side, with a white line between them, and at each end a block the scroll's whole width. Beyond the upper end stands the roll's round face with a white eye, and the lower end is round with a small knob on it. The scroll that rises to the right lies on top, and four white lines across it where the two cross leave the three bands of the tie; the other scroll is cut back 2.5 from it. The ring is 64 and 42 about the centre and shows between the scrolls, above the leaf; it is part of the amulet and the scrolls cross it, so it keeps the cell's width rather than the package's ring. Below is one ginkgo leaf: a narrow blade on the upright line and a wing spreading each side, with three white veins in each wing; its lower edge is the crest's circle, with two round bites. On the left is a band 23 wide with a round head; its upper end is a sharp point on the crest's circle. The band over the top begins in a point, widens past a sharp V notch, and ends in a round hook that wraps the right scroll's face. The cloud on the right ends in a point above and below; its outer edge is a row of round bumps standing a little beyond the crest's circle, with a recess on the level line between the two middle ones, and from that recess a white stem leads in to two white curls, one above and one below, each open toward the edge. The ring is built first, then the scrolls, then the leaf with its left wing where it stands, and then the left band, the hooked band and the cloud, clockwise.",
    ja: "輪の上に、二本の巻物を直角に交差させて置きます。そのまわりを、丸い頭のある帯、鉤の形の帯、雲、銀杏の葉が囲みます。巻物は、中心を通る斜め45度の線に沿って置き、幅は27です。上側が巻いた部分、下側がそれより短い紙の部分で、間に白い線があります。両端には、巻物の幅いっぱいの部分があります。上の端の外には、白い目のある丸い面があり、下の端は丸く、小さいつまみが付きます。右上がりの巻物が上に重なります。交差するところに白い線を四本入れて、結びひもの三本の帯を残します。もう一本の巻物は、そこから2.5だけ離して切ります。輪は中心から64と42の円で、巻物の間の、葉より上のところに見えます。この輪はお守りの一部で、巻物がその上を横切るので、パッケージの輪の太さではなく、図から測った太さにします。下には銀杏の葉を一枚置きます。縦の線の上に細い中央の部分があり、その左右に翼のように広がる部分が一つずつつながって、全体で一枚の葉になります。左右の広がりには、それぞれ白い葉脈が三本入ります。葉の下の縁は外の円で、丸い欠けを二つ入れます。左には幅23の帯があり、丸い頭があります。帯の上の端は、外の円の上で尖っています。上の帯は、尖った先から始まり、V字の切れ込みをすぎて太くなり、右の巻物の丸い面を包む、丸い鉤の形で終わります。右の雲は、上の端と下の端が尖って終わります。外の縁には丸い山が並び、外の円より少し外へ出ます。水平の線のところは、まん中の二つの山のあいだのくぼみです。そのくぼみから白い軸を中へのばし、その先に、縁の側が開いた白い渦を上と下に一つずつ入れます。輪、巻物、葉の順に作図します。葉の左の広がりは、左の位置にそのまま描きます。そのあと、左の帯、上の帯、雲を時計回りに作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, third row, third column counted from the right: ぎおんまもり (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から三列目「ぎおんまもり」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-08", measured: true },
  build(c) {
    gionMamoriBuild(c, "gion-amulet", R);
  },
});

export const takaraMusubi = defineCrest({
  id: "takara-musubi",
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 21, left page, third row, first column from the right, 宝むすび. The printed knot is about 275 pixels wide and 180 high. The cord is about 19 pixels wide through its straights, which gives 13 units on the 200-unit page. The two line directions are about 38 and 34 degrees to the horizontal, read as a pair at 36 degrees with the whole knot turned two degrees. The hairpin centres stand about 31 units out to either side. The turns are rounded to middle radii 14.5 at the four hairpins and 15 at the two end loops. The three runs in each direction are spaced at the width of a hairpin, so their edges meet each turn tangentially. The narrow white clearances name the visible overpass at each of the nine crossings.",
  name: { en: "Treasure knot", ja: "宝結び" },
  reading: "たからむすび",
  romaji: "takara musubi",
  frame: "none",
  motifs: [{ motif: "knot", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["takara musubi", "takaramusubi", "treasure knot", "endless knot", "宝むすび", "結び"],
  construction: {
    en: "Frame 21 of the 1892 crest book, left page, row three, first column from the right: 宝むすび. One broad cord makes two curled end loops and four rounded hairpins. Three parallel runs rise, and three fall. Each turn is tangent to its runs, and the whole knot keeps the cell's slight tilt. At the nine crossings the cord alternates over and under. A narrow ruled clearance on either side of the upper run cuts the one underneath.",
    ja: "明治25年の紋帳、第21コマ左頁、三段目の右から一列目「宝むすび」を作図しました。幅のある一本の紐で、左右に二つの輪をつくり、四か所で丸く折り返します。右上がりと右下がりの平行な直線を三本ずつ引き、曲がりの円弧を直線に接するようにつなぎます。全体は本の図と同じようにわずかに傾けます。九つの交差では、紐が上下を交互に通ります。上を通る紐の両側に平行な線を引き、下の紐との間に細い白を残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, third row, first column from the right: 宝むすび", ja: "左頁、三段目、右から一列目「宝むすび」" }, read: "2026-11-29", measured: true },
  build(c) {
    takaraBuild(c, "knot", R);
  },
});

export const eirakusen = defineCrest({
  id: "eiraku-sen",
  measured: "The 永楽銭 of the 1892 crest book (frame 45, right page, row 2, second cell from the right), measured from the book's lines in its own units, the coin's radius 94: the ring a single thin line, the hole inside two squares (each line about 2.4 wide, the outer 31 out from the middle and the inner 21; the book's are a little wider than high), and the four characters 永 above the hole, 寳 to its left, 通 to its right and 樂 below, in a brush hand whose strokes are 3 to 5 across. The strokes are the book's own, outlined in arcs and ruled lines to within about a unit. From the Wikimedia Commons picture Japanese crest Eirakusenn only the count (four characters) and their places (永 above, 通 right, 寳 left, 樂 below) were taken.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, second row, second cell from the right: 永楽銭 (the characters vectorised from the book, the ring and the squares drawn with compass and ruler)", ja: "右頁、二段目の右から二つめ「永楽銭」（文字は本から写し取り、輪と四角はコンパスと定規で描いたもの）" }, read: "2026-11-25" },
  name: { en: "Yongle coin", ja: "永楽銭" },
  reading: "えいらくせん",
  romaji: "eirakusen",
  frame: "ring-thin",
  motifs: [{ motif: "coin", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["eiraku coin", "eiraku tsuho", "yongle tongbao", "永楽通宝", "永楽通寳", "永楽銭"],
  construction: {
    en: "A coin in a thin ring: two thin square frames round the hole, one inside the other, each 2 wide, and the four characters 永楽通寳 round it, 永 above, 寳 to the left, 通 to the right and 樂 below, in the brush hand of the 1892 crest book. The ring is struck first, then the squares, each frame being the space between four long ruled lines and four more; each character is the outline of its strokes in arcs of struck circles and ruled lines.",
    ja: "細い輪の中に銭を置きます。穴のまわりに、幅2の細い四角い枠を二重に作り、そのまわりに「永楽通寳」の四文字を、上に永、左に寳、右に通、下に樂と並べます。文字は1892年の紋帳の筆の書き方です。先に輪を描き、次に四角を描きます。四角の枠は、長い直線四本と、さらに四本の間のすき間です。文字は、筆の線の輪郭を、描いた円の弧と直線で囲んだものです。",
  },
  build(c) {
    eirakuBuild(c, "coin");
  },
});

export const kakuTakaraMusubi = defineCrest({
  id: "kaku-takara-musubi",
  name: { en: "Angular treasure knot", ja: "角宝結び" },
  reading: "かくたからむすび",
  romaji: "kaku takara musubi",
  frame: "none",
  motifs: [{ motif: "knot", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["角たから結"],
  construction: {
    en: "Six ruled courses interweave at nine crossings. Two broad pointed turns and four smaller corner turns join the courses at the same cord width.",
    ja: "六本の直線を九か所で交互に組みます。左右の広い折り返し二つと、四隅の小さな折り返し四つを、同じ幅の紐でつなぎます。",
  },
  measured: "The print spans about 289 wide by 187 high. The ruled courses rise about four for five across, with two broad side turns and four smaller corner turns on the same diagonal grid.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, fourth row, first column from the right: 角たから結", ja: "左頁、四段目、右から一列目「角たから結」" }, read: "2026-11-28", measured: true },
  build: kakuTakaraMusubiBuild,
});

export const itowaNiTakaraMusubi = defineCrest({
  id: "itowa-ni-takara-musubi",
  name: { en: "Angular treasure knot in a thread ring", ja: "糸輪に宝結び" },
  reading: "いとわにたからむすび",
  romaji: "itowa ni takara musubi",
  frame: "ring-thread",
  motifs: [{ motif: "knot", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニ宝結び", "糸に宝結び"],
  construction: {
    en: "A thread ring encloses the six mitred returns and nine alternating crossings of the angular treasure knot. The paper gaps keep their width inside the ring.",
    ja: "角宝結びの六つの折り返しと九つの交差を糸輪で囲みます。輪の中でも、交差の白いすき間は同じ幅です。",
  },
  measured: "The printed knot spans about 286 across a ring 312 across. The angular knot from the fourth row is scaled to this reach, with its paper keylines kept at their physical width.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, first row, first column from the right: 糸ワニ宝結び", ja: "左頁、一段目、右から一列目「糸ワニ宝結び」" }, read: "2026-11-28", measured: true },
  build(c) {
    c.ring("ring-thread");
    kakuTakaraMusubiBuild(c, .96);
  },
});

export const maruNiTakaraMusubi = defineCrest({
  id: "maru-ni-takara-musubi",
  name: { en: "Rounded treasure knot in a circle", ja: "丸に宝結び" },
  reading: "まるにたからむすび",
  romaji: "maru ni takara musubi",
  frame: "ring-thin",
  motifs: [{ motif: "knot", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に宝むすび"],
  construction: {
    en: "Six rounded turns and six straight runs form a knot inside a ring. The loops on either side are wider than the upper and lower ones.",
    ja: "六つの曲がりと六本の直線で結び目を作り、輪で囲みます。左右の輪を上下の輪より広くします。",
  },
  measured: "The cell has six rounded outer turns, with broader loops on the left and right and nine intersections at the centre. The outside knot spans about 247 on a circle about 307 wide in the source.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, second row, first column from the right: 丸に宝むすび", ja: "左頁、二段目、右から一列目「丸に宝むすび」" }, read: "2026-11-28", measured: true },
  build: maruNiTakaraMusubiBuild,
});

export const fune = defineCrest({
  id: "fune",
  name: { en: "Boat", ja: "舟" },
  reading: "ふね",
  romaji: "fune",
  frame: "none",
  motifs: [{ motif: "ship", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["船", "boat with mast"],
  note: {
    en: "A single mast rises above a curved hull. Paired white stitches follow the deck.",
    ja: "弧を描く船体の中央に一本の帆柱が立ちます。甲板に沿って左右に同じ白い縫い目を並べます。",
  },
  construction: {
    en: "Set the mast upright and use the mean of the two sides for the hull and stays. Leave the space between the stays open and cut a curved seam and six paired stitches in the hull.",
    ja: "帆柱をまっすぐに立て、船体と綱は紋帳の左右を平均して描きます。綱の間は白く残し、船体に弧の継ぎ目と六対の縫い目を抜きます。",
  },
  measured: "From frame 32 in crop pixels: the raised ends are about 306 pixels apart, and about 117 pixels above the keel. The mast stands midway between them after shifting by a few pixels. Twelve stitch marks are paired across its axis and the seams follow the measured hull. The scale is 0.60 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, third row, third column from the right: boat with a caption beginning ふ", ja: "左頁、三段目、右から三列目。ふで始まる名の舟" }, read: "2026-12-09", measured: true },
  build: funeBuild,
});
