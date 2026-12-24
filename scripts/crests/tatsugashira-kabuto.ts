import { SHINSEN_MONCHO } from "./books.ts";
import { tatsugashiraKabutoBuild } from "./traced/tatsugashira-kabuto.ts";
import { defineCrest } from "./util.ts";

export const tatsugashiraKabuto = defineCrest({
  id: "tatsugashira-kabuto",
  name: { en: "Dragon-head helmet", ja: "龍頭兜" },
  reading: "たつがしらかぶと",
  romaji: "tatsugashira kabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }, { motif: "dragon", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["たつ頭かぶと"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 19,
    place: { en: "left page, fourth row, second column from the right: たつ頭かぶと", ja: "左頁、四段目、右から二列目「たつ頭かぶと」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "A samurai helmet seen a little from one side, so nothing is mirrored: a dragon's head with a standing mane lies in the curve of two broad horns, over a riveted brow plate, two turned-back side pieces and a neck guard of three laced rows with three crosses on each foot. The mane, some dozen strokes in the print, is gathered into six locks, and the face, printed in black on white, is solid with white eyes, brows, nose and mouth. The laces of the print run together in places; here they are even white slits, five, seven and nine on the left and eight, eleven and thirteen on the right. The small slats under the chin are left solid, and a white line is set over the left foot as it is over the right.",
  construction: {
    en: "Draw the dragon's head first, with its mane in six pointed locks and its features in white. Set the two horns behind it as one broad curved band, with white curls at their notches. Then add the side pieces, the brow plate and the bowl, each cut back by a thin white line. Draw the neck guard in three laced rows on each side, with three white crosses on the foot.",
    ja: "まず龍の頭を描きます。たてがみは先のとがった六つの房にまとめ、目や鼻や口は白く抜きます。その後ろに二本の角を一本の幅広い帯のように曲げて置き、切れ込みに白い渦を入れます。次に左右の吹き返し、額の板、鉢を描き、重なる所は細い白い線の幅だけ切ります。左右のしころは三段に描いて糸の目を白く抜き、下のふちに白い×印を三つずつ入れます。",
  },
  build: tatsugashiraKabutoBuild,
});
