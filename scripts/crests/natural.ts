import { iseEbiBuild } from "./traced/ise-ebi.ts";
import { dakiBashoBuild } from "./drawn/daki-basho.ts";
import { dakiShuroBuild } from "./drawn/daki-shuro.ts";
import { shuroBishiBuild } from "./drawn/shuro-bishi.ts";
// Crests of living things: wisteria, gentian and bamboo grass, orange, butterfly, dragonfly, rabbit; and the nine stars.
import { C0, CX, Path, R, circle, curveThrough, lens, polar } from "../construct/geo.ts";
import { slit } from "../construct/motifs.ts";
import type { Pt } from "../construct/geo.ts";
import { maruNiAgehaBookBuild } from "./drawn/ageha-ring-book.ts";
import { agehaUpperBookBuild } from "./drawn/ageha-upper-book.ts";
import { sagariFujiBuild } from "./drawn/fuji.ts";
import { tachibanaBuild, kawariTachibanaBuild } from "./drawn/tachibana.ts";
import { usagiBuild } from "./drawn/usagi.ts";
import { defineCrest, fam } from "./util.ts";
import { RING_GAP } from "../construct/builder.ts";
import { MEIJI_MONCHO, READ, SHINSEN_MONCHO } from "./books.ts";
import { maruNiTachibanaBuild } from "./drawn/maru-ni-tachibana.ts";
import { hikoneTachibanaBuild } from "./drawn/hikone-tachibana.ts";
import { sasaRindoBuild } from "./drawn/sasa-rindo.ts";

type B = Parameters<(typeof sagariFuji)["build"]>[0];

/**
 * One raceme of wisteria as a band that follows the circle of radius `rc` from clock angle `a0` to `a1` (mirrored for the left), its
 * edges scalloped by the florets, tapering to a rounded end; a long line near its inner edge and a curved line between each pair of
 * florets are cut out of it as slits.
 */
const raceme = (c: B, sign: 1 | -1, rc: number, a0: number, a1: number, hw0: number): void => {
  const n = 64;
  const bumps = 9;
  const at = (r: number, a: number): Pt => polar(r, sign * a);
  const half = (s: number): number => hw0 * (1 - 0.42 * s) * Math.pow(Math.min(1, s / 0.05, (1 - s) / 0.05), 0.5);
  const outer: Pt[] = [];
  const inner: Pt[] = [];
  for (let i = 0; i <= n; i += 1) {
    const s = i / n;
    const a = a0 + (a1 - a0) * s;
    const bump = 2.6 * (Math.abs(Math.sin(Math.PI * bumps * s)) - 0.5) * (s > 0.97 ? 0 : 1);
    outer.push(at(rc + half(s) + bump, a));
    inner.push(at(rc - half(s) - bump * 0.6, a));
  }
  const back = inner.slice().reverse();
  // One closed path: outer edge there, inner edge back, joined at the two ends by straight caps.
  const closed = new Path().M(outer[0]);
  curveThrough(closed, outer);
  closed.L(back[0]);
  curveThrough(closed, back);
  closed.Z();
  const cuts: Path[] = [slit(Array.from({ length: 24 }, (_, i): Pt => at(rc - half(0.1 + (0.7 * i) / 23) * 0.55, a0 + (a1 - a0) * (0.1 + (0.7 * i) / 23))), 2.4, 0.08)];
  for (let k = 0; k < bumps; k += 1) {
    const s = (k + 0.5) / bumps;
    const a = a0 + (a1 - a0) * s;
    const h = half(s);
    const d = ((a1 - a0) / bumps) * 0.42;
    cuts.push(slit([at(rc + h * 1.02, a - d * 0.2), at(rc + h * 0.1, a + d * 0.5), at(rc - h * 0.7, a + d * 1.3)], 2.2, 0.2));
  }
  c.fill("wisteria", cuts.reduce((acc, x) => acc.join(x), closed), "evenodd");
};

/** The top of the wreath: a pointed leaf over two leaves that lie out to each side, a knot and a short stalk. */
const fujiTop = (c: B): void => {
  c.group(() => {
    c.fill("wisteria", lens([100, 74], [100, 20], 0.26).join(slit([[100, 68], [100, 46], [100, 30]], 2.2, 0.15)), "evenodd");
    for (const sign of [-1, 1]) c.fill("wisteria", lens([100 + sign * 4, 76], [100 + sign * 54, 62], 0.16).join(slit([[100 + sign * 9, 74], [100 + sign * 30, 67], [100 + sign * 44, 63]], 2.2, 0.15)), "evenodd");
    c.fill("wisteria", circle([100, 78], 6));
    c.fill("wisteria", new Path().M([97, 78]).L([103, 78]).L([103, 108]).L([97, 108]).Z());
  });
};

const fujiBuild = (c: B, wreath: boolean): void => {
  c.guideCircle(C0, 80);
  c.guideCircle(C0, 52);
  c.guideLine([CX, 4], [CX, 196]);
  c.guideCircle([100, 78], 6);
  const rc = 66;
  c.group(() => {
    raceme(c, 1, rc, wreath ? 14 : 30, 168, 14.5);
    raceme(c, -1, rc, wreath ? 14 : 30, 168, 14.5);
  });
  fujiTop(c);
};

