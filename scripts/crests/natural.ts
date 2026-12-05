// Crests of living things: wisteria, gentian and bamboo grass, orange, butterfly, dragonfly, rabbit; and the nine stars.
import { C0, CX, Path, R, circle, curveThrough, lens, polar } from "../construct/geo.ts";
import { slit } from "../construct/motifs.ts";
import type { Pt } from "../construct/geo.ts";
import { maruNiAgehaBookBuild } from "./drawn/ageha-ring-book.ts";
import { agehaBuild } from "./drawn/ageha.ts";
import { sagariFujiBuild } from "./drawn/fuji.ts";
import { sasaRindoBuild } from "./drawn/sasa-rindo.ts";
import { usagiBuild } from "./drawn/usagi.ts";
import { defineCrest, fam } from "./util.ts";
import { RING_GAP } from "../construct/builder.ts";
import { mirrored } from "../construct/traced.ts";
import { READ, SHINSEN_MONCHO } from "./books.ts";
import { TACHIBANA_LEFT } from "./traced/tachibana.ts";

/** A mirror-symmetric crest drawn from its traced left half, set out on its axis and the circle it fills. */
const fromBook = (c: B, part: string, pieces: readonly string[]): void => {
  c.guideLine([CX, 4], [CX, 196]);
  c.guideCircle(C0, R);
  mirrored(c, part, pieces);
};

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
  families: [fam("Fujiwara", "藤原", "ふじわら"), fam("Ichijo", "一条", "いちじょう")],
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
  name: { en: "Wisteria wreath", ja: "藤の丸" },
  reading: "ふじのまる",
  romaji: "fuji no maru",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "ring" }],
  families: [fam("Fujiwara", "藤原", "ふじわら")],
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
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 13, right page, third row, first column from the right, 笹りんどう, read at the frame's full size of 4180 pixels. The crest is about 310 pixels across, 1.61 pixels to a unit with the top of the middle flower on the layout circle. The cell is drawn freely and its two halves differ widely: the right leaves and the right flower stand up to 15 units further from the axis than the left, and the middle flower stands 3.4 to the right of the middle leaf's midrib. Each printed line was read along its middle where the level and upright lines 2.5 units apart cross it, on each half. Each half's line lies within 2.5 units of one circle (within 1 for most), and the circle named here is the one midway between the two: the mean of their centres and of their radii. The middle leaf's sides, as the mean of the two, lie within 1.3 of circles of 87 about points 62.5 either side of the axis and 14 below the centre; its top is round, through the point 26.5 above the centre and the sides' points 19 above. A leaf beside it has its outer side on a circle of 99.5 about (-32, -57) and its inner side on a circle of 89 about (94.5, 25); its midrib is nearly straight on both halves and is ruled from (25, 7.5) to the tip. An outer leaf has its upper side on a circle of 58 about (38, -32.5), its under side nearly straight and ruled through (49.5, -11.5) and (89, -14.5), and its midrib on a circle of 61.5 about (43, -52). The middle flower is set on the axis: its tips are at (0, 96), 35 either side at 72.5 and 27 either side at 39.5, the corners between them at 16 either side at 75.5, 23 either side at 54 and (0, 49); the upright petal's sides bulge by about 2.5 and are struck at 35, and the other sides are ruled. Its veins are a line up the axis from (0, 58.5) to (0, 79), a level bar 8.5 to each side of its foot, a stroke from each end of the bar to 22.5 either side at 65.5, and a stroke from the foot to 14 either side at 49; each stroke lies on a circle of 17, about (21.5, 48.5) and about (-1.5, 41.5). Its neck is about 14.5 wide at 43.5 above the centre and 6.5 wide at 28.5, each side on a circle of 51.7 about a point 54.5 to the side and 22.5 above the centre. A side flower is read as the mean of the left one mirrored and the right one, which stand 17 apart: the tips that show at (41.5, 43.5), (71, 50.5) and (82.5, 29.5), the corners between them at (46, 34), (54.5, 44), (74.5, 38.5) and (70.5, 26), its two corners hidden behind the leaf set at (41, 21) and (70.5, 9), and its veins ruled from (60, 32.5) to (65.5, 39), (52, 39), (72.5, 31.5), (50, 31.5) and (65.5, 26). The book draws the crest in outline. A printed line between two pieces is a white line 2.4 wide beside the piece in front; the midribs are white lines 2.4 wide and the flowers' veins finer ones 1.6 wide. A leaf's midrib stops 5 short of its tip, where the print's runs to the tip; the middle leaf's midrib and an outer leaf's under side are ruled 4 past the leaf's edge so that the cut is clean. Where two circles or a circle and a line cross twice, the crossing meant is the one nearest the place read from the cell.",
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
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, third row, first column counted from the right: 笹りんどう (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から一列目「笹りんどう」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  build(c) {
    sasaRindoBuild(c);
  },
});

