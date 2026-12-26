import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { kakuAmaryoBuild } from "./drawn/kaku-amaryo.ts";
import { ryoMitsuKenNiIchiNoJiBuild } from "./drawn/ryo-mitsu-ken-ni-ichi-no-ji.ts";
import { amaryoNoMaruBuild } from "./traced/amaryo-no-maru.ts";
import { ryuNoMaruBuild } from "./traced/ryu-no-maru.ts";
import { ryuNoMaruFrame13Build } from "./traced/ryu-no-maru-frame-13.ts";
import { irechigaiAmaryoBuild } from "./traced/irechigai-amaryo.ts";
import type { CrestDef } from "./types.ts";
import { defineCrest } from "./util.ts";

export const amaryoNoMaru: CrestDef = {
  id: "amaryo-no-maru",
  name: { en: "Rain dragon in a circle", ja: "雨竜の丸" },
  reading: "あまりょうのまる",
  romaji: "amaryō no maru",
  frame: "none",
  motifs: [{ motif: "dragon", count: 1, arrangement: "single" }],
  families: [],
  searchAliases: [{ en: "amaryu", ja: "あまりゅう" }, { en: "amaryo", ja: "雨龍" }],
  construction: {
    en: "The printed coil spans about 302 pixels. Smooth the uneven edges of the coil, the head and its narrow mane ribs, clean isolated ink flecks, then centre the drawing on the 200-unit page at 94 units per 153 scan pixels.",
    ja: "紋帳の図は幅約302ピクセルです。丸く巻いた胴、頭、たてがみの細い筋の輪郭を整えて小さな汚れを取り、原図の153ピクセルを94単位として、200単位の枠の中央に置きます。",
  },
  note: {
    en: "The dragon coils into a circle, its outline taken from the book's cell with the flecks cleaned. The line is slightly bolder than the print.",
    ja: "竜が丸く巻きます。紋帳の図から輪郭を起こして小さな汚れを取りましたが、線は紋帳より少し太めです。",
  },
  measured: "Read from the print: the coil spans about 302 pixels, and a 153-pixel length is set to 94 units. Adopted: the printed outline as vectorised, with isolated flecks and a few interior specks removed, centred on the coil rather than on the ink's bounding box, so the tail hangs lower. The strokes come out slightly bolder than the print's, and the tail and fronds pass outside the 96-unit layout circle by up to 7.7 units. Nothing repeats, so nothing was made equal.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, second row, first column from the right: 雨りやう丸", ja: "右頁二段目右から一列目「雨りやう丸」" },
    read: "2026-12-09",
    vectorised: true,
  },
  build: amaryoNoMaruBuild,
};

export const ryuNoMaru: CrestDef = {
  id: "ryu-no-maru",
  name: { en: "Dragon in a circle", ja: "竜の丸" },
  reading: "りょうのまる",
  romaji: "ryō no maru",
  frame: "none",
  motifs: [{ motif: "dragon", count: 1, arrangement: "single" }],
  families: [],
  searchAliases: [{ en: "ryu no maru", ja: "りゅうのまる" }],
  construction: {
    en: "The printed coil spans about 300 pixels. Retain the head in profile, the clawed foot inside the upper arc and the broken field of scales. Clean speckling and set a 160-pixel length read from the print to 94 units on the layout circle.",
    ja: "紋帳の図は幅約300ピクセルです。横向きの顔、胴の上側から内へ出る爪、胴に並ぶ鱗を残します。小さな汚れを取り、原図から測った160ピクセルを94単位として割付の円に収めます。",
  },
  note: { en: "The head is in profile, with the claw inside the upper arc. The field of scales is coarser than the print's.", ja: "頭は横向きで、爪が上の弧の内側に出ます。鱗の目は紋帳より粗くなっています。" },
  measured: "Read from the print: the coil spans about 300 pixels, and a 160-pixel length is set to 94 units. Adopted: the printed outline as vectorised, with flecks removed. The scale lattice has about half as many cells as the print's, and the lower-left claw and the mouth strokes are heavier. The ink is centred about 2 units low and reaches 93 units from the centre, inside the 96-unit layout circle. Nothing repeats, so nothing was made equal.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, second row, second column from the right: りやうの丸", ja: "右頁二段目右から二列目「りやうの丸」" },
    read: "2026-12-09",
    vectorised: true,
  },
  build: ryuNoMaruBuild,
};

