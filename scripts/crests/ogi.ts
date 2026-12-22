import { itsutsuOgiBuild } from "./drawn/itsutsu-ogi.ts";
import { RING_GAP } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { ogiChoBuild } from "./drawn/ogi-cho.ts";
import { hakoOgiBuild } from "./drawn/hako-ogi.ts";
import { mitsuKumiawaseOgiBuild, ogiGurumaBuild, sanbonChigaiOgiBuild, chigaiOgiBuild, kasaneOgiBuild, maruNiNihonOgiBuild, gangiOgiBuild, nakahirakiChigaiOgiBuild, hirakiSueOgiBuild, mutsuOgiBuild, nusaOgiBuild, niwaOgiBuild } from "./drawn/ogi.ts";
import { defineCrest } from "./util.ts";
import { genjiHiOgiBuild } from "./drawn/genji-hi-ogi.ts";
import { akitaHanaOgiBuild } from "./drawn/akita-hana-ogi.ts";
import { itsutsuChukeiOgiBuild } from "./drawn/itsutsu-chukei-ogi.ts";
import { mitsuSuehiroBuild } from "./drawn/mitsu-suehiro.ts";
import { fusaSagariOgiMaruBuild } from "./drawn/fusa-sagari-ogi-maru.ts";
import { mitsuHiOgiBuild } from "./drawn/mitsu-hi-ogi.ts";

export const mitsuKumiawaseOgi = defineCrest({
  id: "mitsu-kumiawase-ogi",
  name: { en: "Three folding fans joined together", ja: "三つ組合せ扇" },
  reading: "みつくみあわせおうぎ",
  romaji: "mitsu kumiawase ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ組合あふぎ"],
  construction: {
    en: "Three closed fans radiate from a small opening, one upright and the other two set equally to either side. Each has two tapered panels of paper and a straight spine, with a white seam on either side.",
    ja: "閉じた扇を三本、中心に小さな空きを残して並べ、一本を真上に、残りの二本を左右に等しい角度で置きます。扇は先の広い二枚の地紙とまっすぐな親骨で作り、親骨の両側に細い白い線を残します。",
  },
  measured: "The upper fan's paper is 125 units long and 73 to 57 wide in the cell crop, and its spine projects about 28 beyond the paper. At the crest's scale these are rounded to 71, 42 to 32 and 16. The side fans are inclined about 16 and 28 degrees from horizontal in the print. Their axes are set at 22.5 degrees from horizontal on both sides.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, first row, second column from the right: 三ッ組合あふぎ", ja: "左頁、一段目、右から二列目「三ッ組合あふぎ」" }, read: "2026-11-26", measured: true },
  build: mitsuKumiawaseOgiBuild,
});

export const sanbonChigaiOgi = defineCrest({
  id: "sanbon-chigai-ogi",
  name: { en: "Three crossed folding fans", ja: "三本違い扇" },
  reading: "さんぼんちがいおうぎ",
  romaji: "sanbon chigai ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 3, arrangement: "crossed" }],
  families: [],
  aliases: ["三本違ひあふぎ"],
  construction: {
    en: "Three closed fans cross along three axes, with the broad ends pointing down and to the upper corners. A white gap beside each spine separates it from the fans beneath.",
    ja: "閉じた扇を三本交差させ、広い先を下と左右の上に向けます。親骨のわきに白いすき間を残し、その下の扇と分けます。",
  },
  measured: "The lower fan's paper is about 120 units long in the cell crop, its tip and shoulder 70 and 49 wide. Its spine reaches about 150 above that shoulder. Rounded on the layout these are 70, 40, 32 and 89. The two upper fans stand 60 degrees off upright and their tips are 44 units wide.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, second row, first column from the right: 三本違ひあふぎ", ja: "左頁、二段目、右から一列目「三本違ひあふぎ」" }, read: "2026-11-26", measured: true },
  build: sanbonChigaiOgiBuild,
});

export const ogiGuruma = defineCrest({
  id: "ogi-guruma",
  name: { en: "Folding-fan wheel", ja: "扇車" },
  reading: "おうぎぐるま",
  romaji: "ōgi guruma",
  frame: "none",
  motifs: [{ motif: "fan", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["扇ぐるま"],
  construction: {
    en: "Eight closed fans radiate from a small round hub. Each straight spine divides two tapered paper panels. The fans are set exactly 45 degrees apart.",
    ja: "小さな丸い中心のまわりに、閉じた扇を八本並べます。扇はまっすぐな親骨をはさんで、先の広い二枚の地紙を置きます。扇の間隔はちょうど45度です。",
  },
  measured: "The wheel in the cell spans about 290 units in the crop, and the hub about 33. The upper fan's paper measures about 112 long, from 60 wide at its outer edge to 28 near the spine's foot. The construction has a 20-unit hub and paper 72 long and 38 to 18 wide.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, first row, second column from the right: 扇ぐるま", ja: "右頁、一段目、右から二列目「扇ぐるま」" }, read: "2026-11-26", measured: true },
  build: ogiGurumaBuild,
});

