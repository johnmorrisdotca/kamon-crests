import { SHINSEN_MONCHO } from "./books.ts";
import { hanaSuhamaBuild, hanagataSuhamaBuild, suhamaKirikuchiBuild } from "./drawn/suhama.ts";
import { defineCrest } from "./util.ts";

export const hanagataSuhama = defineCrest({
  id: "hanagata-suhama",
  name: { en: "Flower-shaped sandbar tray", ja: "花形州浜" },
  reading: "はながたすはま",
  romaji: "hanagata suhama",
  frame: "none",
  motifs: [{ motif: "sandbar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花がたすは濱"],
  construction: {
    en: "Three rounded crowns meet around a filled centre. Each crown has a large middle lobe and two smaller shoulders.",
    ja: "丸いふくらみのある形を三つ、墨を入れた中心のまわりで合わせます。それぞれ真ん中を大きく、両脇を小さくします。",
  },
  measured: "The print fits three rounded crowns into a triangular outline. Each crown has one main lobe with a smaller lobe at either side.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "left page, second row, third column from the right: 花がたすは濱", ja: "左頁、二段目、右から三列目「花がたすは濱」" }, read: "2026-11-26", measured: true },
  build: hanagataSuhamaBuild,
});

export const suhamaKirikuchi = defineCrest({
  id: "suhama-kirikuchi",
  name: { en: "Cut face of a sandbar tray", ja: "州浜切り口" },
  reading: "すはまきりくち",
  romaji: "suhama kirikuchi",
  frame: "none",
  motifs: [{ motif: "sandbar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["すはま切くち"],
  construction: {
    en: "Open a round centre in the black disc. Set twelve pairs of white ribs between the centre and rim, each pair spreading towards the rim.",
    ja: "黒い円の中心を丸く抜きます。中心と縁の間に白い筋を二本ずつ十二組抜き、縁に近づくほど広げます。",
  },
  measured: "The cell shows twelve pairs of grooves at regular intervals, midway between the upright and the next radius. On the 96-radius layout the centre opening is about 22 in radius, and the grooves run from about 25 to 91. The near ends sit about 1 to 3 units from each spoke axis, and the far ends about 3 to 9 units away. Both sides of each pair are made symmetric.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "left page, second row, fourth column from the right: すはま切くち", ja: "左頁、二段目、右から四列目「すはま切くち」" }, read: "2026-11-27", measured: true },
  build: suhamaKirikuchiBuild,
});

export const hanaSuhama = defineCrest({
  id: "hana-suhama",
  name: { en: "Flowered sandbar tray in a ring", ja: "花州浜" },
  reading: "はなすはま",
  romaji: "hana suhama",
  frame: "ring-thin",
  motifs: [{ motif: "sandbar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花すはま"],
  construction: {
    en: "A thin ring holds a sandbar shaped like a flower of five petals, the same on both sides. The top petal rises to a point between two hollow flanks; each side petal runs out to a point; each lower petal ends in a corner and a straight foot. Between every two petals a narrow white slit runs in and ends in a round knob.",
    ja: "細い輪の中に、花びらが五枚ある花の形の州浜を、左右対称に置きます。上の花びらは、両わきをくぼませて先をとがらせます。両わきの花びらは、外へ伸ばして先をとがらせます。下の二枚の花びらは、先を角にして、底をまっすぐにします。どの花びらの間にも、細い白い切れ込みを入れ、その奥を丸い玉にします。",
  },
  measured: "Measured from the book's cell, turned back by the 1.5 degrees the print leans, about the middle of the flower, 0.615 of the package's units to one pixel of the frame, so that the lower petals' corners reach 86.1, the room inside the package's thin ring. Each line is read where the print's line runs down its middle, and the two halves are averaged. The top petal's point stands 79.8 up, between hollow flanks of radius 17; its shoulder is a run of arcs of 51 and 17. The side petals' points stand 80.1 out and 12.6 up, and the lower petals' corners 44.4 out and 73.8 down, the farthest ink. The slits run in to round knobs 9 across, centred 34.5 out at 50 degrees from the top, 39 out at 132 degrees and 44.3 down; the bottom slit is 4.3 wide. What was read as the intent: the two halves are made equal (the print's left side petal is about 3 units larger and its knobs sit up to 4 units deeper than the right's), and the five knobs are drawn alike, where the print's run 8.3 to 9 across. The ring is the package's thin ring (rule 6); the print's ring is two fine lines about 4 apart, a little off centre to the lower left, and ours is centred.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "left page, third row, third column from the right: 花すはま", ja: "左頁、三段目、右から三列目「花すはま」" }, read: "2026-12-07", measured: true },
  build: hanaSuhamaBuild,
});
