import { SHINSEN_MONCHO } from "./books.ts";
import { ryoMitsuKenNiIchiNoJiBuild } from "./drawn/ryo-mitsu-ken-ni-ichi-no-ji.ts";
import { amaryoNoMaruBuild } from "./traced/amaryo-no-maru.ts";
import { ryuNoMaruBuild } from "./traced/ryu-no-maru.ts";
import { ryuNoMaruFrame13Build } from "./traced/ryu-no-maru-frame-13.ts";
import { irechigaiAmaryoBuild } from "./traced/irechigai-amaryo.ts";
import type { CrestDef } from "./types.ts";

export const amaryoNoMaru: CrestDef = {
  id: "amaryo-no-maru",
  name: { en: "Rain dragon in a circle", ja: "雨竜の丸" },
  reading: "あまりょうのまる",
  romaji: "amaryō no maru",
  frame: "none",
  motifs: [{ motif: "dragon", count: 1, arrangement: "single" }],
  families: [],
  searchAliases: [{ en: "amaryu", ja: "雨龍" }, { en: "amaryo", ja: "あまりゅう" }],
  construction: {
    en: "The printed coil spans about 302 pixels. Smooth the uneven edges of the coil, the head and its narrow mane ribs, clean isolated ink flecks, then centre the drawing on the 200-unit page at 94 units per 153 scan pixels.",
    ja: "紋帳の図は幅約302ピクセルです。丸く巻いた胴、頭、たてがみの細い筋の輪郭を整えて小さな汚れを取り、原図の153ピクセルを94単位として、200単位の画面の中央に置きます。",
  },
  note: {
    en: "The dragon coils.",
    ja: "竜が丸く巻きます。",
  },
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
  construction: {
    en: "The printed coil spans about 300 pixels. Retain the head in profile, the clawed foot inside the upper arc and the broken field of individual scales. Clean speckling and set 160 pixels to 94 units on the layout circle.",
    ja: "紋帳の図は幅約300ピクセルです。横向きの顔、胴の上側から内へ出る爪、胴に並ぶ鱗を残します。小さな汚れを取り、原図の160ピクセルを94単位として割付の円に収めます。",
  },
  note: { en: "The head is in profile.", ja: "竜の横顔です。" },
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
  construction: {
    en: "The print is about 309 pixels wide and 283 high. Keep the frontal eyes, horns and broad belly segments distinct from the flanking scales. Clean detached ink flecks and set 157 pixels to 94 units.",
    ja: "紋帳の図は幅約309ピクセル、高さ約283ピクセルです。正面を向く顔と角、幅の広い腹の節、両側の鱗をそれぞれ残します。小さな汚れを取り、原図の157ピクセルを94単位としました。",
  },
  note: { en: "Frontal face.", ja: "正面の顔です。" },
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
  searchAliases: [{ en: "amaryu", ja: "雨龍" }, { en: "amaryo", ja: "あまりゅう" }],
  construction: {
    en: "The print is about 294 pixels wide by 229 high. The left-pointing head, the plume to the right and the crooked curls around the edge are kept in their individual positions. Clean ink flecks and set 149 pixels to 94 units.",
    ja: "紋帳の図は幅約294ピクセル、高さ約229ピクセルです。左を向く頭、右に開くたてがみ、まわりの巻きを原図の位置に残します。小さな汚れを取り、原図の149ピクセルを94単位としました。",
  },
  note: { en: "Rightward mane.", ja: "右に開くたてがみ。" },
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
  searchAliases: [{ en: "dragon sword with a bar in a circle", ja: "丸に竜剣に一文字" }, { en: "maru ni ryū ken ni ichi no ji", ja: "丸に龍剣に一の字" }],
  construction: {
    en: "The printed ring is about 310 pixels across and 20 thick. Mirror the bar's ends and the two side blades, leaving the upright blade separate. Set the curved foot at 130 pixels from the centre and scale it to 75.7 units inside the medium ring.",
    ja: "紋帳の輪は直径約310ピクセル、厚さ約20ピクセルです。一の字の両端と左右の剣を対称にそろえ、中央の剣は独立させます。根元の弧は中心から130ピクセルを75.7単位とし、中輪との間に白を残します。",
  },
  note: { en: "A fanned trio of swords.", ja: "剣が三本広がります。" },
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, first row, second column from the right: りやう三ッけんニ一の字", ja: "右頁一段目右から二列目「りやう三ッけんニ一の字」" },
    read: "2026-12-09",
    measured: true,
  },
  build: ryoMitsuKenNiIchiNoJiBuild,
};