export const maruNiNihonOgi = defineCrest({
  id: "maru-ni-nihon-ogi",
  name: { en: "Two folding fans in a circle", ja: "丸に二本扇" },
  reading: "まるににほんおうぎ",
  romaji: "maru ni nihon ōgi",
  frame: "ring-medium",
  motifs: [{ motif: "fan", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["丸ニ二本扇"],
  construction: {
    en: "Two closed fans stand side by side in a ring. Each has tapered paper panels beside a straight spine and a small round rivet hole at the foot.",
    ja: "輪の中に閉じた扇を二本並べます。それぞれの扇はまっすぐな親骨の両側に先の広い地紙を置き、親骨の下に小さな丸い穴をあけます。",
  },
  measured: "The ring is about 312 units across in the crop. The two spine axes are about 104 apart, the paper about 145 long and 82 wide at the top, and the feet about 122 below the ring centre. The motif uses axes 60 apart, paper 86 long and 52 wide, and feet 67 below the layout centre, with the package's medium ring weight and a four-unit rivet hole in each spine.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, fourth row, second column from the right: 丸ニ二本扇", ja: "左頁、四段目、右から二列目「丸ニ二本扇」" }, read: "2026-11-26", measured: true },
  build: maruNiNihonOgiBuild,
});

export const chigaiOgi = defineCrest({
  id: "chigai-ogi",
  name: { en: "Two crossed folding fans", ja: "違い扇" },
  reading: "ちがいおうぎ",
  romaji: "chigai ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひあふぎ"],
  construction: {
    en: "Two tapered closed fans cross on diagonals, each 47.5 degrees from upright. The front fan rises from the lower left and a narrow white gap separates it from the back fan.",
    ja: "先の広い閉じた扇を、縦から47.5度の斜めの線に沿って交差させます。手前の扇は左下から右上へ伸ばし、奥の扇との間に細い白を残します。",
  },
  measured: "The paper in front is about 76 units wide at the broad end and 49 at the shoulder in the cell crop. The butt is about 160 from the centre crossing. On the layout the near paper is 44 to 28 wide and the butt 93 from the crossing. The slightly narrower paper on the fan behind is 40 to 24 wide. Both axes use the mean of the 45- and 50-degree angles in the print.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, fourth row, first column from the right: ちがひあふぎ", ja: "右頁、四段目、右から一列目「ちがひあふぎ」" }, read: "2026-11-26", measured: true },
  build: chigaiOgiBuild,
});

/** Radial reach of the rounded ends of the two handles in the plain drawing, in page units. */
const CHIGAI_OGI_REACH = 93;

export const maruNiChigaiOgi = defineCrest({
  id: "maru-ni-chigai-ogi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 違い扇 (chigai-ogi), drawn from frame 36, right page, fourth row, first column from the right: ちがひあふぎ. In the plain drawing, the rounded ends of the two handles are farthest from the centre, at 93 page units. The motif is scaled by 75.7 / 93 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は36コマ、右頁、四段目、右から一列目の「ちがひあふぎ」から描いた、このパッケージの「違い扇」です。輪のない絵で中心からいちばん遠いのは二本の扇の柄の丸い端で、その距離は図の単位で93です。図柄を75.7÷93倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Two crossed folding fans in a circle", ja: "丸に違い扇" },
  reading: "まるにちがいおうぎ",
  romaji: "maru ni chigai ōgi",
  frame: "ring-medium",
  motifs: chigaiOgi.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the two crossed folding fans. The closed fans cross with a white gap at the overlap. The book's 丸に二本扇 (frame 35, left page, fourth row, second column from the right) shows a different pair of fans.",
    ja: "「違い扇」を中輪の中に収めます。閉じた扇二本を交差させ、重なりには白いすき間を残します。紋帳の「丸に二本扇」（35コマ、左頁、四段目、右から二列目）は別の組み合わせです。",
  },
  source: chigaiOgi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / CHIGAI_OGI_REACH);
    chigaiOgi.build(c);
  },
});

export const kasaneOgi = defineCrest({
  id: "kasane-ogi",
  name: { en: "Two overlapping folding fans", ja: "重ね扇" },
  reading: "かさねおうぎ",
  romaji: "kasane ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["かさねあふぎ"],
  construction: {
    en: "Two open fans overlap. The rounded paper faces follow concentric arcs about their pivots, with the rear pivot set higher. Seven ribs radiate from the front pivot, with rounded feet and a fine white gap beside the right guard.",
    ja: "開いた扇を二つ重ねます。丸い地紙はそれぞれの要を中心とする円弧で作り、奥の要を高いところに置きます。手前の要から丸い骨尻のある七本の骨を広げ、右の親骨と地紙の間に細い白を残します。",
  },
  measured: "The front paper has an opening about 108 degrees wide in the crop. Its outer and inner arcs are about 185 and 87 from the pivot, and the rear paper rises 53 above the front. The construction uses radii 115 and 54 and raises the rear pivot by 32. The rear face is slightly narrower to stay within the layout circle. The visible ribs are ruled four units wide.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, third row, second column from the right: かさねあふぎ", ja: "右頁、三段目、右から二列目「かさねあふぎ」" }, read: "2026-11-26", measured: true },
  build: kasaneOgiBuild,
});

