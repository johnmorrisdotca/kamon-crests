import { chigaiIchoBuild } from "./drawn/chigai-icho.ts";
import { ichoZuruBuild } from "./drawn/icho-zuru.ts";
import { mitsuKumiawaseIchoBuild, mitsuYoseIchoBuild } from "./drawn/icho-stalks.ts";
import { itsutsuIchoBuild, rokkakuIchoBuild } from "./drawn/icho.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const chigaiIcho = defineCrest({
  id: "chigai-icho",
  name: { en: "Crossed ginkgo leaves", ja: "違い銀杏" },
  reading: "ちがいいちょう",
  romaji: "chigai ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 2, arrangement: "crossed" }],
  families: [],
  construction: {
    en: "The cell gives two scalloped fans, one about 180 pixels across, with curling inner edges, rounded edge notches, forked veins and slanting stalks. The oblong opening between them sets their centre at about (159, 168) in the crop. We give the clearer fan and curved stalk an exact half-turn for the second leaf, keep its short level cut, and use 6-pixel notch circles and 4-pixel white lines. The turned leaf's upper outer edge stands up to about 20 pixels outside the print's second leaf. The veins end inside each fan where the ink ends in the print. One crop pixel is 0.646 page units.",
    ja: "紋帳の二枚の葉は縁が波形で、片方の幅は約180ピクセルです。巻き込む内側の縁、縁の丸い切れ込み、枝分かれする葉脈、斜めに出る柄を測りました。葉の間の細長いあきから、切り抜き画像の中心をおよそ (159, 168) としました。形がよく分かる方の葉と曲がった柄をちょうど半回転させてもう一枚の葉にし、柄の短い水平な切り口を残しました。丸い切れ込みの半径は6ピクセル、白いすき間の幅は4ピクセルにそろえています。半回転させた葉の上の外側の縁は、紋帳の二枚目の葉より最大で約20ピクセル外に出ています。葉脈は紋帳の線が止まるところまでです。画像の1ピクセルを作図の0.646としました。",
  },
  note: { en: "The leaves repeat at a half-turn.", ja: "葉を半回転させて二枚にしました。" },
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, third row, second column from the right: 違いいてふ", ja: "左頁、三段目、右から二列目「違いいてふ」" }, read: "2026-12-08", measured: true },
  build: chigaiIchoBuild,
});

export const itsutsuIcho = defineCrest({
  id: "itsutsu-icho",
  name: { en: "Five ginkgo leaves", ja: "五つ銀杏" },
  reading: "いつついちょう",
  romaji: "itsutsu ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッいてふ"],
  construction: { en: "Five scalloped ginkgo leaves look inward along pale curves to a round heart.", ja: "ふくらみのある五枚の銀杏を、白い弧に沿って丸い中心へ向けます。" },
  measured: "Five open lenses, small cut curls and paired veins are spaced equally about the heart.",
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, second row, second column from the right: 五ッいてふ", ja: "左頁、二段目、右から二列目「五ッいてふ」" }, read: "2026-11-26", measured: true },
  build(c) {
    itsutsuIchoBuild(c);
  },
});

export const rokkakuIcho = defineCrest({
  id: "rokkaku-icho",
  name: { en: "Hexagonal ginkgo", ja: "六角銀杏" },
  reading: "ろっかくいちょう",
  romaji: "rokkaku ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["六角いてふ"],
  construction: { en: "Three ginkgo fans and a round heart form a gently scalloped hexagon.", ja: "三枚の銀杏と丸い中心で、縁に小さなふくらみのある六角を作ります。" },
  measured: "Three pale curved divisions meet alternating corners of the six-sided perimeter.",
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, fourth row, fourth column from the right: 六角いてふ", ja: "左頁、四段目、右から四列目「六角いてふ」" }, read: "2026-11-26", measured: true },
  build(c) {
    rokkakuIchoBuild(c);
  },
});

