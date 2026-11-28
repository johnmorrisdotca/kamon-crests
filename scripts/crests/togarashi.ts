import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuTogarashiBuild } from "./drawn/togarashi.ts";
import { defineCrest } from "./util.ts";

export const mitsuTogarashi = defineCrest({
  id: "mitsu-togarashi",
  name: { en: "Three chili peppers", ja: "三つ唐辛子" },
  reading: "みつとうがらし",
  romaji: "mitsu tōgarashi",
  frame: "ring-thread",
  motifs: [{ motif: "chili-pepper", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッたうがらし"],
  construction: { en: "Three chili pods leave a small round hub and turn to the left, each tail's tip on the thread ring. A pointed inner shape and a line along its middle are left white in each pod. A three-pointed leaf stands between each pair of pods.", ja: "小さな丸い芯から唐辛子の実を三つ出し、左へ曲げて、先を糸輪につけます。実の中には、先のとがった形とその中央の筋を白く残します。実と実の間に、先が三つに分かれた葉を一枚ずつ置きます。" },
  measured: "The cell's three hand-drawn pods are uneven: their tails sweep about 73, 36 and 27 degrees past their bodies. Here one pod and one leaf are turned a third of a turn three times. The pod and the leaf are the cell's left-hand ones, the pod nearest the three's middle, with its tail lengthened to their mean sweep of 45 degrees. The cell's outlines between the pods, the leaves and the hub are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, second row, third column from the right: 三ッたうがらし", ja: "左頁、二段目、右から三列目「三ッたうがらし」" }, read: "2026-11-28", measured: true },
  build: mitsuTogarashiBuild,
});