export const gangiOgi = defineCrest({
  id: "gangi-ogi",
  name: { en: "Stepped folding fan", ja: "雁木扇" },
  reading: "がんぎおうぎ",
  romaji: "gangi ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["がんぎあふぎ"],
  construction: {
    en: "The paper has a ruled stepped rim and a circular cut along its foot. The guard stands to the right of the six other ribs, with a narrow white gap between.",
    ja: "地紙の上を段のある直線で作り、下を円弧で切ります。六本の骨の右に親骨を置き、その間に細い白を残します。",
  },
  measured: "The numbered cell shows a paper crown about 310 wide and 100 high in the crop, measured down to the side tips. The rim is redrawn symmetrically on six steps each side of the top, with tips 186 apart and the crown 63 above them. The lower paper arc is set 53 from the pivot.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, first row, fourth column from the right: がんぎあふぎ", ja: "右頁、一段目、右から四列目「がんぎあふぎ」" }, read: "2026-11-26", measured: true },
  build: gangiOgiBuild,
});

export const nakahirakiChigaiOgi = defineCrest({
  id: "nakahiraki-chigai-ogi",
  name: { en: "Two crossed half-open folding fans", ja: "中開き違い扇" },
  reading: "なかひらきちがいおうぎ",
  romaji: "nakahiraki chigai ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["中ひらきちがひ扇"],
  construction: {
    en: "Two half-open fans cross, with the right-hand paper in front. Each paper has a ruled stepped tip, a short arc above the pivot and a straight guard. Two narrow ruled seams mark the folds.",
    ja: "中ほどまで開いた扇を二つ交差させ、右の地紙を手前に置きます。それぞれの地紙に段のある先と要の上の短い円弧を作り、まっすぐな親骨を置きます。折り目には二本の細い白を入れます。",
  },
  measured: "The cell's pivot and side tips are rounded to grid positions. The front pivot is 59 left and 54 below centre; its paper begins along a 47-radius arc and reaches up to 65 above centre on its inner stepped edge. The left paper is constructed with the same opening and the front guard separates the crossing.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, third row, third column from the right: 中ひらきちがひ扇", ja: "左頁、三段目、右から三列目「中ひらきちがひ扇」" }, read: "2026-11-26", measured: true },
  build: nakahirakiChigaiOgiBuild,
});

export const hirakiSueOgi = defineCrest({
  id: "hiraki-sue-ogi",
  name: { en: "Open folding fan with a stepped edge", ja: "開き末扇" },
  reading: "ひらきすえおうぎ",
  romaji: "hiraki sue ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ひらき末扇"],
  construction: {
    en: "A stepped paper edge spreads above exposed ribs. A thicker guard reaches from the hinge to one side, above a short flared tail.",
    ja: "段のある紙の下に骨を出します。要から片側に太い親骨を伸ばし、下に短く開く骨の端を残します。",
  },
  measured: "The stepped edge is high across the middle and drops to either corner. Three upward points are prominent, and the right guard is heavier than the ribs.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, second row, second column from the right: ひらき末扇", ja: "左頁、二段目、右から二列目「ひらき末扇」" }, read: "2026-11-26", measured: true },
  build: hirakiSueOgiBuild,
});

export const mutsuOgi = defineCrest({
  id: "mutsu-ogi",
  name: { en: "Six fans", ja: "六つ扇" },
  reading: "むつおうぎ",
  romaji: "mutsu ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッあふぎ"],
  construction: {
    en: "Six fans radiate from an open eye. Three grouped sets of ribs run to the round edge and three end at the short inner shoulders.",
    ja: "丸く抜いた要から扇を六つ開きます。三組の骨は丸い縁まで伸ばし、残りの三組は内側の短い弧で止めます。",
  },
  measured: "The three long sets alternate with shorter sets. The short shoulders are about half the outside radius, and the spacing within the three repeats is evened.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, third row, first column from the right: 六ッあふぎ", ja: "右頁、三段目、右から一列目「六ッあふぎ」" }, read: "2026-11-26", measured: true },
  build: mutsuOgiBuild,
});