export const sagariFuji = defineCrest({
  id: "sagari-fuji",
  name: { en: "Hanging wisteria", ja: "下がり藤" },
  reading: "さがりふじ",
  romaji: "sagari-fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "hanging" }],
  families: [
    fam("Fujiwara", "藤原", "ふじわら"), fam("Ichijo", "一条", "いちじょう"),
    fam("Ito", "伊藤", "いとう"),
    fam("Uchida", "内田", "うちだ"),
    fam("Endo", "遠藤", "えんどう"),
    fam("Kato", "加藤", "かとう"),
    fam("Kaneko", "金子", "かねこ"),
    fam("Kondo", "近藤", "こんどう"),
    fam("Saito", "斎藤", "さいとう"),
    fam("Saito", "斉藤", "さいとう"),
    fam("Sato", "佐藤", "さとう"),
    fam("Shimizu", "清水", "しみず"),
    fam("Suzuki", "鈴木", "すずき"),
    fam("Takada", "高田", "たかだ"),
    fam("Tanaka", "田中", "たなか"),
    fam("Harada", "原田", "はらだ"),
    fam("Fujita", "藤田", "ふじた"),
    fam("Fujimoto", "藤本", "ふじもと"),
    fam("Yamada", "山田", "やまだ"),
    fam("Yamamoto", "山本", "やまもと"),
    fam("Yoshida", "吉田", "よしだ"),
    fam("Mochizuki", "望月", "もちづき"),
    fam("Kataoka", "片岡", "かたおか"),
    fam("Kubota", "久保田", "くぼた"),
  ],
  familySources: [
    { en: "Kato (Fujiwara, Toshihito line) · Saito (Fujiwara, Toshihito line) · Suzuki (Seiwa Genji, Yoshiie line) · Harada (Taira branch) · Fujita (Fujiwara, Kanemichi line) · Fujiwara (Fujiwara, Tadazane line, including the Kujō and Ichijō houses) · Yamada (Seiwa Genji, Yorito line) · Yamamoto (Seiwa Genji, Yoshimitsu line) · Yoshida (Uda Genji, Sasaki junior branch) — Numata, Japanese Heraldry, frame 278",
      ja: "加藤（藤原氏利仁流）、斎藤（藤原氏利仁流）、鈴木（清和源氏義家流）、原田（平氏支流）、藤田（藤原氏兼通流）、藤原（藤原氏忠実流（九条家・一条家など））、山田（清和源氏頼任流）、山本（清和源氏義光流）、吉田（宇多源氏佐々木庶流） — 沼田頼輔『日本紋章学』278コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/278" },
    { en: "Ito (Fujiwara, Hidesato line) · Ito (Fujiwara, Tamenori line) · Uchida (Fujiwara branch) · Endo (Fujiwara branch) · Kondo (Fujiwara, Hidesato line) · Sato (Fujiwara, Hidesato line) · Shimizu (Fujiwara branch) · Takada (Fujiwara, Hidesato line) · Fujimoto (Fujiwara branch) — Numata, Japanese Heraldry, frame 279",
      ja: "伊藤（藤原氏秀郷流）、伊藤（藤原氏為憲流）、内田（藤原氏支流）、遠藤（藤原氏支流）、近藤（藤原氏秀郷流）、佐藤（藤原氏秀郷流）、清水（藤原氏支流）、高田（藤原氏秀郷流）、藤本（藤原氏支流） — 沼田頼輔『日本紋章学』279コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/279" },
    { en: "Kaneko (Fujiwara branch) · Tanaka (Line not recorded) — Numata, Japanese Heraldry, frame 280",
      ja: "金子（藤原氏支流）、田中（系統不明） — 沼田頼輔『日本紋章学』280コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/280" },
    { en: "Saito (Narusawa, Yamanashi. The table spells the surname 斉藤) — Narusawa village history, p. 478 household table",
      ja: "斉藤（山梨県鳴沢村。表では「斉藤」） — 鳴沢村誌 478ページの家紋一覧表", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=18" },
    { en: "Sato (Narusawa, Yamanashi) — Narusawa village history, pp. 477–478",
      ja: "佐藤（山梨県鳴沢村） — 鳴沢村誌 477〜478ページ", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=18" },
    { en: "Mochizuki (Shigeno clan) — Japanese Heraldry (1926), frame 280",
      ja: "望月（滋野氏） — 『日本紋章学』（1926年）280コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/280" },
    { en: "Kataoka (Fujiwara) — Japanese Heraldry (1926), frame 279",
      ja: "片岡（藤原氏） — 『日本紋章学』（1926年）279コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/279" },
    { en: "Kubota (Seiwa Genji) — Japanese Heraldry (1926), frame 278",
      ja: "久保田（清和源氏） — 『日本紋章学』（1926年）278コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/278" },
  ],
  aliases: ["wisteria", "fuji", "fujiwara", "pendant wisteria"],
  construction: {
    en: "Three leaves and their knot stand at the top. Two mirrored clusters hang around a circle, with tapered rows of florets on each side of the white stem.",
    ja: "上に三枚の葉と結び目を置きます。左右反転した二つの花房が円に沿って垂れ、白い花軸の両側に並ぶ小花の列が、先へ向かって細くなります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, fourth row, second column counted from the right: 下り藤", ja: "右頁、四段目、右から二列目「下り藤」" }, read: READ, measured: true },
  build(c) {
    sagariFujiBuild(c);
  },
});

export const fujiNoMaru = defineCrest({
  id: "fuji-no-maru",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: no cell is captioned 藤の丸, and the wisteria wreaths on frame 32's right page are other crests. Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳に「藤の丸」と書かれた図はなく、32コマ、右頁にある、藤を丸く並べた図は別の紋です。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Wisteria wreath", ja: "藤の丸" },
  reading: "ふじのまる",
  romaji: "fuji no maru",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "ring" }],
  families: [
    fam("Fujiwara", "藤原", "ふじわら"),
    fam("Ando", "安藤", "あんどう"),
    fam("Kubo", "久保", "くぼ"),
    fam("Sano", "佐野", "さの"),
    fam("Sugiyama", "杉山", "すぎやま"),
    fam("Suzuki", "鈴木", "すずき"),
    fam("Fujii", "藤井", "ふじい"),
    fam("Shimada", "島田", "しまだ"),
  ],
  familySources: [
    { en: "Ando (Seiwa Genji, Yoshimitsu line, Takeda branch) · Fujii (Fujiwara, Hidesato line) — Numata, Japanese Heraldry, frame 278",
      ja: "安藤（清和源氏義光流武田支流）、藤井（藤原氏秀郷流） — 沼田頼輔『日本紋章学』278コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/278" },
    { en: "Kubo (Fujiwara branch) · Sano (Fujiwara, Hidesato line) · Sugiyama (Fujiwara branch) — Numata, Japanese Heraldry, frame 279",
      ja: "久保（藤原氏支流）、佐野（藤原氏秀郷流）、杉山（藤原氏支流） — 沼田頼輔『日本紋章学』279コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/279" },
    { en: "Suzuki (Hozumi clan) — Numata, Japanese Heraldry, frame 280",
      ja: "鈴木（穂積氏） — 沼田頼輔『日本紋章学』280コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/280" },
    { en: "Shimada (Seiwa Genji) — Japanese Heraldry (1926), frame 278",
      ja: "島田（清和源氏） — 『日本紋章学』（1926年）278コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/278" },
  ],
  aliases: ["wisteria circle", "wisteria wreath", "fuji"],
  construction: {
    en: "The same two clusters, begun nearer the top so that they round the circle almost to meet at the leaves.",
    ja: "同じ二房を、上の近くから始めて、葉のところでほとんど出会うように、円に沿って回します。",
  },
  build(c) {
    fujiBuild(c, true);
  },
});

export const maruNiSagariFuji = defineCrest({
  id: "maru-ni-sagari-fuji",
  name: { en: "Hanging wisteria in a circle", ja: "丸に下がり藤" },
  reading: "まるにさがりふじ",
  romaji: "maru ni sagari-fuji",
  frame: "ring-medium",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "hanging" }],
  families: [fam("Fujiwara", "藤原", "ふじわら")],
  aliases: ["fujiwara ring"],
  construction: { en: "The hanging wisteria scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.", ja: "下がり藤を縮めて、直径の約10分の1の太さの輪の中に、狭く均一な隙間を残して収めます。" },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, fourth row, second column counted from the right: 下り藤", ja: "右頁、四段目、右から二列目「下り藤」" }, read: READ, measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    sagariFujiBuild(c);
  },
});

export const sasaRindo = defineCrest({
  id: "sasa-rindo",
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 13, right page, third row, first column from the right, 笹りんだう, read at the frame's full size of 4180 pixels. The crest is about 310 pixels across, 1.61 pixels to a unit with the top of the middle flower on the layout circle. The cell is drawn freely and its two halves differ widely: the right leaves and the right flower stand up to 15 units further from the axis than the left, and the middle flower stands 3.4 to the right of the middle leaf's midrib. Each printed line was read along its middle where the level and upright lines 2.5 units apart cross it, on each half. Each half's line lies within 2.5 units of one circle (within 1 for most), and the circle named here is the one midway between the two: the mean of their centres and of their radii. The middle leaf's sides, as the mean of the two, lie within 1.3 of circles of 87 about points 62.5 either side of the axis and 14 below the centre; its top is round, through the point 26.5 above the centre and the sides' points 19 above. A leaf beside it has its outer side on a circle of 99.5 about (-32, -57) and its inner side on a circle of 89 about (94.5, 25); its midrib is nearly straight on both halves and is ruled from (25, 7.5) to the tip. An outer leaf has its upper side on a circle of 58 about (38, -32.5), its under side nearly straight and ruled through (49.5, -11.5) and (89, -14.5), and its midrib on a circle of 61.5 about (43, -52). The middle flower is set on the axis: its tips are at (0, 96), 35 either side at 72.5 and 27 either side at 39.5, the corners between them at 16 either side at 75.5, 23 either side at 54 and (0, 49); the upright petal's sides bulge by about 2.5 and are struck at 35, and the other sides are ruled. Its veins are a line up the axis from (0, 58.5) to (0, 79), a level bar 8.5 to each side of its foot, a stroke from each end of the bar to 22.5 either side at 65.5, and a stroke from the foot to 14 either side at 49; each stroke lies on a circle of 17, about (21.5, 48.5) and about (-1.5, 41.5). Its neck is about 14.5 wide at 43.5 above the centre and 6.5 wide at 28.5, each side on a circle of 51.7 about a point 54.5 to the side and 22.5 above the centre. A side flower is read as the mean of the left one mirrored and the right one, which stand 17 apart: the tips that show at (41.5, 43.5), (71, 50.5) and (82.5, 29.5), the corners between them at (46, 34), (54.5, 44), (74.5, 38.5) and (70.5, 26), its two corners hidden behind the leaf set at (41, 21) and (70.5, 9), and its veins ruled from (60, 32.5) to (65.5, 39), (52, 39), (72.5, 31.5), (50, 31.5) and (65.5, 26). The book draws the crest in outline. A printed line between two pieces is a white line 2.4 wide beside the piece in front; the midribs are white lines 2.4 wide and the flowers' veins finer ones 1.6 wide. A leaf's midrib stops 5 short of its tip, where the print's runs to the tip; the middle leaf's midrib and an outer leaf's under side are ruled 4 past the leaf's edge so that the cut is clean. Where two circles or a circle and a line cross twice, the crossing meant is the one nearest the place read from the cell.",
  name: { en: "Bamboo grass and gentian", ja: "笹竜胆" },
  reading: "ささりんどう",
  romaji: "sasa-rindō",
  frame: "none",
  motifs: [
    { motif: "bamboo-grass", count: 5, arrangement: "upright" },
    { motif: "gentian", count: 3, arrangement: "upright" },
  ],
  families: [fam("Minamoto (Genji)", "源氏", "げんじ"), fam("Uda Genji", "宇多源氏", "うだげんじ")],
  aliases: ["minamoto", "genji", "gentian", "rindo", "bamboo leaves", "Sasa-rindo", "Minamoto crest"],
  construction: {
    en: "Five bamboo-grass leaves hang in a fan, the middle one straight down with a round top, and three gentian flowers stand above them, the middle one the largest, on a neck that widens up to it. The leaves' sides are arcs of circles, except an outer leaf's under side, which is ruled, and each leaf has a white midrib; the leaf in front is parted from the one behind by a thin white line. Each flower has five pointed petals, their sides ruled between tips and corners read from the book, except the two sides of the middle flower's upright petal, which are arcs, and fine white veins from its middle. The side flowers stand half hidden behind the outer leaves. The leaves and flower on the right are built in full, and those on the left where they stand.",
    ja: "笹の葉を五枚、扇のように下へ広げます。まん中の葉はまっすぐ下に向け、上を丸くします。その上に竜胆の花を三つ置きます。まん中の花をいちばん大きくして、上に向かって広がる花首の上にのせます。葉の縁は円の弧ですが、外側の葉の下の縁だけは定規で引きます。葉にはどれも白い葉脈を入れます。手前の葉と後ろの葉の間は、細い白い線で分けます。花はどれも尖った花びらが五枚です。紋帳から読み取った、花びらの先と花びらの間の角を、定規で結びます。ただし、まん中の花の上向きの花びらだけは、両側の縁を円の弧にします。どの花にも、花のまん中から細い白い筋を入れます。両側の花は、外側の葉の後ろに半分かくれます。右側の葉と花を先に作図し、左側はその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, third row, first column counted from the right: 笹りんだう (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から一列目「笹りんだう」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  build(c) {
    sasaRindoBuild(c);
  },
});

