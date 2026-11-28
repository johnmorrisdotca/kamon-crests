import { SHINSEN_MONCHO } from "./books.ts";
import { hitotsuGomaBuild, itsutsuGomaBuild, mitsuGomaBuild } from "./drawn/koma.ts";
import { defineCrest } from "./util.ts";

export const itsutsuGoma = defineCrest({
  id: "itsutsu-goma",
  name: { en: "Five angular tops", ja: "五つ独楽" },
  reading: "いつつごま",
  romaji: "itsutsu goma",
  frame: "none",
  motifs: [{ motif: "spinning-top", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッこま"],
  construction: {
    en: "Five angular tops point inward around a star-shaped opening. Their broad heads face the perimeter.",
    ja: "星形のすき間を囲んで、角形の独楽を五つ内側へ向けます。広い頭は外側に向けます。",
  },
  measured: "The printed top form has a wide ruled head and a narrow angle at its inside end. The five positions are spaced by a fifth of the circle through the outer corners.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, fourth row, second column from the right: 五ッこま", ja: "左頁、四段目、右から二列目「五ッこま」" }, read: "2026-11-26", measured: true },
  build: itsutsuGomaBuild,
});

export const hitotsuGoma = defineCrest({
  id: "hitotsu-goma",
  name: { en: "One spinning top", ja: "一つ独楽" },
  reading: "ひとつごま",
  romaji: "hitotsu goma",
  frame: "none",
  motifs: [{ motif: "spinning-top", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッこま"],
  construction: {
    en: "A spinning top seen from a little above: a lens-shaped face with two lenses inside it, a band, and a cone down to the spindle, which shows above and below.",
    ja: "少し上から見た独楽です。レンズ形の面の中に二つのレンズがあり、その下に帯、さらに心棒へ向かう円すいが続きます。心棒は上と下に出ます。",
  },
  measured: "The book's top, in its pixels from the middle of its box: the face's corners 147 to either side and 56 up, its upper edge through 104.5 up and its lower through 8 up; the band's foot 143.6 to either side and 20.5 down, bowing to 48.5 down; the cone's sides through (63.75, -79.5) to its point 104.5 down; the inner lenses' corners 120 and 81 out, their edges through 89 and 30 up and 70.5 and 40 up; the spindle 4 wide, 41 beyond each end. The book's top is a few pixels higher on the right; here it is level.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, third row, third column from the right: 一ッこま", ja: "左頁、三段目、右から三列目「一ッこま」" }, read: "2026-11-28", measured: true },
  build: hitotsuGomaBuild,
});

export const mitsuGoma = defineCrest({
  id: "mitsu-goma",
  name: { en: "Three spinning tops", ja: "三つ独楽" },
  reading: "みつごま",
  romaji: "mitsu goma",
  frame: "none",
  motifs: [{ motif: "spinning-top", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッこま"],
  construction: {
    en: "Three spinning tops round a middle where their spindles meet. The upper one stands side on, with a thin face, a deep band and a short cone; the lower two are seen more from the face, broad and squared, with facet lines down their faces, mirror-wise to each other.",
    ja: "心棒が真ん中で合う三つの独楽です。上の独楽は横から見て、薄い面、深い帯、短い円すいでできています。下の二つは面のほうから見て幅広く角ばり、面に筋が入り、左右で向きが逆です。",
  },
  measured: "The book's tops, in its pixels from the point where they meet. The upper one: its face's corners 76.5 to either side and 117 up, bowing to 134.5 with its lower edge through 106.5; the band's foot 76.75 up, its edge through 68; the cone's sides through (46.9, 53.1) to the point 37.5 up; the spindle 3.5 wide, in to the middle and out to 162.5. The lower left one: its top edge from (-95, 16) to the middle, its inner side down through (-11.7, -46.7) to (-13.3, -95), its foot through (-55, -116.7), its outer side up to (-130, -6.7), and its spindle out to (-135, -88.3). The lower right one: its top from (31, -10.6) over (89, 21.5) and (118, 23) to (139, 3.9), its outer side down to (134.4, -66), its foot through (75.6, -112.8), and its spindle out to (160, -79.4). Each lower top has three facet lines measured on its own.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, second row, third column from the right: 三ッこま", ja: "左頁、二段目、右から三列目「三ッこま」" }, read: "2026-11-28", measured: true },
  build: mitsuGomaBuild,
});