export const itsutsuOgi = defineCrest({
  id: "itsutsu-ogi",
  name: { en: "Five fans", ja: "五つ扇" },
  reading: "いつつおうぎ",
  romaji: "itsutsu ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッあふぎ"],
  construction: {
    en: "Five open folding fans turn round the centre like a pinwheel, each lying over the next. The curved edge of every fan's paper passes through the centre, and its end stick runs out to the round edge.",
    ja: "開いた扇を五つ、風車のように中心のまわりに並べ、それぞれ隣の扇の上に重ねます。どの扇も紙の丸い縁が中心を通り、親骨の先は外の円に届きます。",
  },
  measured: "The pivots stand on a circle about 0.62 of the outside radius and every fan opens 108 degrees, so its far corner reaches the outer circle; the print's five fans open about that much and differ a little from one to the next. The sticks show for about 0.27 of the outside radius, six between the end stick and the far edge and one along it. The print is in outline: the paper, sticks and cord knots are filled, and a white line parts each fan from the one over it.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, third row, fourth column from the right: 五ッあふぎ", ja: "左頁、三段目、右から四列目「五ッあふぎ」" }, read: "2026-12-21", measured: true },
  build: itsutsuOgiBuild,
});

export const nusaOgi = defineCrest({
  id: "nusa-ogi",
  name: { en: "Folding fan with trailing tassels", ja: "幣扇" },
  reading: "ぬさおうぎ",
  romaji: "nusa ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ぬさあふぎ"],
  construction: {
    en: "Strike the broad fan face and the inner arc. Rule the ribs about the pivot. Loop the short cords under the two guards, and curve two longer cords below the pivot, each ending in a knotted tassel.",
    ja: "広い扇面と内側の弧を打ち、要から骨を引きます。左右の親骨の下に短い紐を掛け、要の下には結び目と房のついた二本の長い紐を曲げて引きます。",
  },
  measured: "In the labelled cell the face is about 303 pixels across and the pivot stands about 172 pixels below its crown. On the working page the two radii of the face are 94 and 40 and the two guards stand 63 degrees from upright. The cord loops turn under the guards, with the asymmetrical trailing ends following the source.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, second row, first column from the right: ぬさあふぎ", ja: "右頁、二段目、右から一列目「ぬさあふぎ」" }, read: "2026-11-27", measured: true },
  build: nusaOgiBuild,
});

export const niwaOgi = defineCrest({
  id: "niwa-ogi",
  name: { en: "Niwa folding fan", ja: "丹羽扇" },
  reading: "にわおうぎ",
  romaji: "niwa ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  construction: {
    en: "Strike a broad fan face and rule its folds, with short marks between the folds. Cross the paper with a rounded guard, pierced at the pivot. Set looped cords beneath the paper and hang a tassel from each end.",
    ja: "広い扇面を打ち、ひだと、その間の短い印を引きます。丸い親骨を地紙に重ね、要に穴をあけます。地紙の下に輪にした紐を置き、端に房を下げます。",
  },
  measured: "The labelled fan spans about 310 pixels. Its rounded face reaches about 168 pixels above the pivot. The working face radius is 92, with seven evenly ruled folds and three rows of short marks. The guard and the printed cord ends sit on the front of the fan.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, third row, second column from the right: 丹羽扇", ja: "左頁、三段目、右から二列目「丹羽扇」" }, read: "2026-11-27", measured: true },
  build: niwaOgiBuild,
});

export const hakoOgi = defineCrest({
  id: "hako-ogi",
  name: { en: "Folding fan on a casket", ja: "筥扇" },
  reading: "はこおうぎ",
  romaji: "hako ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["筥あふぎ"],
  construction: {
    en: "Strike a broad fan face above a six-sided casket with a curled pattern. Rule the ribs and guard across the lid. Carry each hanging cord into the loop above and the knotted pendant below.",
    ja: "巻き模様のある六角形の筥の上に地紙を打ち、ふたに重なるように骨と親骨を引きます。両側の紐は上の輪から下の結び房までつなぎます。",
  },
  measured: "The crest is about 268 pixels wide and 310 high in the labelled cell. On the working page the paper spans 152 units. Its crown is 36 units above its two tips. The two cords and pendants match, and one turned scroll fills all three faces of the casket.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, second row, second column from the right: 筥あふぎ", ja: "右頁、二段目、右から二列目「筥あふぎ」" }, read: "2026-11-27", measured: true },
  build: hakoOgiBuild,
});

export const genjiHiOgi = defineCrest({
  id: "genji-hi-ogi",
  name: { en: "Genji cypress fan", ja: "源氏檜扇" },
  reading: "げんじひおうぎ",
  romaji: "genji hiōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["げんぢひあふぎ"],
  construction: {
    en: "Rule eight stepped slats and a curved belt with seven bindings. Lay the decorated guard over the fan and pierce a small eye. Hang two pairs of knotted pendants from looped cords.",
    ja: "段を付けた八枚の骨を引き、七つの留め具のある弧の帯を重ねます。模様のある親骨に小さな要の穴を開け、輪にした紐から二対の結び房を下げます。",
  },
  measured: "Eight steps spread across the fan, with tips at radii from 88 to 107 on the working page. Seven straight bindings cross the band. Four equal pendants hang from loops beneath the slats and guard.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, first row, first column from the right: げんぢひあふぎ", ja: "右頁、一段目、右から一列目「げんぢひあふぎ」" }, read: "2026-11-27", measured: true },
  build: genjiHiOgiBuild,
});