export const kawariTachibana = defineCrest({
  id: "kawari-tachibana",
  name: { en: "Variant tachibana orange", ja: "変わり橘" },
  reading: "かわりたちばな",
  romaji: "kawari tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["立花"],
  construction: {
    en: "A round fruit with a leaf standing above it, a leaf to each side, two leaves below and a stem with a twig to each of them. Three long arches stand in the fruit, a small pointed bud sits in the dip of its shoulders, and three white drops stand at its foot.",
    ja: "丸い実の上に葉を一枚立て、左右に一枚ずつ、下にも二枚の葉を置きます。茎からは、下の葉へ短い枝を一本ずつ出します。実の中には長い弓形の房が三つ並び、肩の間のくぼみに小さなとがったつぼみがのります。実の下のほうには、白いしずく形を三つ入れます。",
  },
  measured: "From its own cell, in the scan's pixels, on the scale of its top leaf tip and stem foot: the fruit, the top leaf and the stem fall on the circles already measured for this crest's plain form, and are drawn with them. The narrower side and lower leaves, the three arches and the bud are compass arcs read from the cell, the two halves averaged.",
  source: { ...MEIJI_MONCHO, frame: 24, place: { en: "left page, first row, fifth column from the right: 立花", ja: "左頁、一段目、右から五列目「立花」" }, read: "2026-12-28", measured: true },
  build(c) {
    kawariTachibanaBuild(c);
  },
});

export const tachibana = defineCrest({
  id: "tachibana",
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 20, left page, third row, third column from the right, たちばな, read at the frame's full size of 4180 pixels and turned 3 degrees to stand upright. The crest is about 310 pixels across, 1.71 pixels to a unit when its leaf tips stand on the layout circle. The print's two halves differ by up to 5 units. Each printed line was read along its middle at five to nine points on each half, and the mean of the two halves lies within half a unit of one circle; the circles named here are those, their centres and widths rounded to whole units. The fruit's sides and foot lie on a circle of 56 about a point 14 above the centre, and each shoulder on a circle of 33 about a point 23 to the side on the same level, which touches the first from inside. The segment lines lie on circles of 25 about (15, 16), 27 about (-2, 9) and 61 about (-52, 10), their feet on circles of 9, 18 and 17, and the line under the outer segments on the fruit's level, where the print has it 1 above on the left and 4 below on the right. The upright leaf's edges lie on circles of 82 about points 46 either side of the axis, on the fruit's level. A side leaf's edges lie on circles of 57 about (54, -12) and 52 about (38, 38), its midrib on the line from the centre to its tip. A lower leaf's edges lie on circles of 54 about (66, -79), 53 about (41, -15) and 45 about (69, -60), its midrib on a circle of 122 about (99, -153). The stem is 20 wide, its top 40 below the centre and its foot 93 below. The book draws the crest in outline. A leaf's outer edge is struck on the middle of its printed line. A printed line between two pieces is a white line 2.4 wide, struck as a circle 1 inside the line's middle and the same circle opened by 2.4: the fruit is struck at 55 and 32 and the leaves are cut back to 57.4 and 34.4, the segment lines are 24, 26, 60, 8 and 17 and the same opened, a lower leaf's base is 44 and the twig ends at 46.4, and its midrib is 121 and 123.4. The midribs stop 5 short of the leaf tips, where the print's run to the tip. The space between the stem, a twig and a lower leaf is left white. On the left of the print the lower leaf's upper edge runs on under the fruit to the stem; on the right it ends at the fruit, as it does here. The stem's end is set square into the fruit, where the print's is a little arched.",
  name: { en: "Tachibana orange", ja: "橘" },
  reading: "たちばな",
  romaji: "tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [
    fam("Tachibana", "橘", "たちばな"),
    fam("Ishii", "石井", "いしい"),
    fam("Ono", "大野", "おおの"),
    fam("Okamoto", "岡本", "おかもと"),
    fam("Ono", "小野", "おの"),
    fam("Kimura", "木村", "きむら"),
    fam("Kubo", "久保", "くぼ"),
    fam("Kojima", "小島", "こじま"),
    fam("Yamazaki", "山崎", "やまざき"),
    fam("Hamada", "浜田", "はまだ"),
    fam("Tomita", "富田", "とみた"),
  ],
  familySources: [
    { en: "Kojima (Seiwa Genji, Mitsumasa line) — Numata, Japanese Heraldry, frame 327",
      ja: "小島（清和源氏満政流） — 沼田頼輔『日本紋章学』327コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/327" },
    { en: "Ishii (Genji, line not recorded) · Ono (Fujiwara branch) · Okamoto (Tachibana clan) · Ono (Ono clan) · Kimura (Fujiwara, Hidesato line) · Kubo (Fujiwara branch) · Yamazaki (Tachibana clan) — Numata, Japanese Heraldry, frame 328",
      ja: "石井（源氏、系統不明）、大野（藤原氏支流）、岡本（橘氏）、小野（小野氏）、木村（藤原氏秀郷流）、久保（藤原氏支流）、山崎（橘氏） — 沼田頼輔『日本紋章学』328コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/328" },
    { en: "Hamada (Seiwa Genji) — Japanese Heraldry (1926), frame 327",
      ja: "浜田（清和源氏） — 『日本紋章学』（1926年）327コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/327" },
    { en: "Tomita — Japanese Heraldry (1926), frame 328",
      ja: "富田 — 『日本紋章学』（1926年）328コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/328" },
  ],
  aliases: ["orange", "citrus", "mandarin"],
  construction: {
    en: "A round fruit, a pointed leaf standing above it, a leaf to each side, two leaves below and a stem with a twig to each of them. The fruit is a circle with two smaller circles for its shoulders, each touching it from inside. Seven segments fan from the calyx, parted by white lines that are arcs of circles, and three white drops stand at its foot. Each leaf is the space its circles share, with a white midrib, cut back by a white line where the fruit lies over it. The leaves on the right are built in full, and those on the left where they stand.",
    ja: "丸い実の上に尖った葉を一枚立て、左右に一枚ずつ、下にも二枚の葉を置きます。茎からは、下の葉へ短い枝を一本ずつ出します。実は一つの円で、肩は、内側で接する小さな円を左右に一つずつ使って作ります。へたから七つの房が扇のように広がり、房を分ける白い線はどれも円の弧です。実の下のほうには、白いしずく形を三つ入れます。葉はどれも円が重なる部分で、中に白い葉脈を入れ、実が上に重なるところは白い線の幅だけ切り取ります。右側の葉を先に作図し、左側の葉はその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, third column counted from the right: たちばな (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から三列目「たちばな」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  build(c) {
    tachibanaBuild(c);
  },
});

