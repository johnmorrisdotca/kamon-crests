import { MEIJI_MONCHO } from "./books.ts";
import { kenYotsuKarahanaBuild } from "./drawn/ken-yotsu-karahana.ts";
import { defineCrest } from "./util.ts";

export const kenYotsuKarahana = defineCrest({
  id: "ken-yotsu-karahana",
  name: { en: "Four-petalled sword arabesque flower", ja: "剣四つ唐花" },
  reading: "けんよつからはな",
  romaji: "ken yotsu karahana",
  frame: "none",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }, { motif: "sword", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["けん四ツから花"],
  source: { ...MEIJI_MONCHO, frame: 21, place: { en: "left page, second row, fifth column from the right: けん四ツから花", ja: "左頁、二段目、右から五列目「けん四ツから花」" }, read: "2026-12-26", measured: true },
  measured: "The print spans about 320 pixels. The middle disc is about 51 across. The four petals have three lobes each and one short stamen. The shoulders of the four blades meet the petals near their outer ends. Each pair of opposite petals differs in the print, particularly the lobe at the bottom. The drawing uses one petal and one blade, each turned by a quarter turn, with one narrow white line between adjoining parts.",
  construction: {
    en: "Four petals surround a round disc, with one petal pointing up. Each has three rounded lobes and a short white stamen. Four sword points lie diagonally between the petals.",
    ja: "丸い中心のまわりに花びらを四枚並べ、一枚を真上に向けます。どの花びらにも丸いふくらみを三つ、短い白いしべを一本入れます。花びらの間に剣先を斜めに四つ置きます。",
  },
  build: kenYotsuKarahanaBuild,
});