export const ichoZuru = defineCrest({
  id: "icho-zuru",
  name: { en: "Ginkgo crane", ja: "銀杏鶴" },
  reading: "いちょうづる",
  romaji: "ichōzuru",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 1, arrangement: "single" }, { motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["いてふ鶴"],
  construction: {
    en: "A scalloped ginkgo fan opens into two curved wings above the long neck of a crane. Five pale veins follow the fan’s three lobes.",
    ja: "銀杏の葉が鶴の長い首の上で左右の翼に広がります。五本の白い葉脈を、三つに分かれた葉に通します。",
  },
  measured: "The right wing reaches farther than the left, which bends down to a sharp point. The crane’s neck descends to the left from the fan along two unequal arcs.",
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, first row, fourth column from the right: いてふ鶴", ja: "左頁、一段目、右から四列目「いてふ鶴」" }, read: "2026-11-27", measured: true },
  build: ichoZuruBuild,
});

export const mitsuKumiawaseIcho = defineCrest({
  id: "mitsu-kumiawase-icho",
  name: { en: "Three interlaced ginkgo leaves", ja: "三つ組合せ銀杏" },
  reading: "みつくみあわせいちょう",
  romaji: "mitsu kumiawase ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ組合いてふ"],
  construction: {
    en: "Three ginkgo leaves fan out to one circle, 120 degrees apart, and meet at their corners. Each leaf has nine lobes, two small curls and three veins. Each stalk crosses the middle, over the stalk on one side and under the leaf on the other, and its cut end shows in the opening between two leaves. One leaf is drawn and turned three times.",
    ja: "銀杏の葉を三枚、120度ずつ回して円いっぱいに広げ、角と角を合わせます。葉の縁には丸い山が九つ、小さな巻きが二つあり、葉の中に筋が三本あります。三本の軸は中央で組み合います。どの軸も、片方の隣の軸の上を通り、もう片方の隣の葉の下をくぐって、切り口が葉と葉の間に出ます。一枚を描き、三回まわします。",
  },
  measured: "In the printed cell the leaves reach about 142 pixels from the middle. The three leaves differ in the print: the veins of the left and lower right leaves sit up to about 6 pixels away from the averaged ones, and the lobes are uneven in number and size. They are averaged into one leaf with nine equal lobes, turned exactly. The over and under of the stalks is as printed.",
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, third row, fourth column from the right: 三ッ組合いてふ", ja: "左頁、三段目、右から四列目「三ッ組合いてふ」" }, read: "2026-12-23", measured: true },
  build: mitsuKumiawaseIchoBuild,
});

export const mitsuYoseIcho = defineCrest({
  id: "mitsu-yose-icho",
  name: { en: "Three gathered ginkgo leaves", ja: "三つ寄せ銀杏" },
  reading: "みつよせいちょう",
  romaji: "mitsu yose ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせいてふ"],
  construction: {
    en: "Three ginkgo leaves fan out to one circle, 120 degrees apart, and meet at their corners. Each leaf has nine lobes, two small curls and three veins. Each stalk bends to one side from the foot of its leaf and runs out in the opening beside it, so that the three stalks turn the same way round the open middle. One leaf is drawn and turned three times.",
    ja: "銀杏の葉を三枚、120度ずつ回して円いっぱいに広げ、角と角を合わせます。葉の縁には丸い山が九つ、小さな巻きが二つあり、葉の中に筋が三本あります。軸は葉の付け根から横に曲がり、隣の葉との間へ伸びます。三本の軸は、中央のまわりで同じ向きに回ります。一枚を描き、三回まわします。",
  },
  measured: "In the printed cell the leaves reach about 144 pixels from the middle. The three leaves differ by several pixels in the print and their lobes are uneven in number and size. They are averaged into one leaf with nine equal lobes, turned exactly.",
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, fourth row, third column from the right: 三ッよせいてふ", ja: "左頁、四段目、右から三列目「三ッよせいてふ」" }, read: "2026-12-23", measured: true },
  build: mitsuYoseIchoBuild,
});