export const maruNiTachibana = defineCrest({
  id: "maru-ni-tachibana",
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 20, left page, third row, second column from the right, 丸にたちばな, read at the frame's full size of 4180 pixels. The cell's ring is two printed lines; the middle of the outer one is 163 pixels from the centre and is set on the layout circle, 1.69 pixels to a unit, and the middle of the inner one is 90 units from the centre, so the ring is 6 wide. The print's two halves differ by up to 6 units. Each printed line was read along its middle where the level and upright lines 2.5 units apart cross it, on each half, and the mean of the two halves lies within 1 unit of one circle; the circles named here are those, their centres and widths rounded. The fruit's sides and foot lie on a circle of 50.5 about a point 9.5 above the centre, and each shoulder on a circle of 29 about a point 24 to the side on the same level. The middle segment's top lies on a circle of 15 about the fruit's centre and its sides on circles of 116 that touch it on the fruit's level; an outer segment's side lies on a circle of 36 about the fruit's centre and its top on a circle of 13.5 that touches the 36 from inside, its centre 2.5 above the fruit's level and so 22.4 from the axis. The calyx's upper edge lies on a circle of 26.5 about a point 15 above the centre, the middle of the white line between the calyx and the upright leaf. The upright leaf's edges lie on circles of 60 about points 31 either side of the axis and 32 above the centre. A side leaf's edges lie on circles of 42 about (50, 0) and 51.5 about (26, 44), its fold on a circle of 28 about (68.5, 6). A lower leaf's edges lie on circles of 48 about (59, -71.5) and 43 about (32, -19), its upper edge turns down to the stem on a circle of 28 about (47, -55.5), which touches the first from inside, and its midrib lies on a circle of 107 about (97, -132). The stem is 21 wide, its top 40.5 below the centre and its foot 78.5 below; its arms reach 21.7 from the axis, their tops 54.5 below the centre and their under sides rising from 65.2 below at the stem to 61.7 below at their ends. The stem's foot is rounded on two circles of 3. The stem's top and its arms' ends are the middles of white lines 2.4 wide, so the stem is inked from 41.7 below the centre, its arms to 20.5 from the axis, and a lower leaf from 22.9. The marks at the fruit's foot are 12.6 across in the middle and 8.6 at the sides: the middle one a circle of 6.3 about a point 29 below the centre with two lines ruled from it to a point 45 below, each side one a circle of 4.3 about (13.2, -32.5) with two lines ruled to (5.5, -40.5). The midribs and folds stop 5 short of the leaf tips, where the print's run to the tip. The book draws the crest in outline. A leaf's outer edge is struck on the middle of its printed line. A printed line between two pieces is a white line 2.4 wide: the fruit is struck at 49.5 and 28, 1 inside its printed outline, and the leaves round it are cut back to the same circles opened by 2.4. The segment lines end 14 and 15 below the centre, the mean of the print's two sides, where the print's right middle line runs on, broken, to 23 below.",
  name: { en: "Tachibana orange in a circle", ja: "丸に橘" },
  reading: "まるにたちばな",
  romaji: "maru ni tachibana",
  frame: "ring-medium",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [fam("Taniguchi", "谷口", "たにぐち")],
  familySources: [
    { en: "Taniguchi (the surname's recorded crests) — Takazawa, Surname-to-Crest Dictionary, Taniguchi, via the source index",
      ja: "谷口（名字別の記録にある家紋） — 高澤等『苗字から引く家紋の事典』谷口の項（出典索引経由）", url: "https://folklore2017.com/kamon/kamon2/0352.htm" },
  ],
  aliases: ["orange ring"],
  construction: {
    en: "The orange as the book draws it inside a ring: a round fruit with two shoulders and a calyx between them, a pointed leaf standing above, a folded leaf to each side, two leaves below and a stem in the shape of a cross. The fruit is a circle with a smaller circle for each shoulder. Three segments stand in it: the middle one an arch struck about the fruit's centre, the outer two hooks whose sides follow a larger circle about the same centre. Three white drops stand at its foot. Each leaf is the space its circles share, with a white midrib or fold, and a thin white line parts the fruit from the leaves round it. The ring is drawn at the width the book gives it, thinner than the usual ring. The leaves on the right are built in full, and those on the left where they stand.",
    ja: "紋帳にあるとおりの、輪の中の橘です。丸い実には肩が二つあり、その間にへたがあります。上に尖った葉を一枚立て、左右に折り返した葉を一枚ずつ、下に葉を二枚置き、茎は十字の形です。実は一つの円で、肩はそれぞれ小さな円で作ります。実の中には房が三つあります。まん中はアーチ形で、実の中心から描いた円で作ります。両側はかぎ形で、横の縁は、同じ中心から描いたもっと大きな円に沿います。実の下のほうには、白いしずく形を三つ入れます。葉はどれも円が重なる部分で作り、白い葉脈か折り目を入れます。実とまわりの葉の間は、細い白い線で分けます。輪は紋帳にある太さで、ふつうの輪より細く描きます。右側の葉を先に作図し、左側の葉はその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, second column counted from the right: 丸にたちばな (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から二列目「丸にたちばな」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  build(c) {
    c.ring("ring-medium", R, 6);
    maruNiTachibanaBuild(c);
  },
});

