import { disc, thickSeg, toPath, type V } from "../construct/compass.ts";
import { R, circle } from "../construct/geo.ts";
import { SHINSEN_MONCHO } from "./books.ts";

import { mikazukiBuild } from "./drawn/plain.ts";
import { cell } from "./kaku-meyui.ts";
import { tsukiNiNanatsuBoshiBuild } from "./drawn/tsuki-ni-nanatsu-boshi.ts";
import { defineCrest, fam } from "./util.ts";

export const futsukaZukiMitsuBoshi = defineCrest({
  id: "futsuka-zuki-mitsu-boshi",
  name: { en: "Second-day crescent and three stars", ja: "二日月三つ星" },
  reading: "ふつかづきみつぼし",
  romaji: "futsuka zuki mitsu boshi",
  frame: "none",
  motifs: [
    { motif: "crescent", count: 1, arrangement: "single" },
    { motif: "star", count: 3, arrangement: "triangle" },
  ],
  families: [],
  aliases: ["二日月三ッ星"],
  source: cell(23, "right page, row 1, third column from the right: 二日月三ッ星", "右頁、一段目、右から三列目「二日月三ッ星」"),
  measured: "The horns point to the upper right and the lower left. Three equal stars lie inside the open side, with two ruled links meeting at the upper-left star.",
  construction: {
    en: "Strike the crescent with its horns opening across the upper-left side. Join three star discs with two narrow ruled bars meeting at one disc.",
    ja: "左上を開いた二日月を打ち、その内側に星を三つ置きます。うち一つを支点にして、二本の細い直線で星をつなぎます。",
  },
  build(c) {
    mikazukiBuild(c, "crescent", R, { cutAngle: 125, cutOffset: 21.5, cutRadius: 94.8 });
    const dots: V[] = [[-42, 61], [22, 58], [-65, -4]];
    c.group(() => {
      for (const at of [dots[1], dots[2]]) {
        c.fill("star", toPath([thickSeg(dots[0], at, 4.9)], { k: 1 }));
      }
      for (const at of dots) c.fill("star", toPath([disc(at, 13.3)], { k: 1 }));
    });
  },
});

export const tsukiHoshi = defineCrest({
  id: "tsuki-hoshi",
  name: { en: "Crescent and star", ja: "月星" },
  reading: "つきほし",
  romaji: "tsuki hoshi",
  frame: "none",
  motifs: [
    { motif: "crescent", count: 1, arrangement: "single" },
    { motif: "star", count: 1, arrangement: "single" },
  ],
  families: [fam("Endo", "遠藤", "えんどう"), fam("Chiba", "千葉", "ちば")],
  familySources: [
    { en: "Endo (Tajima-no-kami branch of the Endō head house) — Endō head house, family history",
      ja: "遠藤（遠藤宗家の但馬守を名乗った系統） — 遠藤宗家「由緒」", url: "https://endosoke.org/historic.html" },
    { en: "Chiba (Chiba clan of Shimōsa, Myōken worship) — Chiba City, Chiba clan Q&A",
      ja: "千葉（下総の千葉氏。妙見信仰） — 千葉市「千葉氏入門Q&A」", url: "https://www.city.chiba.jp/chiba-shi/about/qa.html" },
  ],
  aliases: ["月ほし"],
  source: cell(23, "right page, row 4, second column from the right: 月ほし", "右頁、四段目、右から二列目「月ほし」"),
  measured: "A single round star stands high toward the left, between the crescent horns. The crescent uses the package's existing compass construction.",
  construction: {
    en: "Strike the crescent, then a single star disc high on the left between its horns.",
    ja: "三日月を打ち、その両端の間の左上に星を一つ打ちます。",
  },
  build(c) {
    mikazukiBuild(c, "crescent", R);
    c.fill("star", circle([57, 32], 15.4));
  },
});

export const tsukiNiNanatsuBoshi = defineCrest({
  id: "tsuki-ni-nanatsu-boshi",
  name: { en: "Crescent with seven linked stars", ja: "月に七つ星" },
  reading: "つきにななつぼし",
  romaji: "tsuki ni nanatsu boshi",
  frame: "none",
  motifs: [{ motif: "crescent", count: 1, arrangement: "single" }, { motif: "star", count: 7, arrangement: "rows" }],
  families: [],
  aliases: ["seven linked stars and crescent", "月ニ□ぐん星"],
  construction: {
    en: "Strike the crescent from two circles, then join seven equal star discs with ruled links. A four-sided pendant hangs at the upper right.",
    ja: "二つの円から三日月を作り、同じ大きさの星を七つ打って直線で結びます。右上の星に四角い飾りを下げます。",
  },
  note: {
    en: "The partially legible caption is recorded as printed in the index. The title describes the seven stars. The taper and the small pendant follow the cell.",
    ja: "読みきれない名前は、索引に写された字に従い、七つの星にちなむ名を付けました。月の先端と小さな飾りは原図に従います。",
  },
  measured: "Frame 23 R2 C3 supplies the star centres, the seven connections, the pendant corners and the crescent. Fit the outer and inner arcs at about 160 and 156 scan pixels, with the inner centre about 20 pixels northwest of the outer centre. On the 100-unit setting-out drawing those radii are 100 and 98 units, with the cut set 12.8 units away at 128.7°. Equalise the printed star discs to a radius of 12.8 units and use 2.7-unit links from the measured bars.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, second row, third column from the right: 月ニ□ぐん星", ja: "右頁、二段目、右から三列目「月ニ□ぐん星」" }, read: "2026-12-09", measured: true },
  build: tsukiNiNanatsuBoshiBuild,
});
