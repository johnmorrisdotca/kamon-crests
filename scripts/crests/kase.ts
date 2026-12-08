import { SHINSEN_MONCHO } from "./books.ts";
import { kakuKaseBuild, kaseBuild } from "./drawn/kase.ts";
import { defineCrest } from "./util.ts";

export const kase = defineCrest({
  id: "kase",
  name: { en: "Skein-winding frame", ja: "桛" },
  reading: "かせ",
  romaji: "kase",
  frame: "none",
  motifs: [{ motif: "skein-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かせ", "綛"],
  construction: {
    en: "Two wide bars cross on the centre axes. Their central square has a smaller pierced square at each corner.",
    ja: "幅の広い二本の棒を中心の軸に沿って交差させます。中央の四角の四隅に、小さな四角を白く抜きます。",
  },
  measured: "The engraved outline is a cross with a nearly square envelope, arms of the same width and four square holes inset at its middle. The small holes share one width.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, fourth row, third column from the right: かせ", ja: "右頁、四段目、右から三列目「かせ」" }, read: "2026-11-26", measured: true },
  build: kaseBuild,
});

export const kakuKase = defineCrest({
  id: "kaku-kase",
  name: { en: "Square skein-winding frame", ja: "角桛" },
  reading: "かくかせ",
  romaji: "kaku kase",
  frame: "none",
  motifs: [{ motif: "skein-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["角かせ"],
  construction: {
    en: "Rule an open diamond, a cross inside it, and four T-shaped ends outside. The diamond lies in front: the cross and the stems of the four ends stop at narrow clearances along its edges. The printed cross and T-shaped stems stop at the diamond's outline. We represent those joins with a 1.4-unit white gap, a width chosen from the print's line rather than the package's 1.6 hair weight, across each diagonal edge. The print's upright end bars are a little thinner and shorter than its level ones; we average the four ends and square the diamond: its corners are at 66 and 46, the cross and stems are 21 wide, and the horizontal end bar is 86 wide, from 69.5 to 85 out. The same bar is laid out in all four directions, with its corners reaching the package's 96-unit layout circle after scaling.",
    ja: "菱の形の輪を作り、その中に十字、外に四つの丁字を置きます。菱の輪が手前に見えるように、十字と丁字の柄は輪の縁に沿って細いすき間を残して止めます。紋帳では中心から菱の外側の角まで約111〜116ピクセル、内側の角まで約76〜83ピクセルです。十字の幅は約34〜38ピクセルで、先の横木は長さ約147〜157ピクセル、中心から約116〜150ピクセルの範囲にあります。十字と丁字の柄が菱の縁で止まるところは、幅1.4と決めた白いすき間で表します。紋帳では縦の先の横木は横のものより少し細く短いのですが、四つの先を平均して菱を正方形にそろえ、中心から外の角まで66、内の角まで46、十字と柄の幅を21としました。横木は幅86で、中心から69.5〜85の位置に四方同じ形で置きます。最後に横木の角が半径96の外円に届く大きさにします。",
  },
  measured: "Frame 16, right r1c4. From the centre of the print, the outer corners are about 111–116 pixels out and the inner corners 76–83. The cross is about 34–38 pixels wide, and the end bars are 147–157 pixels long, extending from about 116 to 150 pixels out.",
  note: {
    en: "The diamond, cross and four equal T-shaped ends follow the cell; the figures are listed with the construction.",
    ja: "菱、十字、四つの同じ形の丁字は紋帳の図に合わせました。数値は作図の説明に書きました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, first row, fourth column from the right: 角かせ", ja: "右頁、一段目、右から四列目「角かせ」" }, read: "2026-12-08", measured: true },
  build: kakuKaseBuild,
});