export const hikoneTachibana = defineCrest({
  id: "hikone-tachibana",
  name: { en: "Hikone tachibana", ja: "彦根橘" },
  reading: "ひこねたちばな",
  romaji: "hikone tachibana",
  frame: "ring-medium",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [fam("Ii", "井伊", "いい")],
  aliases: ["井伊橘"],
  construction: {
    en: "The orange of the Ii house of Hikone, inside a ring. A pointed leaf stands above the fruit with a white midrib down its middle, a leaf turns out to each side and two leaves lie below, each the space two circles share. The fruit is two round shoulders that cross in a notch at the top and two circles below them that meet in a point under the calyx. Inside it a white ring holds a small round, and from it two white arcs curve out over the fruit and two shorter ones curve down under it. Three round lobes make the calyx. The middle one is in front and runs down into the stem as one piece, with no break between them. The side lobes fill the space under the fruit's lower edge in to it, and their lower edge is one shallow curve, lowest beside the middle lobe and rising to the sides. A short stalk joins each lower leaf to the stem. A narrow white line parts each piece from the one in front of it. The upright leaf is drawn first, then the side leaves, each lower leaf after its stalk, the fruit, the side lobes of the calyx, and last the middle lobe with the stem.",
    ja: "彦根の井伊家の橘を、輪の中に描きます。実の上に、中央に白い葉脈のある尖った葉を一枚立て、左右に葉を一枚ずつ外へ向け、下に葉を二枚置きます。どの葉も、二つの円が重なる部分です。実は、上で切れ込みを作って交わる丸い肩二つと、その下にある、へたの下の一点で合わさる二つの円でできています。実の中には、白い輪の中に小さな丸を入れ、そこから実の上のほうへ白い弧を二本、下のほうへ短い白い弧を二本、外へ曲げて引きます。へたは丸い三つのふくらみです。まん中のふくらみは手前に置き、そのまま下へのびて茎につながる一つの形にして、間に切れ目を作りません。左右のふくらみは、実の下の縁の下のすき間を、まん中のふくらみまでうめます。その下の縁は、まん中のふくらみのそばがいちばん低く、外へ向かって上がる、ゆるやかな一つの曲線です。下の葉は、それぞれ短い柄で茎につなぎます。どの部分も、手前にある部分との間に細い白線を残します。上の葉を最初に描き、次に左右の葉、柄と下の葉（片側ずつ、柄が先）、実、へたの左右のふくらみ、最後にまん中のふくらみと茎の順に描きます。",
  },
  note: {
    en: "Read from its own cell. Its upright leaf, fruit notch, calyx and stem stand 4 to 7.5 pixels left of the centre; here they are on it. The ring is the package's medium ring.",
    ja: "図から測りました。上の葉、実の切れ込み、へた、茎は図では中心より4〜7.5ピクセル左にありますが、中心に置いています。輪は中輪です。",
  },
  measured: "Read from its own cell at the NDL image service's full resolution, in the print's pixels about the ring's centre, the print being one outline, so each piece is black out to the middle of its line. The ring's outer line stands 155.8 pixels out and its inner line 134.6, so the cell's ring is 0.068 of the diameter; the drawing keeps the package's medium ring and its white (rule 6) and scales the motif so that its farthest point, the upright leaf's tip, 129.3 out, meets that white. The leaves and the fruit's sides are centred on the ring, the fruit's sides 78.5 and 79.5 out; the upright leaf, the notch, the calyx and the stem stand 4 to 7.5 pixels left of it, and are set on the middle line here. Each pair of edges was read on both halves and the halves laid over each other; the circles named are fitted to the mean and rounded. The upright leaf's right edge is a circle of 66 about a point 15 left of the middle line and 65 up, its left edge the mirror; its white midrib runs on the middle line from 4 below the tip down under the fruit. The fruit's shoulders are circles of 45 about points 36 to each side and 23 up; they cross on the middle line 50 up, the notch the cell has at 50.2. Below them, each side is a circle of 58 about a point 23 to the side on the same level, which holds its shoulder inside it and touches it at the fruit's widest point, 81 to the side (2 pixels wider than the cell reads, chosen so the circles fit both the shoulders and the point under the calyx), the two meeting 30.2 below the centre under the calyx. The white ring in the fruit is a circle of 9 about a point 35 up; each upper arc is on a circle of 29 about (27, 14), from the ring out to 55 to the side and 13 up, and each lower arc on a circle of 20.5 about (6.5, 6.5), from the ring to 27 to the side and 5.5 up. A side leaf is the space shared by circles of 37.5 about (81, 40) and 41 about (75, 48); its tip stands 115.4 to the side and 54.9 up (read 115 on one side and 116 on the other; in the print the tips run into the ring's line, so they are read only to a pixel or two, and here they stop short of the ring's white, the upright leaf's tip setting the scale), and its white midrib is ruled from 4 short of the tip towards (76, 45.5) on the fruit's edge. The calyx is a circle of 10.5 about a point 29 below the centre and one of 12 about points 25.5 to each side and 32.5 below (their centres read 23 and 28 to the two sides). The side lobes also fill the space under the fruit's edge in to the middle lobe. Their lower edge is one arc, a circle of 81 about a point 38 up on the middle line, so 43 below the centre at the middle: the cell's lobes sag there, read at points 3 to 33 to the side of its middle line, 43.3 down to 35.3 down, within 1.2 pixels of the arc (a level cut at 39 below was a flat shelf the cell does not have). The middle lobe runs down into the stem as one piece, the round of 10.5 narrowing into the bar 17 wide with no white line between them: in the cell the lobe's straight sides, about 25 apart, run on down to the stem's, 17.5 apart, where the lobes' low edge crosses; its white line is the one round the piece, parting it from the side lobes and the lower leaves' stalks. The stem is 17 wide and runs from the lobe to 125 below. A lower leaf is the space shared by circles of 57 about (48, -45) and 50.5 about (79, -77.5); its tip stands 103.8 to the side and 33.5 below (read 103.5 and 106.5 to the two sides), and its white midrib is ruled from 4 short of its tip to 8 short of its base. Each stalk is a bar 11 wide from (37, -87) to (5, -119), behind the lower leaf and the stem. The small irregular specks under the fruit's lower arcs in the print are ink marks, not part of the drawing, and are left out. Every white line, the gap round each piece in front of another included, is the package's hair line of 1.6 on the page. No Wikimedia Commons picture or present-day drawing is used.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, first row, fourth column from the right: 彦根橘", ja: "左頁、一段目、右から四列目「彦根橘」" }, read: "2026-12-08", measured: true },
  build(c) {
    hikoneTachibanaBuild(c, c.ring("ring-medium"));
  },
});

export const kuyo = defineCrest({
  id: "kuyo",
  name: { en: "Nine luminaries", ja: "九曜" },
  reading: "くよう",
  romaji: "kuyō",
  frame: "none",
  motifs: [{ motif: "star", count: 9, arrangement: "ring" }],
  families: [
    fam("Hosokawa", "細川", "ほそかわ"), fam("Chiba", "千葉", "ちば"),
    fam("Abe", "阿部", "あべ"),
    fam("Ishida", "石田", "いしだ"),
    fam("Inoue", "井上", "いのうえ"),
    fam("Ono", "大野", "おおの"),
    fam("Okada", "岡田", "おかだ"),
    fam("Sano", "佐野", "さの"),
    fam("Tamura", "田村", "たむら"),
    fam("Nomura", "野村", "のむら"),
    fam("Hashimoto", "橋本", "はしもと"),
    fam("Hayashi", "林", "はやし"),
    fam("Hara", "原", "はら"),
    fam("Hirano", "平野", "ひらの"),
    fam("Murakami", "村上", "むらかみ"),
    fam("Murata", "村田", "むらた"),
    fam("Yamada", "山田", "やまだ"),
    fam("Watanabe", "渡辺", "わたなべ"),
    fam("Sakurai", "桜井", "さくらい"),
    fam("Iida", "飯田", "いいだ"),
    fam("Hattori", "服部", "はっとり"),
    fam("Higuchi", "樋口", "ひぐち"),
    fam("Tsuchiya", "土屋", "つちや"),
    fam("Ito", "伊東", "いとう"),
  ],
  familySources: [
    { en: "Okada (Seiwa Genji, Yoshimitsu line) · Murakami (Seiwa Genji, Yorikiyo line) · Murata (Seiwa Genji, Yoshiie line, Nitta branch) — Numata, Japanese Heraldry, frame 194",
      ja: "岡田（清和源氏義光流）、村上（清和源氏頼清流）、村田（清和源氏義家流新田支流） — 沼田頼輔『日本紋章学』194コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/194" },
    { en: "Ono (Genji, line not recorded) · Nomura (Uda Genji, Sasaki junior branch) · Hashimoto (Fujiwara, Morotada line) · Hayashi (Fujiwara, Toshihito line) · Hara (Seiwa Genji branch) · Hara (Taira, Yoshifumi line) · Hirano (Taira, Koremasa line, Hōjō branch) · Yamada (Seiwa Genji, Mitsumasa line) · Watanabe (Saga Genji) — Numata, Japanese Heraldry, frame 195",
      ja: "大野（源氏、系統不明）、野村（宇多源氏佐々木庶流）、橋本（藤原氏師尹流）、林（藤原氏利仁流）、原（清和源氏支流）、原（平氏良文流）、平野（平氏維将流北条支流）、山田（清和源氏満政流）、渡辺（嵯峨源氏） — 沼田頼輔『日本紋章学』195コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/195" },
    { en: "Abe (Abe clan (安倍)) · Inoue (Fujiwara branch) · Sano (Fujiwara, Hidesato line) · Tamura (Sakanoue clan) — Numata, Japanese Heraldry, frame 196",
      ja: "阿部（安倍氏）、井上（藤原氏支流）、佐野（藤原氏秀郷流）、田村（坂上氏） — 沼田頼輔『日本紋章学』196コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/196" },
    { en: "Chiba (Chiba clan of Shimōsa, Myōken worship) — Chiba City, Chiba clan Q&A",
      ja: "千葉（下総の千葉氏。妙見信仰） — 千葉市「千葉氏入門Q&A」", url: "https://www.city.chiba.jp/chiba-shi/about/qa.html" },
    { en: "Ishida (the Ishida clan, which Mitsunari also used alongside his banner) — Japanese Wikipedia, Ishida Mitsunari, crest section",
      ja: "石田（石田氏。三成も旗印のほかに用いた） — 日本語版ウィキペディア「石田三成」家紋の節", url: "https://ja.wikipedia.org/wiki/%E7%9F%B3%E7%94%B0%E4%B8%89%E6%88%90" },
    { en: "Sakurai (Seiwa Genji) · Iida (Seiwa Genji) — Japanese Heraldry (1926), frame 195",
      ja: "桜井（清和源氏）、飯田（清和源氏） — 『日本紋章学』（1926年）195コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/195" },
    { en: "Hattori (Hattori clan) · Higuchi — Japanese Heraldry (1926), frame 196",
      ja: "服部（服部氏）、樋口 — 『日本紋章学』（1926年）196コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/196" },
    { en: "Tsuchiya (Seiwa Genji, Ashikaga branch) · Tsuchiya (Seiwa Genji, Ogasawara branch) — Japanese Heraldry (1926), frame 194",
      ja: "土屋（清和源氏足利支流）、土屋（清和源氏小笠原支流） — 『日本紋章学』（1926年）194コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/194" },
    { en: "Ito (Fujiwara) — Japanese Heraldry (1926), frame 196",
      ja: "伊東（藤原氏） — 『日本紋章学』（1926年）196コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/196" },
  ],
  aliases: ["nine stars", "nine discs", "kuyou", "hosokawa"],
  construction: {
    en: "A large disc with eight smaller discs round it, each a little clear of its neighbours and of the large one.",
    ja: "大きな円のまわりに小さな円を八つ並べ、隣どうしも大きな円とも、わずかに離します。",
  },
  measured: "The book's cell was read on 2026-12-06 for comparison only. In its pixels, registered by the outer reach of the eight discs (156.9 px = 95 units, our reach): the middle disc is 42.9 across the radius (ours 44.0), the eight discs 26.7 (23.5) and stand 68.3 from the middle (71.5). The print's discs touch their neighbours and the middle one, where our ones stand a white of 4.0 and 7.7 apart. The cell's bottom disc is cut by the cell's edge, so the reach is approximate. Over the working line of 3 units: a redraw candidate.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "right page, first row, third column counted from the right: 九よう (the same crest; the drawing was compared with this cell on 2026-12-06, not measured from it)", ja: "右頁、一段目、右から三列目「九よう」（同じ紋。この絵は、2026年12月6日にこの図と見比べただけで、寸法はこの図から測っていません）" }, read: "2026-12-06", compared: true },
  build(c) {
    c.guideCircle(C0, R);
    c.guideCircle(C0, 71.5);
    c.guideSpokes(8, 0, R);
    c.fill("star", circle(C0, 44));
    for (let i = 0; i < 8; i += 1) c.group(() => c.fill("star", circle(polar(71.5, i * 45), 23.5)));
  },
});