export const ryuNoMaruFrame13: CrestDef = {
  id: "ryu-no-maru-frame-13",
  name: { en: "Front-facing dragon in a circle", ja: "竜の丸（正面）" },
  reading: "りゅうのまる",
  romaji: "ryū no maru",
  frame: "none",
  motifs: [{ motif: "dragon", count: 1, arrangement: "single" }],
  families: [],
  searchAliases: [{ en: "ryu no maru", ja: "龍の丸" }],
  construction: {
    en: "The print is about 309 pixels wide and 283 high. Keep the frontal eyes, horns and broad belly segments distinct from the flanking scales. Clean detached ink flecks and set a 157-pixel length read from the print to 94 units.",
    ja: "紋帳の図は幅約309ピクセル、高さ約283ピクセルです。正面を向く顔と角、幅の広い腹の節、両側の鱗をそれぞれ残します。小さな汚れを取り、原図から測った157ピクセルを94単位にします。",
  },
  note: { en: "The dragon faces forward between flanking scales. The fine texture of the scales is simplified.", ja: "竜が正面を向き、両側に鱗が並びます。鱗の細かい模様は簡単にしてあります。" },
  measured: "Read from the print: about 309 by 283 pixels, and a 157-pixel length set to 94 units. Adopted: the printed outline as vectorised, with detached flecks and the printed page rule removed. The scale ground is solid black with white flecks where the print is stippled, and the jaw teeth and mane lines are heavier. The ink sits about 2.7 units low of centre, and its lower right reaches about 100 units from the centre, past the 96-unit layout circle. The caption 龍の丸 has no kana, so the reading りゅう is adopted. Nothing repeats, so nothing was made equal.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 13,
    place: { en: "left page, fourth row, fourth column from the right: 龍の丸", ja: "左頁四段目右から四列目「龍の丸」" },
    read: "2026-12-09",
    vectorised: true,
  },
  build: ryuNoMaruFrame13Build,
};

export const irechigaiAmaryo: CrestDef = {
  id: "irechigai-amaryo",
  name: { en: "Interlocked rain dragons", ja: "入れ違い雨竜" },
  reading: "いれちがいあまりょう",
  romaji: "irechigai amaryō",
  frame: "none",
  motifs: [{ motif: "dragon", count: 2, arrangement: "crossed" }],
  families: [],
  searchAliases: [{ en: "amaryu", ja: "あまりゅう" }, { en: "amaryo", ja: "雨龍" }],
  construction: {
    en: "The print is about 294 pixels wide by 229 high. The left-pointing head, the plume to the right and the crooked curls around the edge are kept in their individual positions. Clean ink flecks and set a 149-pixel length read from the print to 94 units.",
    ja: "紋帳の図は幅約294ピクセル、高さ約229ピクセルです。左を向く頭、右に開くたてがみ、まわりの曲がった巻きを原図の位置に残します。小さな汚れを取り、原図から測った149ピクセルを94単位にします。",
  },
  note: { en: "Two rain dragons cross, and the mane opens to the right. The eye dot is not drawn, and the mane ribs are thicker than the print's.", ja: "二匹の雨竜が入れ違いに組み合い、たてがみは右に開きます。目の点は描かず、たてがみの筋は紋帳より太くなっています。" },
  measured: "Read from the print: about 294 by 229 pixels, and a 149-pixel length set to 94 units. Adopted: the printed outline as vectorised, with flecks and the printed margin rule removed, and the curls kept at their printed places. Differences from the print: the small dot inside the head is missing, the whisker's double line and the two buds at its root are closed up, the upper mane ribs fuse into thicker bands, and the strokes are slightly bolder overall. Nothing repeats, so nothing was made equal.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, first row, first column from the right: いれちがひ雨りやう", ja: "右頁一段目右から一列目「いれちがひ雨りやう」" },
    read: "2026-12-09",
    vectorised: true,
  },
  build: irechigaiAmaryoBuild,
};

