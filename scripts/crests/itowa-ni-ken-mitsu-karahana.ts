import { MEIJI_MONCHO } from "./books.ts";
import { itowaNiKenMitsuKarahanaBuild } from "./drawn/itowa-ni-ken-mitsu-karahana.ts";
import { defineCrest } from "./util.ts";

export const itowaNiKenMitsuKarahana = defineCrest({
  id: "itowa-ni-ken-mitsu-karahana",
  name: { en: "Three-petalled sword arabesque flower in a thread ring", ja: "糸輪に剣三つ唐花" },
  reading: "いとわにけんみつからはな",
  romaji: "itowa ni ken mitsu karahana",
  frame: "ring-thread",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["糸わけん三ツから花"],
  source: { ...MEIJI_MONCHO, frame: 21, place: { en: "left page, second row, fourth column from the right: 糸わけん三ツから花", ja: "左頁、二段目、右から四列目「糸わけん三ツから花」" }, read: "2026-12-26", measured: true },
  measured: "The print's outer circle is about 303 pixels across, the heart about 46. The three petals each have three lobes and one stamen. The three swords have broad heads and curved sides. The petals and swords are made equal, a third of a turn apart. The single printed line is the thread ring. The petals touch it in print and stop 3.5 units short here.",
  construction: {
    en: "A thread ring surrounds a flower with three broad petals, each with three rounded lobes and a short white stamen. Three sword points stand between the petals, one pointing down. A round disc sits in the middle.",
    ja: "糸輪の中に幅の広い花びらを三枚並べ、どの花びらにも丸いふくらみを三つ、短い白いしべを一本入れます。花びらの間に剣先を三つ置き、一つを真下に向けます。中央には丸を一つ置きます。",
  },
  build: itowaNiKenMitsuKarahanaBuild,
});