export const agehacho = defineCrest({
  id: "agehacho",
  name: { en: "Swallowtail butterfly", ja: "揚羽蝶" },
  reading: "あげはちょう",
  romaji: "agehachō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [
    fam("Taira (Heike)", "平家", "へいけ"), fam("Ikeda", "池田", "いけだ"),
    fam("Uchida", "内田", "うちだ"),
    fam("Kono", "河野", "こうの"),
    fam("Yamazaki", "山崎", "やまざき"),
    fam("Seki", "関", "せき"),
    fam("Yamanaka", "山中", "やまなか"),
    fam("Oshima", "大島", "おおしま"),
    fam("Tomita", "富田", "とみた"),
  ],
  familySources: [
    { en: "Ikeda (Seiwa Genji, Yorimitsu line) — Numata, Japanese Heraldry, frame 472",
      ja: "池田（清和源氏頼光流） — 沼田頼輔『日本紋章学』472コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/472" },
    { en: "Uchida (Fujiwara, Tamenori line) · Yamazaki (Fujiwara, Hidesato line) — Numata, Japanese Heraldry, frame 473",
      ja: "内田（藤原氏為憲流）、山崎（藤原氏秀郷流） — 沼田頼輔『日本紋章学』473コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/473" },
    { en: "Kono (Ochi clan) — Numata, Japanese Heraldry, frame 474",
      ja: "河野（越智氏） — 沼田頼輔『日本紋章学』474コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/474" },
    { en: "Seki — Japanese Heraldry (1926), frame 473",
      ja: "関 — 『日本紋章学』（1926年）473コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/473" },
    { en: "Yamanaka (Taira) — Japanese Heraldry (1926), frame 473",
      ja: "山中（平氏） — 『日本紋章学』（1926年）473コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/473" },
    { en: "Oshima (Seiwa Genji, Nitta branch) · Tomita — Japanese Heraldry (1926), frame 472",
      ja: "大島（清和源氏新田支流）、富田 — 『日本紋章学』（1926年）472コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/472" },
  ],
  aliases: ["butterfly", "swallowtail", "taira", "cho"],
  // The printed label on the source cell named below.
  searchAliases: [{ ja: "上羽てふ", en: "Swallowtail butterfly" }],
  measured: "Measured from 上羽てふ in frame 34 of the 1892 crest book (right page, second row, third column from the right; each label stands to the right of its cell), at the frame's full size. The unit is 1.7 pixels of the frame, and the farthest ink stands 99 from the middle of the butterfly. The book's butterfly is an outline; here it is black, its parts parted by white lines. The near forewing's tip stands 58 left and 72 up; its top edge runs along two arcs, smoother than the book's ruffled edge, to a corner at 12 left and 60 up, and on to the back corner at 40 right and 17 up; its back edge runs down beside the hindwing to the head, and its front edge is one long bowed curve from the tip to the head. Three ringed eyes stand in the wing at 27 left and 50 up, 2 right and 36 up, and 24 right and 20 up, each with a dash below it. The band's foot is two scalloped lines, and below it seven veins are ruled to the head; the book draws each as a heavy line, and here it is one white line, straight where the print's is slightly bowed. The far forewing is a ruffled strip with two ringed eyes, its tip 90 left and 27 down, with a fan of three lines below it. The hindwing reaches 90 to the right, with two lobed tails above it, the left a finger with a notch and the right a finger with a stepped side, and four ribs bowed 3.4 to 7; its rim is drawn smoother than the book's. The curled feeler is a tube of two lines that runs along the near wing's front edge and winds into a curl at the left; the other runs from the head under the far wing to a curl. The head is a dome 27 wide with a ringed eye, the double line of the book's dome drawn as one white arc, and a curled tongue of radius 6 under it. Two bent legs hang to its left; at its right two bent legs and a blade stand under the hindwing, with an arch and a hook at the hindwing's foot. The book's legs are small freehand shapes; their places are read from the cell and each is drawn as a plain bar. What was read as the intent: the three near eyes are made equal (outer radius 5.0, hole 2.4; the print's run 4.6 to 5.5 and 2.2 to 2.9), the two far eyes equal (6.1 and 2.8; the print's 5.9 and 6.4, 2.7 and 3.0), and every dash the same width and length, 12.5 (the print's run 9 to 14). Each dash lies at the slope of its eye's place along the wing, which the print's pairs follow (32, 25 and 10 degrees up to the right for the near eyes, 22 and 38 for the far ones, as measured). To keep the crest's steps within the 50 KB ceiling, the print's second dash under each eye, its third left leg, its fifth hindwing rib, one of the far wing's fan lines, the pointed lobe at the far wing's foot and the small inner curl of the lower feeler are left out, and the band's scallops are drawn as fewer strokes.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, second row, third column from the right: 上羽てふ", ja: "右頁、二段目、右から三列目「上羽てふ」" },
    read: "2026-12-06",
    measured: true,
  },
  note: {
    en: "Redrawn from its own cell, 上羽てふ (agehachō), the third column from the right. The first drawing was measured from the next cell, おぐらてふ (ogura chō), the second column; that drawing is now the crest 小倉蝶 (`ogura-cho`).",
    ja: "この絵は、右から三列目の「上羽てふ」の図から描き直しました。以前の絵は、となりの右から二列目「おぐらてふ」の図から測ったもので、今はその絵が小倉蝶（`ogura-cho`）という別の家紋になっています。",
  },
  construction: {
    en: "The butterfly is seen from the side. The near forewing stands at the top: a broad wing with three ringed eyes, each with a dash below it, and a foot of two scalloped lines, below which seven veins are ruled to the head. The narrower far forewing shows at the left with two ringed eyes and a fan of lines below it, and the hindwing lies behind at the right with two lobed tails above it and four curved ribs. One feeler is a tube of two lines that runs along the near wing's edge and winds into a curl; the other is a tube that runs from the head under the far wing to a curl. Below are the head with its dome, its ringed eye and a curled tongue, two bent legs at the left, two more at the right, a blade, and a hook at the hindwing's foot. Each part is laid from back to front, with a white line round the part in front.",
    ja: "横から見た蝶です。上に手前の前翅を置きます。広い翅に輪のある目玉を三つ入れ、それぞれの下に短い線を一本ずつ引き、翅の下の縁は二本の波形の線にして、その下に頭へ向かう翅脈を七本引きます。左には、目玉が二つある奥の細い前翅がのぞき、その下に線を扇形に並べます。右奥には後翅を置き、上に波打つ尾を二つつけ、曲がった線を四本引きます。触角は、一本を二本線の管にして手前の翅のふちに沿わせ、先を巻きます。もう一本の管は、頭から奥の前翅の下を通して、先を巻きます。下には、丸く盛り上がった頭に輪のある目と巻いた舌を置き、曲がった脚を左に二本、右に二本、葉の形を一つ、後翅の下にかぎを一つ描きます。奥のものから順に重ね、手前のものの周りには白い線を残します。",
  },
  build(c) {
    agehaUpperBookBuild(c);
  },
});