export const akitaHanaOgi = defineCrest({
  id: "akita-hana-ogi",
  name: { en: "Akita flower fan", ja: "秋田花扇" },
  reading: "あきたはなおうぎ",
  romaji: "akita hana ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }, { motif: "hawk-feather", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["秋田花あふぎ"],
  construction: {
    en: "Strike the fan and rule the ribs and pierced guard. Cross two equal hawk feathers on the fan. Bow their sides into round ends and rule the barbs. Tie the four pendants to the looped cords.",
    ja: "地紙を打ち、骨と穴のある親骨を引きます。弧で丸い先につないだ同じ鷹の羽を二枚交差させ、羽枝を引きます。輪にした紐に四つの結び房を付けます。",
  },
  measured: "The fan spans about 320 pixels in the labelled cell. The two feathers each span about 103 pixels. The two sides of each feather take their tangent from the same round ends, and the four cord pendants share one size.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, first row, first column from the right: 秋田花あふぎ", ja: "左頁、一段目、右から一列目「秋田花あふぎ」" }, read: "2026-11-27", measured: true },
  build: akitaHanaOgiBuild,
});

export const ogiCho = defineCrest({
  id: "ogi-cho",
  name: { en: "Fan butterfly", ja: "扇蝶" },
  reading: "おうぎちょう",
  romaji: "ōgi chō",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["あふぎてふ"],
  construction: {
    en: "Lay three angular wings above a common hinge. Carry one group of ruled slats into each wing. Leave a narrow paper line along their overlapping sides and curl the cords under both guards.",
    ja: "一つの要の上に角のある羽を三つ置きます。それぞれの羽に骨を引き、重なりに細い白い線を残します。両方の親骨の下に巻いた紐を通します。",
  },
  measured: "The labelled crest spans about 315 pixels. The middle wing is the highest, with a smaller wing on each side. Three groups of slats share one low pivot. Two unbroken bands pass behind each guard and turn out into curled tails.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, second row, fourth column from the right: あふぎてふ", ja: "左頁、二段目、右から四列目「あふぎてふ」" }, read: "2026-11-27", measured: true },
  build: ogiChoBuild,
});

export const itsutsuChukeiOgi = defineCrest({
  id: "itsutsu-chukei-ogi",
  name: { en: "Five half-open fans", ja: "五つ中啓扇" },
  reading: "いつつちゅうけいおうぎ",
  romaji: "itsutsu chūkei ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ツちうけいあふぎ"],
  construction: {
    en: "Five half-open fans turn round a small round pivot, each a long lens of closed guards laid over a fan of ribs and paper. A lens is the space between two circles of 142 through the centre and a point 104 out on its axis; the paper's edge cuts off its outer end. A third circle, of 146, through points 7.5 and 90.5 out on the axis, gives the inner line along the lens's left side. Clockwise of each lens, five ribs on lines through the centre, every 8 degrees from 16, run out to the ribs' toothed ends: four teeth in each fifth of the turn, between circles of 47.5 and 53. Beyond them the paper ends in seven teeth in each fifth, their points on the layout circle at 96 and their valleys on a circle of 90.5, with a valley under each lens's tip. Every printed line is a white line 2.5 wide: round each lens and down its inner line, along each rib and the ribs' ends, and round a pivot of 9 at the middle. One fan, its lens 36 degrees left of the top, is drawn, then stepped round five times, clockwise; the pivot is inked last.",
    ja: "小さな丸い要（かなめ）のまわりに、半分開いた扇が五本並びます。どの扇も、閉じた親骨の細長い形を、骨と地紙の上に重ねたものです。親骨の形は、中心と、軸の上で中心から104のところにある点を通る、半径142の二つの円にはさまれた部分で、外のはしは地紙のふちで切れます。親骨の左側にそった内側の線は、軸の上で中心から7.5と90.5のところを通る、半径146の円の一部です。親骨の時計回りの側には、中心を通る線の上に骨が五本、16度から8度ごとに並び、骨の先のぎざぎざまでのびます。このぎざぎざは、一周を五つに分けた一つごとに四つで、半径47.5と53の円の間にあります。その外の地紙のふちは、五つに分けた一つごとに七つのぎざぎざです。とがった先は半径96の外の円の上に、へこみは半径90.5の円の上にあり、親骨の先の外側にへこみが来ます。本に刷られた線は、すべて幅2.5の白い線にします。線を引く場所は、親骨のまわりと内側の線、骨と骨の先のぎざぎざ、真ん中の半径9の要のまわりです。上から左へ36度のところに親骨がある扇を一本作図し、時計回りに五回まわして並べます。要は最後に塗ります。",
  },
  measured:
    "From the cell, in its pixels (1.663 to a unit, the outer edge of the paper's tooth points on the layout circle; the centre the middle of the pivot's printed circle). What was read as the intent: five equal fans on exact fifths, each the same lens, ribs and teeth, turned the same way. The print stands turned 2.4 degrees anticlockwise: its lens tips lie at 34, 104, 178, 250 and 322 degrees, 70 to 74 degrees apart against 72 (up to 2 off once the turn is taken out); ours stand on exact fifths, one pointing straight down. The lens: the halves of the four lenses not pressed by the frame agree; their mean fits one circle of 142 that crosses the axis at the centre and 104 out, within 0.3 of it from 30 to 86 out (widest 10.1 at 50); ours are circles of 142 through the centre and 104. The bottom lens is pressed against the cell's frame line, up to about 2.4 narrower from 60 to 80 out; it is drawn as the other four. The inner line, on each lens's anticlockwise side, fits a circle of 146 that crosses the axis 7.4 and 90.4 out and stands 6 in from the axis at its widest; ours is a circle of 146 through 7.5 and 90.5. The paper's edge: seven teeth in each fifth, a valley under each lens tip; the print's points (line middle) stand 94 to 96 out, mean 94.8, and its valleys 89 to 90, mean 89.5, the points within 1.2 degrees of equal steps of 72/7 degrees; ours, to the outer edge of the line, points on the layout circle at 96 and valleys at 90.5. The print's ring of teeth is centred about 1.1 right of and 2.6 above the pivot and is pressed flat at the bottom by the frame line; ours is centred and round. The ribs' ends: four teeth in each fifth, the print's points (the mean of the five fifths) at 8, 26, 44 and 62 degrees clockwise of the lens and 53 out, its valleys at 17, 34 and 51 degrees and 47.6 out; ours points at 8, 26, 44, 62 and valleys at 17, 35, 53 (up to 2 degrees), at 53 and 47.5. The ribs: five in each fifth (one fifth prints four), the print's at 16.9, 24.8, 31.5, 39.0 and 47.9 degrees clockwise of the lens, the mean of four fifths, each lying within 4.2 degrees of that mean; ours on lines through the centre at 16, 24, 32, 40 and 48 (within 1). The pivot's printed circle is 10.4 out to the line's middle; ours is a disc of 9 and a white line to 11.5. The print's lines are about 2.4 wide; ours are white lines 2.5 wide down their middles. No Commons picture was used.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, fourth row, fourth column from the right: 五ツちうけいあふぎ", ja: "右頁、四段目、右から四列目「五ツちうけいあふぎ」" }, read: "2026-12-06", measured: true },
  build: itsutsuChukeiOgiBuild,
});

