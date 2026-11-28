import { SHINSEN_MONCHO } from "./books.ts";
import { itsutsuTogarashiBuild, mitsuTogarashiBuild } from "./drawn/togarashi.ts";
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

export const itsutsuTogarashi = defineCrest({
  id: "itsutsu-togarashi",
  name: { en: "Five chili peppers", ja: "五つ唐辛子" },
  reading: "いつつとうがらし",
  romaji: "itsutsu tōgarashi",
  frame: "none",
  motifs: [{ motif: "chili-pepper", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッたうがらし"],
  construction: { en: "Five pods stand on straight stalks about a small round hub, one of them upright. Each pod is a pointed fruit in a cup with three points, with a pointed line left white inside the fruit. A narrow leaf with a white line down its middle stands between each pair of pods.", ja: "小さな丸い芯のまわりに、まっすぐな柄のついた唐辛子の実を五つ置き、一つを真上に向けます。実は先のとがった形で、三つの山のあるがくに入れ、中に先のとがった白い線を残します。実と実の間に、中央に白い筋のある細い葉を一枚ずつ置きます。" },
  measured: "Measured in hundredths of the reach of the leaves' tips, the five pods and the five leaves each averaged: the hub 13 out; the stalk 9 wide; the cup's foot 52 up and its rim 18.5 out at 70 up; the fruit's tip 98 up; the leaf 31 wide at its middle. The cell's pods stand between 69 and 78 degrees apart, lean a little, and the upright one is the smallest; here they are a fifth of a turn apart, alike, and the same on both sides. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, third row, third column from the right: 五ッたうがらし", ja: "左頁、三段目、右から三列目「五ッたうがらし」" }, read: "2026-11-28", measured: true },
  build: itsutsuTogarashiBuild,
});