export const maruNiAgehacho = defineCrest({
  id: "maru-ni-agehacho",
  name: { en: "Swallowtail butterfly in a circle", ja: "丸に揚羽蝶" },
  reading: "まるにあげはちょう",
  romaji: "maru ni agehachō",
  frame: "ring-medium",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [fam("Ikeda", "池田", "いけだ")],
  aliases: ["butterfly ring"],
  measured: "Measured from 34 L1 C1 丸に上羽てふ in the 1892 crest book. The outer and inner ring radii measure 157.5 and 129 pixels. The positions of the two forewings and rounded tails relative to the ring follow this cell.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "left page, first row, first column from the right: 丸に上羽てふ", ja: "左頁、一段目、右から一列目「丸に上羽てふ」" },
    read: "2026-11-29",
    measured: true,
  },
  note: {
    en: "Redrawn from the labelled 丸に上羽てふ in the 1892 crest book, frame 34, left page, first row, first column from the right.",
    ja: "一八九二年の『伊呂波分新撰紋帳』の第三十四コマ、左頁一段目、右から一列目の「丸に上羽てふ」をもとに描き直しました。",
  },
  construction: {
    en: "Three ringed spots follow the near forewing. Its bowed divisions meet splayed veins above the head. The smaller forewing and the broad hindwing extend toward the ring, whose two radii are taken from the same cell.",
    ja: "手前の前翅に輪のある目玉を三つ入れます。その下を弧で分け、頭の上で翅脈を広げます。小さい前翅と広い後翅を輪の近くまで伸ばし、輪の内側と外側の半径も同じ図から取ります。",
  },
  placementBuild: { module: new URL("./drawn/ageha-ring-book.ts", import.meta.url), export: "maruNiAgehaBookBuild" },
  build: maruNiAgehaBookBuild,
});