export const mitsuSuehiro = defineCrest({
  id: "mitsu-suehiro",
  name: { en: "Three suehiro fans", ja: "三つ末広" },
  reading: "みつすえひろ",
  romaji: "mitsu suehiro",
  frame: "ring-thread",
  motifs: [{ motif: "fan", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ末ひろ"],
  construction: {
    en: "Three open folding fans are turned about the centre inside a fine ring. Each fan's pivot stands 30 from the centre. A broad straight stick is ruled from the pivot to the ring, and a fine bowed stick, an arc of a circle of 130, runs to the point of the ring a third of a turn on, so that the broad stick of one fan and the fine stick of the next meet at one point. Between its two sticks the fan's paper reaches out to a circle of 60 about the centre, and white ribs ruled from the pivot part it into eight folds. A round hub covers the pivot, and behind it the round ends of five sticks spread toward the centre. The fan whose pivot stands straight up is set out, and the same fan is built at the two places a third of a turn round.",
    ja: "細い輪の中に、開いた扇を三つ、中心のまわりに回して並べます。どの扇も、要は中心から30のところに置きます。要から輪まで、太くてまっすぐな親骨を定規で引きます。細い親骨は半径130の円の弧で、外へ少しふくらみ、3分の1回転先の輪の点に届きます。こうして、一つの扇の太い親骨と隣の扇の細い親骨が、輪の同じ点で合います。二本の親骨の間に地紙を広げ、外側の縁を中心のまわりの半径60の円の上に置きます。要から定規で白い骨を引き、地紙を八つに分けます。要の上に小さな円を重ね、その後ろから、先の丸い五本の骨尻を中心の方へ広げます。要が真上にある扇を作図し、同じ扇を3分の1回転ずつ先の二か所にも作ります。",
  },
  measured:
    "From the cell, printed in outline inside a circle; here the fans' paper, sticks and stick ends are solid ink and the ribs are white lines 2 wide. Scale: a circle fitted to the middle of the printed circle has a radius of 150.0 pixels in the full-size scan, set on the middle of the ring, 1.595 pixels to the unit. The printed circle is about 6.5 pixels wide, 4 units, and the ring is 4. The points where the broad sticks meet the circle are at 30, 156 and 274 degrees in the print, and the pivots stand 31, 29 and 29 from the centre, each about 60 degrees round from its broad stick's point; here the points are at 30, 150 and 270 degrees and the pivots 30 from the centre at 90, 210 and 330, so the drawing is exactly regular and its points are up to 6 degrees from the print's. The outer edge of every fan's paper lies on one circle about the centre, 59 to 61 in the print and 60 here. The broad sticks are two printed lines 6 to 9 apart, 7 at the mean, a little closer at the pivot; here 5 at the pivot and 7.5 at the ring. The fine stick is a single line that bows outward, standing 7, 10 and 4 from its chord at the middle in the three fans; here one arc of a circle of 130, 7 from its chord. The top fan prints eight folds, with ribs ruled by hand at uneven angles; here eight folds, the ribs at equal steps. Behind each pivot the print shows five rounded stick ends, 18 to 22 long, spread toward the centre 22 to 30 degrees apart; here five round-ended sticks 22 long, 28 degrees apart. In the print the broad stick of one fan and the fine stick of the next reach the circle about 4 degrees apart; here they meet at one point. No other drawing was looked at for this crest.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, fourth row, third column from the right: 三ッ末ひろ", ja: "左頁、四段目、右から三列目「三ッ末ひろ」" }, read: "2026-12-22", measured: true },
  build: mitsuSuehiroBuild,
});

