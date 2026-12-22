import { SHINSEN_MONCHO } from "./books.ts";
import { takewaNiSangaiMatsuBuild } from "./traced/takewa-ni-sangai-matsu.ts";
import { defineCrest } from "./util.ts";

export const takewaNiSangaiMatsu = defineCrest({
  id: "takewa-ni-sangai-matsu",
  name: { en: "Tiered pine in a bamboo ring", ja: "竹輪に三階松" },
  reading: "たけわにさんがいまつ",
  romaji: "takewa ni sangai matsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 1, arrangement: "upright" }, { motif: "bamboo", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["竹わニ三がい松"],
  construction: {
    en: "Six equal lengths of bamboo are set end to end in a ring. At one end of each a pair of small rounded sheaths is outlined in white and two white streaks run on from them. Inside stands a pine with two crowns, one above the other, each with five rounded lobes and white needles that branch from a curved white line. The trunk shows between the crowns, with a split branch end on each side, and below them, where it widens to the foot; the bark is marked with short white curves. The left half of the pine is the mirror of the right.",
    ja: "同じ長さの竹を六本、端と端を寄せて輪に並べます。どの竹も、片方の端に小さな丸い皮を二つ白い線で描き、そこから白い筋を二本伸ばします。輪の中には松を立てます。松の葉のかたまりは上下に二段で、どちらも縁に丸いふくらみが五つあり、弓なりの白い線から白い松葉を枝分かれさせます。幹は二段の間と下に見えます。二段の間では左右に先の割れた枝先が出て、下では根もとへ広がります。幹の皮は短い白い曲線で表します。松の左右は鏡写しです。",
  },
  measured: "The pine is vectorised from the middle of the printed lines, 1.67 pixels of the full-size scan to the unit: its outlines are the mean of their two halves, its needles and bark marks the left half's, evened. It is drawn at 0.97 of its printed size so that it stands clear of the ring, which the print lets it touch. The ring is struck: its outer edge 96 and its inner 69.9 from the centre, as the cell's mean, in six exact sixths. In the print each length bulges a little between its joints and the six joints all differ; the sheaths and streaks here are the plainest reading of them, the same at each. The label says three tiers; the cell draws two crowns.",
  note: {
    en: "The label says three tiers (三がい), but the cell draws two crowns; the name keeps the label's word.",
    ja: "紋帳の名前は「三がい」（三階）ですが、図の松は二段です。名前は紋帳のとおりにしました。",
  },
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "right page, first row, first column from the right: 竹わニ三がい松", ja: "右頁、一段目、右から一列目「竹わニ三がい松」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: takewaNiSangaiMatsuBuild,
});