export const tonbo = defineCrest({
  id: "tonbo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: there is no dragonfly on the と pages (frame 11, right page) nor on any other page looked through. Its proportions are not recorded as measured from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。「と」の頁（11コマ、右頁）にも、ほかに調べた頁にも、とんぼはありません。寸法を紋帳から測った記録はありません。",
  },
  name: { en: "Dragonfly", ja: "蜻蛉" },
  reading: "とんぼ",
  romaji: "tonbo",
  frame: "none",
  motifs: [{ motif: "dragonfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["dragonfly", "katchimushi", "akitsu"],
  construction: {
    en: "A long body on the centre line, a round head, and two pairs of long wings spread across it, the lower pair a little shorter.",
    ja: "中心線上に細長い胴を置き、丸い頭をつけ、左右に長い翅を二対、広げます。下の翅はやや短くします。",
  },
  build(c) {
    c.guideLine([CX, 6], [CX, 194]);
    c.group(() => {
      for (const sign of [-1, 1]) {
        c.fill("dragonfly", lens([CX + sign * 4, 78], [CX + sign * 90, 60], 0.14).join(lens([CX + sign * 20, 75], [CX + sign * 78, 62], 0.02)), "evenodd");
        c.fill("dragonfly", lens([CX + sign * 4, 90], [CX + sign * 80, 108], 0.14).join(lens([CX + sign * 20, 92], [CX + sign * 68, 104], 0.02)), "evenodd");
      }
    });
    c.fill("dragonfly", lens([CX, 70], [CX, 186], 0.06));
    c.fill("dragonfly", circle([CX, 62], 10));
    for (const sign of [-1, 1]) c.fill("dragonfly", circle([CX + sign * 8, 58], 4.4));
  },
});

export const usagi = defineCrest({
  id: "usagi",
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 25, left page, second row, first column from the right, 真向うさぎ. The outlined animal spans approximately 305 by 237 pixels. Its paired ear tips stand 93 units out and 33 above the crest centre before the final scaling to the layout circle; the back and chin are about 75 above and below. The ringed eyes stand 20 from the axis and 34 below centre, and the printed short muzzle and three forepaw marks set the lower edge. The two sides are averaged and reflected. The short crease is set on the centre line. Two whiskers per side and the open curves of the cheeks follow the printed cell.",
  name: { en: "Front-facing rabbit", ja: "真向き兎" },
  reading: "まむきうさぎ",
  romaji: "mamuki usagi",
  frame: "none",
  motifs: [{ motif: "rabbit", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["rabbit", "hare", "moon rabbit", "usagi", "makkō usagi", "真向兎", "兎"],
  construction: {
    en: "The 1892 crest book's 真向うさぎ is shown from the front, with its back rising to a point and its pointed ears spreading low to either side. A short crease runs down from the back. Between the ears are the arched brow, the ringed eyes and the curved nose bridge. The cheeks are open arcs with two short whiskers beside each. The forepaws tuck beside the chin, each with three marks. The paired forms are reflected.",
    ja: "明治25年の紋帳の「真向うさぎ」を正面から描きました。背は上で尖り、二つの尖った耳を低く左右に広げます。背の頂点から短い折れ目を下ろします。耳の間には丸い額、輪の目、弧でつないだ鼻筋があります。頬の弧は開き、そのそばに短いひげを二本ずつ入れます。顎の左右には前足を寄せ、三本ずつ爪のしるしを入れます。左右の形は鏡写しです。",
  },
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, second row, first column from the right: 真向うさぎ", ja: "左頁、二段目、右から一列目「真向うさぎ」" }, read: "2026-11-29", measured: true },
  build(c) {
    usagiBuild(c, R);
  },
});

export const maruNiSasaRindo = defineCrest({
  id: "maru-ni-sasa-rindo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 13, where the book prints its gentians, has two gentians in a ring (丸に二ッりんだう, right page, third row, second column) but no bamboo-grass gentian in one. The motif is the package's 笹竜胆 sasa-rindo, measured from its cell, frame 13, right page, third row, first column from the right (笹りんだう), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の竜胆が並ぶ13コマには、輪に入った二つの竜胆（「丸に二ッりんだう」、右頁、三段目、右から二列目）はありますが、輪に入った笹竜胆はありません。図柄は、紋帳の13コマ、右頁、三段目、右から一列目の「笹りんだう」から測った、このパッケージの「笹竜胆」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。",
  },
  name: { en: "Bamboo grass and gentian in a circle", ja: "丸に笹竜胆" },
  reading: "まるにささりんどう",
  romaji: "maru ni sasa rindo",
  frame: "ring-medium",
  motifs: sasaRindo.motifs,
  families: [fam("Ishikawa", "石川", "いしかわ"), fam("Taniguchi", "谷口", "たにぐち")],
  familySources: [
    { en: "Taniguchi (the surname's recorded crests) — Takazawa, Surname-to-Crest Dictionary, Taniguchi, via the source index",
      ja: "谷口（名字別の記録にある家紋） — 高澤等『苗字から引く家紋の事典』谷口の項（出典索引経由）", url: "https://folklore2017.com/kamon/kamon2/0352.htm" },
    { en: "Ishikawa (Narusawa, Yamanashi) — Narusawa village history, p. 478",
      ja: "石川（山梨県鳴沢村） — 鳴沢村誌 478ページ", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=18" },
  ],
  aliases: ["sasa rindo in a ring", "Minamoto crest in a ring", "丸に笹りんどう"],
  construction: { en: "The bamboo grass and gentian scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.", ja: "笹竜胆を縮めて、直径の約10分の1の太さの輪の中に、狭く均一なすき間を残して収めます。" },
  source: sasaRindo.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    sasaRindoBuild(c);
  },
});

export const dakiBasho = defineCrest({
  id: "daki-basho",
  name: { en: "Embracing banana leaves", ja: "抱き芭蕉" },
  reading: "だきばしょう",
  romaji: "daki bashō",
  frame: "none",
  motifs: [{ motif: "basho-leaf", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["たきはせを", "抱芭蕉", "basho", "bashou", "banana plant"],
  note: {
    en: "Two ribbed leaves curve around an open centre. Their stalks cross at the foot.",
    ja: "筋の通った二枚の葉が中央を囲みます。下で葉柄が交差します。",
  },
  construction: {
    en: "Each midrib is one smooth line of tangent arcs: a single line from the leaf's tip that opens into a ribbon towards the foot. Four blocks of blade stand outside each midrib and one long blade inside it, and each is ruled with white rib lines at equal steps between the lines measured at its two ends. The right leaf lies over the left at the foot: its midrib is whole, and the left one passes under it.",
    ja: "葉の中心の筋は、なめらかにつないだ円弧で描きます。葉の先から一本の線で始まり、下へ向かって二本の線の帯に開きます。筋の外側に葉身を四つ、内側に長い葉身を一つ置き、それぞれ両端で測った線の間を等しく分けて、白い葉脈を引きます。下では右の葉が上になります。右の筋はそのまま通り、左の筋はその下をくぐります。",
  },
  measured: "Frame 8, crop pixels (the crop's corner is at 3030, 605 of the full-size frame), at the middle of the printed lines. The print is read as solid blades with its lines white: the rib lines are 3 pixels wide, and each midrib is a ribbon 8 pixels wide between two white lines of 3. The left midrib runs from the tip at (188, 46) through (99, 130), (90, 230) and (135, 302) to (212, 342), the right from (190, 46) through (257, 140), (246.5, 240) and (190, 311) to (128, 336). Each is a pen line of four tangent arcs and stays within about 4 pixels of the print's ribbon. Strips counted in the print: the top blocks have 12 on the left and 10 on the right, the outer blocks 6, 5 and 5 on the left and 6, 7 and 3 on the right, and the inner blades 11 and 18 on the left and 11 and 16 on the right. Within a block the print's rib spacing wavers by a few pixels and is made equal between the measured end lines. The two leaves are not mirrored: the right leaf's top block is shorter and its middle lobe starts lower, as printed. The scale is 0.58 units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, second row, second column from the right: たきはせを", ja: "右頁、二段目、右から二列目「たきはせを」" }, read: "2026-12-21", measured: true },
  build: dakiBashoBuild,
});

export const iseEbi = defineCrest({
  id: "ise-ebi",
  name: { en: "Japanese spiny lobster", ja: "伊勢海老" },
  reading: "いせえび",
  romaji: "ise ebi",
  frame: "none",
  motifs: [{ motif: "spiny-lobster", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["伊勢えび", "えび", "ebi", "lobster", "shrimp"],
  note: {
    en: "Long antennae curl around the open side. Separate shell plates and a ribbed tail complete the circle.",
    ja: "長い触角が空いた側を囲みます。殻と筋の入った尾が円をつくります。",
  },
  construction: {
    en: "The printed lines of frame 43 are the ink: a white body in a heavy contour, with a toothed head, four scalloped plates laid like tiles and a ribbed tail fan. The outer feeler is two concentric lines.",
    ja: "43コマの図の線をそのまま墨にしました。白い体を太い線で囲み、とげのある頭、瓦のように重なる四枚の殻、筋の入った尾があります。外の触角は同心の二本の線です。",
  },
  measured: "Frame 43, in crop pixels. The drawing sits in a circle 327 pixels across, set to 192 units (0.587 units per pixel). Adopted: the printed lines as vectorised, each line's width evened along its length and kept at 1.2 units or more, with isolated flecks and the dot near the centre removed. The two lines of the outer feeler touch in places in the print and are redrawn as concentric arcs of radius 164.4 and 157.3 pixels about (201.3, 181.5), fitted to the print between 225 and 334 degrees. The head's top edge lies under the cell's rule and is closed with an arc of radius 157 pixels.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, third row, first column from the right: 伊勢えび", ja: "右頁、三段目、右から一列目「伊勢えび」" }, read: "2026-12-21", vectorised: true },
  build: iseEbiBuild,
});

export const dakiShuro = defineCrest({
  id: "daki-shuro",
  name: { en: "Embracing palms", ja: "抱き棕櫚" },
  reading: "だきしゅろ",
  romaji: "daki shuro",
  frame: "none",
  motifs: [{ motif: "palm", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だきしゆろ", "抱棕櫚", "palm frond", "windmill palm"],
  note: {
    en: "The paired fronds surround a space shaped like a drop. Each frond has six separately measured blades, and the right frond is the left one mirrored.",
    ja: "左右の葉がしずく形の空間を囲みます。一枚の葉の六つの裂片は別々に測りました。",
  },
  construction: {
    en: "Six blades curve from the common foot of the left frond, with their rounded tips reaching successively lower. The right frond is its mirror. The short foot under each frond curves toward the middle, where a narrow parting keeps the two ends distinct.",
    ja: "左の葉の根元から六つの裂片が弧を描いて伸び、丸い先は順に低くなります。右には同じ形を鏡写しに置きます。それぞれの短い根元は中央へ曲がり、細いすき間で左右を分けます。",
  },
  measured: "From frame 42, in crop pixels. The left tips are near y = 14, 57, 89, 123, 155 and 185. Their feet gather between crop x = 98 and x = 131 near y = 270–290. The print's outer tips differ by about 5 pixels in height and the left and right outer shoulders vary in width by up to about 7 pixels. The drawing uses the left profile on each side, mirrored about x = 175, so the right frond is made equal to the left: its outer tips move by up to 5 pixels and its outer shoulder by up to 7. The blade tips stop short of the middle of the printed tip lines, so the central channel is wider than the print's, and the print's straight corner cuts and base tick are drawn as a solid foot. The print is an outline and the blades are filled to the middle of its lines. The root beneath the fronds reaches y = 313 with a chosen 4-pixel parting at the centre. The drawing uses 0.608 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, fourth row, third column from the right: だきしゆろ", ja: "左頁、四段目、右から三列目「だきしゆろ」" }, read: "2026-12-09", measured: true },
  build: dakiShuroBuild,
});

export const shuroBishi = defineCrest({
  id: "shuro-bishi",
  name: { en: "Palm lozenge", ja: "棕櫚菱" },
  reading: "しゅろびし",
  romaji: "shuro bishi",
  frame: "none",
  motifs: [{ motif: "palm", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["しゆろびし"],
  construction: {
    en: "A lozenge is ruled, wider than it is tall. A palm leaf spreads down from the upper corner and another up from the lower corner; the four quarters are the same. Each leaf has a small cap at its corner, parted from the blades by a bowed white line. Six white lines from the corner part the leaf into seven blades, and each blade has a white rib along its middle. The five middle blades end in compass arcs that meet point to point; the two outer blades run to the side corners along the lozenge’s edge. Between the two leaves an eye of white is left, closing just short of the side corners.",
    ja: "横に長い菱形を定規で引きます。上の角から下へ、下の角から上へ、棕櫚の葉を一枚ずつ広げます。形は上下左右とも同じです。葉の角のところに小さな三角を置き、弓なりの白い線で葉と分けます。角から出る六本の白い線で葉を七枚に分け、それぞれの真ん中に白い筋を一本入れます。真ん中の五枚の先はコンパスの弧で丸くし、弧と弧は一点で合わせます。外の二枚は菱形の辺に沿って左右の角までのびます。二枚の葉の間には目の形の白を残し、左右の角の少し手前で閉じます。",
  },
  measured: "From the cell, with the lozenge’s half width taken as 96 units (1.589 pixels to a unit; the print leans a little, and is 93 wide on the left of its upright and 101 on the right). The upper and lower corners stand about 85 and 87 from the centre. Each cap’s foot is a shallow bow about 22 below its corner at the middle and 19 at the sides. The lines between the round-ended blades leave the corner at about 6 to 12, 24 and 38 degrees from the upright, and the lozenge’s side at 48. The blades’ round ends meet about 8 from the middle line and dip to about 3 or 4; the ribs run from about 58 to about 15. Ours has a half height of 85, lines between blades at 7.5, 22.5 and 37.5 degrees, ribs at 0, 15, 30 and 43 degrees between 15 and 54, round ends that meet at 9 and dip to 4, and an eye of white that closes 90 from the centre. The print is in outline; ours fills the caps and blades, with white lines 2.4 wide where the print has lines inside the figure.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, first row, fourth column from the right: しゆろびし", ja: "左頁、一段目、右から四列目「しゆろびし」" }, read: "2026-12-21", measured: true },
  build: shuroBishiBuild,
});