export const fusaSagariOgiMaru = defineCrest({
  id: "fusa-sagari-ogi-maru",
  name: { en: "Fan with hanging tassels in a ring", ja: "房下がり扇丸" },
  reading: "ふささがりおうぎまる",
  romaji: "fusa sagari ōgi maru",
  frame: "ring-thin",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["房さがり扇丸"],
  construction: {
    en: "A ring 9.2 wide is struck about the centre. The fan's pivot stands 8.5 above the centre. From the pivot the fan's two end edges are ruled 24.6 degrees above the level line, out to the ring's outer circle, which is the fan's rim, so the fan lies over the upper part of the ring. Seven white lines ruled from the pivot part the fan into eight equal slats. Beside each of those lines, on its anticlockwise side, a binding is ruled: a white outline 7.2 wide, from 52 to 73 from the pivot. The slat at the right end has none. Below the pivot the round ends of six slats spread downward, 20 degrees apart, and a round hub covers the pivot. From the pivot a cord of two strands runs level to each side, turns downward 59 from the axis and follows a circle of 59 about a point on the axis down to a tassel. The two tassels lean toward each other and meet below the fan. Above each cord's turn a round loop of the same cord lies over the fan's end slat, and through it, below the fan's edge, the wrapped part of the cord shows as a round piece crossed by three white lines. On the ring's foot sit two large round lobes, one each side of the axis, and a small lens beyond each. The right half is set out and the left is its mirror image, apart from the bindings.",
    ja: "中心のまわりに幅9.2の輪をかきます。扇の要は中心から8.5上に置きます。要から、水平より24.6度上へ、輪の外側の円まで、扇の両端の線を定規で引きます。輪の外側の円がそのまま扇の縁になり、扇は輪の上の部分に重なります。要から白い線を七本引き、扇を同じ幅の八枚の板に分けます。それぞれの線の反時計回りの側に、要から52から73のところへ、幅7.2の白い枠で綴じ目をかきます。右端の板には綴じ目がありません。要の下には、先の丸い六本の板の端を20度ずつ開いて下へ広げ、要の上に小さな円を重ねます。要から左右へ、二本の筋の紐を水平にのばし、軸から59のところで下へ曲げ、軸の上の点を中心とする半径59の円に沿って房まで下げます。二つの房は内側へ傾き、扇の下で向かい合います。紐が曲がるところの上に、同じ紐の丸い輪を扇の端の板に重ねます。輪の中には、扇の端の線の下に、紐を巻いたところを、白い線が三本入った丸い形で見せます。輪の下端には、軸の左右に大きな丸いこぶを一つずつ、その外に小さな葉の形を一つずつ置きます。右半分を作図し、左半分はその鏡写しにします。綴じ目だけは鏡写しにしません。",
  },
  measured:
    "From the cell, printed in outline; here every part is solid ink and its printed lines are white lines 1.5 wide. Scale: the ring's two printed circles were measured along ten radii of the full-size scan; the outer edge of the outer circle is 160.5 pixels from the centre and the inner edge of the inner circle 145.2, so 1.672 pixels to the unit with the outer edge at 96, and the ring is 9.2 wide. The print stands about 7 degrees clockwise (the fan's axis by 9, the slat ends by 6, the knot on the ring's foot by 6 and the two tassel knots by 8); here the crest stands upright. The printed slat lines stand at 146, 132, 121, 104, 85, 69, 51, 31 and 15 degrees about the pivot, a spread of 131 degrees in eight unequal slats of 11 to 20 degrees; here eight equal slats of 16.35 degrees. The bindings are printed 7 to 8 wide and about 21 long, each sharing the line on its clockwise side, and the right-end slat prints none; here the same, all equal. The six slat ends are printed 24 to 27 long, about 20 degrees apart; here 24.6 long. The hanging cords lie on a circle of 59 about a point near the pivot (fitted through four points of the two cords laid over each other); here 59 about a point 3 below the pivot. The printed loops differ: the right one is a round ring about 35 across lying over the end slat, the left one a narrower leaf under the fan's edge; here both are the round one, 35 across, set just above the cord. In the print three thin strips run from the pivot toward each loop; here one cord of two strands. The tassel knots are printed 9 to 10 across and the tufts as lumpy shapes about 22 long and 16 wide; here the family's knotted tassel with a rounded pendant, its knot 6.9 across. The knot on the ring's foot prints two lobes about 19 wide and 14 high, one small lens on the left and two on the right; here two equal lobes and one lens each side. No other drawing was looked at for this crest.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, first row, third column from the right: 房さがり扇丸", ja: "右頁、一段目、右から三列目「房さがり扇丸」" }, read: "2026-12-22", measured: true },
  build: fusaSagariOgiMaruBuild,
});