export const tachibana = defineCrest({
  id: "tachibana",
  name: { en: "Tachibana orange", ja: "橘" },
  reading: "たちばな",
  romaji: "tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [fam("Tachibana", "橘", "たちばな")],
  aliases: ["orange", "citrus", "mandarin"],
  construction: {
    en: "A round fruit whose top is parted into segments round its calyx, a pointed leaf standing above it and a leaf to each side, two more leaves below, and a short stem. The left half is drawn from the book and mirrored about the axis.",
    ja: "丸い実の上部を蔕のまわりで房に分け、その上に尖った葉を一枚立て、左右に一枚ずつ、下にも二枚の葉と短い枝をつけます。左半分を紋帳から写し取り、中心線で左右対称に返します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, third column counted from the right: たちばな", ja: "左頁、三段目、右から三列目「たちばな」" }, read: READ },
  build(c) {
    fromBook(c, "tachibana", TACHIBANA_LEFT);
  },
});

export const maruNiTachibana = defineCrest({
  id: "maru-ni-tachibana",
  name: { en: "Tachibana orange in a circle", ja: "丸に橘" },
  reading: "まるにたちばな",
  romaji: "maru ni tachibana",
  frame: "ring-medium",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["orange ring"],
  construction: { en: "The tachibana scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.", ja: "橘を縮めて、直径の約10分の1の太さの輪の中に、狭く均一な隙間を残して収めます。" },
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, third column counted from the right: たちばな", ja: "左頁、三段目、右から三列目「たちばな」" }, read: READ },
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    fromBook(c, "tachibana", TACHIBANA_LEFT);
  },
});

export const kuyo = defineCrest({
  id: "kuyo",
  name: { en: "Nine luminaries", ja: "九曜" },
  reading: "くよう",
  romaji: "kuyō",
  frame: "none",
  motifs: [{ motif: "star", count: 9, arrangement: "ring" }],
  families: [fam("Hosokawa", "細川", "ほそかわ"), fam("Chiba", "千葉", "ちば")],
  aliases: ["nine stars", "nine discs", "kuyou", "hosokawa"],
  construction: {
    en: "A large disc with eight smaller discs round it, each a little clear of its neighbours and of the large one.",
    ja: "大きな円のまわりに小さな円を八つ並べ、隣どうしも大きな円とも、わずかに離します。",
  },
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
  families: [fam("Taira (Heike)", "平家", "へいけ"), fam("Ikeda", "池田", "いけだ")],
  aliases: ["butterfly", "swallowtail", "taira", "cho"],
  measured: "Proportions measured, as numbers only, from a present-day drawing of 丸に揚羽蝶 and checked against the 1892 crest book (frame 34, 上羽てふ and 丸に上羽てふ); no drawing or outline from either is included. In the drawing the butterfly reaches 0.79 to 0.81 of its ring's outer radius in most directions, as ours does at 0.79. Its tails are two mittens: a finger about 0.08 of that radius wide with a round end and a thumb about 0.07 across, the lower finger's thumb on its outer side; a white bay between the tails, and a round white hole in the lower palm. Its three legs bend at the knee, the shin about 0.11 of the radius long, the thigh short. The book's hindwing rim is wavy, in several scallops; ours has three, cut in deep.",
  construction: {
    en: "Seen from the side, every edge an arc of a struck circle or a ruled line. The near forewing stands upright behind a ruled front edge: a band of four round lobes with three eyes, each a ring with two white arcs under it, and at the band's foot three scallops, each a pair of white lines. Below the band the veins are white lines ruled from the centre of the head, a long one to each point of the scallops and a short one between. The far forewing shows at the left with two eyes and a pointed tip. The hindwing lies behind at the right: its veins are arcs of one compass width, their centres stepped along a line, its rim is cut in three deep scallops, and above it stand two mitten tails, each a long finger and a short thumb, a white hole in the lower palm. One feeler curls above the far wing, its stem down the front edge; the other runs along the far wing's foot to a small hook. The head is a dome inside two rings, with a ringed eye; three legs bent at the knee, two blades and three bars are drawn below. Each part is built in turn where it stands: the far forewing first, then the hindwing and the near forewing, then the feelers, the legs, the blades and bars, and the head last.",
    ja: "横から見た姿で、どの辺も、コンパスで描いた円の弧か、定規で引いた直線です。手前の前翅は、直線の前縁の後ろに立てます。丸い山を四つ並べた帯に目玉模様を三つ（輪と、その下の白い弧二本）入れ、帯の下の縁は、白い線二本ずつの波形を三つ並べます。帯の下の翅脈は、頭の中心から引いた白い線で、波形の角へ長い線を一本ずつ、その間に短い線を入れます。左に、目玉模様二つと尖った先のある奥の前翅がのぞきます。右奥の後翅の翅脈は、同じコンパス幅の弧で、中心を一本の線に沿ってずらして描き、縁を深い波形三つに切り、上に、長い指と短い親指のあるミトンの形の尾を二つつけます。下の尾の手のひらには、丸い白い穴をあけます。触角は、一本を奥の翅の上で巻いて、軸を前縁に沿わせ、もう一本を奥の翅の下の縁に沿わせて小さく曲げます。頭は二重の輪の中の半円で、輪のある目を入れます。下に、ひざで曲がった脚三本、葉の形を二つ、棒を三本描きます。奥の前翅、後翅、手前の前翅の順に、それぞれその場で作図します。そのあと、触角、脚、葉の形、棒を作図し、頭は最後に作図します。",
  },
  build(c) {
    agehaBuild(c, R);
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