export const ryoMitsuKenNiIchiNoJi: CrestDef = {
  id: "ryo-mitsu-ken-ni-ichi-no-ji",
  name: { en: "Three dragon swords and a bar", ja: "竜三つ剣に一の字" },
  reading: "りょうみつけんにいちのじ",
  romaji: "ryō mitsu ken ni ichi no ji",
  frame: "ring-medium",
  motifs: [{ motif: "sword", count: 3, arrangement: "rows" }, { motif: "bar", count: 1, arrangement: "single" }],
  families: [],
  searchAliases: [{ en: "dragon swords with a bar in a circle", ja: "丸に竜三つ剣に一の字" }, { en: "maru ni ryu mitsu ken ni ichi no ji", ja: "丸に龍三つ剣に一の字" }],
  construction: {
    en: "The printed ring is about 310 pixels across. The printed bar's shoulders differ in height by about 3 pixels, the side blades' outer elbows by 15, and their slots' tips by 13. Mirror the bar's ends and the side blades, keeping the upright blade separate. Scale the curved foot's 130-pixel reach to 75.7 units.",
    ja: "紋帳の輪は直径約310ピクセルです。原図では一の字の両端の肩が約3ピクセル、左右の剣の外側の折れ目が約15ピクセル、剣の中の切れ込みの先が約13ピクセルずれています。一の字の両端と左右の剣を対称にそろえ、中央の剣は独立させます。根元の弧は中心から130ピクセルを75.7単位とします。",
  },
  note: { en: "The printed foot touches the ring's inner line. Here the standard white is kept between them.", ja: "紋帳では根元が輪の内側の線につきます。ここでは標準の白を間に残します。" },
  measured: "Read from the print: the ring about 310 pixels across; the bar's shoulders differ in height by about 3 pixels, the side blades' outer elbows by 15 and their slot tips by 13. Adopted: the bar's ends and the side blades are exact mirrors (rule 16), so the right end's chamfer is used at both ends where the print's left end is squared, and the right slot is as wide as the left; the upright blade is drawn as printed. The white between blades is 3.5 cell pixels, about 2 units, and the foot's 130-pixel reach is set to 75.7 units, which is 96 less the ring's 16.8 and 3.5 more.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, first row, second column from the right: りやう三ッけんニ一の字", ja: "右頁一段目右から二列目「りやう三ッけんニ一の字」" },
    read: "2026-12-09",
    measured: true,
  },
  build: ryoMitsuKenNiIchiNoJiBuild,
};

export const kakuAmaryo = defineCrest({
  id: "kaku-amaryo",
  name: { en: "Square rain dragon", ja: "角雨竜" },
  reading: "かくあまりょう",
  romaji: "kaku amaryō",
  frame: "none",
  motifs: [{ motif: "dragon", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["角雨りう"],
  source: { ...MEIJI_MONCHO, frame: 15, place: { en: "right page, first row, fourth column from the right: 角雨りう", ja: "右頁、一段目、右から四列目「角雨りう」" }, read: "2026-12-26", measured: true },
  measured: "The outer coil is about 294 pixels wide and 281 high. Its rounded corners and shallow bends are kept separately. The head hangs from the upper left and turns right at the foot. The six long lines in the mane, the three short ones behind the eye and the lines in the coil are left white. The interior opens between the hooked ends. The lower right is broken in the print. The short strokes there are joined into the turn of the coil and the small claw above it. The isolated marks in the middle are left out.",
  construction: {
    en: "A rain dragon curls into a rounded square. Its striped mane fills the upper left corner and its head hangs down, with one round eye and a hooked snout. The body follows the four sides, with narrow white lines and little hooks reaching into the open middle.",
    ja: "雨竜が角の丸い四角形に巻きます。左上の角に筋のあるたてがみが広がり、その下に顔が垂れます。顔には丸い目が一つあり、鼻先が鉤の形に曲がります。胴は四辺に沿って続き、細い白い筋が入り、小さな鉤が中央の空きへ伸びます。",
  },
  build: kakuAmaryoBuild,
});