export const mitsuHiOgi = defineCrest({
  id: "mitsu-hi-ogi",
  name: { en: "Three cypress fans", ja: "三つ檜扇" },
  reading: "みつひおうぎ",
  romaji: "mitsu hiōgi",
  frame: "ring-thread",
  motifs: [{ motif: "fan", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ檜扇"],
  construction: {
    en: "A ring 4 wide is struck about the centre. Each fan's slats spread from a pivot 32.5 from the centre. Lines ruled from the pivot 21 degrees apart part the fan into seven equal slats that reach the ring, and beside the line on each slat's clockwise side a binding is ruled near the ring: a white outline 7.2 wide, from 21 to 3.5 short of the ring. Over the fan's clockwise end lies its guard, a plain blade ruled from the ring past the rivet, which stands 26.3 from the centre, to a round tip 19 beyond it. The blade is 7 wide at the tip and about 22 at the ring, and the rivet is a white dot. The guard also covers the end of the last slat of the fan before. Behind the pivot the round ends of five slats spread toward the centre, 18 degrees apart, and show beyond the guard. In the wedge left between each fan's last slat and the next fan's guard, the wrapped part of the cord is a lens 22 long crossed by three white lines, and a knotted tassel hangs from it toward the centre. The fan whose pivot stands to the right is set out, and the same fan is built at the two places a third of a turn round.",
    ja: "中心のまわりに幅4の輪をかきます。扇の板は、中心から32.5のところの要から開きます。要から21度ずつ離して線を引き、扇を同じ幅の七枚の板に分け、板は輪まで届かせます。それぞれの板の時計回りの側の線のそばに、輪の近くへ、幅7.2の白い枠で綴じ目をかきます。綴じ目は輪の21手前から3.5手前までです。扇の時計回りの端の上に、親骨を重ねます。親骨は飾りのない細長い板で、輪から、中心から26.3のところにある鋲を通り、その19先の丸い先まで定規で引きます。幅は先で7、輪のところで約22です。鋲は白い点にします。親骨は、一つ前の扇の最後の板の端も覆います。要の後ろには、先の丸い五本の板の端を18度ずつ開いて中心の方へ広げ、親骨の向こうに見せます。扇の最後の板と次の扇の親骨の間に残るくさび形のところに、紐を巻いたところを、白い線が三本入った長さ22の葉の形でかき、そこから結び房を中心の方へ下げます。要が右にある扇を作図し、同じ扇を3分の1回転ずつ先の二か所にも作ります。",
  },
  measured:
    "From the cell, printed in outline inside a circle; here the slats, guards, slat ends and cords are solid ink and the printed lines are white lines 1.5 wide. Scale: a circle fitted to the printed circle has its centre at (439.4, 1373.8) pixels in the full-size scan. The circle is cut by hand and its outer edge stands 153 to 158 pixels out, 154.5 at the mean, so 1.609 pixels to the unit with the outer edge at 96; the line is about 6.5 pixels wide, 4 units. The three fans laid over one another by thirds of a turn agree on the pivots: the slat lines meet 31 to 33 from the centre, at 105, 224 and 348 degrees; here 32.5 at 106, 226 and 346. The printed lines cross arcs of 30, 42 and 54 about each pivot at about 73, 55, 35 and 11 degrees clockwise of the pivot's own direction and 11, 38, 61 and 74 anticlockwise, slats of 13 to 27 degrees; here seven equal slats of 21 degrees between 73 clockwise and 74 anticlockwise. Every slat prints a binding beside its clockwise line, 6.5 to 8 wide, ending a little short of the circle; here all are equal. The rivets print 26 and 27 from the centre, and the lower and left guards as plain blades about 7 wide at the tip and 22 to 30 at the circle; the upper guard is printed narrower, with the cord drawn over it. Here all three are the lower one. The slat ends behind the pivots print as four or five rounded shapes 12 to 17 long; here five, 22 long from the pivot, of which about 9 show beyond the guard. The cords fill the middle of the cell with knots of uneven shape, and the three wedges differ; here each wedge has the striped lens that the print shows near the circle and the family's knotted tassel with a rounded pendant, so the middle is plainer than the print's. No other drawing was looked at for this crest.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, fourth row, fourth column from the right: 三ッ檜扇", ja: "左頁、四段目、右から四列目「三ッ檜扇」" }, read: "2026-12-22", measured: true },
  build: mitsuHiOgiBuild,
});
